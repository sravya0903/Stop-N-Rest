package com.tek.HotelService.dto;

import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public class HotelRequestDTO {
    
	private Long ownerId;

   
	private String name;
    private String address;
    private String city;
    private double price;
    private String description;
   

    
    private List<MultipartFile> hotelImages;

    
    private List<RoomDTO> rooms;

    public Long getOwnerId() {
		return ownerId;
	}

	public void setOwnerId(Long userId) {
		this.ownerId = userId;
	}

    public String getName() { return name; }

    public void setName(String name) { this.name = name; }

    public String getAddress() { return address; }

    public void setAddress(String address) { this.address = address; }

    public String getCity() { return city; }

    public void setCity(String city) { this.city = city; }

    public double getPrice() { return price; }

    public void setPrice(double price) { this.price = price; }

    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }

    public List<MultipartFile> getHotelImages() { return hotelImages; }

    public void setHotelImages(List<MultipartFile> hotelImages) { this.hotelImages = hotelImages; }

    public List<RoomDTO> getRooms() { return rooms; }

    public void setRooms(List<RoomDTO> rooms) { this.rooms = rooms; }
}
