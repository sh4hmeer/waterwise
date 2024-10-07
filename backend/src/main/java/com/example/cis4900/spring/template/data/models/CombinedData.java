package com.example.cis4900.spring.template.data.models;



public class CombinedData {
    private Data waterQuality;
    private Data wastewater;

    public CombinedData(Data waterQuality, Data wastewater) {
        this.waterQuality = waterQuality;
        this.wastewater = wastewater;
    }

    // Getters and setters for both fields
    public Data getWaterQuality() {
        return waterQuality;
    }

    public void setWaterQuality(Data waterQuality) {
        this.waterQuality = waterQuality;
    }

    public Data getWastewater() {
        return wastewater;
    }

    public void setWastewater(Data wastewater) {
        this.wastewater = wastewater;
    }
}