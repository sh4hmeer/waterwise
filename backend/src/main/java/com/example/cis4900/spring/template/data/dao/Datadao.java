package com.example.cis4900.spring.template.data.dao;

import com.example.cis4900.spring.template.data.models.Data;


import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface Datadao extends CrudRepository<Data, Integer> {

    @Query("SELECT COUNT(*) FROM Data")
    Integer getCount();
}
