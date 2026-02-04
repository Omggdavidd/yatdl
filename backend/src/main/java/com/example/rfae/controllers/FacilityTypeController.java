package com.example.rfae.controllers;

import com.example.rfae.model.FacilityType;
import com.example.rfae.service.FacilityTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

import java.util.List;

@RestController
@RequestMapping("/api/facility-types")
public class FacilityTypeController {

    private final FacilityTypeService facilityTypeService;

    @Autowired
    public FacilityTypeController(FacilityTypeService facilityTypeService) {
        this.facilityTypeService = facilityTypeService;
    }

    @GetMapping
    public List<FacilityType> getAllFacilityTypes() {
        return facilityTypeService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<FacilityType> getFacilityTypeById(@PathVariable Long id) {
        Optional<FacilityType> facilityType = facilityTypeService.findById(id);
        return facilityType.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<FacilityType> createFacilityType(@RequestBody FacilityType facilityType) {
        FacilityType savedFacilityType = facilityTypeService.save(facilityType);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedFacilityType);
    }
}
