package com.tek.APIGateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class StopNRestApiGatewayApplication {

	public static void main(String[] args) {
		SpringApplication.run(StopNRestApiGatewayApplication.class, args);
	}

}
