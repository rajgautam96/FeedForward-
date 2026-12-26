package com.feedforward.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "donations")
public class Donation {
  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  public String id;

  @Column(nullable = false, length = 120)
  public String name, organization;

  @Column(nullable = false, length = 200)
  public String city;

  @Column(nullable = false, length = 40)
  public String category;

  @Column(nullable = false)
  public int servings;

  @Column(nullable = false, length = 1000)
  public String notes;

  @Column(nullable = false)
  public Instant expiresAt;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  public Status status = Status.AVAILABLE;

  @JsonIgnore
  @Column(nullable = false)
  public Long ownerId;

  @JsonIgnore public Long claimedBy;
  @Version @JsonIgnore public Long version;

  public enum Status {
    AVAILABLE,
    CLAIMED,
    COLLECTED,
    DELIVERED
  }
}
