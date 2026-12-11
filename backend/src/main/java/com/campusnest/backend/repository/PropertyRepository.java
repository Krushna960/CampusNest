package com.campusnest.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.campusnest.backend.entity.Property;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {

    List<Property> findByAvailableTrue();

    List<Property> findByLocationContainingIgnoreCase(String location);

    List<Property> findByPropertyTypeIgnoreCase(String propertyType);
}
