package com.tek.HotelService.dto;

public class AuthResponse {

    private String token;
    private String email;
    private String name;
    private String mobileNo;
    private String role;

    public AuthResponse() {}

    public AuthResponse(String token, String email, String name, String mobileNo, String role) {
        this.token = token;
        this.email = email;
        this.name = name;
        this.mobileNo = mobileNo;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getMobileNo() {
        return mobileNo;
    }

    public void setMobileNo(String mobileNo) {
        this.mobileNo = mobileNo;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
