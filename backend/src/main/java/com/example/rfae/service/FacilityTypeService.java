package com.example.rfae.service;

import com.example.rfae.model.FacilityType;
import com.example.rfae.repository.FacilityTypeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FacilityTypeService {

    private final FacilityTypeRepository facilityTypeRepository;

    @Autowired
    public FacilityTypeService(FacilityTypeRepository facilityTypeRepository) {
        this.facilityTypeRepository = facilityTypeRepository;
    }

    public List<FacilityType> findAll() {
        return facilityTypeRepository.findAll();
    }

    public Optional<FacilityType> findById(Long id) {
        return facilityTypeRepository.findById(id);
    }

    public FacilityType save(FacilityType facilityType) {
        return facilityTypeRepository.save(facilityType);
    }
    
    public void deleteById(Long id) {
        facilityTypeRepository.deleteById(id);
    }
}
