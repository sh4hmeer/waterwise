package com.example.cis4900.spring.template.data;

import com.example.cis4900.spring.template.data.models.IndustrialWastewater;

public interface IndustrialWastewaterServices {

    public String addWastewaterData(IndustrialWastewater newWastewaterData);
    
    public IndustrialWastewater getWastewaterData(Integer id);
    
    public String updateWastewaterData(IndustrialWastewater updatedWastewaterData);
    
    public String deleteWastewaterData(Integer id);
    
    public String deleteAllWastewaterData();
    
    public Iterable<IndustrialWastewater> allWastewaterData();
    
    public Integer countWastewaterData();
}
