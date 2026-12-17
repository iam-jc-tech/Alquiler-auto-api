package com.alquiler.autos.service;

import com.alquiler.autos.model.Alquiler;
import com.alquiler.autos.model.Auto;
import com.alquiler.autos.repository.AlquilerRepository;
import com.alquiler.autos.repository.AutoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlquilerService {

    @Autowired
    private AlquilerRepository alquilerRepository;

    @Autowired
    private AutoRepository autoRepository;

    public List<Alquiler> listarTodos() {
        return alquilerRepository.findAll();
    }

    public Alquiler obtenerPorId(Long id) {
        return alquilerRepository.findById(id).orElse(null);
    }

    public List<Alquiler> listarPorAuto(Long autoId) {
        return alquilerRepository.findByAutoId(autoId);
    }

    public Alquiler crearAlquiler(Long autoId, Alquiler alquiler) {
        Auto auto = autoRepository.findById(autoId)
                .orElseThrow(() -> new RuntimeException("Auto no encontrado"));

        if (!auto.isDisponibilidad()) {
            throw new RuntimeException("El auto no está disponible");
        }

        validarFechas(alquiler);

        List<Alquiler> choques = alquilerRepository.buscarSolapamientos(
                autoId, alquiler.getFechaInicio(), alquiler.getFechaFin()
        );

        if (!choques.isEmpty()) {
            throw new IllegalStateException("El horario seleccionado ya está ocupado");
        }

        alquiler.setId(null);
        alquiler.setAuto(auto);
        return alquilerRepository.save(alquiler);
    }

    public Alquiler actualizarAlquiler(Long id, Long autoId, Alquiler datosNuevos) {
        Alquiler existente = alquilerRepository.findById(id).orElse(null);
        if (existente == null) {
            return null;
        }

        Auto auto = autoRepository.findById(autoId)
                .orElseThrow(() -> new RuntimeException("Auto no encontrado"));

        validarFechas(datosNuevos);

        // Revisa choques de horario sin contar este mismo alquiler
        boolean hayChoque = alquilerRepository.buscarSolapamientos(
                autoId, datosNuevos.getFechaInicio(), datosNuevos.getFechaFin()
        ).stream().anyMatch(a -> !a.getId().equals(id));

        if (hayChoque) {
            throw new IllegalStateException("El horario seleccionado ya está ocupado");
        }

        existente.setAuto(auto);
        existente.setClienteNombre(datosNuevos.getClienteNombre());
        existente.setFechaInicio(datosNuevos.getFechaInicio());
        existente.setFechaFin(datosNuevos.getFechaFin());
        return alquilerRepository.save(existente);
    }

    public void eliminar(Long id) {
        alquilerRepository.deleteById(id);
    }

    private void validarFechas(Alquiler alquiler) {
        if (alquiler.getClienteNombre() == null || alquiler.getClienteNombre().isBlank()) {
            throw new RuntimeException("El nombre del cliente es obligatorio");
        }
        if (alquiler.getFechaInicio() == null || alquiler.getFechaFin() == null
                || !alquiler.getFechaInicio().isBefore(alquiler.getFechaFin())) {
            throw new RuntimeException("Rango de horario inválido");
        }
    }
}
