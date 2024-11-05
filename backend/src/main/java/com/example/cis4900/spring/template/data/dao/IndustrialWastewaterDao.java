package com.example.cis4900.spring.template.data.dao;

import com.example.cis4900.spring.template.data.models.IndustrialWastewater;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface IndustrialWastewaterDao extends CrudRepository<IndustrialWastewater, Integer> {

    @Query("SELECT i FROM IndustrialWastewater i WHERE i.worksName = :worksName")
    List<IndustrialWastewater> findByWorksName(@Param("worksName") String worksName);

    @Query("SELECT COUNT(*) FROM IndustrialWastewater")
    Integer getCount();
}
