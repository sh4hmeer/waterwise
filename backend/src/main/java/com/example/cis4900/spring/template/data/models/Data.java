package com.example.cis4900.spring.template.data.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity // This tells Hibernate to make a table out of this class
@Table(name = "water_quality")
public class Data {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String lakeName;  // Name of the lake where the sample was taken
    private String stationCode;  // Station code for the sampling point
    private String stationName;  // Specific name or details of the station
    private LocalDate sampleDate;  // Sample date in YYYY-MM-DD format

    private BigDecimal alkalinity;  // Gran Alkalinity (mg/L)
    private BigDecimal calcium;  // Calcium (mg/L)
    private BigDecimal chloride;  // Chloride (mg/L)
    private BigDecimal conductance;  // Specific Conductance (µS/cm at 25°C)
    private BigDecimal dic;  // Dissolved Inorganic Carbon (mg/L)
    private BigDecimal doc;  // Dissolved Organic Carbon (mg/L)
    private BigDecimal iron;  // Iron (µg/L)
    private BigDecimal potassium;  // Potassium (mg/L)
    private BigDecimal magnesium;  // Magnesium (mg/L)
    private BigDecimal sodium;  // Sodium (mg/L)
    private BigDecimal ammoniumAmmonia;  // Ammonium/Ammonia (mg/L)
    private BigDecimal nitrateNitrite;  // Nitrate/Nitrite (µg/L)
    private BigDecimal tkn;  // Total Kjeldahl Nitrogen (mg/L)
    private BigDecimal totalNitrogen;  // Total Nitrogen (mg/L)
    private BigDecimal ph;  // pH level
    private BigDecimal totalPhosphorus;  // Total Phosphorus (µg/L)
    private BigDecimal silicate;  // Silicate (mg/L)
    private BigDecimal sulfate;  // Sulfate (mg/L)

    // Default constructor
    public Data() {}

    // Constructor with fields
    public Data(Integer id, String lakeName, String stationCode, String stationName, LocalDate sampleDate,
                        BigDecimal alkalinity, BigDecimal calcium, BigDecimal chloride, BigDecimal conductance,
                        BigDecimal dic, BigDecimal doc, BigDecimal iron, BigDecimal potassium, BigDecimal magnesium,
                        BigDecimal sodium, BigDecimal ammoniumAmmonia, BigDecimal nitrateNitrite, BigDecimal tkn,
                        BigDecimal totalNitrogen, BigDecimal ph, BigDecimal totalPhosphorus, BigDecimal silicate,
                        BigDecimal sulfate) {
        this.id = id;
        this.lakeName = lakeName;
        this.stationCode = stationCode;
        this.stationName = stationName;
        this.sampleDate = sampleDate;
        this.alkalinity = alkalinity;
        this.calcium = calcium;
        this.chloride = chloride;
        this.conductance = conductance;
        this.dic = dic;
        this.doc = doc;
        this.iron = iron;
        this.potassium = potassium;
        this.magnesium = magnesium;
        this.sodium = sodium;
        this.ammoniumAmmonia = ammoniumAmmonia;
        this.nitrateNitrite = nitrateNitrite;
        this.tkn = tkn;
        this.totalNitrogen = totalNitrogen;
        this.ph = ph;
        this.totalPhosphorus = totalPhosphorus;
        this.silicate = silicate;
        this.sulfate = sulfate;
    }

    // Getters and setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getLakeName() {
        return lakeName;
    }

    public void setLakeName(String lakeName) {
        this.lakeName = lakeName;
    }

    public String getStationCode() {
        return stationCode;
    }

    public void setStationCode(String stationCode) {
        this.stationCode = stationCode;
    }

    public String getStationName() {
        return stationName;
    }

    public void setStationName(String stationName) {
        this.stationName = stationName;
    }

    public LocalDate getSampleDate() {
        return sampleDate;
    }

    public void setSampleDate(LocalDate sampleDate) {
        this.sampleDate = sampleDate;
    }

    public BigDecimal getAlkalinity() {
        return alkalinity;
    }

    public void setAlkalinity(BigDecimal alkalinity) {
        this.alkalinity = alkalinity;
    }

    public BigDecimal getCalcium() {
        return calcium;
    }

    public void setCalcium(BigDecimal calcium) {
        this.calcium = calcium;
    }

    public BigDecimal getChloride() {
        return chloride;
    }

    public void setChloride(BigDecimal chloride) {
        this.chloride = chloride;
    }

    public BigDecimal getConductance() {
        return conductance;
    }

    public void setConductance(BigDecimal conductance) {
        this.conductance = conductance;
    }

    public BigDecimal getDic() {
        return dic;
    }

    public void setDic(BigDecimal dic) {
        this.dic = dic;
    }

    public BigDecimal getDoc() {
        return doc;
    }

    public void setDoc(BigDecimal doc) {
        this.doc = doc;
    }

    public BigDecimal getIron() {
        return iron;
    }

    public void setIron(BigDecimal iron) {
        this.iron = iron;
    }

    public BigDecimal getPotassium() {
        return potassium;
    }

    public void setPotassium(BigDecimal potassium) {
        this.potassium = potassium;
    }

    public BigDecimal getMagnesium() {
        return magnesium;
    }

    public void setMagnesium(BigDecimal magnesium) {
        this.magnesium = magnesium;
    }

    public BigDecimal getSodium() {
        return sodium;
    }

    public void setSodium(BigDecimal sodium) {
        this.sodium = sodium;
    }

    public BigDecimal getAmmoniumAmmonia() {
        return ammoniumAmmonia;
    }

    public void setAmmoniumAmmonia(BigDecimal ammoniumAmmonia) {
        this.ammoniumAmmonia = ammoniumAmmonia;
    }

    public BigDecimal getNitrateNitrite() {
        return nitrateNitrite;
    }

    public void setNitrateNitrite(BigDecimal nitrateNitrite) {
        this.nitrateNitrite = nitrateNitrite;
    }

    public BigDecimal getTkn() {
        return tkn;
    }

    public void setTkn(BigDecimal tkn) {
        this.tkn = tkn;
    }

    public BigDecimal getTotalNitrogen() {
        return totalNitrogen;
    }

    public void setTotalNitrogen(BigDecimal totalNitrogen) {
        this.totalNitrogen = totalNitrogen;
    }

    public BigDecimal getPh() {
        return ph;
    }

    public void setPh(BigDecimal ph) {
        this.ph = ph;
    }

    public BigDecimal getTotalPhosphorus() {
        return totalPhosphorus;
    }

    public void setTotalPhosphorus(BigDecimal totalPhosphorus) {
        this.totalPhosphorus = totalPhosphorus;
    }

    public BigDecimal getSilicate() {
        return silicate;
    }

    public void setSilicate(BigDecimal silicate) {
        this.silicate = silicate;
    }

    public BigDecimal getSulfate() {
        return sulfate;
    }

    public void setSulfate(BigDecimal sulfate) {
        this.sulfate = sulfate;
    }
}
