package com.tek.HotelService.service;

import java.util.List;

import com.tek.HotelService.dto.RoomResponseDTO;

public interface RoomService {
	
	 List<RoomResponseDTO> getRoomsByHotelId(Long hotelId);

	boolean isRoomTypeAvailable(Long hotelId, String roomType);
}
