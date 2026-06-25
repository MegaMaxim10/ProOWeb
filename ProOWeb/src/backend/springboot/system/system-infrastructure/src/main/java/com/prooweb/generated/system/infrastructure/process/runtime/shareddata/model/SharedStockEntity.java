package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashSet;
import java.util.Set;

@Entity
@Table(name = "shared_stock")
public class SharedStockEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "referenceproduit", nullable = false, unique = false)
  private String referenceproduit;

  @Column(name = "quantitedisponible", nullable = false, unique = false)
  private BigDecimal quantitedisponible;

  @Column(name = "seuilalerte", nullable = false, unique = false)
  private BigDecimal seuilalerte;

  @Column(name = "datederniermouvement", nullable = true, unique = false)
  private Instant datederniermouvement;


  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getReferenceproduit() {
    return referenceproduit;
  }

  public void setReferenceproduit(String referenceproduit) {
    this.referenceproduit = referenceproduit;
  }

  public BigDecimal getQuantitedisponible() {
    return quantitedisponible;
  }

  public void setQuantitedisponible(BigDecimal quantitedisponible) {
    this.quantitedisponible = quantitedisponible;
  }

  public BigDecimal getSeuilalerte() {
    return seuilalerte;
  }

  public void setSeuilalerte(BigDecimal seuilalerte) {
    this.seuilalerte = seuilalerte;
  }

  public Instant getDatederniermouvement() {
    return datederniermouvement;
  }

  public void setDatederniermouvement(Instant datederniermouvement) {
    this.datederniermouvement = datederniermouvement;
  }
}
