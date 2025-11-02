package com.digilocker.service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.digilocker.model.User;
import com.digilocker.repository.UserRepository;

@Service
public class OtpService {

    @Autowired
    private UserRepository userRepository;

    public String generateOtp(String email) {
        String otp = String.valueOf(new Random().nextInt(900000) + 100000);
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        user.setOtp(otp);
        user.setOtpExpiry(LocalDateTime.now().plusMinutes(5));
        userRepository.save(user);
        System.out.println("OTP Saved for user " + email + ": " + otp);
        return otp;
    }
    
    public boolean validateOtp(String email, String otp) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) return false;

        User user = userOpt.get();
        if (user.getOtp() == null || user.getOtpExpiry() == null) return false;

        if (user.getOtpExpiry().isBefore(LocalDateTime.now())) return false;

        if (!user.getOtp().equals(otp)) return false;

        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepository.save(user);

        return true;
    }
}

