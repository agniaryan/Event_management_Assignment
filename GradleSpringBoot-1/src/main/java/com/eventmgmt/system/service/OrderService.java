package com.eventmgmt.system.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.eventmgmt.system.model.Order;
import com.eventmgmt.system.repository.OrderRepository;

@Service
public class OrderService {

	private final OrderRepository orderRepository;

	public OrderService(OrderRepository orderRepository) {
		this.orderRepository = orderRepository;
	}

	public Order placeOrder(Order order) {
		order.setStatus("RECEIVED");
		return orderRepository.save(order);
	}

	public List<Order> getUserOrders(Long userId) {
		return orderRepository.findByUser_Id(userId);
	}
}
