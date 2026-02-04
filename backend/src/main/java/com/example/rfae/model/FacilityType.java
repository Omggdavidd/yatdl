package com.example.rfae.model;

import jakarta.persistence.*;

@Entity
@Table(name = "facility_type")
public class FacilityType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "facility_type_id")
    private Long facilityTypeId;

    private String name;

    // Getters and Setters
    public Long getFacilityTypeId() { return facilityTypeId; }
    public void setFacilityTypeId(Long facilityTypeId) { this.facilityTypeId = facilityTypeId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
