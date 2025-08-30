package com.tek.HotelService.service.impl;

import com.tek.HotelService.dto.RoomResponseDTO;
import com.tek.HotelService.entity.Room;
import com.tek.HotelService.repository.RoomRepository;
import com.tek.HotelService.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class RoomServiceImpl implements RoomService {

    @Autowired
    private RoomRepository roomRepository;

    

    @Override
    public List<RoomResponseDTO> getRoomsByHotelId(Long hotelId) {
        return roomRepository.findByHotelId(hotelId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    
    private RoomResponseDTO convertToDTO(Room room) {
        RoomResponseDTO dto = new RoomResponseDTO();
        dto.setId(room.getId());
        dto.setRoomType(room.getRoomType());
        dto.setRoomPrice(room.getRoomPrice());
        dto.setFeatures(room.getFeatures());
        dto.setNumOfRooms(room.getNumOfRooms());          // ✅ NEW field

        if (room.getRoomImage() != null && room.getRoomImage().length > 0) {
            dto.setRoomImageBase64(
                    Base64.getEncoder().encodeToString(room.getRoomImage()));
        }
        return dto;
    }

    
    public boolean isRoomTypeAvailable(Long hotelId, String roomType) {
        return roomRepository
                .findByHotelIdAndRoomTypeIgnoreCase(hotelId, roomType)
                .map(r -> r.getNumOfRooms() > 0)
                .orElseThrow(() -> new RuntimeException(
                        "Room type '%s' not found for hotel %d"
                                .formatted(roomType, hotelId)));
    }
}
