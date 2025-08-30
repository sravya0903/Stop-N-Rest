package com.tek.HotelService.service.impl;

import com.tek.HotelService.dto.HotelResponseDTO;
import com.tek.HotelService.dto.RoomResponseDTO;
import com.tek.HotelService.entity.Hotel;
import com.tek.HotelService.entity.Room;
import com.tek.HotelService.repository.HotelRepository;
import com.tek.HotelService.repository.RoomRepository;
import com.tek.HotelService.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;


@Service
public class HotelServiceImpl implements HotelService {

    @Autowired private HotelRepository hotelRepository;
    @Autowired private RoomRepository  roomRepository;

   
    @Override
    public HotelResponseDTO saveHotel(Hotel hotel,
                                      MultipartFile hotelImage,
                                      List<MultipartFile> roomImages,
                                      MultipartFile proofDocument) throws IOException {

        hotel.setHotelImage(hotelImage.getBytes());
        hotel.setProofDocument(proofDocument.getBytes());      //store BLOB

       
        List<Room> rooms = hotel.getRooms();
        for (int i = 0; i < rooms.size(); i++) {
            Room room = rooms.get(i);
            room.setHotel(hotel);
            if (roomImages != null && i < roomImages.size() && roomImages.get(i) != null) {
                room.setRoomImage(roomImages.get(i).getBytes());
            }
        }

        return mapToResponseDTO(hotelRepository.save(hotel));
    }

    
    @Override public List<HotelResponseDTO> getAllHotels() {  
        return hotelRepository.findAll().stream()
                .map(this::mapToResponseDTO).collect(Collectors.toList());
    }
    @Override public List<HotelResponseDTO> searchHotelsByCity(String city) { 
        return hotelRepository.findByCityIgnoreCase(city).stream()
                .map(this::mapToResponseDTO).collect(Collectors.toList());
    }
    @Override public List<HotelResponseDTO> searchHotelsByCityAndPrice(String c,double p){
        return hotelRepository.findByCityIgnoreCaseAndPriceLessThanEqual(c,p).stream()
                .map(this::mapToResponseDTO).collect(Collectors.toList());
    }
    @Override public HotelResponseDTO getHotelById(Long id){
        return mapToResponseDTO(hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found")));
    }

   
    @Override
    public HotelResponseDTO updateHotel(Long hotelId,
                                        Hotel updated,
                                        MultipartFile hotelImage,
                                        List<MultipartFile> roomImages,
                                        MultipartFile proofDocument) throws IOException {

        Hotel existing = hotelRepository.findById(hotelId)
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        existing.setName(updated.getName());
        existing.setAddress(updated.getAddress());
        existing.setCity(updated.getCity());
        existing.setPrice(updated.getPrice());
        existing.setDescription(updated.getDescription());

        if (hotelImage != null && !hotelImage.isEmpty()) {
            existing.setHotelImage(hotelImage.getBytes());
        }
        if (proofDocument != null && !proofDocument.isEmpty()) {      
            existing.setProofDocument(proofDocument.getBytes());
        }

        
        List<Room> inc = updated.getRooms();
        for (int i = 0; i < inc.size(); i++) {
            Room r = inc.get(i);
            r.setHotel(existing);
            if (roomImages != null && i < roomImages.size() && roomImages.get(i) != null) {
                r.setRoomImage(roomImages.get(i).getBytes());
            }
        }
        existing.getRooms().clear();
        existing.getRooms().addAll(inc);

        return mapToResponseDTO(hotelRepository.save(existing));
    }

   
    @Override public void deleteHotel(Long id){
        hotelRepository.delete(hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found")));
    }
    @Override public void deleteRoom(Long roomId){ roomRepository.deleteById(roomId); }

   
    @Override
    public List<HotelResponseDTO> getHotelsByOwnerId(Long uid){
        return hotelRepository.findByOwnerId(uid).stream()
                .map(this::mapToResponseDTO).collect(Collectors.toList());
    }

    
    private HotelResponseDTO mapToResponseDTO(Hotel h){
        HotelResponseDTO dto = new HotelResponseDTO();
        dto.setId(h.getId());
        dto.setOwnerId(h.getOwnerId());
        dto.setName(h.getName());
        dto.setAddress(h.getAddress());
        dto.setCity(h.getCity());
        dto.setPrice(h.getPrice());
        dto.setDescription(h.getDescription());

        if (h.getHotelImage()!=null){
            dto.setHotelImageBase64(Base64.getEncoder()
                    .encodeToString(h.getHotelImage()));
        }

        List<RoomResponseDTO> roomDTOs = h.getRooms().stream().map(r -> {
            RoomResponseDTO rr = new RoomResponseDTO();
            rr.setId(r.getId());
            rr.setRoomType(r.getRoomType());
            rr.setRoomPrice(r.getRoomPrice());
            rr.setFeatures(r.getFeatures());
            rr.setNumOfRooms(r.getNumOfRooms());                 // ✅
            if (r.getRoomImage()!=null){
                rr.setRoomImageBase64(Base64.getEncoder()
                        .encodeToString(r.getRoomImage()));
            }
            return rr;
        }).collect(Collectors.toList());

        dto.setRooms(roomDTOs);
        return dto;
    }

//	@Override
//	public HotelResponseDTO saveHotel(Hotel hotel, MultipartFile hotelImage, List<MultipartFile> roomImages)
//			throws IOException {
//		// TODO Auto-generated method stub
//		return null;
//	}
//
//	@Override
//	public HotelResponseDTO updateHotel(Long hotelId, Hotel hotel, MultipartFile hotelImage,
//			List<MultipartFile> roomImages) throws IOException {
//		// TODO Auto-generated method stub
//		return null;
//	}
}
