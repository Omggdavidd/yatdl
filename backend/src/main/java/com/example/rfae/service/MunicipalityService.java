package com.example.rfae.service;

import com.example.rfae.model.Municipality;
import com.example.rfae.repository.MunicipalityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MunicipalityService {

    private final MunicipalityRepository municipalityRepository;

    @Autowired
    public MunicipalityService(MunicipalityRepository municipalityRepository) {
        this.municipalityRepository = municipalityRepository;
    }

    public List<Municipality> findAll() {
        return municipalityRepository.findAll();
    }

    public Optional<Municipality> findById(Long id) {
        return municipalityRepository.findById(id);
    }

    public Municipality save(Municipality municipality) {
        return municipalityRepository.save(municipality);
    }
    
    public void deleteById(Long id) {
        municipalityRepository.deleteById(id);
    }
}
