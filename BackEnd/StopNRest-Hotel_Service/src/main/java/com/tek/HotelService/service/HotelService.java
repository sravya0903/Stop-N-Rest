package com.tek.HotelService.service;

import com.tek.HotelService.dto.HotelResponseDTO;
import com.tek.HotelService.entity.Hotel;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface HotelService {

    
    HotelResponseDTO saveHotel(Hotel hotel,
                               MultipartFile hotelImage,
                               List<MultipartFile> roomImages,
                               MultipartFile proofDocument) throws IOException;

    
    List<HotelResponseDTO> getAllHotels();
    List<HotelResponseDTO> searchHotelsByCity(String city);
    List<HotelResponseDTO> searchHotelsByCityAndPrice(String city, double maxPrice);
    List<HotelResponseDTO> getHotelsByOwnerId(Long ownerId);
    HotelResponseDTO      getHotelById(Long hotelId);

    
    HotelResponseDTO updateHotel(Long hotelId,
                                 Hotel hotel,
                                 MultipartFile hotelImage,
                                 List<MultipartFile> roomImages,
                                 MultipartFile proofDocument) throws IOException;

    
    void deleteHotel(Long hotelId);
    void deleteRoom(Long roomId);
}
