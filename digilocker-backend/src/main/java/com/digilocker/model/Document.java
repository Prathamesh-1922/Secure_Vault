package com.digilocker.model;

import lombok.*;

import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
@Getter 
@Setter 
@NoArgsConstructor 
@AllArgsConstructor
public class Document {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String documentType; // Aadhaar, PAN, Voter, Bank

    // Common fields
    private String name;
    private String dob;
    private String gender;

    // Aadhaar-specific
    private String aadhaarNumber;

    // PAN-specific
    private String panNumber;

    // Voter-specific
    private String voterId;
    
    // Bank-specific
    private String ifscCode;
    private String accountNumber;
    private String accountType;
    
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}


