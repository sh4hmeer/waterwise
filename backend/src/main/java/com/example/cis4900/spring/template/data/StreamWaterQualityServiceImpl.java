package com.example.cis4900.spring.template.data;

import com.example.cis4900.spring.template.data.dao.StreamWaterQualityDao;
import com.example.cis4900.spring.template.data.models.StreamWaterQuality;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StreamWaterQualityServiceImpl implements StreamWaterQualityServices {

    private final StreamWaterQualityDao streamWaterQualityDao;

    public StreamWaterQualityServiceImpl(StreamWaterQualityDao streamWaterQualityDao) {
        this.streamWaterQualityDao = streamWaterQualityDao;
    }

    @Override
    public String addStreamWaterQualityData(StreamWaterQuality newStreamWaterQualityData) {
        try {
            streamWaterQualityDao.save(newStreamWaterQualityData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Saved";
    }

    @Override
    public StreamWaterQuality getStreamWaterQualityData(Integer id) {
        return streamWaterQualityDao.findById(id).orElse(null);
    }

    @Override
    public String updateStreamWaterQualityData(StreamWaterQuality updatedStreamWaterQualityData) {
        try {
            streamWaterQualityDao.save(updatedStreamWaterQualityData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Updated";
    }

    @Override
    public String deleteStreamWaterQualityData(Integer id) {
        try {
            streamWaterQualityDao.deleteById(id);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Deleted";
    }

    @Override
    public String deleteAllStreamWaterQualityData() {
        try {
            streamWaterQualityDao.deleteAll();
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Database is cleared";
    }

    @Override
    public Iterable<StreamWaterQuality> allStreamWaterQualityData() {
        return streamWaterQualityDao.findAll();
    }

    @Override
    public Integer countStreamWaterQualityData() {
        return streamWaterQualityDao.getCount();
    }

    @Override
    public List<StreamWaterQuality> getStreamWaterQualityByStation(String station) {
        return streamWaterQualityDao.findByStation(station);
    }

    @Override
    public List<StreamWaterQuality> getStreamWaterQualityByYear(Integer year) {
        return streamWaterQualityDao.findByYear(year);
    }
}
