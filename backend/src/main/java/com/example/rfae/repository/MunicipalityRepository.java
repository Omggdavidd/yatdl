package com.example.rfae.repository;

import com.example.rfae.model.Municipality;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MunicipalityRepository extends JpaRepository<Municipality, Long> {
    // PK type for Municipality is Long (the 'municipalityId' field)
}
