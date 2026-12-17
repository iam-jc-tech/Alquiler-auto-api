package com.alquiler.autos.repository;

import com.alquiler.autos.model.Alquiler;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface AlquilerRepository extends JpaRepository<Alquiler, Long> {

    List<Alquiler> findByAutoId(Long autoId);

    @Query("""
        SELECT a FROM Alquiler a
        WHERE a.auto.id = :autoId
          AND a.fechaInicio < :fin
          AND a.fechaFin > :inicio
    """)
    List<Alquiler> buscarSolapamientos(
            @Param("autoId") Long autoId,
            @Param("inicio") LocalDateTime inicio,
            @Param("fin") LocalDateTime fin
    );
}