package com.yashvardhaaan.foodify.service;

import com.yashvardhaaan.foodify.io.FoodRequest;
import com.yashvardhaaan.foodify.io.FoodResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface FoodService {

    String uploadFile(MultipartFile file);

    FoodResponse addFood(FoodRequest request, MultipartFile file);

    List<FoodResponse> readFoods();

    FoodResponse readFood(String id);

    boolean delete(String filename);

    void deleteFood(String id);

}
