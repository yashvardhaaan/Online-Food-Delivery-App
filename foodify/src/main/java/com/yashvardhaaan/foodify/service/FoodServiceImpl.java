package com.yashvardhaaan.foodify.service;

import com.yashvardhaaan.foodify.entity.FoodEntity;
import com.yashvardhaaan.foodify.io.FoodRequest;
import com.yashvardhaaan.foodify.io.FoodResponse;
import com.yashvardhaaan.foodify.repository.FoodRepository;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service

public class FoodServiceImpl implements FoodService{

    @Autowired
    private  S3Client s3Client;
    @Autowired
    private  FoodRepository foodRepository;

    @Autowired
    private FoodImageService foodImageService;

    @Value("${aws.s3.bucketname}")
    private String bucketName;

    @Override
    public String uploadFile(MultipartFile file){
       String filenameExtention =  file.getOriginalFilename().substring(file.getOriginalFilename().lastIndexOf(".")+1);
        String key = UUID.randomUUID().toString()+"."+filenameExtention;
        try{
            PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                    .bucket("foodies-foods-f1")
                    .key(key)
                    .acl("public-read")
                    .contentType(file.getContentType())
                    .build();
            PutObjectResponse response = s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));
            if( response.sdkHttpResponse().isSuccessful()){
                return "https://"+bucketName+".s3.amazonaws.com/"+key;
            }else{
                throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"file uploaded failed");
            }

        }catch (IOException ex){
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,"An error occured while loading the file");
        }
    }

    @Override
    public FoodResponse addFood(
            FoodRequest request,
            MultipartFile file
    ) {

        try {

            FoodEntity food = convertToEntity(request);

            food.setImageStatus("PROCESSING");
            food.setImageUrl(null);

            // 1. Save immediately
            food = foodRepository.save(food);

            // 2. Copy file before HTTP request ends
            byte[] imageBytes = file.getBytes();

            String contentType = file.getContentType();

            String originalFilename = file.getOriginalFilename();

            // 3. Start background processing
            foodImageService.uploadImageInBackground(
                    food.getId(),
                    imageBytes,
                    contentType,
                    originalFilename
            );

            // 4. Return immediately
            return convertToResponse(food);

        } catch (IOException e) {

            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Unable to process image"
            );
        }
    }

    @Override
    public List<FoodResponse> readFoods() {
        List<FoodEntity> databaseEntries = foodRepository.findAll();
        return databaseEntries.stream().map(object -> convertToResponse(object)).collect(Collectors.toList());
    }

    @Override
    public FoodResponse readFood(String id) {
        FoodEntity existingFood = foodRepository.findById(id).orElseThrow(() -> new RuntimeException("Food Not Found For the id:"+id));
        return convertToResponse(existingFood);
    }

    @Override
    public boolean delete(String filename) {
        DeleteObjectRequest deleteObjectRequest = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(filename)
                .build();

        s3Client.deleteObject(deleteObjectRequest);

        return true;

    }

    @Override
    public void deleteFood(String id) {
        FoodResponse response = readFood(id);
        String imageUrl = response.getImageUrl();
        String filename = imageUrl.substring(imageUrl.lastIndexOf("/")+1);
        boolean isFileDelete = delete(filename);
        if(isFileDelete){
            foodRepository.deleteById(response.getId());
        }
    }

    private FoodEntity convertToEntity(FoodRequest request) {
        return FoodEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .price(request.getPrice())
                .build();

    }

    private FoodResponse convertToResponse(FoodEntity entity){
       return FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .category(entity.getCategory())
                .price(entity.getPrice())
                .imageUrl(entity.getImageUrl())
                .build();


    }
}
