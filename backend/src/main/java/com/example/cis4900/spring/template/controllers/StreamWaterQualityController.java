package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.data.StreamWaterQualityServices;
import com.example.cis4900.spring.template.data.models.StreamWaterQuality;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(path = "/api/stream-water-quality")
public class StreamWaterQualityController {

    private final StreamWaterQualityServices streamWaterQualityServices;

    public StreamWaterQualityController(StreamWaterQualityServices streamWaterQualityServices) {
        this.streamWaterQualityServices = streamWaterQualityServices;
    }

    @PostMapping("/add")
    public String addStreamWaterQualityData(@RequestBody StreamWaterQuality newStreamWaterQualityData) {
        return streamWaterQualityServices.addStreamWaterQualityData(newStreamWaterQualityData);
    }

    @GetMapping("/get/{id}")
    public StreamWaterQuality getStreamWaterQualityData(@PathVariable Integer id) {
        return streamWaterQualityServices.getStreamWaterQualityData(id);
    }

    @PutMapping("/update")
    public String updateStreamWaterQualityData(@RequestBody StreamWaterQuality updatedStreamWaterQualityData) {
        return streamWaterQualityServices.updateStreamWaterQualityData(updatedStreamWaterQualityData);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteStreamWaterQualityData(@PathVariable Integer id) {
        return streamWaterQualityServices.deleteStreamWaterQualityData(id);
    }

    @DeleteMapping("/deleteAll")
    public String deleteAllStreamWaterQualityData() {
        return streamWaterQualityServices.deleteAllStreamWaterQualityData();
    }

    @GetMapping("/all")
    public Iterable<StreamWaterQuality> allStreamWaterQualityData() {
        return streamWaterQualityServices.allStreamWaterQualityData();
    }

    @GetMapping("/count")
    public Integer countStreamWaterQualityData() {
        return streamWaterQualityServices.countStreamWaterQualityData();
    }

    // Filter by station
    @GetMapping("/filter/station")
    public List<StreamWaterQuality> filterByStation(@RequestParam String station) {
        return streamWaterQualityServices.getStreamWaterQualityByStation(station);
    }

    // Filter by year
    @GetMapping("/filter/year")
    public List<StreamWaterQuality> filterByYear(@RequestParam Integer year) {
        return streamWaterQualityServices.getStreamWaterQualityByYear(year);
    }
}
