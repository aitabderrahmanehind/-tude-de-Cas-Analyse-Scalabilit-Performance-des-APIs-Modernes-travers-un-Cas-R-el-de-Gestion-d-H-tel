package com.benchmark.hotel.service;

import com.benchmark.hotel.model.Reservation;
import java.util.List;
import java.util.Optional;

public interface HotelService {
    Reservation createReservation(Reservation reservation);
    Optional<Reservation> getReservation(Long id);
    Reservation updateReservation(Long id, Reservation reservationDetails);
    void deleteReservation(Long id);
    List<Reservation> getAllReservations();
}
