package com.example.cis4900.spring.template.data;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.cis4900.spring.template.data.dao.Datadao;
import com.example.cis4900.spring.template.data.models.Data;

@Service
public class DataServiceImpl implements DataServices {

    @Autowired
    private Datadao datadao;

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
}