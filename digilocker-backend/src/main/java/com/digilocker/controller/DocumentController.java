package com.digilocker.controller;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import com.digilocker.model.Document;
import com.digilocker.model.User;
import com.digilocker.repository.DocumentRepository;
import com.digilocker.repository.UserRepository;

import java.io.ByteArrayInputStream;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/add")
    public ResponseEntity<?> addDocument(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Document docRequest) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        docRequest.setUser(user);
        documentRepository.save(docRequest);
        return ResponseEntity.ok(Map.of("message", docRequest.getDocumentType() + " details saved successfully"));
    }

    @GetMapping("/list")
    public ResponseEntity<?> listDocuments(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        List<Document> documents = documentRepository.findByUserId(user.getId());
        return ResponseEntity.ok(documents);
    }
    
    @GetMapping("/download/{id}")
    public ResponseEntity<InputStreamResource> downloadDocumentText(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        // Fetch logged-in user from DB
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Fetch document by id
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found with id " + id));

        // Verify the document belongs to the logged-in user
        if (!doc.getUser().getId().equals(user.getId())) {
            // Return 403 Forbidden if user tries to access others' documents
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        // Prepare document content
        StringBuilder sb = new StringBuilder();
        sb.append("Document Type: ").append(doc.getDocumentType()).append("\n");
        sb.append("Name: ").append(doc.getName()).append("\n");
        sb.append("DOB: ").append(doc.getDob()).append("\n");
        sb.append("Gender: ").append(doc.getGender()).append("\n");

        switch (doc.getDocumentType().toLowerCase()) {
            case "aadhaar":
                sb.append("Aadhaar Number: ").append(doc.getAadhaarNumber()).append("\n");
                break;
            case "pan":
                sb.append("PAN Number: ").append(doc.getPanNumber()).append("\n");
                break;
            case "voter":
                sb.append("Voter ID: ").append(doc.getVoterId()).append("\n");
                break;
            case "bank":
                sb.append("IFSC Code: ").append(doc.getIfscCode()).append("\n");
                sb.append("Account Number: ").append(doc.getAccountNumber()).append("\n");
                sb.append("Account Type: ").append(doc.getAccountType()).append("\n");
                break;
            default:
                // Optional: handle unknown doc type
                break;
        }

        String fileContent = sb.toString();
        ByteArrayInputStream bis = new ByteArrayInputStream(fileContent.getBytes(StandardCharsets.UTF_8));
        InputStreamResource resource = new InputStreamResource(bis);

        String filename = doc.getDocumentType().toLowerCase() + "-" + doc.getId() + ".txt";

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.TEXT_PLAIN)
                .contentLength(fileContent.getBytes(StandardCharsets.UTF_8).length)
                .body(resource);
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<?> getDocumentDetails(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found with id " + id));

        // Ensure user owns the document
        if (!doc.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }

        return ResponseEntity.ok(doc);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateDocument(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody Document updatedDoc) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Document existingDoc = documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found with id " + id));

        if (!existingDoc.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }

        // Update only allowed fields
        existingDoc.setDocumentType(updatedDoc.getDocumentType());
        existingDoc.setName(updatedDoc.getName());
        existingDoc.setDob(updatedDoc.getDob());
        existingDoc.setGender(updatedDoc.getGender());
        existingDoc.setAadhaarNumber(updatedDoc.getAadhaarNumber());
        existingDoc.setPanNumber(updatedDoc.getPanNumber());
        existingDoc.setVoterId(updatedDoc.getVoterId());
        existingDoc.setIfscCode(updatedDoc.getIfscCode());
        existingDoc.setAccountNumber(updatedDoc.getAccountNumber());
        existingDoc.setAccountType(updatedDoc.getAccountType());

        documentRepository.save(existingDoc);

        return ResponseEntity.ok(Map.of("message", "Document updated successfully"));
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteDocument(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found with id " + id));

        if (!doc.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }

        documentRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Document deleted successfully"));
    }
}


