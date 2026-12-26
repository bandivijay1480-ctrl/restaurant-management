package com.vijay.restaurant.dto;

import java.util.List;

import lombok.Data;

@Data
public class OrderRequest {

    private String customerName;

    private String customerPhone;

    private String deliveryAddress;

    private List<OrderItemRequest> items;

    @Data
    public static class OrderItemRequest {

        private Long foodItemId;

        private Integer quantity;
    }
}