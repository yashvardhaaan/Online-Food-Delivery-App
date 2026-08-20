package com.yashvardhaaan.foodify.service;

import com.yashvardhaaan.foodify.entity.FoodEntity;
import com.yashvardhaaan.foodify.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.util.UUID;

@Service
public class FoodImageService {

    @Autowired
    private FoodRepository foodRepository;

    @Autowired
    private S3Client s3Client;



    @Value("${aws.s3.bucketname}")
    private String bucketName;

    @Async
    public void uploadImageInBackground(
            String foodId,
            byte[] imageBytes,
            String contentType,
            String originalFilename
    ) {

        try {

            String extension = originalFilename.substring(
                    originalFilename.lastIndexOf(".")
            );

            String key = UUID.randomUUID() + extension;

            PutObjectRequest request =
                    PutObjectRequest.builder()
                            .bucket(bucketName)
                            .key(key)
                            .contentType(contentType)
                            .build();

            s3Client.putObject(
                    request,
                    RequestBody.fromBytes(imageBytes)
            );

            String imageUrl =
                    "https://" +
                            bucketName +
                            ".s3.amazonaws.com/" +
                            key;

            FoodEntity food = foodRepository
                    .findById(foodId)
                    .orElseThrow();

            food.setImageUrl(imageUrl);
            food.setImageStatus("COMPLETED");

            foodRepository.save(food);

        } catch (Exception e) {

            FoodEntity food = foodRepository
                    .findById(foodId)
                    .orElseThrow();

            food.setImageStatus("FAILED");

            foodRepository.save(food);

            e.printStackTrace();
        }
    }
}
