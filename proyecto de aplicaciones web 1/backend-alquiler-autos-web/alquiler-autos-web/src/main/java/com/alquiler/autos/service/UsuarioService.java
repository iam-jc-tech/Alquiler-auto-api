package com.alquiler.autos.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.alquiler.autos.model.Rol;
import com.alquiler.autos.model.Usuario;
import com.alquiler.autos.repository.RolRepository;
import com.alquiler.autos.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuRepo;

    @Autowired
    private RolRepository rolRepo;

    public List<Usuario> listarUsuario() {
        return usuRepo.findAll();
    }

    public Usuario obtenerUsuario(Long id) {
        return usuRepo.findById(id).orElse(null);
    }

    public void eliminarUsuario(Long id) {
        usuRepo.deleteById(id);
    }

    public Usuario validarLogin(String correo, String contraseña) {
        return usuRepo.findByCorreoAndContraseña(correo, contraseña).orElse(null);
    }

    public Usuario guardarUsuario(Usuario us) {
        us.setIdUsuario(null);
        us.setRol(buscarRol(us.getRol()));
        if (us.getFechaRegistro() == null) {
            us.setFechaRegistro(LocalDateTime.now());
        }
        return usuRepo.save(us);
    }

    public Usuario updateUsuario(Long id, Usuario datosNuevos) {
        return usuRepo.findById(id).map(usuarioExistente -> {
            usuarioExistente.setNombre(datosNuevos.getNombre());
            usuarioExistente.setApellido(datosNuevos.getApellido());
            usuarioExistente.setCorreo(datosNuevos.getCorreo());
            usuarioExistente.setContraseña(datosNuevos.getContraseña());
            if (datosNuevos.getRol() != null) {
                usuarioExistente.setRol(buscarRol(datosNuevos.getRol()));
            }
            return usuRepo.save(usuarioExistente);
        }).orElse(null);
    }

    /**
     * Si el JSON trae un rol con idRol, se usa ese rol.
     * Si no trae rol, se asigna el rol CLIENTE por defecto.
     */
    private Rol buscarRol(Rol rol) {
        if (rol != null && rol.getIdRol() != null) {
            return rolRepo.findById(rol.getIdRol())
                    .orElseThrow(() -> new RuntimeException("El rol seleccionado no existe"));
        }
        return rolRepo.findByNombreRol("CLIENTE")
                .orElseThrow(() -> new RuntimeException("El rol CLIENTE no existe en la base de datos"));
    }
}
