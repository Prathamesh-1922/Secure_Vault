package com.digilocker.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.digilocker.model.User;
import com.digilocker.payload.LoginRequest;
import com.digilocker.payload.OtpRequest;
import com.digilocker.payload.RegisterRequest;
import com.digilocker.repository.UserRepository;
import com.digilocker.security.JwtUtil;
import com.digilocker.service.EmailService;
import com.digilocker.service.OtpService;
import com.digilocker.service.UserDetailsServiceImpl;

import javax.validation.Valid;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  @Autowired
  private AuthenticationManager authenticationManager;

  @Autowired
  private UserRepository userRepository;

  @Autowired
  private PasswordEncoder passwordEncoder;

  @Autowired
  private JwtUtil jwtUtil;

  @Autowired
  private OtpService otpService;

  @Autowired
  private EmailService emailService;

  @PostMapping("/register")
  public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest request) {
      // Check if user already exists
      if (userRepository.findByEmail(request.getEmail()).isPresent()) {
          throw new RuntimeException("Email already registered");
      }

      // Create and save new user
      User user = new User();
      user.setEmail(request.getEmail());
      user.setPassword(passwordEncoder.encode(request.getPassword()));
      user.setEnabled(true); 
      user.setRoles(Set.of("USER"));
      userRepository.save(user);

      return ResponseEntity.ok(Map.of("message", "User registered successfully"));
  }

  @PostMapping("/login")
  public ResponseEntity<?> loginUser(@Valid @RequestBody LoginRequest request) {
      Authentication authentication = authenticationManager.authenticate(
          new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
      );

      SecurityContextHolder.getContext().setAuthentication(authentication);

      org.springframework.security.core.userdetails.UserDetails userDetails =
          (org.springframework.security.core.userdetails.UserDetails) authentication.getPrincipal();
      String email = userDetails.getUsername();

      // Generate OTP and send email
      String otp = otpService.generateOtp(email);
      emailService.sendOtpEmail(email, otp);

      return ResponseEntity.ok(Map.of("message", "OTP sent to your email. Please verify to proceed."));
  }
    
  @PostMapping("/verify-otp")
  public ResponseEntity<?> verifyOtp(@RequestBody OtpRequest request) {
      String email = request.getEmail().toLowerCase();
      String inputOtp = request.getOtp();

      if (!otpService.validateOtp(email, inputOtp)) {
          return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid or expired OTP");
      }

      String token = jwtUtil.generateToken(email);
      return ResponseEntity.ok(Map.of("token", token));
  }
}

