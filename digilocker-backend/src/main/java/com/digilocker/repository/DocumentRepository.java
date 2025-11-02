package com.digilocker.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.digilocker.model.Document;
import com.digilocker.model.User;

public interface DocumentRepository extends JpaRepository<Document, Long> {
	  List<Document> findByUserId(Long userId);
}

