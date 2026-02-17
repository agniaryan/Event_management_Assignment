package com.eventmgmt.system.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.eventmgmt.system.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
