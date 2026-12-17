package com.alquiler.autos.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
@Data
@Entity
@Table(name = "autos")
public class Auto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String marca;

    @Column(nullable = false)
    private String modelo;

    @Column(nullable = false)
    private String color;

    @Column(nullable = false)
    private boolean usaGasolina;

    @Column(nullable = false)
    private int capacidad;

    @Column(nullable = false)
    private boolean disponibilidad;

    @Column(nullable = false)
    private String cajaCambios;

    @Column(nullable = false, unique = true)
    private String placa;

    @Column(nullable = false)
    private String imagen;
}