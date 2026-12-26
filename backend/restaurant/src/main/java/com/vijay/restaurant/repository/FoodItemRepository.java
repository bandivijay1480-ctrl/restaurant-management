package com.vijay.restaurant.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.vijay.restaurant.entity.FoodItem;

public interface FoodItemRepository extends JpaRepository<FoodItem,Long>{
	List<FoodItem> findByNameContainingIgnoreCase(String name);
	List<FoodItem> findByCategoryIgnoreCase(String category);
	List<FoodItem> findByAvailableTrue();
	@Query("SELECT DISTINCT f.category FROM FoodItem f ORDER BY f.category")
	List<String> findDistinctCategories();
}
