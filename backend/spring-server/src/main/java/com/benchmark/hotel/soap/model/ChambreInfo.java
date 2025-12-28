package com.benchmark.hotel.soap.model;

import jakarta.xml.bind.annotation.*;
import lombok.Data;
import java.math.BigDecimal;

@XmlAccessorType(XmlAccessType.FIELD)
@XmlType(name = "chambreInfo", propOrder = {"id", "type", "prix", "disponible"})
@Data
public class ChambreInfo {
    protected long id;
    @XmlElement(required = true)
    protected String type;
    @XmlElement(required = true)
    protected BigDecimal prix;
    protected boolean disponible;
}
