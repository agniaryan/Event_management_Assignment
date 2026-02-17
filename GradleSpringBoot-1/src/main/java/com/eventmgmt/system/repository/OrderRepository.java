package com.eventmgmt.system.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.eventmgmt.system.model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

	List<Order> findByUser_Id(Long userId);
}
