package com.tek.HotelService.Controller;

import com.tek.HotelService.client.AuthClient;
import com.tek.HotelService.dto.HotelResponseDTO;
import com.tek.HotelService.entity.Hotel;
import com.tek.HotelService.service.HotelService;
import com.tek.HotelService.service.RoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;


@RestController
@RequestMapping("/hotels")
public class HotelController {

    @Autowired private HotelService hotelService;
    @Autowired private RoomService  roomService;   // (used for optional endpoints)
    @Autowired private AuthClient   authClient;

    
    @PostMapping("/add")
    public ResponseEntity<HotelResponseDTO> addHotel(
            @RequestPart("hotel")        Hotel hotel,
            @RequestPart("hotelImage")   MultipartFile hotelImage,
            @RequestPart("roomImages")   List<MultipartFile> roomImages,
            @RequestPart("proofDocument") MultipartFile proofDocument) throws IOException {

        HotelResponseDTO dto = hotelService
                .saveHotel(hotel, hotelImage, roomImages, proofDocument);
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }

    
    @GetMapping
    public ResponseEntity<List<HotelResponseDTO>> getAllHotels() {
        return ResponseEntity.ok(hotelService.getAllHotels());
    }

    @GetMapping("/search")
    public ResponseEntity<List<HotelResponseDTO>> searchByCity(@RequestParam String city) {
        return ResponseEntity.ok(hotelService.searchHotelsByCity(city));
    }

    @GetMapping("/search/filter")
    public ResponseEntity<List<HotelResponseDTO>> searchByCityAndPrice(
            @RequestParam String city,
            @RequestParam double maxPrice) {
        return ResponseEntity.ok(hotelService.searchHotelsByCityAndPrice(city, maxPrice));
    }

    @GetMapping("/{id}")
    public ResponseEntity<HotelResponseDTO> getHotelById(@PathVariable Long id) {
        return ResponseEntity.ok(hotelService.getHotelById(id));
    }

    @GetMapping("/owner/{ownerId}")
    public ResponseEntity<List<HotelResponseDTO>> getHotelsByOwnerId(
            @PathVariable("ownerId") Long ownerId) {
        return ResponseEntity.ok(hotelService.getHotelsByOwnerId(ownerId));
    }

   
    @PutMapping("/update/{hotelId}")
    public ResponseEntity<HotelResponseDTO> updateHotel(
            @PathVariable Long hotelId,
            @RequestPart("hotel")        Hotel hotel,
            @RequestPart(value = "hotelImage",   required = false) MultipartFile hotelImage,
            @RequestPart(value = "roomImages",   required = false) List<MultipartFile> roomImages,
            @RequestPart(value = "proofDocument",required = false) MultipartFile proofDocument)
            throws IOException {

        HotelResponseDTO dto = hotelService
                .updateHotel(hotelId, hotel, hotelImage, roomImages, proofDocument);
        return ResponseEntity.ok(dto);
    }

    
    @DeleteMapping("/delete/{hotelId}")
    public ResponseEntity<String> deleteHotel(@PathVariable Long hotelId) {
        hotelService.deleteHotel(hotelId);
        return ResponseEntity.ok("Hotel deleted successfully");
    }

    @DeleteMapping("/room/delete/{roomId}")
    public ResponseEntity<String> deleteRoom(@PathVariable Long roomId) {
        hotelService.deleteRoom(roomId);
        return ResponseEntity.ok("Room deleted successfully");
    }
}
