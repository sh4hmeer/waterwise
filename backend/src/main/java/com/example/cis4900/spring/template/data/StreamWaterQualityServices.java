package com.example.cis4900.spring.template.data;

import com.example.cis4900.spring.template.data.models.StreamWaterQuality;

import java.util.List;

public interface StreamWaterQualityServices {

    String addStreamWaterQualityData(StreamWaterQuality newStreamWaterQualityData);

    StreamWaterQuality getStreamWaterQualityData(Integer id);

    String updateStreamWaterQualityData(StreamWaterQuality updatedStreamWaterQualityData);

    String deleteStreamWaterQualityData(Integer id);

    String deleteAllStreamWaterQualityData();

    Iterable<StreamWaterQuality> allStreamWaterQualityData();

    Integer countStreamWaterQualityData();

    List<StreamWaterQuality> getStreamWaterQualityByStation(String station);

    List<StreamWaterQuality> getStreamWaterQualityByYear(Integer year);
}
