package com.baseball.baseball_backend.mlb.dto;

import java.util.List;

public record MlbPeopleResponse(List<MlbPlayerResponse> people) {
}