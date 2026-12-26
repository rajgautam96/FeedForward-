package com.feedforward.repository;

import com.feedforward.model.AuthSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SessionRepository extends JpaRepository<AuthSession, String> {}
