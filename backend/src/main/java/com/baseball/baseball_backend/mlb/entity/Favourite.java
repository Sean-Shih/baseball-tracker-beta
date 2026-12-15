package com.baseball.baseball_backend.mlb.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "favourites", uniqueConstraints = { @UniqueConstraint(columnNames = "mlb_player_id") })
public class Favourite {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "mlb_player_id", nullable = false)
    private Integer mlbPlayerId;

    protected Favourite() {}

    public Favourite(Integer mlbPlayerId) {
        this.mlbPlayerId = mlbPlayerId;
    }

    public Long getId() {
        return id;
    }

    public Integer getMlbPlayerId() {
        return mlbPlayerId;
    }
}
