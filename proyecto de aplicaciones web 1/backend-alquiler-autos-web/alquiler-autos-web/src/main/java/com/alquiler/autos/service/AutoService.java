package com.alquiler.autos.service;

import com.alquiler.autos.model.Auto;
import com.alquiler.autos.repository.AutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AutoService {

    @Autowired
    private AutoRepository autoRepository;

    public List<Auto> listarTodos() {
        return autoRepository.findAll();
    }

    public List<Auto> listarDisponibles() {
        return autoRepository.findByDisponibilidadTrue();
    }

    public Auto guardar(Auto auto) {
        return autoRepository.saveAndFlush(auto);
    }

    public Auto obtenerPorId(Long id) {
        return autoRepository.findById(id).orElse(null);
    }

    public Auto actualizar(Long id, Auto datosNuevos) {
        return autoRepository.findById(id).map(auto -> {
            auto.setMarca(datosNuevos.getMarca());
            auto.setModelo(datosNuevos.getModelo());
            auto.setColor(datosNuevos.getColor());
            auto.setUsaGasolina(datosNuevos.isUsaGasolina());
            auto.setCapacidad(datosNuevos.getCapacidad());
            auto.setDisponibilidad(datosNuevos.isDisponibilidad());
            auto.setCajaCambios(datosNuevos.getCajaCambios());
            auto.setPlaca(datosNuevos.getPlaca());
            auto.setImagen(datosNuevos.getImagen());
            return autoRepository.saveAndFlush(auto);
        }).orElse(null);
    }

    public void eliminar(Long id) {
        autoRepository.deleteById(id);
        autoRepository.flush();
    }
}
