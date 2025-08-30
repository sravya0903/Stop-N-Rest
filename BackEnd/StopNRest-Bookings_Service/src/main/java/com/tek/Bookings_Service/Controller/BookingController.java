package com.tek.Bookings_Service.Controller;

import com.tek.Bookings_Service.DTO.BookingRequestDTO;
import com.tek.Bookings_Service.Entity.Booking;
import com.tek.Bookings_Service.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;


@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    

   
    @PostMapping
    public ResponseEntity<Booking> create(@RequestBody BookingRequestDTO dto) {
        Booking saved = bookingService.createBooking(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    
    @PutMapping("/{id}")
    public ResponseEntity<Booking> update(@PathVariable Long id,
                                          @RequestBody BookingRequestDTO dto) {
        Booking updated = bookingService.updateBooking(id, dto);
        return ResponseEntity.ok(updated);
    }

    //cancel
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        bookingService.deleteBooking(id);
        return ResponseEntity.ok("Booking deleted successfully");
    }

    
    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<List<Booking>> byHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(bookingService.getBookingsByHotel(hotelId));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Booking>> byUser(@PathVariable Long userId) {
        return ResponseEntity.ok(bookingService.getBookingsByUser(userId));
    }

    @GetMapping
    public ResponseEntity<List<Booking>> all() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }
    
 
    @GetMapping("/hotel/{hotelId}/count")
    public ResponseEntity<Integer> countOverlap(
            @PathVariable Long hotelId,
            @RequestParam String roomType,
            @RequestParam LocalDate checkIn,
            @RequestParam LocalDate checkOut) {

        int booked = bookingService.overlap(hotelId, roomType, checkIn, checkOut);
        return ResponseEntity.ok(booked);        
    }

}
