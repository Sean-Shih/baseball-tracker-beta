package com.baseball.baseball_backend.mlb.repository;

import com.baseball.baseball_backend.mlb.entity.Favourite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FavouriteRepository extends JpaRepository<Favourite, Long> {

    Optional<Favourite> findByMlbPlayerId(Integer mlbPlayerId);

    boolean existsByMlbPlayerId(Integer mlbPlayerId);

    void deleteByMlbPlayerId(Integer mlbPlayerId);
    
}
