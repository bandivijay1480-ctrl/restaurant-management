package com.vijay.restaurant.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.vijay.restaurant.entity.FoodItem;
import com.vijay.restaurant.repository.FoodItemRepository;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.web.multipart.MultipartFile;

@Service
public class FoodItemService {
	
	@Autowired
	private FoodItemRepository foodItemRepository;
	
	public String uploadImage(MultipartFile image) {

	    try {

	        if (image == null || image.isEmpty()) {
	            throw new RuntimeException("Please select an image");
	        }

	        String contentType = image.getContentType();

	        String extension;

	        if ("image/jpeg".equals(contentType)) {
	            extension = ".jpg";
	        } else if ("image/png".equals(contentType)) {
	            extension = ".png";
	        } else if ("image/webp".equals(contentType)) {
	            extension = ".webp";
	        } else {
	            throw new RuntimeException("Only JPG, PNG and WEBP images are allowed");
	        }

	        String fileName = UUID.randomUUID() + extension;

	        Path uploadPath = Paths.get("uploads");

	        Files.createDirectories(uploadPath);

	        Path filePath = uploadPath.resolve(fileName);

	        Files.copy(image.getInputStream(), filePath);

	        return "/uploads/" + fileName;

	    } catch (IOException e) {
	        throw new RuntimeException("Image upload failed");
	    }
	}
	
	public FoodItem addFoodItem(FoodItem foodItem) {
		return foodItemRepository.save(foodItem);
	}
	
	public List<FoodItem> getAllFoodItems() {
		return foodItemRepository.findAll();
	}
	
	public FoodItem updateFoodItem(Long id, FoodItem foodItem) {
		FoodItem existingFood = foodItemRepository.findById(id).orElseThrow(()->new RuntimeException("Item Not Found"));
		existingFood.setName(foodItem.getName());
		existingFood.setDescription(foodItem.getDescription());
		existingFood.setPrice(foodItem.getPrice());
		existingFood.setCategory(foodItem.getCategory());
		existingFood.setImageUrl(foodItem.getImageUrl());
		existingFood.setAvailable(foodItem.getAvailable());
		return foodItemRepository.save(existingFood);
	}
	
	public String deleteFoodItem(Long id) {
		if(!foodItemRepository.existsById(id)) { throw new RuntimeException("Item not found");}
		 foodItemRepository.deleteById(id);
		 return "Item deleted successfully";
	}
	
	
	public List<FoodItem> searchFoodItems(String name){
		return foodItemRepository.findByNameContainingIgnoreCase(name);
	}
	
	public List<FoodItem> getFoodByCategory(String category) {
	    return foodItemRepository.findByCategoryIgnoreCase(category);
	}
	
	public List<FoodItem> getAvailableFoodItems() {
	    return foodItemRepository.findByAvailableTrue();
	}
	
	public List<String> getAllCategories() {
	    return foodItemRepository.findDistinctCategories();
	}

}
