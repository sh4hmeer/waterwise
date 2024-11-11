package com.example.cis4900.spring.template.data.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity // This tells Hibernate to make a table out of this class
@Table(name = "stream_water_quality")
public class StreamWaterQuality {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String station;  // Station where the sample was collected
    private String parmDescription;  // Description of the parameter being measured
    private Integer year;  // Year of sample collection
    private BigDecimal result;  // Measured result of the parameter

    // Default constructor
    public StreamWaterQuality() {}

    // Constructor with fields
    public StreamWaterQuality(Integer id, String station, String parmDescription, Integer year, BigDecimal result) {
        this.id = id;
        this.station = station;
        this.parmDescription = parmDescription;
        this.year = year;
        this.result = result;
    }

    // Getters and setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getStation() {
        return station;
    }

    public void setStation(String station) {
        this.station = station;
    }

    public String getParmDescription() {
        return parmDescription;
    }

    public void setParmDescription(String parmDescription) {
        this.parmDescription = parmDescription;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public BigDecimal getResult() {
        return result;
    }

    public void setResult(BigDecimal result) {
        this.result = result;
    }
}
