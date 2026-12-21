package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.exception.ResourceNotFoundException;
import com.baseball.baseball_backend.mlb.entity.Favorite;
import com.baseball.baseball_backend.mlb.repository.FavoriteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final MlbStatsApiService mlbStatsApiService;

    public FavoriteService(FavoriteRepository favoriteRepository, MlbStatsApiService mlbStatsApiService) {
        this.favoriteRepository = favoriteRepository;
        this.mlbStatsApiService = mlbStatsApiService;
    }

    public List<Favorite> getFavorites() {
        return favoriteRepository.findAll();
    }

    public Favorite addFavorite(Integer mlbPlayerId) {
        if (mlbPlayerId == null || mlbPlayerId <= 0) throw new IllegalArgumentException("MLB player ID must be positive");

        if (favoriteRepository.existsByMlbPlayerId(mlbPlayerId)) throw new IllegalArgumentException("Player is already a favorite");

        mlbStatsApiService.getPlayerById(mlbPlayerId);

        return favoriteRepository.save(new Favorite(mlbPlayerId));
    }

    public void removeFavorite(Integer mlbPlayerId) {

        if (mlbPlayerId == null || mlbPlayerId <= 0) throw new IllegalArgumentException("MLB player ID must be positive");

        Favorite favorite = favoriteRepository.findByMlbPlayerId(mlbPlayerId).orElseThrow(() -> new ResourceNotFoundException("Favorite not found for MLB player ID: " + mlbPlayerId));

        favoriteRepository.delete(favorite);
    }

    
}
