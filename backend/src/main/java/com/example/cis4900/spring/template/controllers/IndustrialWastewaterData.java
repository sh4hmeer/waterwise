package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.data.IndustrialWastewaterServices;
import com.example.cis4900.spring.template.data.models.IndustrialWastewater;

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
@RequestMapping(path = "/api/wastewater")
public class IndustrialWastewaterController {

    private IndustrialWastewaterServices wastewaterServices;

    @Autowired
    IndustrialWastewaterController(IndustrialWastewaterServices wastewaterServices) {
        this.wastewaterServices = wastewaterServices;
    }

    @PostMapping("/add")
    private @ResponseBody String addWastewaterData(@RequestBody IndustrialWastewater newWastewaterData) {
        return wastewaterServices.addWastewaterData(newWastewaterData);
    }

    @GetMapping("/get/{id}")
    private @ResponseBody IndustrialWastewater getWastewaterData(@PathVariable Integer id) {
        return wastewaterServices.getWastewaterData(id);
    }

    @PutMapping("/update")
    private @ResponseBody String updateWastewaterData(@RequestBody IndustrialWastewater updatedWastewaterData) {
        return wastewaterServices.updateWastewaterData(updatedWastewaterData);
    }

    @DeleteMapping("/delete/{id}")
    private @ResponseBody String deleteWastewaterData(@PathVariable Integer id) {
        return wastewaterServices.deleteWastewaterData(id);
    }

    @DeleteMapping("/deleteAll")
    private @ResponseBody String deleteAllWastewaterData() {
        return wastewaterServices.deleteAllWastewaterData();
    }

    @GetMapping("/all")
    private @ResponseBody Iterable<IndustrialWastewater> allWastewaterData() {
        return wastewaterServices.allWastewaterData();
    }

    @GetMapping("/count")
    private @ResponseBody Integer countWastewaterData() {
        return wastewaterServices.countWastewaterData();
    }
}
