package com.vijay.restaurant.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.vijay.restaurant.entity.FoodItem;
import com.vijay.restaurant.service.FoodItemService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/food")
public class FoodItemController {
	
	@Autowired
	private FoodItemService foodItemService;
	
	@PostMapping(value = "/upload-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public String uploadImage(@RequestParam("image") MultipartFile image) {

	    return foodItemService.uploadImage(image);
	}
	
	@PostMapping
	public FoodItem addFoodItem(@Valid @RequestBody FoodItem foodItem) {
		return foodItemService.addFoodItem(foodItem);
	}
	
	@GetMapping
	public List<FoodItem> getAllFoodItems(){
		return foodItemService.getAllFoodItems();
	}
	
	@PutMapping("/{id}")
	public FoodItem updateFoodItem(@PathVariable Long id,@Valid @RequestBody FoodItem foodItem) {
		return foodItemService.updateFoodItem(id,foodItem);
	}
	
	@DeleteMapping("/{id}")
	public String deleteFoodItem(@PathVariable Long id) {
		return foodItemService.deleteFoodItem(id);
	}
	
	
	@GetMapping("/search")
	public List<FoodItem> searchFoodItems(@RequestParam String name){
		return foodItemService.searchFoodItems(name);
	}
	
	@GetMapping("/category")
	public List<FoodItem> getFoodByCategory(@RequestParam String category) {
	    return foodItemService.getFoodByCategory(category);
	}
	
	@GetMapping("/available")
	public List<FoodItem> getAvailableFoodItems() {
	    return foodItemService.getAvailableFoodItems();
	}
	
	@GetMapping("/categories")
	public List<String> getAllCategories() {
	    return foodItemService.getAllCategories();
	}

}
