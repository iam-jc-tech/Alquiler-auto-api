package com.alquiler.autos.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.alquiler.autos.model.Rol;
import com.alquiler.autos.repository.RolRepository;

@Service
public class RolService {

    @Autowired
    private RolRepository rolRepo;

    public List<Rol> listarRol() {
        return rolRepo.findAll();
    }

    public Rol obtenerRol(Long idRol) {
        return rolRepo.findById(idRol).orElse(null);
    }

    public Rol guardarRol(Rol rol) {
        return rolRepo.saveAndFlush(rol);
    }

    public void eliminarRol(Long idRol) {
        rolRepo.deleteById(idRol);
        rolRepo.flush();
    }

    public Rol updateRol(Long idRol, Rol datosNuevos) {
        return rolRepo.findById(idRol).map(rolExistente -> {
            rolExistente.setNombreRol(datosNuevos.getNombreRol());
            rolExistente.setDescripcion(datosNuevos.getDescripcion());
            return rolRepo.saveAndFlush(rolExistente);
        }).orElse(null);
    }
}
