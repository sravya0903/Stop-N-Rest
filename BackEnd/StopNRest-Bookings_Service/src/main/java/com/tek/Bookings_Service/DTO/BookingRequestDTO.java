package com.tek.Bookings_Service.DTO;

import java.time.LocalDate;


public class BookingRequestDTO {

   
    private Long       userId;
    private Long       hotelId;
    private String     roomType;        
    private LocalDate  checkIn;         
    private LocalDate  checkOut;        
    private Integer    roomsRequested;  

    
    private Integer numberOfGuests;
    private Double  totalAmount;
    private String  name;
    private String  email;
    private String  mobileNumber;

   
    public Long getUserId()                    { return userId; }
    public void setUserId(Long userId)         { this.userId = userId; }

    public Long getHotelId()                   { return hotelId; }
    public void setHotelId(Long hotelId)       { this.hotelId = hotelId; }

    public String getRoomType()                { return roomType; }
    public void setRoomType(String roomType)   { this.roomType = roomType; }

    public LocalDate getCheckIn()              { return checkIn; }
    public void setCheckIn(LocalDate checkIn)  { this.checkIn = checkIn; }

    public LocalDate getCheckOut()             { return checkOut; }
    public void setCheckOut(LocalDate checkOut){ this.checkOut = checkOut; }

    public Integer getRoomsRequested()         { return roomsRequested; }
    public void setRoomsRequested(Integer r)   { this.roomsRequested = r; }

    public Integer getNumberOfGuests()         { return numberOfGuests; }
    public void setNumberOfGuests(Integer g)   { this.numberOfGuests = g; }

    public Double getTotalAmount()             { return totalAmount; }
    public void setTotalAmount(Double a)       { this.totalAmount = a; }

    public String getName()                    { return name; }
    public void setName(String name)           { this.name = name; }

    public String getEmail()                   { return email; }
    public void setEmail(String email)         { this.email = email; }

    public String getMobileNumber()            { return mobileNumber; }
    public void setMobileNumber(String m)      { this.mobileNumber = m; }
}
