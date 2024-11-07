package com.waterwise.cis4900.spring.template.data;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import com.example.cis4900.spring.template.data.dao.Datadao; 
import com.example.cis4900.spring.template.data.models.Data; 
import com.example.cis4900.spring.template.data.DataServiceImpl;
import com.example.cis4900.spring.template.TemplateApplication;

@SpringBootTest(classes = TemplateApplication.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class DataServiceImplTest { 

    @Mock
    private Datadao dataDao; 

    @InjectMocks
    private DataServiceImpl dataService;

    @Test
    void testAddData() {
        Data newData = new Data(
            1, "Lake Ontario", "Main Station", 
            LocalDate.of(2023, 10, 8), new BigDecimal("75.5"), 
            new BigDecimal("35.2"), new BigDecimal("12.8"), 
            new BigDecimal("320.1"), new BigDecimal("10.0"), 
            new BigDecimal("5.5"), new BigDecimal("150.2"), 
            new BigDecimal("4.5"), new BigDecimal("22.3"), 
            new BigDecimal("15.0"), new BigDecimal("0.75"), 
            new BigDecimal("0.85"), new BigDecimal("1.5"), 
            new BigDecimal("2.3"), new BigDecimal("7.8"), 
            new BigDecimal("0.045"), new BigDecimal("8.2"), 
            new BigDecimal("45.0")
        ); 

        when(dataDao.save(newData)).thenReturn(newData);

        String result = dataService.addData(newData); 

        assertEquals("Saved", result);
        verify(dataDao, times(1)).save(newData);
    }

    @Test
    void testGetData() {
        Data expectedData = new Data(
            1, "Lake Ontario", "Main Station", 
            LocalDate.of(2023, 10, 8), new BigDecimal("75.5"), 
            new BigDecimal("35.2"), new BigDecimal("12.8"), 
            new BigDecimal("320.1"), new BigDecimal("10.0"), 
            new BigDecimal("5.5"), new BigDecimal("150.2"), 
            new BigDecimal("4.5"), new BigDecimal("22.3"), 
            new BigDecimal("15.0"), new BigDecimal("0.75"), 
            new BigDecimal("0.85"), new BigDecimal("1.5"), 
            new BigDecimal("2.3"), new BigDecimal("7.8"), 
            new BigDecimal("0.045"), new BigDecimal("8.2"), 
            new BigDecimal("45.0")
        );

        when(dataDao.findById(1)).thenReturn(Optional.of(expectedData));

        Data result = dataService.getData(1); 

        assertNotNull(result);
        assertEquals(expectedData, result);
        verify(dataDao, times(1)).findById(1);
    }

    @Test
    void testUpdateData() {
        Data updatedData = new Data(
            1, "Lake Ontario", "Main Station", 
            LocalDate.of(2023, 10, 8), new BigDecimal("75.5"), 
            new BigDecimal("35.2"), new BigDecimal("12.8"), 
            new BigDecimal("320.1"), new BigDecimal("10.0"), 
            new BigDecimal("5.5"), new BigDecimal("150.2"), 
            new BigDecimal("4.5"), new BigDecimal("22.3"), 
            new BigDecimal("15.0"), new BigDecimal("0.75"), 
            new BigDecimal("0.85"), new BigDecimal("1.5"), 
            new BigDecimal("2.3"), new BigDecimal("7.8"), 
            new BigDecimal("0.045"), new BigDecimal("8.2"), 
            new BigDecimal("45.0")
        );

        when(dataDao.save(updatedData)).thenReturn(updatedData);

        String result = dataService.updateData(updatedData);

        assertEquals("Updated", result);
        verify(dataDao, times(1)).save(updatedData);
    }

    @Test
    void testDeleteData() {
        Integer id = 1;

        String result = dataService.deleteData(id); 

        assertEquals("Deleted", result);
        verify(dataDao, times(1)).deleteById(id);
    }

    @Test
    void testAllData() {
        List<Data> expectedDataList = new ArrayList<>();
        when(dataDao.findAll()).thenReturn(expectedDataList);

        Iterable<Data> result = dataService.allData(); 

        assertNotNull(result);
        assertEquals(expectedDataList, result);
        verify(dataDao, times(1)).findAll();
    }

    @Test
    void testCount() {
        Integer expectedCount = 5;
        when(dataDao.getCount()).thenReturn(expectedCount);

        Integer result = dataService.count(); 

        assertNotNull(result);
        assertEquals(expectedCount, result);
        verify(dataDao, times(1)).getCount();
    }
}