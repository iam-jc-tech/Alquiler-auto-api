package com.alquiler.autos.repository;

import com.alquiler.autos.model.Auto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AutoRepository extends JpaRepository<Auto, Long> {
    List<Auto> findByDisponibilidadTrue();
}