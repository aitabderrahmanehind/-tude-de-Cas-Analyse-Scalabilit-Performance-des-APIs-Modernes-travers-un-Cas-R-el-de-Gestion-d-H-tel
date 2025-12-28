package com.benchmark.hotel.soap.model;

import jakarta.xml.bind.annotation.*;
import lombok.Data;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "reservationInfo", propOrder = {"id", "client", "chambre", "dateDebut", "dateFin", "preferences"})
@Data
public class ReservationInfo {
    protected long id;
    @XmlElement(required = true)
    protected ClientInfo client;
    @XmlElement(required = true)
    protected ChambreInfo chambre;
    @XmlElement(required = true)
    protected String dateDebut;
    @XmlElement(required = true)
    protected String dateFin;
    @XmlElement(required = true)
    protected String preferences;
}
