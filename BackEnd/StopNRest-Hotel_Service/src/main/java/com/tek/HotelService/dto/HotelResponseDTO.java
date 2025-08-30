package com.tek.HotelService.dto;

import java.util.List;

public class HotelResponseDTO {

    private Long   id;
    private Long   ownerId;
    private String name;
    private String address;
    private String city;
    private double price;
    private String description;

   
    private String hotelImageBase64;

    
    private String proofDocumentBase64;          

    private List<RoomResponseDTO> rooms;



    public Long getId()                   { return id; }
    public void setId(Long id)            { this.id = id; }

    public Long getOwnerId()              { return ownerId; }
    public void setOwnerId(Long ownerId)  { this.ownerId = ownerId; }

    public String getName()               { return name; }
    public void setName(String name)      { this.name = name; }

    public String getAddress()            { return address; }
    public void setAddress(String address){ this.address = address; }

    public String getCity()               { return city; }
    public void setCity(String city)      { this.city = city; }

    public double getPrice()              { return price; }
    public void setPrice(double price)    { this.price = price; }

    public String getDescription()        { return description; }
    public void setDescription(String d)  { this.description = d; }

    public String getHotelImageBase64()   { return hotelImageBase64; }
    public void setHotelImageBase64(String img64){ this.hotelImageBase64 = img64; }

    public String getProofDocumentBase64(){ return proofDocumentBase64; }  // ✅
    public void setProofDocumentBase64(String proof64){
        this.proofDocumentBase64 = proof64;
    }

    public List<RoomResponseDTO> getRooms(){ return rooms; }
    public void setRooms(List<RoomResponseDTO> rooms){ this.rooms = rooms; }
}
