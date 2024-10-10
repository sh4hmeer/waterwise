package com.example.cis4900.spring.template.data.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
// import java.time.LocalDate;
import java.time.YearMonth;

@Entity // This tells Hibernate to make a table out of this class
@Table(name = "industrial_wastewater")
public class IndustrialWastewater {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String sector;  // Industrial sector of the facility
    private String worksName;  // Name of the industrial facility
    private String companyCode;  // Unique code for the company
    private String municipality;  // Municipality where the facility is located
    private YearMonth sampleDate;  // Date when the wastewater sample was taken
    private String controlPointName;  // Name of the sampling location within the facility
    private String controlPointId;  // Unique ID for the control point
    private String parameterName;  // Pollutant or substance being measured
    private String parameterReportedAs;  // How the parameter is expressed
    private String frequency;  // Frequency of sample collection
    private String resultStructure;  // Structure or format of the result
    private String componentType;  // Type of component in the wastewater (e.g., dissolved solids)
    private BigDecimal value;  // Measured value of the parameter
    private String unitOfMeasure;  // Unit of measurement for the value
    private String regulation;  // Applicable regulatory standard or limit

    // Default constructor
    public IndustrialWastewater() {}

    // Constructor with fields
    public IndustrialWastewater(Integer id, String sector, String worksName, String companyCode, String municipality,
    YearMonth sampleDate, String controlPointName, String controlPointId, String parameterName,
                                String parameterReportedAs, String frequency, String resultStructure, String componentType,
                                BigDecimal value, String unitOfMeasure, String regulation) {
        this.id = id;
        this.sector = sector;
        this.worksName = worksName;
        this.companyCode = companyCode;
        this.municipality = municipality;
        this.sampleDate = sampleDate;
        this.controlPointName = controlPointName;
        this.controlPointId = controlPointId;
        this.parameterName = parameterName;
        this.parameterReportedAs = parameterReportedAs;
        this.frequency = frequency;
        this.resultStructure = resultStructure;
        this.componentType = componentType;
        this.value = value;
        this.unitOfMeasure = unitOfMeasure;
        this.regulation = regulation;
    }

    // Getters and setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getSector() {
        return sector;
    }

    public void setSector(String sector) {
        this.sector = sector;
    }

    public String getWorksName() {
        return worksName;
    }

    public void setWorksName(String worksName) {
        this.worksName = worksName;
    }

    public String getCompanyCode() {
        return companyCode;
    }

    public void setCompanyCode(String companyCode) {
        this.companyCode = companyCode;
    }

    public String getMunicipality() {
        return municipality;
    }

    public void setMunicipality(String municipality) {
        this.municipality = municipality;
    }

    public YearMonth getSampleDate() {
        return sampleDate;
    }

    public void setSampleDate(YearMonth sampleDate) {
        this.sampleDate = sampleDate;
    }

    public String getControlPointName() {
        return controlPointName;
    }

    public void setControlPointName(String controlPointName) {
        this.controlPointName = controlPointName;
    }

    public String getControlPointId() {
        return controlPointId;
    }

    public void setControlPointId(String controlPointId) {
        this.controlPointId = controlPointId;
    }

    public String getParameterName() {
        return parameterName;
    }

    public void setParameterName(String parameterName) {
        this.parameterName = parameterName;
    }

    public String getParameterReportedAs() {
        return parameterReportedAs;
    }

    public void setParameterReportedAs(String parameterReportedAs) {
        this.parameterReportedAs = parameterReportedAs;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    public String getResultStructure() {
        return resultStructure;
    }

    public void setResultStructure(String resultStructure) {
        this.resultStructure = resultStructure;
    }

    public String getComponentType() {
        return componentType;
    }

    public void setComponentType(String componentType) {
        this.componentType = componentType;
    }

    public BigDecimal getValue() {
        return value;
    }

    public void setValue(BigDecimal value) {
        this.value = value;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getRegulation() {
        return regulation;
    }

    public void setRegulation(String regulation) {
        this.regulation = regulation;
    }
}
