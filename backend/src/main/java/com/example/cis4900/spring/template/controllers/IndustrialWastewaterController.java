package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.data.IndustrialWastewaterServices;
import com.example.cis4900.spring.template.data.models.IndustrialWastewater;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

@RestController
@RequestMapping(path = "/api/wastewater")
public class IndustrialWastewaterController {

    private IndustrialWastewaterServices wastewaterServices;

    IndustrialWastewaterController(IndustrialWastewaterServices wastewaterServices) {
        this.wastewaterServices = wastewaterServices;
    }

    @PostMapping("/add")
    public String addWastewaterData(@RequestBody IndustrialWastewater newWastewaterData) {
        return wastewaterServices.addWastewaterData(newWastewaterData);
    }

    @GetMapping("/get/{id}")
    public IndustrialWastewater getWastewaterData(@PathVariable Integer id) {
        return wastewaterServices.getWastewaterData(id);
    }

    @PutMapping("/update")
    public String updateWastewaterData(@RequestBody IndustrialWastewater updatedWastewaterData) {
        return wastewaterServices.updateWastewaterData(updatedWastewaterData);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteWastewaterData(@PathVariable Integer id) {
        return wastewaterServices.deleteWastewaterData(id);
    }

    @DeleteMapping("/deleteAll")
    public String deleteAllWastewaterData() {
        return wastewaterServices.deleteAllWastewaterData();
    }

    @GetMapping("/all")
    public Iterable<IndustrialWastewater> allWastewaterData() {
        return wastewaterServices.allWastewaterData();
    }

    @GetMapping("/count")
    public Integer countWastewaterData() {
        return wastewaterServices.countWastewaterData();
    }

    @GetMapping("/filter")
    public @ResponseBody List<IndustrialWastewater> filterByWorksName(@RequestParam String worksName) {
        return wastewaterServices.getWastewaterByWorksName(worksName);
    }
}
