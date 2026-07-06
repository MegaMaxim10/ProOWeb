import { describe, expect, it } from "vitest";
import coverage from "../../../cypress/fixtures/generated-bpmn-coverage.json";
import { generatedProcessRegistry } from "./generatedProcessRegistry";
import { generatedManualTaskCatalog } from "./generatedTaskInboxCatalog";
import { generatedProcessFormCatalog } from "./generatedProcessFormCatalog";

describe("generated BPMN coverage matrix", () => {
  it("contains every deployed process and covers every sequence flow", () => {
    const deployedKeys = generatedProcessRegistry.map((entry) => `${entry.modelKey}::${entry.versionNumber}`).sort();
    const coveredKeys = coverage.processes.map((entry) => `${entry.modelKey}::${entry.versionNumber}`).sort();
    expect(coveredKeys).toEqual(deployedKeys);

    for (const process of coverage.processes) {
      expect(process.summary.scenarioCount).toBeGreaterThan(0);
      expect(process.summary.coveredTransitionCount).toBe(process.summary.transitionCount);
      for (const transition of process.transitions) {
        expect(transition.coveredBy.length, transition.sequenceFlowId).toBeGreaterThan(0);
      }
    }
  });

  it("covers every gateway branch and every alternative scenario", () => {
    for (const process of coverage.processes) {
      expect(process.summary.alternativeScenarioCount).toBeGreaterThan(0);
      for (const gateway of process.gateways) {
        expect(gateway.decisionVariable).not.toBe("");
        expect(gateway.branches.length, gateway.nodeId).toBeGreaterThanOrEqual(2);
        for (const branch of gateway.branches) {
          expect(
            process.scenarios.some((scenario) => scenario.transitionIds.includes(branch.sequenceFlowId)),
            branch.sequenceFlowId,
          ).toBe(true);
        }
      }
    }
  });

  it("has positive and negative role checks for assignment and visibility", () => {
    for (const process of coverage.processes) {
      for (const roleCheck of process.roles) {
        expect(roleCheck.deniedRole).toBe("UNAUTHORIZED_BPMN_TEST");
        expect(roleCheck.candidateRoles.length, roleCheck.activityId).toBeGreaterThan(0);
        expect(roleCheck.activityViewerRoles.length, roleCheck.activityId).toBeGreaterThan(0);
        expect(roleCheck.dataViewerRoles.length, roleCheck.activityId).toBeGreaterThan(0);

        const task = generatedManualTaskCatalog.find(
          (entry) => entry.modelKey === process.modelKey
            && entry.versionNumber === process.versionNumber
            && entry.activityId === roleCheck.activityId,
        );
        if (task) {
          expect(task.candidateRoles).toEqual(roleCheck.candidateRoles);
          expect(task.activityViewerRoles).toEqual(roleCheck.activityViewerRoles);
          expect(task.dataViewerRoles).toEqual(roleCheck.dataViewerRoles);
        }
      }
    }
  });

  it("covers every generated form input and output mapping", () => {
    for (const process of coverage.processes) {
      for (const expectedForm of process.forms) {
        const actualForm = generatedProcessFormCatalog.find(
          (entry) => entry.modelKey === process.modelKey
            && entry.versionNumber === process.versionNumber
            && entry.activityId === expectedForm.activityId,
        );
        expect(actualForm, expectedForm.activityId).toBeTruthy();
        expect(actualForm.inputFields.map((field) => field.targetPath)).toEqual(expectedForm.inputFields);
        expect(actualForm.outputFields.map((field) => field.sourcePath)).toEqual(expectedForm.outputFields);
      }
    }
  });
});
