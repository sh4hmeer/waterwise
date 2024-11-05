package com.example.cis4900.spring.template.data;

import org.springframework.stereotype.Service;

import com.example.cis4900.spring.template.data.dao.IndustrialWastewaterDao;
import com.example.cis4900.spring.template.data.models.IndustrialWastewater;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.List;

@Service
public class IndustrialWastewaterServiceImpl implements IndustrialWastewaterServices {

    private static final Logger LOGGER = Logger.getLogger(IndustrialWastewaterServiceImpl.class.getName());

    private IndustrialWastewaterDao wastewaterDao;

    public IndustrialWastewaterServiceImpl(IndustrialWastewaterDao wastewaterDao){
        this.wastewaterDao = wastewaterDao;
    }

    @Override
    public String addWastewaterData(IndustrialWastewater newWastewaterData) {
        try {
            wastewaterDao.save(newWastewaterData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Saved";
    }

    @Override
    public IndustrialWastewater getWastewaterData(Integer id) {
        return wastewaterDao.findById(id).orElse(null);
    }

    @Override
    public String updateWastewaterData(IndustrialWastewater updatedWastewaterData) {
        try {
            wastewaterDao.save(updatedWastewaterData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Updated";
    }

    @Override
    public String deleteWastewaterData(Integer id) {
        try {
            wastewaterDao.deleteById(id);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Deleted";
    }

    @Override
    public String deleteAllWastewaterData() {
        try {
            wastewaterDao.deleteAll();
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Database is cleared";
    }

    @Override
    public Iterable<IndustrialWastewater> allWastewaterData() {
        return wastewaterDao.findAll();
    }

    @Override
    public Integer countWastewaterData() {
        return wastewaterDao.getCount();
    }

    // Fetch wastewater data from an external API
    public IndustrialWastewater fetchWastewaterData(String apiUrl) {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder(URI.create(apiUrl)).build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200) {
                // Parse and return wastewater data
                return parseWastewaterData(response.body());
            }
        } catch (IOException | InterruptedException e) {
            LOGGER.log(Level.WARNING, "Interrupted", e);
            Thread.currentThread().interrupt();
        }
        return null;
    }

    // Parse JSON data into an IndustrialWastewater object
    private IndustrialWastewater parseWastewaterData(String jsonData) {
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            return objectMapper.readValue(jsonData, IndustrialWastewater.class);
        } catch (IOException e) {
            LOGGER.log(Level.WARNING, "Context", e);
        }
        return null;
    }

    public List<IndustrialWastewater> getWastewaterByWorksName(String worksName) {
        return wastewaterDao.findByWorksName(worksName);
    }
}
