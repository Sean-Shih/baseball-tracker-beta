package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.exception.ResourceNotFoundException;
import com.baseball.baseball_backend.mlb.entity.Favorite;
import com.baseball.baseball_backend.mlb.repository.FavoriteRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;


@ExtendWith(MockitoExtension.class)
public class FavoriteServiceTest {
    
    @Mock
    private FavoriteRepository favoriteRepository;

    @Mock
    private MlbStatsApiService mlbStatsApiService;

    @InjectMocks
    private FavoriteService favoriteService;

    @Test
    void getFavoritesReturnsAllFavorites() {
        // Arrange
        List<Favorite> favorites = List.of(new Favorite(660271), new Favorite(694973));

        when(favoriteRepository.findAll()).thenReturn(favorites);

        // Act
        List<Favorite> result = favoriteService.getFavorites();

        // Assert
        assertEquals(2, result.size());
        assertEquals(660271, result.get(0).getMlbPlayerId());
        assertEquals(694973, result.get(1).getMlbPlayerId());

        verify(favoriteRepository).findAll();
    }

    @Test
    void addFavoriteSavesFavoriteWhenPlayerExists() {

        int mlbPlayerId = 660271;

        Favorite favorite = new Favorite(mlbPlayerId);

        when(favoriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(false);

        when(favoriteRepository.save(any(Favorite.class))).thenReturn(favorite);

        Favorite result = favoriteService.addFavorite(mlbPlayerId);

        assertEquals(mlbPlayerId, result.getMlbPlayerId());

        verify(mlbStatsApiService).getPlayerById(mlbPlayerId);
        verify(favoriteRepository).save(any(Favorite.class));
    }

    @Test
    void addFavoriteThrowsExceptionWhenIdIsInvalid() {

        assertThrows(IllegalArgumentException.class, () -> favoriteService.addFavorite(-1));

        verifyNoInteractions(favoriteRepository);        
        verifyNoInteractions(mlbStatsApiService);
    }

    @Test
    void addFavoriteThrowsExceptionWhenPlayerIsAlreadyFavorited() {

        int mlbPlayerId = 660271;

        when(favoriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> favoriteService.addFavorite(mlbPlayerId));

        verify(favoriteRepository, never()).save(any(Favorite.class));
        verifyNoInteractions(mlbStatsApiService);
    }

    @Test
    void addFavoriteThrowsExceptionWhenPlayerDoesNotExist() {
        
        int mlbPlayerId = 999999;

        when(favoriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(false);

        when(mlbStatsApiService.getPlayerById(mlbPlayerId)).thenThrow(new IllegalArgumentException("Player not found"));

        assertThrows(IllegalArgumentException.class, () -> favoriteService.addFavorite(mlbPlayerId));

        verify(mlbStatsApiService).getPlayerById(mlbPlayerId);
        verify(favoriteRepository, never()).save(any(Favorite.class));
    }

    @Test
    void removeFavoriteDeletsFavoriteWhenFound() {

        int mlbPlayerId = 660271;
        Favorite favorite = new Favorite(mlbPlayerId);

        when(favoriteRepository.findByMlbPlayerId(mlbPlayerId)).thenReturn(java.util.Optional.of(favorite));

        favoriteService.removeFavorite(mlbPlayerId);

        verify(favoriteRepository).findByMlbPlayerId(mlbPlayerId);
        verify(favoriteRepository).delete(favorite);
    }

    @Test
    void removeFavoriteThrowsExceptionWhenFavoriteDoesNotExist() {
        // Arrange
        int mlbPlayerId = 999999;

        when(favoriteRepository.findByMlbPlayerId(mlbPlayerId))
                .thenReturn(java.util.Optional.empty());

        // Act and Assert
        assertThrows(
                ResourceNotFoundException.class,
                () -> favoriteService.removeFavorite(mlbPlayerId)
        );

        verify(favoriteRepository, never()).delete(any(Favorite.class));
    }
}

