package com.alquiler.autos.model;

import java.time.LocalDateTime;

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
@Table(name="usuario")
@Entity
public class Usuario {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long idUsuario;
	
	@Column(name = "nombres")
	private String nombre;
	
	@Column(name = "apellido")
	private String apellido;
	
	@Column(name="email")
	private String correo;
	
	@Column(name="password")
	private String contraseña;
	
	@Column(name="fecha_registro")
	private LocalDateTime fechaRegistro;
	@ManyToOne
    @JoinColumn(name = "id_rol", nullable = false) 
    private Rol rol;

}
