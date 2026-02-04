package com.example.rfae.controllers;

import com.example.rfae.model.Municipality;
import com.example.rfae.service.MunicipalityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

import java.util.List;

@RestController
@RequestMapping("/api/municipalities")
public class MunicipalityController {

    private final MunicipalityService municipalityService;

    @Autowired
    public MunicipalityController(MunicipalityService municipalityService) {
        this.municipalityService = municipalityService;
    }

    @GetMapping
    public List<Municipality> getAllMunicipalities() {
        return municipalityService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Municipality> getMunicipalityById(@PathVariable Long id) {
        Optional<Municipality> municipality = municipalityService.findById(id);
        return municipality.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Municipality> createMunicipality(@RequestBody Municipality municipality) {
        Municipality savedMunicipality = municipalityService.save(municipality);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedMunicipality);
    }
}
