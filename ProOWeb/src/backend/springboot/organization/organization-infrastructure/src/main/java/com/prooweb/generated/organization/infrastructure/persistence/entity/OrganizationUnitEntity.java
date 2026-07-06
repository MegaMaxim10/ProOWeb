package com.prooweb.generated.organization.infrastructure.persistence.entity;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "organization_units")
public class OrganizationUnitEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "code", nullable = false, unique = true, length = 64)
  private String code;

  @Column(name = "name", nullable = false, length = 255)
  private String name;

  @Column(name = "parent_code", length = 64)
  private String parentCode;

  @Column(name = "supervisor_username", length = 120)
  private String supervisorUsername;

  @ElementCollection(fetch = FetchType.EAGER)
  @CollectionTable(name = "organization_unit_members", joinColumns = @JoinColumn(name = "unit_code", referencedColumnName = "code"))
  @Column(name = "username", length = 120)
  private List<String> memberUsernames = new ArrayList<>();

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public String getCode() { return code; }
  public void setCode(String code) { this.code = code; }
  public String getName() { return name; }
  public void setName(String name) { this.name = name; }
  public String getParentCode() { return parentCode; }
  public void setParentCode(String parentCode) { this.parentCode = parentCode; }
  public String getSupervisorUsername() { return supervisorUsername; }
  public void setSupervisorUsername(String supervisorUsername) { this.supervisorUsername = supervisorUsername; }
  public List<String> getMemberUsernames() { return memberUsernames; }
  public void setMemberUsernames(List<String> memberUsernames) { this.memberUsernames = memberUsernames == null ? new ArrayList<>() : new ArrayList<>(memberUsernames); }
}
