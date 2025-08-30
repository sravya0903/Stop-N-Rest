package com.tek.HotelService.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "favourites",
    uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "hotel_id"})
)
public class Favourite {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "hotel_id", nullable = false)
    private Long hotelId;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    /* constructors */
    public Favourite() {}
    public Favourite(Long userId, Long hotelId) {
        this.userId = userId;
        this.hotelId = hotelId;
    }

    /* getters / setters */
    public Long getId()               { return id; }
    public Long getUserId()           { return userId; }
    public Long getHotelId()          { return hotelId; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setUserId(Long userId)     { this.userId = userId; }
    public void setHotelId(Long hotelId)   { this.hotelId = hotelId; }
}
