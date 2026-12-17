package com.alquiler.autos.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.alquiler.autos.model.Rol;
import com.alquiler.autos.service.RolService;

@RestController
@RequestMapping("/api/roles")
@CrossOrigin(origins = "http://localhost:4200")
public class RolController {

    @Autowired
    private RolService rolService;

    // GET - listar
    @GetMapping
    public ResponseEntity<List<Rol>> listarRoles() {
        return ResponseEntity.ok(rolService.listarRol());
    }

    // GET - por id
    @GetMapping("/{idRol}")
    public ResponseEntity<Rol> obtenerRol(@PathVariable Long idRol) {
        Rol rol = rolService.obtenerRol(idRol);
        if (rol != null) {
            return ResponseEntity.ok(rol);
        }
        return ResponseEntity.notFound().build();
    }

    // POST - crear
    @PostMapping
    public ResponseEntity<?> guardarRol(@RequestBody Rol rol) {
        try {
            rol.setIdRol(null);
            Rol nuevoRol = rolService.guardarRol(rol);
            return ResponseEntity.status(HttpStatus.CREATED).body(nuevoRol);
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Ya existe un rol con ese nombre"));
        }
    }

    // PUT - actualizar
    @PutMapping("/{idRol}")
    public ResponseEntity<?> actualizarRol(@PathVariable Long idRol, @RequestBody Rol rol) {
        try {
            Rol actualizado = rolService.updateRol(idRol, rol);
            if (actualizado != null) {
                return ResponseEntity.ok(actualizado);
            }
            return ResponseEntity.notFound().build();
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Ya existe un rol con ese nombre"));
        }
    }

    // DELETE - eliminar
    @DeleteMapping("/{idRol}")
    public ResponseEntity<?> eliminarRol(@PathVariable Long idRol) {
        Rol existente = rolService.obtenerRol(idRol);
        if (existente == null) {
            return ResponseEntity.notFound().build();
        }
        try {
            rolService.eliminarRol(idRol);
            return ResponseEntity.noContent().build();
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "No se puede eliminar: hay usuarios con este rol"));
        }
    }
}
