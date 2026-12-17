package com.alquiler.autos.controller;

import com.alquiler.autos.model.Auto;
import com.alquiler.autos.service.AutoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/autos")
@CrossOrigin(origins = "http://localhost:4200")
public class AutoController {

    @Autowired
    private AutoService autoService;

    // GET - listar
    @GetMapping
    public List<Auto> listarAutos() {
        return autoService.listarTodos();
    }

    // GET - por id
    @GetMapping("/{id}")
    public ResponseEntity<Auto> obtenerAuto(@PathVariable Long id) {
        Auto auto = autoService.obtenerPorId(id);
        if (auto != null) {
            return ResponseEntity.ok(auto);
        }
        return ResponseEntity.notFound().build();
    }

    // POST - crear
    @PostMapping
    public ResponseEntity<?> crearAuto(@RequestBody Auto auto) {
        try {
            auto.setId(null);
            return ResponseEntity.status(HttpStatus.CREATED).body(autoService.guardar(auto));
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Ya existe un auto con esa placa o faltan datos"));
        }
    }

    // PUT - actualizar
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarAuto(@PathVariable Long id, @RequestBody Auto auto) {
        try {
            Auto actualizado = autoService.actualizar(id, auto);
            if (actualizado != null) {
                return ResponseEntity.ok(actualizado);
            }
            return ResponseEntity.notFound().build();
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Ya existe un auto con esa placa o faltan datos"));
        }
    }

    // DELETE - eliminar
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarAuto(@PathVariable Long id) {
        if (autoService.obtenerPorId(id) == null) {
            return ResponseEntity.notFound().build();
        }
        try {
            autoService.eliminar(id);
            return ResponseEntity.noContent().build();
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "No se puede eliminar: el auto tiene alquileres registrados"));
        }
    }
}
