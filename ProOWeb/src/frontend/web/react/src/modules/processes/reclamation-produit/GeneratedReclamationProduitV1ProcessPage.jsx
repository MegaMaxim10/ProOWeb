import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../../auth/ui/AuthContext";
import { findGeneratedProcessDescriptor } from "../generatedProcessRegistry";
import {
  fetchProcessRuntimeStartOptions,
  startProcessRuntimeInstance,
  listProcessRuntimeTasks,
  listProcessRuntimeInstances,
  completeProcessRuntimeTask,
  assignProcessRuntimeTask,
  readProcessRuntimeInstance,
  readProcessRuntimeTimeline,
} from "../runtime/generatedProcessRuntimeApi";
import { findProcessActivityFormDefinition } from "../generatedProcessFormCatalog";
import { getLabel, getFieldType, getRoleDisplayName } from "../ui/process-business-utils";
import "../ui/process-business.css";

const ACTIVITY_FRENCH = {
  "UserTask_Qualifier_Reclamation": "Qualifier la réclamation",
  "UserTask_Verifier_Commande_Concernee": "Vérifier la commande concernée",
  "UserTask_Analyser_Motif_Reclamation": "Analyser le motif de réclamation",
  "UserTask_Verifier_Reference_Etat_Produit": "Vérifier la référence et l&#39;état du produit",
  "UserTask_Renseigner_Resultat_Verification": "Renseigner le résultat de vérification",
  "UserTask_Examiner_Solution_Proposee": "Examiner la solution proposée",
  "UserTask_Enregistrer_Decision": "Enregistrer la décision",
  "UserTask_Notifier_Client_Decision": "Notifier le client",
  "UserTask_Cloturer_Reclamation": "Clôturer la réclamation",
  "UserTask_Consulter_Reponse": "Consulter la réponse",
  "UserTask_Reviser_Solution": "Réviser la solution",
  "UserTask_Proposer_Solution": "Proposer une solution",
  "UserTask_Rejeter_Reclamation": "Rejeter la réclamation",
  "UserTask_Notifier_Client_Rejet": "Notifier le client du rejet",
  "UserTask_Deposer_Reclamation_Produit": "Déposer une réclamation produit"
};

const ROLE_ACTIVITIES = {
  "SERVICE_CLIENT": [
    "UserTask_Analyser_Motif_Reclamation",
    "UserTask_Cloturer_Reclamation",
    "UserTask_Enregistrer_Decision",
    "UserTask_Notifier_Client_Decision",
    "UserTask_Notifier_Client_Rejet",
    "UserTask_Proposer_Solution",
    "UserTask_Qualifier_Reclamation",
    "UserTask_Rejeter_Reclamation",
    "UserTask_Reviser_Solution",
    "UserTask_Verifier_Commande_Concernee"
  ],
  "CLIENT": [
    "UserTask_Consulter_Reponse",
    "UserTask_Deposer_Reclamation_Produit"
  ],
  "SERVICE_COMMERCIAL": [
    "UserTask_Examiner_Solution_Proposee"
  ],
  "GESTIONNAIRE_DE_STOCK": [
    "UserTask_Renseigner_Resultat_Verification",
    "UserTask_Verifier_Reference_Etat_Produit"
  ]
};

function parseRoles(raw) {
  return Array.from(new Set(String(raw || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean)));
}

function Toast({ message, type, onClose }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => { setVisible(false); onClose(); }, 4000);
    return () => clearTimeout(t);
  }, []);
  if (!visible) return null;
  return <div className={`bp-toast bp-toast-${type}`} onClick={onClose}>{message}</div>;
}

function Modal({ title, subtitle, children, footer, onClose }) {
  return (
    <div className="bp-modal-overlay" onClick={onClose}>
      <div className="bp-modal" onClick={e => e.stopPropagation()}>
        <div className="bp-modal-header">
          <h2>{title}</h2>
          <button className="bp-modal-close" onClick={onClose}>Fermer</button>
        </div>
        {subtitle && <div className="bp-modal-subtitle">{subtitle}</div>}
        <div className="bp-modal-body">{children}</div>
        {footer && <div className="bp-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

function Skeleton({ lines = 3 }) {
  return <div>{Array.from({ length: lines }, (_, i) => <div key={i} className="bp-skeleton" style={{ width: `${60 + Math.random() * 30}%` }} />)}</div>;
}

export function GeneratedReclamationProduitV1ProcessPage() {
  const navigate = useNavigate();
  const { actor, roleCodes: authRoleCode } = useAuth();
  const processDef = useMemo(() => findGeneratedProcessDescriptor("reclamation-produit"), []);
  const roleCodes = useMemo(() => parseRoles(authRoleCode), [authRoleCode]);
  const hasAccess = useMemo(() => {
    if (!processDef) return false;
    if (roleCodes.includes("ADMINISTRATEUR")) return true;
    return (processDef.laneRoles || []).some(lr => roleCodes.includes(lr.roleCode));
  }, [roleCodes, processDef]);
  const canStartInstance = useMemo(() => {
    const startableRoles = Array.isArray(processDef?.startableByRoles) ? processDef.startableByRoles : [];
    if (startableRoles.length === 0) return true;
    return startableRoles.some(role => roleCodes.includes(role));
  }, [roleCodes, processDef]);
  const startableRoleLabel = useMemo(() => {
    const startableRoles = Array.isArray(processDef?.startableByRoles) ? processDef.startableByRoles : [];
    return startableRoles.map(role => getRoleDisplayName(role)).join(", ");
  }, [processDef]);

  const [tasks, setTasks] = useState([]);
  const [instances, setInstances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [showNewForm, setShowNewForm] = useState(false);
  const [taskModal, setTaskModal] = useState(null);
  const [taskFormValues, setTaskFormValues] = useState({});
  const [detailModal, setDetailModal] = useState(null);

  const [startFormData, setStartFormData] = useState({});

  const addToast = useCallback((message, type) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const myActivityIds = useMemo(() => {
    const ids = new Set();
    for (const role of roleCodes) for (const id of (ROLE_ACTIVITIES[role] || [])) ids.add(id);
    return ids;
  }, [roleCodes]);

  async function refresh() {
    setLoading(true);
    try {
      const a = actor.trim();
      const [tasksRes, instancesRes] = await Promise.all([
        listProcessRuntimeTasks({ actor: a, roles: roleCodes }),
        listProcessRuntimeInstances({ actor: a, roles: roleCodes }),
      ]);
      setTasks(Array.isArray(tasksRes?.tasks) ? tasksRes.tasks : []);
      setInstances(Array.isArray(instancesRes?.instances) ? instancesRes.instances : []);
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }

  async function startNewInstance() {
    if (!canStartInstance) {
      addToast("Votre rôle ne permet pas de démarrer ce processus.", "error");
      return;
    }
    setLoading(true);
    try {
      const startActivityId = "UserTask_Deposer_Reclamation_Produit";
      const payload = {};
      for (const [key, value] of Object.entries(startFormData)) {
        if (value !== undefined && value !== "") {
          const type = getFieldType(key);
          if (type === "date") {
            payload[key] = new Date(value).toISOString();
          } else if (type === "number") {
            payload[key] = parseFloat(value);
          } else {
            payload[key] = value;
          }
        }
      }
      const res = await startProcessRuntimeInstance({
        modelKey: "reclamation-produit", versionNumber: 1,
        startActivityId,
        actor: actor.trim(), roleCodes,
        initialPayload: Object.keys(payload).length > 0 ? payload : undefined,
      });
      if (res?.instance?.instanceId) openDetail(res.instance.instanceId);
      addToast("Instance créée avec succès !", "success");
      setStartFormData({});
      setShowNewForm(false);
      await refresh();
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }

  function openTaskModal(task) {
    const def = findProcessActivityFormDefinition("reclamation-produit", 1, task.activityId);
    setTaskModal({ task, def });
    setTaskFormValues({});
  }

  async function handleCompleteTask() {
    if (!taskModal) return;
    const { task, def } = taskModal;
    setLoading(true);
    try {
      const fv = taskFormValues;
      const payload = {};
      if (def) {
        for (const field of def.outputFields || []) {
          const key = field.sourcePath;
          const val = fv[key];
          if (val !== undefined && val !== "") {
            const type = getFieldType(key);
            if (type === "date") {
              payload[key] = new Date(val).toISOString();
            } else if (type === "number") {
              payload[key] = parseFloat(val);
            } else {
              payload[key] = val;
            }
          }
        }
      }
      await completeProcessRuntimeTask(task.taskId, {
        instanceId: task.instanceId, actor: actor.trim(), roleCodes, payload,
      });
      setTaskModal(null);
      addToast("Tâche terminée avec succès", "success");
      await refresh();
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleAssign(task, assignee) {
    setLoading(true);
    try {
      await assignProcessRuntimeTask(task.taskId, {
        instanceId: task.instanceId, actor: actor.trim(), roleCodes, assignee, force: false,
      });
      addToast("Tâche assignée", "success");
      await refresh();
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }

  async function openDetail(instanceId) {
    setLoading(true);
    try {
      const a = actor.trim();
      const [instRes, tlRes] = await Promise.all([
        readProcessRuntimeInstance(instanceId, { actor: a, roles: roleCodes }),
        readProcessRuntimeTimeline(instanceId),
      ]);
      setDetailModal({
        instanceId,
        instance: instRes?.instance || null,
        timeline: Array.isArray(tlRes?.timeline) ? tlRes.timeline : [],
      });
    } catch (e) {
      addToast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }

  const filteredTasks = useMemo(() => tasks.filter(t => myActivityIds.has(t.activityId)), [tasks, myActivityIds]);
  const filteredInstances = useMemo(() => instances.filter(i => i.modelKey === "reclamation-produit"), [instances]);

  if (!hasAccess) {
    return <Navigate to="/portail" replace />;
  }

  return (
    <div className="bp-page">
      <div className="bp-page-header">
        <button className="bp-back" onClick={() => navigate("/portail")} title="Retour au portail">Retour</button>
        <div className="bp-page-header-text">
          <h1>{processDef?.title || "Réclamation de produit"}</h1>
          <p>{processDef?.description || "Processus de qualification, analyse, décision et clôture d'une réclamation de produit dans l'organisation e-commerce."}</p>
        </div>
      </div>

      <div className="bp-context-bar">
        <span>Utilisateur : <strong>{actor}</strong></span>
        <span>Rôle : <strong>{roleCodes[0] || "—"}</strong></span>
        <button className="bp-btn-refresh" onClick={refresh} disabled={loading}>
          {loading ? "Chargement..." : "Actualiser"}
        </button>
      </div>

      <div className="bp-grid-2">
        <div className="bp-section">
          <h2>Nouvelle instance</h2>
          <p className="bp-subtitle">Démarrer une nouvelle instance de ce processus.</p>
          {!canStartInstance ? (
            <div className="bp-empty">
              Démarrage non autorisé pour vos rôles. Rôles autorisés : {startableRoleLabel || "non renseigné"}.
            </div>
          ) : !showNewForm ? (
            <button className="bp-btn bp-btn-block" onClick={() => setShowNewForm(true)}>+ Démarrer</button>
          ) : (
            <>
              <div className="bp-field">
                <label>reclamation numero</label>
                <input type="text" value={startFormData["form.reclamation.numero"] || ""} onChange={e => setStartFormData(prev => ({ ...prev, "form.reclamation.numero": e.target.value }))} />
              </div>
              <div className="bp-field">
                <label>reclamation motif</label>
                <input type="text" value={startFormData["form.reclamation.motif"] || ""} onChange={e => setStartFormData(prev => ({ ...prev, "form.reclamation.motif": e.target.value }))} />
              </div>
              <div className="bp-field">
                <label>reclamation description</label>
                <input type="text" value={startFormData["form.reclamation.description"] || ""} onChange={e => setStartFormData(prev => ({ ...prev, "form.reclamation.description": e.target.value }))} />
              </div>
              <div className="bp-actions" style={{ marginTop: ".7rem" }}>
                <button className="bp-btn" onClick={startNewInstance} disabled={loading}>Démarrer</button>
                <button className="bp-btn bp-btn-outline" onClick={() => setShowNewForm(false)}>Annuler</button>
              </div>
            </>
          )}
        </div>

        <div className="bp-section">
          <h2>Mes tâches {filteredTasks.length > 0 && <span className="bp-status bp-status-running" style={{ fontSize: ".7rem" }}>{filteredTasks.length}</span>}</h2>
          <p className="bp-subtitle">Tâches en attente pour votre rôle.</p>
          {loading && <Skeleton lines={3} />}
          {!loading && filteredTasks.length === 0 && (
            <div className="bp-empty">Aucune tâche en attente pour ce rôle.</div>
          )}
          {!loading && filteredTasks.length > 0 && (
            <ul className="bp-task-list">
              {filteredTasks.map(task => (
                <li key={task.taskId} className="bp-task-item">
                  <div className="bp-task-item-header">
                    <span className="bp-task-name">{ACTIVITY_FRENCH[task.activityId] || task.activityId}</span>
                    <span className={`bp-task-badge ${task.assignee ? "assigned" : "unassigned"}`}>
                      {task.assignee || "Non assignée"}
                    </span>
                  </div>
                  <div className="bp-task-meta">
                    <span>#{task.taskId.slice(0, 8)}</span>
                    <span>Instance: {task.instanceId?.slice(0, 8)}</span>
                  </div>
                  <div className="bp-task-actions">
                    {!task.assignee && (
                      <button className="bp-btn bp-btn-sm bp-btn-outline" onClick={() => handleAssign(task, actor.trim())}>
                        S'assigner
                      </button>
                    )}
                    {task.assignee === actor.trim() && (
                      <button className="bp-btn bp-btn-sm bp-btn-success" onClick={() => openTaskModal(task)}>
                        Traiter
                      </button>
                    )}
                    <button className="bp-btn bp-btn-sm bp-btn-outline" onClick={() => openDetail(task.instanceId)}>
                      Détails
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bp-section">
        <h2>Instances en cours {filteredInstances.length > 0 && <span className="bp-status bp-status-running" style={{ fontSize: ".7rem" }}>{filteredInstances.length}</span>}</h2>
        <p className="bp-subtitle">Suivez l'état d'avancement de chaque instance.</p>
        {loading && <Skeleton lines={3} />}
        {!loading && filteredInstances.length === 0 && (
          <div className="bp-empty">Aucune instance pour le moment.</div>
        )}
        {!loading && filteredInstances.length > 0 && (
          <ul className="bp-instance-list">
            {filteredInstances.map(inst => (
              <li key={inst.instanceId} className="bp-instance-item">
                <div>
                  <strong style={{ fontSize: ".9rem" }}>#{inst.instanceId?.slice(0, 8)}</strong>
                  <span className={`bp-status bp-status-${(inst.status || "").toLowerCase()}`} style={{ marginLeft: 8 }}>{inst.status}</span>
                  <div className="bp-task-meta" style={{ marginTop: 2 }}>Démarrée par {inst.startedBy || "—"}</div>
                </div>
                <button className="bp-btn bp-btn-sm bp-btn-outline" onClick={() => openDetail(inst.instanceId)}>
                  Voir le détail
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {taskModal && (
        <Modal
          title={ACTIVITY_FRENCH[taskModal.task.activityId] || taskModal.task.activityId}
          subtitle={`Tâche #${taskModal.task.taskId.slice(0, 8)} — Instance #${taskModal.task.instanceId?.slice(0, 8)}`}
          onClose={() => setTaskModal(null)}
          footer={
            <>
              <button className="bp-btn bp-btn-outline" onClick={() => setTaskModal(null)}>Annuler</button>
              <button className="bp-btn bp-btn-success" onClick={handleCompleteTask} disabled={loading}>
                {loading ? "Traitement..." : "Confirmer"}
              </button>
            </>
          }
        >
          {taskModal.def ? (
            taskModal.def.outputFields?.length > 0 ? (
              taskModal.def.outputFields.map(field => {
                const key = field.sourcePath;
                const type = getFieldType(key);
                const val = taskFormValues[key] || "";
                const onChange = e => setTaskFormValues(prev => ({ ...prev, [key]: e.target.value }));
                return (
                  <div className="bp-field" key={key}>
                    <label>{getLabel(key)}</label>
                    {type === "date" ? (
                      <input type="date" value={typeof val === "string" && val.includes("T") ? val.split("T")[0] : val} onChange={onChange} />
                    ) : type === "number" ? (
                      <input type="number" step="any" value={val} onChange={onChange} placeholder={getLabel(key)} />
                    ) : (
                      <input type="text" value={val} onChange={onChange} placeholder={getLabel(key)} />
                    )}
                  </div>
                );
              })
            ) : (
              <p style={{ color: "var(--color-gray-500)", fontSize: ".9rem" }}>
                Aucun champ de formulaire requis. Cliquez sur "Confirmer" pour valider cette étape.
              </p>
            )
          ) : (
            <p style={{ color: "var(--color-gray-500)", fontSize: ".9rem" }}>
              Validez cette tâche pour poursuivre le processus.
            </p>
          )}
        </Modal>
      )}

      {detailModal && (
        <Modal
          title={`Détail de l'instance #${detailModal.instanceId?.slice(0, 8)}`}
          subtitle={detailModal.instance?.status ? `Statut : ${detailModal.instance.status}` : ""}
          onClose={() => setDetailModal(null)}
          footer={<button className="bp-btn bp-btn-outline" onClick={() => setDetailModal(null)}>Fermer</button>}
        >
          {detailModal.instance && (
            <div>
              <dl className="bp-instance-detail-grid">
                <dt>ID complet</dt>
                <dd>{detailModal.instanceId}</dd>
                <dt>Statut</dt>
                <dd><span className={`bp-status bp-status-${(detailModal.instance.status || "").toLowerCase()}`}>{detailModal.instance.status}</span></dd>
                <dt>Démarrée par</dt>
                <dd>{detailModal.instance.startedBy || "—"}</dd>
              </dl>
              <h3 style={{ fontSize: ".9rem", margin: "1rem 0 .5rem", color: "var(--color-gray-700)" }}>Chronologie</h3>
              {detailModal.timeline.length === 0 ? (
                <p style={{ color: "var(--color-gray-400)", fontSize: ".85rem" }}>Aucun événement enregistré.</p>
              ) : (
                <ol className="bp-timeline">
                  {detailModal.timeline.map((entry, i) => <li key={i} className="done">{entry}</li>)}
                </ol>
              )}
            </div>
          )}
        </Modal>
      )}

      <div className="bp-toast-container">
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </div>
  );
}
