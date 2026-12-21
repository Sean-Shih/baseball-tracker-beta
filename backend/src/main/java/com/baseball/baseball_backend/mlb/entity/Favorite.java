package com.baseball.baseball_backend.mlb.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "favorites", uniqueConstraints = { @UniqueConstraint(columnNames = "mlb_player_id") })
public class Favorite {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "mlb_player_id", nullable = false)
    private Integer mlbPlayerId;

    protected Favorite() {}

    public Favorite(Integer mlbPlayerId) {
        this.mlbPlayerId = mlbPlayerId;
    }

    public Long getId() {
        return id;
    }

    public Integer getMlbPlayerId() {
        return mlbPlayerId;
    }
}
