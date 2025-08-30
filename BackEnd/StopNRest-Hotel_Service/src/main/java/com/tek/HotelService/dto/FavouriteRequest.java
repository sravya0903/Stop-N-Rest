
package com.tek.HotelService.dto;

public class FavouriteRequest {
    private Long userId;
    private Long hotelId;

    public Long getUserId()  { return userId;  }
    public Long getHotelId() { return hotelId; }

    public void setUserId(Long userId)   { this.userId = userId; }
    public void setHotelId(Long hotelId) { this.hotelId = hotelId; }
}
