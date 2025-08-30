package com.tek.Bookings_Service.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.tek.Bookings_Service.Entity.Booking;

import java.time.LocalDate;
import java.util.List;

 
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByHotelId(Long hotelId);
    
    int countByHotelIdAndRoomTypeAndCheckInLessThanAndCheckOutGreaterThan(
            Long hotelId,
            String roomType,
            LocalDate toDate,     // checkIn < toDate
            LocalDate fromDate);
    
 
    @Query("""
           SELECT COALESCE(SUM(b.roomsBooked), 0)
           FROM   Booking b
           WHERE  b.hotelId   = :hotelId
             AND  b.roomType  = :roomType
             AND  b.checkIn   < :toDate     
             AND  b.checkOut  > :fromDate
    """)
    int countBookedOverlap(Long hotelId, String roomType,
                           LocalDate fromDate, LocalDate toDate);

 
}
