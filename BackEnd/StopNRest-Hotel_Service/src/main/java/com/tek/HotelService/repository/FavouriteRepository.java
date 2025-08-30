package com.tek.HotelService.repository;

import com.tek.HotelService.entity.Favourite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavouriteRepository extends JpaRepository<Favourite, Long> {

    Optional<Favourite> findByUserIdAndHotelId(Long userId, Long hotelId);

    List<Favourite> findAllByUserId(Long userId);

    void deleteByUserIdAndHotelId(Long userId, Long hotelId);
}
