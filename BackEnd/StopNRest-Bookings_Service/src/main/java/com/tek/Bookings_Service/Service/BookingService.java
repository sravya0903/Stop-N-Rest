package com.tek.Bookings_Service.Service;

import com.tek.Bookings_Service.DTO.BookingRequestDTO;
import com.tek.Bookings_Service.Entity.Booking;
import com.tek.Bookings_Service.Repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepo;

    //create
    public Booking createBooking(BookingRequestDTO dto) {

        Booking booking = new Booking();    

        booking.setUserId(dto.getUserId());
        booking.setHotelId(dto.getHotelId());
        booking.setRoomType(dto.getRoomType());
        booking.setRoomsBooked(dto.getRoomsRequested());
        booking.setCheckIn(dto.getCheckIn());
        booking.setCheckOut(dto.getCheckOut());
        int guests = dto.getNumberOfGuests() != null ? dto.getNumberOfGuests() : 1;
        booking.setNumberOfGuests(guests);
        
        booking.setTotalAmount(dto.getTotalAmount());

        booking.setName(dto.getName());
        booking.setEmail(dto.getEmail());
        booking.setMobileNumber(dto.getMobileNumber());

        return bookingRepo.save(booking);
    }

    //update
    public Booking updateBooking(Long id,
                                 BookingRequestDTO dtoForUpdate) {

        Booking existing = bookingRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        
        existing.setCheckIn(dtoForUpdate.getCheckIn());
        existing.setCheckOut(dtoForUpdate.getCheckOut());
        existing.setRoomsBooked(dtoForUpdate.getRoomsRequested());
//        existing.setNumberOfGuests(dtoForUpdate.getNumberOfGuests());
        int guests = dtoForUpdate.getNumberOfGuests() != null ? dtoForUpdate.getNumberOfGuests() : 1;
        existing.setNumberOfGuests(guests);
        existing.setTotalAmount(dtoForUpdate.getTotalAmount());

        return bookingRepo.save(existing);
    }

    //delete
    public void deleteBooking(Long id) {
        if (!bookingRepo.existsById(id)) {
            throw new RuntimeException("Booking not found");
        }
        bookingRepo.deleteById(id);
    }

    
    public List<Booking> getBookingsByUser(Long userId)  {
        return bookingRepo.findByUserId(userId);
    }
    public List<Booking> getBookingsByHotel(Long hotelId){
        return bookingRepo.findByHotelId(hotelId);
    }
    public List<Booking> getAllBookings()                {
        return bookingRepo.findAll();
    }

	
		
 
    public int overlap(Long hotelId, String roomType,
                       LocalDate checkIn, LocalDate checkOut) {
        return bookingRepo.countBookedOverlap(
                hotelId, roomType, checkIn, checkOut);
    }

	
}
