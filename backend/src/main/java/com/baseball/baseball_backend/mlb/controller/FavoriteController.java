package com.baseball.baseball_backend.mlb.controller;

import com.baseball.baseball_backend.mlb.entity.Favorite;
import com.baseball.baseball_backend.mlb.service.FavoriteService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @GetMapping
    public List<Favorite> getFavorites() {
        return favoriteService.getFavorites();
    }

    @PostMapping("/{mlbPlayerId}")
    @ResponseStatus(HttpStatus.CREATED)
    public Favorite addFavorite(@PathVariable Integer mlbPlayerId) {
        return favoriteService.addFavorite(mlbPlayerId);
    }

    @DeleteMapping("/{mlbPlayerId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFavorite(@PathVariable Integer mlbPlayerId) {
        favoriteService.removeFavorite(mlbPlayerId);
    }
    
}
