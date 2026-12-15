
package com.baseball.baseball_backend.mlb.service;

import com.baseball.baseball_backend.mlb.dto.MlbPlayerResponse;
import com.baseball.baseball_backend.mlb.dto.MlbPlayerStatsResponse;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestClient;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.*;
import static org.springframework.test.web.client.response.MockRestResponseCreators.*;

class MlbStatsApiServiceTest {

    private MlbStatsApiService mlbStatsApiService;
    private MockRestServiceServer mockServer;

    @BeforeEach
    void setUp() {
        RestClient.Builder builder = RestClient.builder()
                .baseUrl("http://localhost/api/v1");

        mockServer = MockRestServiceServer.bindTo(builder).build();

        mlbStatsApiService = new MlbStatsApiService(builder.build());
    }

    @Test
    void getPlayerByIdReturnsPlayerWhenFound() {

        String response = """
                {
                    "people": [
                        {
                            "id": 660271,
                            "fullName": "Shohei Ohtani",
                            "primaryPosition": {
                                "name": "Designated Hitter"
                            }
                        }
                    ]
                }
                """;

        mockServer.expect(requestTo(
                        "http://localhost/api/v1/people/660271"))
                .andExpect(method(HttpMethod.GET))
                .andRespond(withSuccess(
                        response,
                        MediaType.APPLICATION_JSON
                ));

        MlbPlayerResponse player = mlbStatsApiService.getPlayerById(660271);

        assertEquals(660271, player.id());
        assertEquals("Shohei Ohtani", player.fullName());

        mockServer.verify();
    }

    @Test
    void getPlayerByIdThrowsExceptionWhenIdIsInvalid() {

        assertThrows(
                IllegalArgumentException.class,
                () -> mlbStatsApiService.getPlayerById(-1)
        );

        mockServer.verify();
    }

    @Test
    void getPlayerByIdThrowsExceptionWhenPlayerIsNotFound() {

        String response = """
                {
                    "people": []
                }
                """;

        mockServer.expect(requestTo(
                        "http://localhost/api/v1/people/999999"))
                .andRespond(withSuccess(
                        response,
                        MediaType.APPLICATION_JSON
                ));

        assertThrows(
                IllegalArgumentException.class,
                () -> mlbStatsApiService.getPlayerById(999999)
        );

        mockServer.verify();
    }


    @Test
    void getPlayerStatsReturnsStatsWhenFound() {

        String response = """
                {
                    "stats": [
                        {
                            "type": {
                                "displayName": "season"
                            },
                            "group": {
                                "displayName": "hitting"
                            },
                            "splits": [
                                {
                                    "stat": {
                                        "gamesPlayed": 158,
                                        "avg": ".282",
                                        "obp": ".392",
                                        "slg": ".622",
                                        "ops": "1.014",
                                        "homeRuns": 55,
                                        "rbi": 102,
                                        "hits": 172
                                    }
                                }
                            ]
                        }
                    ]
                }
                """;

        mockServer.expect(requestTo(
                        "http://localhost/api/v1/people/660271/stats?stats=season&season=2026&group=hitting"))
                .andExpect(method(HttpMethod.GET))
                .andRespond(withSuccess(
                        response,
                        MediaType.APPLICATION_JSON
                ));

        MlbPlayerStatsResponse stats =
                mlbStatsApiService.getPlayerStats(660271);

        assertNotNull(stats);
        assertEquals(158, stats.gamesPlayed());
        assertEquals(55, stats.homeRuns());
        assertEquals(102, stats.rbi());

        mockServer.verify();
    }


    @Test
    void getPlayerStatsThrowsExceptionWhenIdIsInvalid() {

        assertThrows(
                IllegalArgumentException.class,
                () -> mlbStatsApiService.getPlayerStats(-1)
        );

        mockServer.verify();
    }

    @Test
    void getPlayerStatsReturnsNullWhenNoStatsAreAvailable() {

        String response = """
                {
                    "stats": [
                        {
                            "splits": []
                        }
                    ]
                }
                """;

        mockServer.expect(requestTo(
                        "http://localhost/api/v1/people/660271/stats?stats=season&season=2026&group=hitting"))
                .andRespond(withSuccess(
                        response,
                        MediaType.APPLICATION_JSON
                ));

        MlbPlayerStatsResponse stats =
                mlbStatsApiService.getPlayerStats(660271);

        assertNull(stats);

        mockServer.verify();
    }

}
