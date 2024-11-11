package com.example.cis4900.spring.template.data.dao;

import com.example.cis4900.spring.template.data.models.StreamWaterQuality;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StreamWaterQualityDao extends CrudRepository<StreamWaterQuality, Integer> {

    // Custom query to find entries by station name
    @Query("SELECT s FROM StreamWaterQuality s WHERE s.station = :station")
    List<StreamWaterQuality> findByStation(@Param("station") String station);

    // Custom query to find entries by year
    @Query("SELECT s FROM StreamWaterQuality s WHERE s.year = :year")
    List<StreamWaterQuality> findByYear(@Param("year") Integer year);

    // Custom query to count entries in the stream water quality table
    @Query("SELECT COUNT(*) FROM StreamWaterQuality")
    Integer getCount();
}
