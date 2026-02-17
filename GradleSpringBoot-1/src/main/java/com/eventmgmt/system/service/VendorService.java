package com.eventmgmt.system.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.eventmgmt.system.model.Vendor;
import com.eventmgmt.system.repository.VendorRepository;

@Service
public class VendorService {

    private final VendorRepository vendorRepository;

    public VendorService(VendorRepository vendorRepository) {
        this.vendorRepository = vendorRepository;
    }

    public Vendor save(Vendor vendor){
        return vendorRepository.save(vendor);
    }

    public List<Vendor> findAll(){
        return vendorRepository.findAll();
    }

    public void delete(Long id){
        vendorRepository.deleteById(id);
    }
}
