package com.digilocker.payload;

import lombok.Data;

import javax.validation.constraints.*;

@Data
public class RegisterRequest {
  @Email
  @NotBlank
  private String email;

  @NotBlank
  @Size(min = 6, max = 20)
  private String password;
}

