package com.tek.HotelService.entity;

import java.util.List;

import jakarta.persistence.*;

@Entity
@Table(name = "hotel")
public class Hotel {
	
	@Column(name = "ownerid")
	private Long ownerId;

    
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String address;
    private String city;
    private double price;
    private String description;

    @Lob
    @Column(name = "hotel_image", columnDefinition = "LONGBLOB")
    private byte[] hotelImage;        // ⬅️ single image blob

    @OneToMany(mappedBy = "hotel", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<Room> rooms;
    @Lob
    @Column(name = "proof_document", columnDefinition = "LONGBLOB")
    private byte[] proofDocument;
    

    public Hotel() {}

   
    
    public Hotel(Long userId, Long id, String name, String address, String city, double price, String description,
			byte[] hotelImage, List<Room> rooms) {
		
		this.ownerId = userId;
		this.id = id;
		this.name = name;
		this.address = address;
		this.city = city;
		this.price = price;
		this.description = description;
		this.hotelImage = hotelImage;
		this.rooms = rooms;
	}



	public Long getOwnerId() {
		return ownerId;
	}

	public void setOwnerId(Long userId) {
		this.ownerId = userId;
	}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public byte[] getHotelImage() { return hotelImage; }
    public void setHotelImage(byte[] hotelImage) { this.hotelImage = hotelImage; }

    public java.util.List<Room> getRooms() { return rooms; }
    public void setRooms(java.util.List<Room> rooms) {
        this.rooms = rooms;
        for (Room r : rooms) {
            r.setHotel(this);
        }
    }



	public byte[] getProofDocument() {
		return proofDocument;
	}



	public void setProofDocument(byte[] proofDocument) {
		this.proofDocument = proofDocument;
	}
    
}
