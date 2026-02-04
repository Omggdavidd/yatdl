package com.example.rfae.repository;

import com.example.rfae.model.Facility;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FacilityRepository extends JpaRepository<Facility, Long> {
    // You can add custom queries later, for example:
    // List<Facility> findByProvince_Code(String provinceCode);
}
