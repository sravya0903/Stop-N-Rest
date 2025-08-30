package com.tek.HotelService.repository;

import com.tek.HotelService.entity.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {

    //search hotels by city (case-insensitive)
    List<Hotel> findByCityIgnoreCase(String city);

    //search hotels by city and price
    List<Hotel> findByCityIgnoreCaseAndPriceLessThanEqual(String city, double price);

	List<Hotel> findByOwnerId(Long userId);
    
//    List<Hotel> findByUserId(Long userId);

}
