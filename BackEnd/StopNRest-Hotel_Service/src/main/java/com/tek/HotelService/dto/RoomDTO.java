package com.tek.HotelService.dto;

import org.springframework.web.multipart.MultipartFile;


public class RoomDTO {

    
    private String roomType;

    private double roomPrice;

    private String features;

   
    private int numOfRooms;         

    
    private MultipartFile roomImage;

    
    public String getRoomType()                  { return roomType; }
    public void setRoomType(String roomType)     { this.roomType = roomType; }

    public double getRoomPrice()                 { return roomPrice; }
    public void setRoomPrice(double roomPrice)   { this.roomPrice = roomPrice; }

    public String getFeatures()                  { return features; }
    public void setFeatures(String features)     { this.features = features; }

    public int getNumOfRooms()                   { return numOfRooms; }   // ✅
    public void setNumOfRooms(int numOfRooms)    { this.numOfRooms = numOfRooms; }

    public MultipartFile getRoomImage()          { return roomImage; }
    public void setRoomImage(MultipartFile img)  { this.roomImage = img; }
}
