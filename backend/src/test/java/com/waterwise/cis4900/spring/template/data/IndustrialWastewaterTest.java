package com.waterwise.cis4900.spring.template.data;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.example.cis4900.spring.template.data.models.IndustrialWastewater;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;

/*
How to run the unit tests for developers:

- cd to backend directory
- run the command: gradle test
*/

public class IndustrialWastewaterTest {

    private IndustrialWastewater industrialWastewater;

    @BeforeEach
    public void setUp() {
        // Initialize IndustrialWastewater with default values
        LocalDate sampleDate = LocalDate.now();
        industrialWastewater = new IndustrialWastewater(
            1, "Manufacturing", "Plant A", "COMP123", "Municipality A",
            YearMonth.of(2023, 10), "Control Point A", "CP001", "Chemical A",
            "mg/L", "Monthly", "Structured", "Dissolved Solids",
            new BigDecimal("50.0"), "mg/L", "Regulation A"
        );
    }

    @Test
    public void testIndustrialWastewaterConstructor() {
        Integer id = 1;
        String sector = "Manufacturing";
        String worksName = "Plant A";
        String companyCode = "COMP123";
        String municipality = "Municipality A";
        YearMonth sampleDate = YearMonth.of(2023, 10);
        String controlPointName = "Control Point A";
        String controlPointId = "CP001";
        String parameterName = "Chemical A";
        String parameterReportedAs = "mg/L";
        String frequency = "Monthly";
        String resultStructure = "Structured";
        String componentType = "Dissolved Solids";
        BigDecimal value = new BigDecimal("50.0");
        String unitOfMeasure = "mg/L";
        String regulation = "Regulation A";

        IndustrialWastewater testWastewater = new IndustrialWastewater(
            id, sector, worksName, companyCode, municipality, sampleDate, controlPointName,
            controlPointId, parameterName, parameterReportedAs, frequency, resultStructure,
            componentType, value, unitOfMeasure, regulation
        );

        assertNotNull(testWastewater);
    }

    @Test
    public void testIndustrialWastewaterGetters() {
        assertEquals(1, industrialWastewater.getId(), "ID should match");
        assertEquals("Manufacturing", industrialWastewater.getSector(), "Sector should match");
        assertEquals("Plant A", industrialWastewater.getWorksName(), "Works name should match");
        assertEquals("COMP123", industrialWastewater.getCompanyCode(), "Company code should match");
        assertEquals("Municipality A", industrialWastewater.getMunicipality(), "Municipality should match");
        assertEquals(YearMonth.of(2023, 10), industrialWastewater.getSampleDate(), "Sample date should match");
        assertEquals("Control Point A", industrialWastewater.getControlPointName(), "Control point name should match");
        assertEquals("CP001", industrialWastewater.getControlPointId(), "Control point ID should match");
        assertEquals("Chemical A", industrialWastewater.getParameterName(), "Parameter name should match");
        assertEquals("mg/L", industrialWastewater.getParameterReportedAs(), "Parameter reported as should match");
        assertEquals("Monthly", industrialWastewater.getFrequency(), "Frequency should match");
        assertEquals("Structured", industrialWastewater.getResultStructure(), "Result structure should match");
        assertEquals("Dissolved Solids", industrialWastewater.getComponentType(), "Component type should match");
        assertEquals(new BigDecimal("50.0"), industrialWastewater.getValue(), "Value should match");
        assertEquals("mg/L", industrialWastewater.getUnitOfMeasure(), "Unit of measure should match");
        assertEquals("Regulation A", industrialWastewater.getRegulation(), "Regulation should match");
    }

    @Test
    public void testIndustrialWastewaterSetters() {
        industrialWastewater.setId(2);
        industrialWastewater.setSector("Chemical");
        industrialWastewater.setWorksName("Plant B");
        industrialWastewater.setCompanyCode("COMP456");
        industrialWastewater.setMunicipality("Municipality B");
        YearMonth sampleDate = YearMonth.of(2023, 10); // New sample date
        industrialWastewater.setSampleDate(sampleDate);
        industrialWastewater.setControlPointName("Control Point B");
        industrialWastewater.setControlPointId("CP002");
        industrialWastewater.setParameterName("Chemical B");
        industrialWastewater.setParameterReportedAs("g/L");
        industrialWastewater.setFrequency("Weekly");
        industrialWastewater.setResultStructure("Unstructured");
        industrialWastewater.setComponentType("Suspended Solids");
        industrialWastewater.setValue(new BigDecimal("60.0"));
        industrialWastewater.setUnitOfMeasure("g/L");
        industrialWastewater.setRegulation("Regulation B");

        assertEquals(2, industrialWastewater.getId(), "ID should match");
        assertEquals("Chemical", industrialWastewater.getSector(), "Sector should match");
        assertEquals("Plant B", industrialWastewater.getWorksName(), "Works name should match");
        assertEquals("COMP456", industrialWastewater.getCompanyCode(), "Company code should match");
        assertEquals("Municipality B", industrialWastewater.getMunicipality(), "Municipality should match");
        assertEquals(sampleDate, industrialWastewater.getSampleDate(), "Sample date should match");
        assertEquals("Control Point B", industrialWastewater.getControlPointName(), "Control point name should match");
        assertEquals("CP002", industrialWastewater.getControlPointId(), "Control point ID should match");
        assertEquals("Chemical B", industrialWastewater.getParameterName(), "Parameter name should match");
        assertEquals("g/L", industrialWastewater.getParameterReportedAs(), "Parameter reported as should match");
        assertEquals("Weekly", industrialWastewater.getFrequency(), "Frequency should match");
        assertEquals("Unstructured", industrialWastewater.getResultStructure(), "Result structure should match");
        assertEquals("Suspended Solids", industrialWastewater.getComponentType(), "Component type should match");
        assertEquals(new BigDecimal("60.0"), industrialWastewater.getValue(), "Value should match");
        assertEquals("g/L", industrialWastewater.getUnitOfMeasure(), "Unit of measure should match");
        assertEquals("Regulation B", industrialWastewater.getRegulation(), "Regulation should match");
    }
}