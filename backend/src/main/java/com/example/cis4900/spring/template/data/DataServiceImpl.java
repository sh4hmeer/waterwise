package com.example.cis4900.spring.template.data;

import org.springframework.stereotype.Service;

import com.example.cis4900.spring.template.data.dao.Datadao;
import com.example.cis4900.spring.template.data.models.Data;
import com.example.cis4900.spring.template.data.models.CombinedData;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.logging.Level;
import java.util.logging.Logger;

@Service
public class DataServiceImpl implements DataServices {

    private static final Logger LOGGER = Logger.getLogger(DataServiceImpl.class.getName());

    private Datadao datadao;

    public DataServiceImpl(Datadao datadao) {
        this.datadao = datadao;
    }

    @Override
    public String addData(Data newData) {
        try {
            datadao.save(newData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Saved";
    }

    @Override
    public Data getData(Integer id) {
        return datadao.findById(id).orElse(null);
    }

    @Override
    public String updateData(Data updatedData) {
        try {
            datadao.save(updatedData);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Updated";
    }

    @Override
    public String deleteData(Integer id) {
        try {
            datadao.deleteById(id);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Deleted";
    }

    @Override
    public String deleteAllData() {
        try {
            datadao.deleteAll();
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Database is cleared";
    }

    @Override
    public Iterable<Data> allData() {
        return datadao.findAll();
    }

    @Override
    public Integer count() {
        return datadao.getCount();
    }

    // get both water quality and wastewater data and combine them
    @Override
    public CombinedData fetchCombinedData(String waterApiUrl, String wastewaterApiUrl) {
        Data waterData = fetchWaterQualityData(waterApiUrl);
        Data wastewaterData = fetchWastewaterData(wastewaterApiUrl);

        // combine both data sets into a single object
        return new CombinedData(waterData, wastewaterData);
    }

    // get water quality data from the Python API
    public Data fetchWaterQualityData(String apiUrl) {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder(URI.create(apiUrl)).build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200) {
                // parse and return water quality   data
                return parseData(response.body());
            }
        } catch (IOException | InterruptedException e) {
            LOGGER.log(Level.WARNING, "Interrupted", e);
            Thread.currentThread().interrupt();
        }
        return null;
    }

    // get wastewater data from the Python API
    public Data fetchWastewaterData(String apiUrl) {
        HttpClient client = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder(URI.create(apiUrl)).build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200) {
                // parse and return wastewater data
                return parseData(response.body());
            }
        } catch (IOException | InterruptedException e) {
            LOGGER.log(Level.WARNING, "Interrupted", e);
            Thread.currentThread().interrupt();
        }
        return null;
    }

    // parse JSON data into a Data object
    private Data parseData(String jsonData) {
        ObjectMapper objectMapper = new ObjectMapper();
        try {
            return objectMapper.readValue(jsonData, Data.class);
        } catch (IOException e) {
            LOGGER.log(Level.WARNING, "Context", e);
        }
        return null;
    }
}