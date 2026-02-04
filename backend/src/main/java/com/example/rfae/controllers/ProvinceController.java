package com.example.rfae.controllers;

import com.example.rfae.model.Province;
import com.example.rfae.service.ProvinceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

import java.util.List;

@RestController
@RequestMapping("/api/provinces")
public class ProvinceController {

    private final ProvinceService provinceService;

    @Autowired
    public ProvinceController(ProvinceService provinceService) {
        this.provinceService = provinceService;
    }

    @GetMapping
    public List<Province> getAllProvinces() {
        return provinceService.findAll();
    }

    @GetMapping("/{code}")
    public ResponseEntity<Province> getProvinceByCode(@PathVariable String code) {
        Optional<Province> province = provinceService.findById(code);
        return province.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Province> createProvince(@RequestBody Province province) {
        Province savedProvince = provinceService.save(province);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProvince);
    }
    
}
