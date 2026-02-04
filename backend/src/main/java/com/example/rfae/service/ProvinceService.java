package com.example.rfae.service;

import com.example.rfae.model.Province;
import com.example.rfae.repository.ProvinceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProvinceService {

    private final ProvinceRepository provinceRepository;

    @Autowired
    public ProvinceService(ProvinceRepository provinceRepository) {
        this.provinceRepository = provinceRepository;
    }

    public List<Province> findAll() {
        return provinceRepository.findAll();
    }

    public Optional<Province> findById(String code) {
        return provinceRepository.findById(code);
    }

    public Province save(Province province) {
        return provinceRepository.save(province);
    }
    
    public void deleteById(String code) {
        provinceRepository.deleteById(code);
    }
}
