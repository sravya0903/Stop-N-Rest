package com.tek.HotelService.Controller;

import com.tek.HotelService.dto.FavouriteRequest;
import com.tek.HotelService.service.FavouriteService;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/favourites")
public class FavouriteController {

    private final FavouriteService service;

    public FavouriteController(FavouriteService service) {
        this.service = service;
    }

    
//    @PostMapping
//    public ResponseEntity<Void> add(@RequestBody FavouriteRequest req) {
//        service.add(req.getUserId(), req.getHotelId());
//        return ResponseEntity.status(HttpStatus.CREATED).build();
//    }
    @PostMapping
    public ResponseEntity<Void> add(@RequestBody FavouriteRequest req) {
        System.out.println("REQ = " + req.getUserId() + " / " + req.getHotelId());
        service.add(req.getUserId(), req.getHotelId());
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    
    @DeleteMapping
    public ResponseEntity<Void> remove(@RequestBody FavouriteRequest req) {
        service.remove(req.getUserId(), req.getHotelId());
        return ResponseEntity.noContent().build();
    }

    
    @GetMapping("/{userId}")
    public List<Long> list(@PathVariable Long userId) {
        return service.listHotelIds(userId);
    }
}
