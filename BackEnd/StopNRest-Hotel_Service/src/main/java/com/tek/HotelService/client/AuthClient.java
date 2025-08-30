package com.tek.HotelService.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;

import com.tek.HotelService.config.FeignConfig;
import com.tek.HotelService.dto.TokenRequestDTO;



@FeignClient(name = "auth-service", url = "http://localhost:8081")
public interface AuthClient {

    @PostMapping("/auth/validate")
    ResponseEntity<String> validateToken(@RequestBody TokenRequestDTO tokenRequest);



	    @GetMapping("/auth/user-id")
	    Long getUserIdByEmail(@RequestParam("email") String email);
	}


