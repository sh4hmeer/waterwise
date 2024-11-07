package com.waterwise.cis4900.spring.template.data;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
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
}