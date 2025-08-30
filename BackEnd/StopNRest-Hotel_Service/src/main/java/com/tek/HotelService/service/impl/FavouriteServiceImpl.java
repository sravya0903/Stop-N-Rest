
package com.tek.HotelService.service.impl;

import com.tek.HotelService.entity.Favourite;
import com.tek.HotelService.repository.FavouriteRepository;
import com.tek.HotelService.service.FavouriteService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class FavouriteServiceImpl implements FavouriteService {

    private final FavouriteRepository repo;

    public FavouriteServiceImpl(FavouriteRepository repo) {
        this.repo = repo;
    }

    @Override
    public void add(Long userId, Long hotelId) {
        repo.findByUserIdAndHotelId(userId, hotelId)
            .orElseGet(() -> repo.save(new Favourite(userId, hotelId)));
    }

    @Override
    public void remove(Long userId, Long hotelId) {
        repo.deleteByUserIdAndHotelId(userId, hotelId);
    }

    @Override
    public List<Long> listHotelIds(Long userId) {
        return repo.findAllByUserId(userId)
                   .stream()
                   .map(Favourite::getHotelId)
                   .toList();
    }
}
