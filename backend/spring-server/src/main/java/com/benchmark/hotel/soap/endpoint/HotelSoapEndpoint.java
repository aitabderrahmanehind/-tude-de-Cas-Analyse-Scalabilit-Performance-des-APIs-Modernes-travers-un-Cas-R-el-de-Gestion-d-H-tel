package com.benchmark.hotel.soap.endpoint;

import com.benchmark.hotel.model.Chambre;
import com.benchmark.hotel.model.Client;
import com.benchmark.hotel.model.Reservation;
import com.benchmark.hotel.service.HotelService;
import com.benchmark.hotel.soap.model.*;
import org.springframework.ws.server.endpoint.annotation.Endpoint;
import org.springframework.ws.server.endpoint.annotation.PayloadRoot;
import org.springframework.ws.server.endpoint.annotation.RequestPayload;
import org.springframework.ws.server.endpoint.annotation.ResponsePayload;

import java.math.BigDecimal;
import java.time.LocalDate;

@Endpoint
public class HotelSoapEndpoint {

    private static final String NAMESPACE_URI = "http://benchmark.com/hotel/soap";

    private final HotelService hotelService;

    public HotelSoapEndpoint(HotelService hotelService) {
        this.hotelService = hotelService;
    }

    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "getReservationRequest")
    @ResponsePayload
    public GetReservationResponse getReservation(@RequestPayload GetReservationRequest request) {
        GetReservationResponse response = new GetReservationResponse();
        Reservation reservation = hotelService.getReservation(request.getId()).orElse(null);
        if (reservation != null) {
            response.setReservation(mapToSoap(reservation));
        }
        return response;
    }

    @PayloadRoot(namespace = NAMESPACE_URI, localPart = "createReservationRequest")
    @ResponsePayload
    public CreateReservationResponse createReservation(@RequestPayload CreateReservationRequest request) {
        CreateReservationResponse response = new CreateReservationResponse();
        
        Reservation domainReservation = new Reservation();
        Client client = new Client();
        ClientInfo soapClient = request.getClient();
        client.setNom(soapClient.getNom());
        client.setPrenom(soapClient.getPrenom());
        client.setEmail(soapClient.getEmail());
        client.setTelephone(soapClient.getTelephone());
        domainReservation.setClient(client);

        Chambre chambre = new Chambre();
        chambre.setType(request.getChambreType());
        // Dummy values as logic handles finding room
        chambre.setPrix(BigDecimal.ZERO); 
        chambre.setDisponible(true);
        domainReservation.setChambre(chambre);

        domainReservation.setDateDebut(LocalDate.parse(request.getDateDebut()));
        domainReservation.setDateFin(LocalDate.parse(request.getDateFin()));
        domainReservation.setPreferences(request.getPreferences());

        Reservation savedReservation = hotelService.createReservation(domainReservation);
        response.setReservation(mapToSoap(savedReservation));
        
        return response;
    }

    private ReservationInfo mapToSoap(Reservation reservation) {
        ReservationInfo info = new ReservationInfo();
        info.setId(reservation.getId());
        info.setDateDebut(reservation.getDateDebut().toString());
        info.setDateFin(reservation.getDateFin().toString());
        info.setPreferences(reservation.getPreferences());

        ClientInfo clientInfo = new ClientInfo();
        clientInfo.setId(reservation.getClient().getId());
        clientInfo.setNom(reservation.getClient().getNom());
        clientInfo.setPrenom(reservation.getClient().getPrenom());
        clientInfo.setEmail(reservation.getClient().getEmail());
        clientInfo.setTelephone(reservation.getClient().getTelephone());
        info.setClient(clientInfo);

        ChambreInfo chambreInfo = new ChambreInfo();
        chambreInfo.setId(reservation.getChambre().getId());
        chambreInfo.setType(reservation.getChambre().getType());
        chambreInfo.setPrix(reservation.getChambre().getPrix());
        chambreInfo.setDisponible(reservation.getChambre().isDisponible());
        info.setChambre(chambreInfo);

        return info;
    }
}
