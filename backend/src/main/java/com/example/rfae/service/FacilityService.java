package com.example.rfae.service;

import com.example.rfae.model.Facility;
import com.example.rfae.repository.FacilityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class FacilityService {

    @Autowired
    private FacilityRepository facilityRepository;

    public List<Facility> findAllFacilities() {
        return facilityRepository.findAll();
    }

    public Optional<Facility> findFacilityById(Long id) {
        return facilityRepository.findById(id);
    }

    public Facility saveFacility(Facility facility) {
        return facilityRepository.save(facility);
    }

    public Facility updateFacility(Long id, Facility newFacility) {
        return facilityRepository.findById(id)
                .map(existing -> {
                    existing.setName(newFacility.getName());
                    existing.setAddress(newFacility.getAddress());
                    existing.setCity(newFacility.getCity());
                    existing.setLatitude(newFacility.getLatitude());
                    existing.setLongitude(newFacility.getLongitude());
                    existing.setSourceId(newFacility.getSourceId());
                    //existing.setFacilityType(newFacility.getFacilityType());
                    //existing.setMunicipality(newFacility.getMunicipality());
                    //existing.setProvince(newFacility.getProvince());
                    return facilityRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Facility not found"));
    }

    public void deleteFacility(Long id) {
        facilityRepository.deleteById(id);
    }
}
