package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.exception.ResourceNotFoundException;
import com.baseball.baseball_backend.mlb.entity.Favourite;
import com.baseball.baseball_backend.mlb.repository.FavouriteRepository;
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
public class FavouriteServiceTest {
    
    @Mock
    private FavouriteRepository favouriteRepository;

    @Mock
    private MlbStatsApiService mlbStatsApiService;

    @InjectMocks
    private FavouriteService favouriteService;

    @Test
    void getFavouritesReturnsAllFavourites() {
        // Arrange
        List<Favourite> favourites = List.of(new Favourite(660271), new Favourite(694973));

        when(favouriteRepository.findAll()).thenReturn(favourites);

        // Act
        List<Favourite> result = favouriteService.getFavourites();

        // Assert
        assertEquals(2, result.size());
        assertEquals(660271, result.get(0).getMlbPlayerId());
        assertEquals(694973, result.get(1).getMlbPlayerId());

        verify(favouriteRepository).findAll();
    }

    @Test
    void addFavouriteSavesFavouriteWhenPlayerExists() {

        int mlbPlayerId = 660271;

        Favourite favourite = new Favourite(mlbPlayerId);

        when(favouriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(false);

        when(favouriteRepository.save(any(Favourite.class))).thenReturn(favourite);

        Favourite result = favouriteService.addFavourite(mlbPlayerId);

        assertEquals(mlbPlayerId, result.getMlbPlayerId());

        verify(mlbStatsApiService).getPlayerById(mlbPlayerId);
        verify(favouriteRepository).save(any(Favourite.class));
    }

    @Test
    void addFavouriteThrowsExceptionWhenIdIsInvalid() {

        assertThrows(IllegalArgumentException.class, () -> favouriteService.addFavourite(-1));

        verifyNoInteractions(favouriteRepository);        
        verifyNoInteractions(mlbStatsApiService);
    }

    @Test
    void addFavouriteThrowsExceptionWhenPlayerIsAlreadyFavourited() {

        int mlbPlayerId = 660271;

        when(favouriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(true);

        assertThrows(IllegalArgumentException.class, () -> favouriteService.addFavourite(mlbPlayerId));

        verify(favouriteRepository, never()).save(any(Favourite.class));
        verifyNoInteractions(mlbStatsApiService);
    }

    @Test
    void addFavouriteThrowsExceptionWhenPlayerDoesNotExist() {
        
        int mlbPlayerId = 999999;

        when(favouriteRepository.existsByMlbPlayerId(mlbPlayerId)).thenReturn(false);

        when(mlbStatsApiService.getPlayerById(mlbPlayerId)).thenThrow(new IllegalArgumentException("Player not found"));

        assertThrows(IllegalArgumentException.class, () -> favouriteService.addFavourite(mlbPlayerId));

        verify(mlbStatsApiService).getPlayerById(mlbPlayerId);
        verify(favouriteRepository, never()).save(any(Favourite.class));
    }

    @Test
    void removeFavouriteDeletsFavouriteWhenFound() {

        int mlbPlayerId = 660271;
        Favourite favourite = new Favourite(mlbPlayerId);

        when(favouriteRepository.findByMlbPlayerId(mlbPlayerId)).thenReturn(java.util.Optional.of(favourite));

        favouriteService.removeFavourite(mlbPlayerId);

        verify(favouriteRepository).findByMlbPlayerId(mlbPlayerId);
        verify(favouriteRepository).delete(favourite);
    }

    @Test
    void removeFavouriteThrowsExceptionWhenFavouriteDoesNotExist() {
        // Arrange
        int mlbPlayerId = 999999;

        when(favouriteRepository.findByMlbPlayerId(mlbPlayerId))
                .thenReturn(java.util.Optional.empty());

        // Act and Assert
        assertThrows(
                ResourceNotFoundException.class,
                () -> favouriteService.removeFavourite(mlbPlayerId)
        );

        verify(favouriteRepository, never()).delete(any(Favourite.class));
    }
}

