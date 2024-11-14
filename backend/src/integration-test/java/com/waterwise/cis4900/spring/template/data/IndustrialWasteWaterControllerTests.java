package com.waterwise.cis4900.spring.template.data;

// import com.example.cis4900.spring.template.data.IndustrialWastewaterServices;
import com.example.cis4900.spring.template.data.models.IndustrialWastewater;
import com.example.cis4900.spring.template.controllers.IndustrialWastewaterController;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.jdbc.Sql;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

// import java.util.List;

@SpringBootTest
@Tag("integration")
@ActiveProfiles("integration")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@Sql(scripts = {"classpath:industrial-wastewater-data.sql"})
class IndustrialWastewaterControllerTests {

    @Autowired
    private IndustrialWastewaterController controller;

    private final int initialInsertCount = 5;

    @Test
    @Order(0)
    public void testCountWastewaterData() throws Exception {
        var count = controller.countWastewaterData();
        assertEquals(initialInsertCount, count);
    }

    @Test
    @Order(1)
    public void testAddWastewaterData() throws Exception {
        var wastewater = new IndustrialWastewater();
        var result = controller.addWastewaterData(wastewater);
        assertEquals("Added", result);
    }

    @Test
    @Order(2)
    public void testUpdateWastewaterData() throws Exception {
        var wastewater = new IndustrialWastewater();
        var result = controller.updateWastewaterData(wastewater);
        assertEquals("Updated", result);
    }

    @Test
    @Order(3)
    public void testGetWastewaterData() throws Exception {
        var id = 1;
        var result = controller.getWastewaterData(id);
        assertNotNull(result);
        assertEquals(id, result.getId());
    }

    @Test
    @Order(4)
    public void testAllWastewaterData() throws Exception {
        var list = controller.allWastewaterData();
        assertNotNull(list);

        list.forEach(wastewater -> assertNotNull(wastewater));
    }

    @Test
    @Order(5)
    public void testDeleteWastewaterData() throws Exception {
        var result = controller.deleteWastewaterData(1);
        assertEquals("Deleted", result);
    }

    @Test
    @Order(6)
    public void testDeleteAllWastewaterData() throws Exception {
        var result = controller.deleteAllWastewaterData();
        assertEquals("All data deleted", result);
    }

    @Test
    @Order(7)
    public void testFilterByWorksName() throws Exception {
        var worksName = "Sample Works";
        var result = controller.filterByWorksName(worksName);
        assertNotNull(result);
        result.forEach(wastewater -> assertEquals(worksName, wastewater.getWorksName()));
    }
}
