package com.vijay.restaurant.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.vijay.restaurant.dto.OrderRequest;
import com.vijay.restaurant.entity.CustomerOrder;
import com.vijay.restaurant.entity.OrderItem;
import com.vijay.restaurant.service.CustomerOrderService;

@RestController
@RequestMapping("/api/orders")
public class CustomerOrderController {
	
	@Autowired
	private CustomerOrderService customerOrderService;
	
	@PostMapping
	public CustomerOrder placeOrder(@RequestBody OrderRequest orderRequest) {
	    return customerOrderService.placeOrder(orderRequest);
	}
	
	@GetMapping
	public List<CustomerOrder> getAllOrders(){
		return customerOrderService.getAllOrders();
	}
	
	@GetMapping("/{id}")
	public CustomerOrder getOrderById(@PathVariable Long id) {
		return customerOrderService.getOrderById(id);
	}
	
	@PutMapping("/{id}/status")
	public CustomerOrder updateOrderStatus(
	        @PathVariable Long id,
	        @RequestParam String status) {

	    return customerOrderService.updateOrderStatus(id, status);
	}
	
	@GetMapping("/{id}/items")
	public List<OrderItem> getOrderItems(@PathVariable Long id) {
	    return customerOrderService.getOrderItems(id);
	}

}
