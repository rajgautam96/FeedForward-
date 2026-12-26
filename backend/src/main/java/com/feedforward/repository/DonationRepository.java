package com.feedforward.repository;
import com.feedforward.model.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
public interface DonationRepository extends JpaRepository<Donation,String> {
    List<Donation> findAllByOrderByExpiresAtAsc();
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select d from Donation d where d.id = :id")
    Optional<Donation> lockById(@Param("id") String id);
}
