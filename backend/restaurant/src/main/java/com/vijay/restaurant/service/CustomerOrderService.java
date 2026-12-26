package com.vijay.restaurant.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.vijay.restaurant.dto.OrderRequest;
import com.vijay.restaurant.entity.CustomerOrder;
import com.vijay.restaurant.entity.FoodItem;
import com.vijay.restaurant.entity.OrderItem;
import com.vijay.restaurant.repository.CustomerOrderRepository;
import com.vijay.restaurant.repository.FoodItemRepository;
import com.vijay.restaurant.repository.OrderItemRepository;

import jakarta.transaction.Transactional;

@Service
public class CustomerOrderService {
	
	private CustomerOrderRepository customerOrderRepository;
	private OrderItemRepository orderItemRepository;
	private FoodItemRepository foodItemRepository;

	public CustomerOrderService(
	        CustomerOrderRepository customerOrderRepository,
	        OrderItemRepository orderItemRepository,
	        FoodItemRepository foodItemRepository) {

	    this.customerOrderRepository = customerOrderRepository;
	    this.orderItemRepository = orderItemRepository;
	    this.foodItemRepository = foodItemRepository;
	}

	@Transactional
	public CustomerOrder placeOrder(OrderRequest orderRequest) {

	    CustomerOrder order = new CustomerOrder();

	    order.setCustomerName(orderRequest.getCustomerName());
	    order.setCustomerPhone(orderRequest.getCustomerPhone());
	    order.setDeliveryAddress(orderRequest.getDeliveryAddress());

	    double totalAmount = 0;

	    List<OrderItem> orderItems = new ArrayList<>();

	    for (OrderRequest.OrderItemRequest itemRequest : orderRequest.getItems()) {

	        if (itemRequest.getQuantity() == null || itemRequest.getQuantity() <= 0) {
	            throw new RuntimeException("Quantity must be greater than zero");
	        }

	        FoodItem food = foodItemRepository.findById(itemRequest.getFoodItemId())
	                .orElseThrow(() -> new RuntimeException("Food item not found"));

	        if (!Boolean.TRUE.equals(food.getAvailable())) {
	            throw new RuntimeException("Food item is not available");
	        }

	        double price = food.getPrice();

	        totalAmount += price * itemRequest.getQuantity();

	        OrderItem orderItem = new OrderItem();

	        orderItem.setFoodItemId(food.getId());
	        orderItem.setFoodName(food.getName());
	        orderItem.setQuantity(itemRequest.getQuantity());
	        orderItem.setPrice(price);

	        orderItems.add(orderItem);
	    }

	    order.setTotalAmount(totalAmount);
	    order.setStatus("PENDING");
	    order.setOrderDate(java.time.LocalDateTime.now());

	    CustomerOrder savedOrder = customerOrderRepository.save(order);

	    for (OrderItem item : orderItems) {
	        item.setOrderId(savedOrder.getId());
	    }

	    orderItemRepository.saveAll(orderItems);

	    return savedOrder;
	}
	
	public List<CustomerOrder> getAllOrders(){
		return customerOrderRepository.findAll();
	}
	
	public CustomerOrder getOrderById(Long id) {
		return customerOrderRepository.findById(id).orElseThrow(()->new RuntimeException("Order not found"));
	}
	
	public CustomerOrder updateOrderStatus(Long id, String status) {

	    CustomerOrder order = customerOrderRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Order not found"));

	    order.setStatus(status);

	    return customerOrderRepository.save(order);
	}
	
	public List<OrderItem> getOrderItems(Long id) {
	    return orderItemRepository.findByOrderId(id);
	}
}
