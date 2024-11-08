package com.waterwise.cis4900.spring.template.data;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;


import static org.junit.jupiter.api.Assertions.*;

import static org.mockito.Mockito.*;
import java.math.BigDecimal;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import com.example.cis4900.spring.template.data.IndustrialWastewaterServiceImpl;
import com.example.cis4900.spring.template.TemplateApplication;
import com.example.cis4900.spring.template.data.dao.IndustrialWastewaterDao; 
import com.example.cis4900.spring.template.data.models.IndustrialWastewater; 

@SpringBootTest(classes = TemplateApplication.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class IndustrialWastewaterImplTest{ 

    @Mock
    private IndustrialWastewaterDao wastewaterDao; 

    @InjectMocks
    private IndustrialWastewaterServiceImpl wastewaterService;

    private IndustrialWastewater sampleWastewater;

    @Test
    void testAddWastewaterData() {
        IndustrialWastewater newWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        );

        when(wastewaterDao.save(newWastewater)).thenReturn(newWastewater);

        String result = wastewaterService.addWastewaterData(newWastewater); 

        assertEquals("Saved", result);
        verify(wastewaterDao, times(1)).save(newWastewater);
    }

    @Test
    void testGetWastewaterData() {
        IndustrialWastewater expectedWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        );

        when(wastewaterDao.findById(1)).thenReturn(Optional.of(expectedWastewater));

        IndustrialWastewater result = wastewaterService.getWastewaterData(1); 

        assertNotNull(result);
        assertEquals(expectedWastewater, result);
        verify(wastewaterDao, times(1)).findById(1);
    }

    @Test
    void testUpdateWastewaterData() {
        IndustrialWastewater updatedWastewater = new IndustrialWastewater(
            1, "Manufacturing", "ABC Works", "Guelph",
            YearMonth.of(2023, 10), "Main Point", "pH", 
            "mg/L", "Daily", "Raw", "Inflow", new BigDecimal("7.5"), 
            "mg/L", "Ontario Regulation 123"
        );

        when(wastewaterDao.save(updatedWastewater)).thenReturn(updatedWastewater);

        String result = wastewaterService.updateWastewaterData(updatedWastewater);

        assertEquals("Updated", result);
        verify(wastewaterDao, times(1)).save(updatedWastewater);
    }

    @Test
    void testDeleteWastewaterData() {
        Integer id = 1;

        String result = wastewaterService.deleteWastewaterData(id); 

        assertEquals("Deleted", result);
        verify(wastewaterDao, times(1)).deleteById(id);
    }

    @Test
    void testAllWastewaterData() {
        List<IndustrialWastewater> expectedWastewaterList = new ArrayList<>();
        when(wastewaterDao.findAll()).thenReturn(expectedWastewaterList);

        Iterable<IndustrialWastewater> result = wastewaterService.allWastewaterData(); 

        assertNotNull(result);
        assertEquals(expectedWastewaterList, result);
        verify(wastewaterDao, times(1)).findAll();
    }

    @Test
    void testCountWastewaterData() {
        Integer expectedCount = 5;
        when(wastewaterDao.getCount()).thenReturn(expectedCount);

        Integer result = wastewaterService.countWastewaterData();

        assertNotNull(result);
        assertEquals(expectedCount, result);
        verify(wastewaterDao, times(1)).getCount();
    }
    @Test
   void testFilterByWorksName() {
       String worksName1 = "Plant A";
       String worksName2 = "Plant B";
      
       IndustrialWastewater wastewater1 = new IndustrialWastewater(
           1, "Manufacturing", worksName1, "Municipality A",
           YearMonth.of(2023, 10), "Control Point A", "Chemical A",
           "mg/L", "Monthly", "Structured", "Dissolved Solids",
           new BigDecimal("50.0"), "mg/L", "Regulation A"
       );


       IndustrialWastewater wastewater2 = new IndustrialWastewater(
           2, "Manufacturing", worksName1, "Municipality B",
           YearMonth.of(2023, 11), "Control Point B", "Chemical B",
           "mg/L", "Monthly", "Structured", "Dissolved Solids",
           new BigDecimal("55.0"), "mg/L", "Regulation B"
       );

       IndustrialWastewater wastewater3 = new IndustrialWastewater(
           3, "Manufacturing", worksName2, "Municipality B",
           YearMonth.of(2023, 11), "Control Point B", "Chemical B",
           "mg/L", "Monthly", "Structured", "Dissolved Solids",
           new BigDecimal("55.0"), "mg/L", "Regulation B"
       );


       // Expected list should only contain entries with worksName1
       List<IndustrialWastewater> expectedWastewaterList = new ArrayList<>();
       expectedWastewaterList.add(wastewater1);
       expectedWastewaterList.add(wastewater2);
       // Mock the repository call to return only the matching entries
       when(wastewaterDao.findByWorksName(worksName1)).thenReturn(expectedWastewaterList);
       List<IndustrialWastewater> result = wastewaterService.getWastewaterByWorksName(worksName1);
       assertNotNull(result, "The result should not be null");
       assertEquals(2, result.size(), "The result size should match the expected size");
       assertEquals(expectedWastewaterList, result, "The result list should match the expected list");
       // Verify interaction
       verify(wastewaterDao).findByWorksName(worksName1);
   }
@Test
void testAddWastewaterDataException() {
    IndustrialWastewater newWastewater = new IndustrialWastewater();
    when(wastewaterDao.save(newWastewater)).thenThrow(new RuntimeException("Database error"));
    String result = wastewaterService.addWastewaterData(newWastewater);
    assertEquals("Database error", result);
}

@Test
void testDeleteWastewaterDataException() {
    doThrow(new RuntimeException("Database error")).when(wastewaterDao).deleteById(1);
    String result = wastewaterService.deleteWastewaterData(1);
    assertEquals("Database error", result);
}
@Test
    void testGetWastewaterDataNotFound() {
        when(wastewaterDao.findById(999)).thenReturn(Optional.empty());
        
        IndustrialWastewater result = wastewaterService.getWastewaterData(999);
        
        assertNull(result);
        verify(wastewaterDao).findById(999);
    }
    @Test
    void testUpdateWastewaterDataNonExistent() {
        IndustrialWastewater nonExistentWastewater = new IndustrialWastewater();
        nonExistentWastewater.setId(999);
        
        when(wastewaterDao.save(nonExistentWastewater))
            .thenThrow(new RuntimeException("Record not found"));
        
        String result = wastewaterService.updateWastewaterData(nonExistentWastewater);
        
        assertEquals("Record not found", result);
        verify(wastewaterDao).save(nonExistentWastewater);
    }

    @Test
    void testDeleteAllWastewaterData() {
        String result = wastewaterService.deleteAllWastewaterData();
        
        assertEquals("Database is cleared", result);
        verify(wastewaterDao).deleteAll();
    }

    @Test
    void testDeleteAllWastewaterDataException() {
        doThrow(new RuntimeException("Database error"))
            .when(wastewaterDao).deleteAll();
        
        String result = wastewaterService.deleteAllWastewaterData();
        
        assertEquals("Database error", result);
        verify(wastewaterDao).deleteAll();
    }

    @Test
    void testGetWastewaterByWorksNameEmpty() {
        String worksName = "NonExistent Works";
        when(wastewaterDao.findByWorksName(worksName))
            .thenReturn(new ArrayList<>());
        
        List<IndustrialWastewater> result = wastewaterService.getWastewaterByWorksName(worksName);
        
        assertNotNull(result);
        assertTrue(result.isEmpty());
        verify(wastewaterDao).findByWorksName(worksName);
    }

    @Test
    void testFetchWastewaterDataInvalidUrl() {
        assertThrows(IllegalArgumentException.class, () -> {
            wastewaterService.fetchWastewaterData("");
        });
    }

    @Test
    void testDeleteWastewaterDataNonExistent() {
        doThrow(new RuntimeException("Record not found"))
            .when(wastewaterDao).deleteById(999);
        
        String result = wastewaterService.deleteWastewaterData(999);
        
        assertEquals("Record not found", result);
        verify(wastewaterDao).deleteById(999);
    }

    @Test
    void testAllWastewaterDataEmpty() {
        when(wastewaterDao.findAll()).thenReturn(new ArrayList<>());
        
        Iterable<IndustrialWastewater> result = wastewaterService.allWastewaterData();
        
        assertNotNull(result);
        assertFalse(result.iterator().hasNext());
        verify(wastewaterDao).findAll();
    }

    @Test
    void testCountWastewaterDataZero() {
        when(wastewaterDao.getCount()).thenReturn(0);
        
        Integer result = wastewaterService.countWastewaterData();
        
        assertEquals(0, result);
        verify(wastewaterDao).getCount();
    }

}