package com.example.cis4900.spring.template.data;

import com.example.cis4900.spring.template.data.models.Data;

public interface DataServices {

    public String addData(Data newData);
   
    public Data getData(Integer id);
   
    public String updateData(Data updatedData);
  
    public String deleteData(Integer id);
   
    public String deleteAllData();
  
    public Iterable<Data> allData();
  
    public Integer count();
}