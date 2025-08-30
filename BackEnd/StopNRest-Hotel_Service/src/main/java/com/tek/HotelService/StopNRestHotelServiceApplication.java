package com.tek.HotelService;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients(basePackages = "com.tek.HotelService.client")
public class StopNRestHotelServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(StopNRestHotelServiceApplication.class, args);
	}

}
