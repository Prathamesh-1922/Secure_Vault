package com.digilocker.payload;

import lombok.Data;

@Data
public class OtpRequest {
  private String email;
  private String otp;
}

