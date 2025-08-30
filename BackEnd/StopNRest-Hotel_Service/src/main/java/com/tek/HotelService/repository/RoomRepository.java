package com.tek.HotelService.repository;

import com.tek.HotelService.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.stream.Stream;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {

    List<Room> findByHotelId(Long hotelId);

	Optional<Room> findByHotelIdAndRoomTypeIgnoreCase(Long hotelId, String roomType);
    
    
}
