package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.data.DataServices;
import com.example.cis4900.spring.template.data.models.Data;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/data")
public class DataController {

    private DataServices dataServices;

    DataController(DataServices dataServices) {
        this.dataServices = dataServices;
    }

    @PostMapping("/add")
    public String addData(@RequestBody Data newData) {
        return dataServices.addData(newData);
    }

    @GetMapping("/get/{id}")
    public Data getData(@PathVariable Integer id) {
        return dataServices.getData(id);
    }

    @PutMapping("/update")
    public String updateData(@RequestBody Data updatedData) {
        return dataServices.updateData(updatedData);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteData(@PathVariable Integer id) {
        return dataServices.deleteData(id);
    }

    @DeleteMapping("/deleteAll")
    public String deleteAllData() {
        return dataServices.deleteAllData();
    }

    @GetMapping("/all")
    public Iterable<Data> allData() {
        return dataServices.allData();
    }

    @GetMapping("/count")
    public Integer count() {
        return dataServices.count();
    }
}