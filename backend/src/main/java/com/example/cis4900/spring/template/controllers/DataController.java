package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.data.DataServices;
import com.example.cis4900.spring.template.data.models.Data;
import com.example.cis4900.spring.template.data.models.CombinedData;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/data")
public class DataController {

    private DataServices dataServices;

    @Autowired
    DataController(DataServices dataServices) {
        this.dataServices = dataServices;
    }

    @PostMapping("/add")
    private @ResponseBody String addData(@RequestBody Data newData) {
        return dataServices.addData(newData);
    }

    @GetMapping("/get/{id}")
    private @ResponseBody Data getData(@PathVariable Integer id) {
        return dataServices.getData(id);
    }

    @GetMapping("/combined")
     private @ResponseBody CombinedData getCombinedData() {
        String waterApiUrl = "http://localhost:8000/api/water-quality";  // change to actual Python API URL
        String wastewaterApiUrl = "http://localhost:8000/api/wastewater"; // change to actual Python API URL
        return dataServices.fetchCombinedData(waterApiUrl, wastewaterApiUrl);
    }


    @PutMapping("/update")
    private @ResponseBody String updateData(@RequestBody Data updatedData) {
        return dataServices.updateData(updatedData);
    }

    @DeleteMapping("/delete/{id}")
    private @ResponseBody String deleteData(@PathVariable Integer id) {
        return dataServices.deleteData(id);
    }

    @DeleteMapping("/deleteAll")
    private @ResponseBody String deleteAllData() {
        return dataServices.deleteAllData();
    }

    @GetMapping("/all")
    private @ResponseBody Iterable<Data> allData() {
        return dataServices.allData();
    }

    @GetMapping("/count")
    private @ResponseBody Integer count() {
        return dataServices.count();
    }
}