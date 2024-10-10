package com.waterwise.cis4900.spring.template.data;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;

import java.math.BigDecimal;
// import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.example.cis4900.spring.template.data.IndustrialWastewaterServiceImpl;
import com.example.cis4900.spring.template.data.dao.IndustrialWastewaterDao; // Updated import for IndustrialWastewaterDao
import com.example.cis4900.spring.template.data.models.IndustrialWastewater; // Updated import for IndustrialWastewater

public class IndustrialWastewaterImplTest { // Updated class name

    @Mock
    private IndustrialWastewaterDao wastewaterDao; // Updated variable name

    @InjectMocks
    private IndustrialWastewaterServiceImpl wastewaterService; // Updated variable name

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.initMocks(this);
    }

    @Test
    public void testAddWastewaterData() {
        IndustrialWastewater newWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "12345", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "CP01", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        ); // Creating a new IndustrialWastewater object

        when(wastewaterDao.save(newWastewater)).thenReturn(newWastewater);

        String result = wastewaterService.addWastewaterData(newWastewater); // Updated method call

        assertEquals("Saved", result);
        verify(wastewaterDao, times(1)).save(newWastewater);
    }

    @Test
    public void testGetWastewaterData() {
        IndustrialWastewater expectedWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "12345", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "CP01", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        );

        when(wastewaterDao.findById(1)).thenReturn(Optional.of(expectedWastewater));

        IndustrialWastewater result = wastewaterService.getWastewaterData(1); // Updated method call

        assertNotNull(result);
        assertEquals(expectedWastewater, result);
        verify(wastewaterDao, times(1)).findById(1);
    }

    @Test
    public void testUpdateWastewaterData() {
        IndustrialWastewater updatedWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "12345", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "CP01", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        );

        when(wastewaterDao.save(updatedWastewater)).thenReturn(updatedWastewater);

        String result = wastewaterService.updateWastewaterData(updatedWastewater); // Updated method call

        assertEquals("Updated", result);
        verify(wastewaterDao, times(1)).save(updatedWastewater);
    }

    @Test
    public void testDeleteWastewaterData() {
        Integer id = 1;

        String result = wastewaterService.deleteWastewaterData(id); // Updated method call

        assertEquals("Deleted", result);
        verify(wastewaterDao, times(1)).deleteById(id);
    }

    @Test
    public void testAllWastewaterData() {
        List<IndustrialWastewater> expectedWastewaterList = new ArrayList<>();
        when(wastewaterDao.findAll()).thenReturn(expectedWastewaterList);

        Iterable<IndustrialWastewater> result = wastewaterService.allWastewaterData(); // Updated method call

        assertNotNull(result);
        assertEquals(expectedWastewaterList, result);
        verify(wastewaterDao, times(1)).findAll();
    }

    @Test
    public void testCountWastewaterData() {
        Integer expectedCount = 5;
        when(wastewaterDao.getCount()).thenReturn(expectedCount);

        Integer result = wastewaterService.countWastewaterData(); // Updated method call

        assertNotNull(result);
        assertEquals(expectedCount, result);
        verify(wastewaterDao, times(1)).getCount();
    }
}