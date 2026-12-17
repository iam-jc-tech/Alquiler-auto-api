package com.alquiler.autos.controller;

import com.alquiler.autos.model.Alquiler;
import com.alquiler.autos.service.AlquilerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/alquileres")
@CrossOrigin(origins = "http://localhost:4200")
public class AlquilerController {

    @Autowired
    private AlquilerService alquilerService;

    // GET - listar
    @GetMapping
    public List<Alquiler> listarAlquileres() {
        return alquilerService.listarTodos();
    }

    // GET - por id
    @GetMapping("/{id}")
    public ResponseEntity<Alquiler> obtenerAlquiler(@PathVariable Long id) {
        Alquiler alquiler = alquilerService.obtenerPorId(id);
        if (alquiler != null) {
            return ResponseEntity.ok(alquiler);
        }
        return ResponseEntity.notFound().build();
    }

    // GET - alquileres de un auto
    @GetMapping("/auto/{autoId}")
    public List<Alquiler> listarPorAuto(@PathVariable Long autoId) {
        return alquilerService.listarPorAuto(autoId);
    }

    // POST - crear alquiler para un auto
    @PostMapping("/auto/{autoId}")
    public ResponseEntity<?> crearAlquiler(@PathVariable Long autoId, @RequestBody Alquiler alquiler) {
        try {
            Alquiler guardado = alquilerService.crearAlquiler(autoId, alquiler);
            return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
        } catch (IllegalStateException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", ex.getMessage()));
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    // PUT - actualizar alquiler (también puede cambiar de auto)
    @PutMapping("/{id}/auto/{autoId}")
    public ResponseEntity<?> actualizarAlquiler(@PathVariable Long id, @PathVariable Long autoId,
                                                @RequestBody Alquiler alquiler) {
        try {
            Alquiler actualizado = alquilerService.actualizarAlquiler(id, autoId, alquiler);
            if (actualizado != null) {
                return ResponseEntity.ok(actualizado);
            }
            return ResponseEntity.notFound().build();
        } catch (IllegalStateException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", ex.getMessage()));
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    // DELETE - eliminar
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAlquiler(@PathVariable Long id) {
        if (alquilerService.obtenerPorId(id) == null) {
            return ResponseEntity.notFound().build();
        }
        alquilerService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
