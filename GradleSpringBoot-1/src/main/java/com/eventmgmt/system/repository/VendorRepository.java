package com.eventmgmt.system.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventmgmt.system.model.Vendor;

public interface VendorRepository extends JpaRepository<Vendor, Long> {
}
