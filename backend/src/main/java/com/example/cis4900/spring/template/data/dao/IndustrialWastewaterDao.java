package com.example.cis4900.spring.template.data.dao;

import com.example.cis4900.spring.template.data.models.IndustrialWastewater;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface IndustrialWastewaterDao extends CrudRepository<IndustrialWastewater, Integer> {

    @Query("SELECT COUNT(*) FROM IndustrialWastewater")
    Integer getCount();
}
