package com.baseball.baseball_backend.mlb.controller;

import com.baseball.baseball_backend.mlb.entity.Favourite;
import com.baseball.baseball_backend.mlb.service.FavouriteService;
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

@WebMvcTest(FavouriteController.class)
class FavouriteControllerTest {
    
    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private FavouriteService favouriteService;

    @Test
    void getFavouritesReturnsAllFavourites() throws Exception {

        when(favouriteService.getFavourites()).thenReturn(List.of( new Favourite(660271), new Favourite(694973) ));

        mockMvc.perform(get("/api/favourites"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(2))
            .andExpect(jsonPath("$[0].mlbPlayerId").value(660271))
            .andExpect(jsonPath("$[1].mlbPlayerId").value(694973));
    }

    @Test
    void addFavouriteReturnsCreatedWhenSuccessful() throws Exception {

        int mlbPlayerId = 660271;

        when(favouriteService.addFavourite(mlbPlayerId)).thenReturn(new Favourite((mlbPlayerId)));

        mockMvc.perform(post("/api/favourites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.mlbPlayerId").value(mlbPlayerId));

        verify(favouriteService).addFavourite(mlbPlayerId);
    }

    @Test
    void getFavouritesReturnsEmptyListWhenNoFavouritesExists() throws Exception {

        when(favouriteService.getFavourites()).thenReturn(List.of());

        mockMvc.perform(get("/api/favourites"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(0));

        verify(favouriteService).getFavourites();
    }

    @Test
    void addFavouriteReturnsBadRequestWhenIdIsInvalid() throws Exception {

        when(favouriteService.addFavourite(-1)).thenThrow(new IllegalArgumentException("MLB player ID must be positive"));

        mockMvc.perform(post("/api/favourites/-1").accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400))
            .andExpect(jsonPath("$.message").value("MLB player ID must be positive"));

        verify(favouriteService).addFavourite(-1);
    }

    @Test
    void addFavouriteReturnsConflictWhenAlreadyFavourited() throws Exception {

        int mlbPlayerId = 660271;

        when(favouriteService.addFavourite(mlbPlayerId)).thenThrow(new IllegalStateException(("Player is already a favourite")));

        mockMvc.perform(post("/api/favourites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.status").value(409))
            .andExpect(jsonPath("$.message").value("Player is already a favourite"));

        verify(favouriteService).addFavourite(mlbPlayerId);
    }

    @Test
    void removeFavouriteReturnsNoContentWhenSuccessful() throws Exception {

        int mlbPlayerId = 660271;

        mockMvc.perform(delete("/api/favourites/{mlbPlayerId}", mlbPlayerId))
            .andExpect(status().isNoContent())
            .andExpect(content().string(""));

        verify(favouriteService).removeFavourite(mlbPlayerId);
    }

    @Test
    void removeFavouriteReturnsNotFoundWhenFavouriteDoesNotExist() throws Exception {

        int mlbPlayerId = 999999;

        doThrow(new ResourceNotFoundException("Favourite not found for MLB player ID: " + mlbPlayerId)).when(favouriteService).removeFavourite(mlbPlayerId);

        mockMvc.perform(delete("/api/favourites/{mlbPlayerId}", mlbPlayerId).accept(MediaType.APPLICATION_JSON))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.status").value(404))
            .andExpect(jsonPath("$.message").value("Favourite not found for MLB player ID: " + mlbPlayerId));

        verify(favouriteService).removeFavourite(mlbPlayerId);
    }
}
