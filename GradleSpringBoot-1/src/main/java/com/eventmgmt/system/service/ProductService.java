package com.eventmgmt.system.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.eventmgmt.system.model.Product;
import com.eventmgmt.system.repository.ProductRepository;

@Service
public class ProductService {

	private final ProductRepository productRepository;

	public ProductService(ProductRepository productRepository) {
		this.productRepository = productRepository;
	}

	public Product add(Product product) {
		return productRepository.save(product);
	}

	public List<Product> getAll() {
		return productRepository.findAll();
	}

	public void delete(Long id) {
		productRepository.deleteById(id);
	}
}
