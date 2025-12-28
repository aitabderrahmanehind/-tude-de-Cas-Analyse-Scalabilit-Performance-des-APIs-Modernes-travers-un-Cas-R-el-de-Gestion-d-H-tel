package com.benchmark.hotel.soap.model;

import jakarta.xml.bind.annotation.*;
import lombok.Data;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "", propOrder = {"client", "chambreType", "dateDebut", "dateFin", "preferences"})
@XmlRootElement(name = "createReservationRequest", namespace = "http://benchmark.com/hotel/soap")
@Data
public class CreateReservationRequest {
    @XmlElement(namespace = "http://benchmark.com/hotel/soap", required = true)
    protected ClientInfo client;
    @XmlElement(namespace = "http://benchmark.com/hotel/soap", required = true)
    protected String chambreType;
    @XmlElement(namespace = "http://benchmark.com/hotel/soap", required = true)
    protected String dateDebut;
    @XmlElement(namespace = "http://benchmark.com/hotel/soap", required = true)
    protected String dateFin;
    @XmlElement(namespace = "http://benchmark.com/hotel/soap", required = true)
    protected String preferences;
}
