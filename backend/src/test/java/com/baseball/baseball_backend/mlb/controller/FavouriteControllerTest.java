package com.baseball.baseball_backend.mlb.controller;

import com.baseball.baseball_backend.mlb.entity.Favorite;
import com.baseball.baseball_backend.mlb.service.FavoriteService;
import com.baseball.baseball_backend.exception.ResourceNotFoundException;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.autoconfigure.*;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(FavoriteController.class)
class FavoriteControllerTest {
    
    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private FavoriteService favoriteService;

    @Test
    void getFavoritesReturnsAllFavorites() throws Exception {

        when(favoriteService.getFavorites()).thenReturn(List.of( new Favorite(660271), new Favorite(694973) ));

        mockMvc.perform(get("/api/favorites"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(2))
            .andExpect(jsonPath("$[0].mlbPlayerId").value(660271))
            .andExpect(jsonPath("$[1].mlbPlayerId").value(694973));
    }

    @Test
    void addFavoriteReturnsCreatedWhenSuccessful() throws Exception {

        int mlbPlayerId = 660271;

        when(favoriteService.addFavorite(mlbPlayerId)).thenReturn(new Favorite((mlbPlayerId)));

        mockMvc.perform(post("/api/favorites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.mlbPlayerId").value(mlbPlayerId));

        verify(favoriteService).addFavorite(mlbPlayerId);
    }

    @Test
    void getFavoritesReturnsEmptyListWhenNoFavoritesExists() throws Exception {

        when(favoriteService.getFavorites()).thenReturn(List.of());

        mockMvc.perform(get("/api/favorites"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));

        verify(favoriteService).getFavorites();
    }

    @Test
    void addFavoriteReturnsBadRequestWhenIdIsInvalid() throws Exception {

        when(favoriteService.addFavorite(-1)).thenThrow(new IllegalArgumentException("MLB player ID must be positive"));

        mockMvc.perform(post("/api/favorites/-1").accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400))
            .andExpect(jsonPath("$.message").value("MLB player ID must be positive"));

        verify(favoriteService).addFavorite(-1);
    }

    @Test
    void addFavoriteReturnsConflictWhenAlreadyFavorited() throws Exception {

        int mlbPlayerId = 660271;

        when(favoriteService.addFavorite(mlbPlayerId)).thenThrow(new IllegalStateException(("Player is already a favorite")));

        mockMvc.perform(post("/api/favorites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.status").value(409))
            .andExpect(jsonPath("$.message").value("Player is already a favorite"));

        verify(favoriteService).addFavorite(mlbPlayerId);
    }

    @Test
    void removeFavoriteReturnsNoContentWhenSuccessful() throws Exception {

        int mlbPlayerId = 660271;

        mockMvc.perform(delete("/api/favorites/{mlbPlayerId}", mlbPlayerId))
            .andExpect(status().isNoContent())
            .andExpect(content().string(""));

        verify(favoriteService).removeFavorite(mlbPlayerId);
    }

    @Test
    void removeFavoriteReturnsNotFoundWhenFavoriteDoesNotExist() throws Exception {

        int mlbPlayerId = 999999;

        doThrow(new ResourceNotFoundException("Favorite not found for MLB player ID: " + mlbPlayerId)).when(favoriteService).removeFavorite(mlbPlayerId);

        mockMvc.perform(delete("/api/favorites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.status").value(404))
            .andExpect(jsonPath("$.message").value("Favorite not found for MLB player ID: " + mlbPlayerId));

        verify(favoriteService).removeFavorite(mlbPlayerId);
    }
}
