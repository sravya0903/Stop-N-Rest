package com.tek.HotelService.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "rooms")          
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    
    private String roomType;

    private double roomPrice;

    
    private int numOfRooms;          

    @Column(length = 1000)
    private String features;

    @Lob
    @Column(name = "room_image", columnDefinition = "LONGBLOB")
    private byte[] roomImage;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    
    public Room() {}

    
    public Long getId()           { return id; }
    public void setId(Long id)    { this.id = id; }

    public String getRoomType()   { return roomType; }
    public void setRoomType(String roomType) { this.roomType = roomType; }

    public double getRoomPrice()  { return roomPrice; }
    public void setRoomPrice(double roomPrice) { this.roomPrice = roomPrice; }

    public int getNumOfRooms()    { return numOfRooms; }      
    public void setNumOfRooms(int numOfRooms) { this.numOfRooms = numOfRooms; }

    public String getFeatures()   { return features; }
    public void setFeatures(String features) { this.features = features; }

    public byte[] getRoomImage()  { return roomImage; }
    public void setRoomImage(byte[] roomImage) { this.roomImage = roomImage; }

    public Hotel getHotel()       { return hotel; }
    public void setHotel(Hotel hotel) { this.hotel = hotel; }
}
