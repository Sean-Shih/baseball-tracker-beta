package com.baseball.baseball_backend.mlb.controller;

import com.baseball.baseball_backend.mlb.entity.Favourite;
import com.baseball.baseball_backend.mlb.service.FavouriteService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favourites")
public class FavouriteController {

    private final FavouriteService favouriteService;

    public FavouriteController(FavouriteService favouriteService) {
        this.favouriteService = favouriteService;
    }

    @GetMapping
    public List<Favourite> getFavourites() {
        return favouriteService.getFavourites();
    }

    @PostMapping("/{mlbPlayerId}")
    @ResponseStatus(HttpStatus.CREATED)
    public Favourite addFavourite(@PathVariable Integer mlbPlayerId) {
        return favouriteService.addFavourite(mlbPlayerId);
    }

    @DeleteMapping("/{mlbPlayerId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void removeFavourite(@PathVariable Integer mlbPlayerId) {
        favouriteService.removeFavourite(mlbPlayerId);
    }
    
}
