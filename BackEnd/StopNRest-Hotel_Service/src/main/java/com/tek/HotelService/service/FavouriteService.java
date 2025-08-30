
package com.tek.HotelService.service;

import java.util.List;

public interface FavouriteService {

    /** Add a hotel to the user’s favourites (no-op if already saved) */
    void add(Long userId, Long hotelId);

    /** Remove a hotel from the user’s favourites */
    void remove(Long userId, Long hotelId);

    /** Return the list of hotel-IDs the user has favourited */
    List<Long> listHotelIds(Long userId);
}
