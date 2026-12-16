package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.exception.ResourceNotFoundException;
import com.baseball.baseball_backend.mlb.entity.Favourite;
import com.baseball.baseball_backend.mlb.repository.FavouriteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FavouriteService {

    private final FavouriteRepository favouriteRepository;
    private final MlbStatsApiService mlbStatsApiService;

    public FavouriteService(FavouriteRepository favouriteRepository, MlbStatsApiService mlbStatsApiService) {
        this.favouriteRepository = favouriteRepository;
        this.mlbStatsApiService = mlbStatsApiService;
    }

    public List<Favourite> getFavourites() {
        return favouriteRepository.findAll();
    }

    public Favourite addFavourite(Integer mlbPlayerId) {
        if (mlbPlayerId == null || mlbPlayerId <= 0) throw new IllegalArgumentException("MLB player ID must be positive");

        if (favouriteRepository.existsByMlbPlayerId(mlbPlayerId)) throw new IllegalArgumentException("Player is already a favourite");

        mlbStatsApiService.getPlayerById(mlbPlayerId);

        return favouriteRepository.save(new Favourite(mlbPlayerId));
    }

    public void removeFavourite(Integer mlbPlayerId) {

        if (mlbPlayerId == null || mlbPlayerId <= 0) throw new IllegalArgumentException("MLB player ID must be positive");

        Favourite favourite = favouriteRepository.findByMlbPlayerId(mlbPlayerId).orElseThrow(() -> new ResourceNotFoundException("Favourite not found for MLB player ID: " + mlbPlayerId));

        favouriteRepository.delete(favourite);
    }

    
}
