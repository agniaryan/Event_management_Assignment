package com.eventmgmt.system.controller;

import com.eventmgmt.system.model.Order;
import com.eventmgmt.system.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order place(@RequestBody Order order){
        return orderService.placeOrder(order);
    }

    @GetMapping("/user/{id}")
    public List<Order> getUserOrders(@PathVariable Long id){
        return orderService.getUserOrders(id);
    }
}
