package com.baseball.baseball_backend.mlb.repository;

import com.baseball.baseball_backend.mlb.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    Optional<Favorite> findByMlbPlayerId(Integer mlbPlayerId);

    boolean existsByMlbPlayerId(Integer mlbPlayerId);

    void deleteByMlbPlayerId(Integer mlbPlayerId);
    
}
