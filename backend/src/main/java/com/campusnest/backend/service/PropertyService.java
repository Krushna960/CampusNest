package com.campusnest.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.campusnest.backend.entity.Property;
import com.campusnest.backend.repository.PropertyRepository;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public List<Property> getAvailableProperties() {
        return propertyRepository.findByAvailableTrue();
    }

    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Property not found with ID: " + id));
    }

    public Property addProperty(Property property) {
        property.setId(null);
        return propertyRepository.save(property);
    }

    public Property updateProperty(Long id, Property updatedProperty) {
        Property existing = getPropertyById(id);

        existing.setTitle(updatedProperty.getTitle());
        existing.setPropertyType(updatedProperty.getPropertyType());
        existing.setLocation(updatedProperty.getLocation());
        existing.setRent(updatedProperty.getRent());
        existing.setDeposit(updatedProperty.getDeposit());
        existing.setDescription(updatedProperty.getDescription());
        existing.setBedrooms(updatedProperty.getBedrooms());
        existing.setFurnished(updatedProperty.getFurnished());
        existing.setAvailable(updatedProperty.getAvailable());

        return propertyRepository.save(existing);
    }

    public void deleteProperty(Long id) {
        Property property = getPropertyById(id);
        propertyRepository.delete(property);
    }
}