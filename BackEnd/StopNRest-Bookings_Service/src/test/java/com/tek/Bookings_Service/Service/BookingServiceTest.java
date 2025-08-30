package com.tek.Bookings_Service.Service;

import com.tek.Bookings_Service.DTO.BookingRequestDTO;
import com.tek.Bookings_Service.Entity.Booking;
import com.tek.Bookings_Service.Repository.BookingRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class BookingServiceTest {

    @Mock
    private BookingRepository repository;

    @InjectMocks
    private BookingService service;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    /* ---------- helper ---------- */
    private BookingRequestDTO sampleDTO() {
        BookingRequestDTO dto = new BookingRequestDTO();
        dto.setUserId(1L);
        dto.setHotelId(101L);
        dto.setRoomType("Deluxe");
        dto.setCheckIn(LocalDate.now());
        dto.setCheckOut(LocalDate.now().plusDays(1));
        dto.setRoomsRequested(2);
        dto.setNumberOfGuests(4);
        dto.setTotalAmount(3_000.0);
        dto.setName("John Doe");
        dto.setEmail("john@example.com");
        dto.setMobileNumber("1234567890");
        return dto;
    }

    /* ---------- create ---------- */
    @Test
    void createBooking_savesEntity() {
        BookingRequestDTO dto = sampleDTO();
        Booking persisted = new Booking();
        persisted.setBookingId("abc-123");

        when(repository.save(any(Booking.class))).thenReturn(persisted);

        Booking result = service.createBooking(dto);

        assertNotNull(result);
        verify(repository).save(any(Booking.class));
    }

    /* ---------- read ---------- */
    @Test
    void getBookingsByUser_returnsList() {
        when(repository.findByUserId(1L))
                .thenReturn(Arrays.asList(new Booking(), new Booking()));

        List<Booking> result = service.getBookingsByUser(1L);

        assertEquals(2, result.size());
        verify(repository).findByUserId(1L);
    }

    @Test
    void getBookingsByHotel_returnsList() {
        when(repository.findByHotelId(101L))
                .thenReturn(List.of(new Booking()));

        List<Booking> result = service.getBookingsByHotel(101L);

        assertEquals(1, result.size());
        verify(repository).findByHotelId(101L);
    }

    @Test
    void getAllBookings_returnsList() {
        when(repository.findAll())
                .thenReturn(List.of(new Booking(), new Booking()));

        List<Booking> result = service.getAllBookings();

        assertEquals(2, result.size());
        verify(repository).findAll();
    }

    /* ---------- update ---------- */
    @Test
    void updateBooking_updatesFieldsAndSaves() {
        // existing entity in DB
        Booking existing = new Booking();
        existing.setId(1L);
        existing.setTotalAmount(2_000.0);

        // DTO with new values
        BookingRequestDTO updateDto = new BookingRequestDTO();
        LocalDate newCheckIn  = LocalDate.now().plusDays(2);
        LocalDate newCheckOut = LocalDate.now().plusDays(4);
        updateDto.setCheckIn(newCheckIn);
        updateDto.setCheckOut(newCheckOut);
        updateDto.setRoomsRequested(3);
        updateDto.setNumberOfGuests(5);
        updateDto.setTotalAmount(5_000.0);

        when(repository.findById(1L)).thenReturn(Optional.of(existing));
        when(repository.save(existing)).thenReturn(existing);

        Booking result = service.updateBooking(1L, updateDto);

        assertAll(
            () -> assertEquals(newCheckIn,  result.getCheckIn()),
            () -> assertEquals(newCheckOut, result.getCheckOut()),
            () -> assertEquals(3,           result.getRoomsBooked()),
            () -> assertEquals(5,           result.getNumberOfGuests()),
            () -> assertEquals(5_000.0,     result.getTotalAmount())
        );

        verify(repository).save(existing);
    }

    /* ---------- delete ---------- */
    @Test
    void deleteBooking_existingId_deletes() {
        when(repository.existsById(1L)).thenReturn(true);
        doNothing().when(repository).deleteById(1L);

        service.deleteBooking(1L);

        verify(repository).deleteById(1L);
    }

    @Test
    void deleteBooking_nonExistingId_throws() {
        when(repository.existsById(2L)).thenReturn(false);

        RuntimeException ex = assertThrows(
            RuntimeException.class,
            () -> service.deleteBooking(2L)
        );

        assertEquals("Booking not found", ex.getMessage());
    }
}
