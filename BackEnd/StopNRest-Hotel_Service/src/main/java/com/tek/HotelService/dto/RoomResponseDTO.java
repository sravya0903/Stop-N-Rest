package com.tek.HotelService.dto;


public class RoomResponseDTO {

    private Long   id;
    private String roomType;
    private double roomPrice;
    private String features;

    
    private int    numOfRooms;        
    
    private String roomImageBase64;
    private String roomImageType;

   
    public Long getId()                       { return id; }
    public void setId(Long id)                { this.id = id; }

    public String getRoomType()               { return roomType; }
    public void setRoomType(String roomType)  { this.roomType = roomType; }

    public double getRoomPrice()              { return roomPrice; }
    public void setRoomPrice(double roomPrice){ this.roomPrice = roomPrice; }

    public String getFeatures()               { return features; }
    public void setFeatures(String features)  { this.features = features; }

    public int getNumOfRooms()                { return numOfRooms; }   // ✅
    public void setNumOfRooms(int numOfRooms) { this.numOfRooms = numOfRooms; }

    public String getRoomImageBase64()        { return roomImageBase64; }
    public void setRoomImageBase64(String b64){ this.roomImageBase64 = b64; }

    public String getRoomImageType()          { return roomImageType; }
    public void setRoomImageType(String type) { this.roomImageType = type; }
}
