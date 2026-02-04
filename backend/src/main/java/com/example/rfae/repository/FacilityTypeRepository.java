package com.example.rfae.repository;

import com.example.rfae.model.FacilityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FacilityTypeRepository extends JpaRepository<FacilityType, Long> {
    // PK type for FacilityType is Long (the 'facilityTypeId' field)
}
