package com.tek.AuthService.dto;

public class AuthResponse {

    private String token;
    private Long id;              
    private String email;
    private String name;
    private String mobileNo;
    private String role;

   
    public AuthResponse(String token, Long id, String email, String name, String mobileNo, String role) {
        this.token = token;
        this.id = id;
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

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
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

