package com.vijay.restaurant.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vijay.restaurant.entity.CustomerOrder;

public interface CustomerOrderRepository extends JpaRepository<CustomerOrder, Long>{

}
