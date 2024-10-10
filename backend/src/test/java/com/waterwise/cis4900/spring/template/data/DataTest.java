package com.waterwise.cis4900.spring.template.data;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.example.cis4900.spring.template.data.models.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
/*
How to run the unit tests for developers:

- cd to backend directory
- run the command: gradle test

*/

public class DataTest {

    private Data data;


    @BeforeEach
    public void setUp() {
        // Initialize Note with default values
        LocalDate sampleDate = LocalDate.now();
        data =new Data(1, "Lake Ontario", "STN001", "Main Station", LocalDate.of(2023, 10, 8), new BigDecimal("75.5"), new BigDecimal("35.2"), new BigDecimal("12.8"), new BigDecimal("320.1"), new BigDecimal("10.0"), new BigDecimal("5.5"), new BigDecimal("150.2"), new BigDecimal("4.5"), new BigDecimal("22.3"), new BigDecimal("15.0"), new BigDecimal("0.75"), new BigDecimal("0.85"), new BigDecimal("1.5"), new BigDecimal("2.3"), new BigDecimal("7.8"), new BigDecimal("0.045"), new BigDecimal("8.2"), new BigDecimal("45.0"));
    }
    @Test
    public void testDataConstructor() {
        
        Integer id = 1;
        String lakeName = "Lake Ontario"; 
        String stationCode = "STN001"; 
        String stationName = "Main S=tation"; 
        LocalDate sampleDate = LocalDate.of(2023, 10, 8); // Sample date: October 8, 2023

        BigDecimal alkalinity = new BigDecimal("75.5"); // Example value: 75.5 mg/L
        BigDecimal calcium = new BigDecimal("35.2"); // Example value: 35.2 mg/L
        BigDecimal chloride = new BigDecimal("12.8"); // Example value: 12.8 mg/L
        BigDecimal conductance = new BigDecimal("320.1"); // Example value: 320.1 µS/cm
        BigDecimal dic = new BigDecimal("10.0"); // Example value: 10.0 mg/L
        BigDecimal doc = new BigDecimal("5.5"); // Example value: 5.5 mg/L
        BigDecimal iron = new BigDecimal("150.2"); // Example value: 150.2 µg/L
        BigDecimal potassium = new BigDecimal("4.5"); // Example value: 4.5 mg/L
        BigDecimal magnesium = new BigDecimal("22.3"); // Example value: 22.3 mg/L
        BigDecimal sodium = new BigDecimal("15.0"); // Example value: 15.0 mg/L
        BigDecimal ammoniumAmmonia = new BigDecimal("0.75"); // Example value: 0.75 mg/L
        BigDecimal nitrateNitrite = new BigDecimal("0.85"); // Example value: 0.85 µg/L
        BigDecimal tkn = new BigDecimal("1.5"); // Example value: 1.5 mg/L
        BigDecimal totalNitrogen = new BigDecimal("2.3"); // Example value: 2.3 mg/L
        BigDecimal ph = new BigDecimal("7.8"); // Example pH value
        BigDecimal totalPhosphorus = new BigDecimal("0.045"); // Example value: 0.045 µg/L
        BigDecimal silicate = new BigDecimal("8.2"); // Example value: 8.2 mg/L
        BigDecimal sulfate = new BigDecimal("45.0"); // Example value: 45.0 mg/L
        Data testData = new Data( id,lakeName,stationCode,stationName,sampleDate,alkalinity,calcium,chloride,conductance,dic,doc,iron,potassium,magnesium,sodium,ammoniumAmmonia,nitrateNitrite,tkn,totalNitrogen,ph,totalPhosphorus,silicate,sulfate
);

        assertNotNull(testData);
    }

    @Test
    public void testDataGetters() {

        assertEquals(1, data.getId(), "ID should match");
        assertEquals("Lake Ontario", data.getLakeName(), "Lake name should match");
        assertEquals("STN001", data.getStationCode(), "Station code should match");
        assertEquals("Main Station", data.getStationName(), "Station name should match");
        assertEquals(LocalDate.of(2023, 10, 8), data.getSampleDate(), "Sample date should match");
        assertEquals(new BigDecimal("75.5"), data.getAlkalinity(), "Alkalinity should match");
        assertEquals(new BigDecimal("35.2"), data.getCalcium(), "Calcium should match");
        assertEquals(new BigDecimal("12.8"), data.getChloride(), "Chloride should match");
        assertEquals(new BigDecimal("320.1"), data.getConductance(), "Conductance should match");
        assertEquals(new BigDecimal("10.0"), data.getDic(), "DIC should match");
        assertEquals(new BigDecimal("5.5"), data.getDoc(), "DOC should match");
        assertEquals(new BigDecimal("150.2"), data.getIron(), "Iron should match");
        assertEquals(new BigDecimal("4.5"), data.getPotassium(), "Potassium should match");
        assertEquals(new BigDecimal("22.3"), data.getMagnesium(), "Magnesium should match");
        assertEquals(new BigDecimal("15.0"), data.getSodium(), "Sodium should match");
        assertEquals(new BigDecimal("0.75"), data.getAmmoniumAmmonia(), "Ammonium/Ammonia should match");
        assertEquals(new BigDecimal("0.85"), data.getNitrateNitrite(), "Nitrate/Nitrite should match");
        assertEquals(new BigDecimal("1.5"), data.getTkn(), "TKN should match");
        assertEquals(new BigDecimal("2.3"), data.getTotalNitrogen(), "Total Nitrogen should match");
        assertEquals(new BigDecimal("7.8"), data.getPh(), "pH should match");
        assertEquals(new BigDecimal("0.045"), data.getTotalPhosphorus(), "Total Phosphorus should match");
        assertEquals(new BigDecimal("8.2"), data.getSilicate(), "Silicate should match");
        assertEquals(new BigDecimal("45.0"), data.getSulfate(), "Sulfate should match");
    }

    @Test
    public void testDataSetters() {

    data.setId(2);
    data.setLakeName("Lake Superior");
    data.setStationCode("STN002");
    data.setStationName("Secondary Station");
    LocalDate sampleDate = LocalDate.of(2023, 10, 9); // New sample date
    data.setSampleDate(sampleDate);
    data.setAlkalinity(new BigDecimal("80.0"));
    data.setCalcium(new BigDecimal("40.0"));
    data.setChloride(new BigDecimal("15.0"));
    data.setConductance(new BigDecimal("330.0"));
    data.setDic(new BigDecimal("12.0"));
    data.setDoc(new BigDecimal("6.0"));
    data.setIron(new BigDecimal("160.0"));
    data.setPotassium(new BigDecimal("5.0"));
    data.setMagnesium(new BigDecimal("25.0"));
    data.setSodium(new BigDecimal("20.0"));
    data.setAmmoniumAmmonia(new BigDecimal("0.80"));
    data.setNitrateNitrite(new BigDecimal("0.90"));
    data.setTkn(new BigDecimal("1.8"));
    data.setTotalNitrogen(new BigDecimal("2.5"));
    data.setPh(new BigDecimal("8.0"));
    data.setTotalPhosphorus(new BigDecimal("0.050"));
    data.setSilicate(new BigDecimal("9.0"));
    data.setSulfate(new BigDecimal("50.0"));

    assertEquals(2, data.getId(), "ID should match");
    assertEquals("Lake Superior", data.getLakeName(), "Lake name should match");
    assertEquals("STN002", data.getStationCode(), "Station code should match");
    assertEquals("Secondary Station", data.getStationName(), "Station name should match");
    assertEquals(sampleDate, data.getSampleDate(), "Sample date should match");
    assertEquals(new BigDecimal("80.0"), data.getAlkalinity(), "Alkalinity should match");
    assertEquals(new BigDecimal("40.0"), data.getCalcium(), "Calcium should match");
    assertEquals(new BigDecimal("15.0"), data.getChloride(), "Chloride should match");
    assertEquals(new BigDecimal("330.0"), data.getConductance(), "Conductance should match");
    assertEquals(new BigDecimal("12.0"), data.getDic(), "DIC should match");
    assertEquals(new BigDecimal("6.0"), data.getDoc(), "DOC should match");
    assertEquals(new BigDecimal("160.0"), data.getIron(), "Iron should match");
    assertEquals(new BigDecimal("5.0"), data.getPotassium(), "Potassium should match");
    assertEquals(new BigDecimal("25.0"), data.getMagnesium(), "Magnesium should match");
    assertEquals(new BigDecimal("20.0"), data.getSodium(), "Sodium should match");
    assertEquals(new BigDecimal("0.80"), data.getAmmoniumAmmonia(), "Ammonium should match");
    assertEquals(new BigDecimal("0.90"), data.getNitrateNitrite(), "Nitrate should match");
    assertEquals(new BigDecimal("1.8"), data.getTkn(), "TKN should match");
    assertEquals(new BigDecimal("2.5"), data.getTotalNitrogen(), "Total Nitrogen should match");
    assertEquals(new BigDecimal("8.0"), data.getPh(), "pH should match");
    assertEquals(new BigDecimal("0.050"), data.getTotalPhosphorus(), "Total Phosphorus should match");
    assertEquals(new BigDecimal("9.0"), data.getSilicate(), "Silicate should match");
    assertEquals(new BigDecimal("50.0"), data.getSulfate(), "Sulfate should match");
    }
}
