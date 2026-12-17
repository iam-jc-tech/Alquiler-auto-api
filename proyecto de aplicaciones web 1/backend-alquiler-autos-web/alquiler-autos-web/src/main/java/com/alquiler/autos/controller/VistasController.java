package com.alquiler.autos.controller;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;


public class VistasController {
	@GetMapping("/login")
    public String mostrarLogin() {
        return "login"; // Busca templates/login.html
    }

    @GetMapping("/main/index")
    public String mostrarMain() {
        return "main/index"; // Busca templates/main/index.html
    }

    @GetMapping("/admin/dashboard")
    public String mostrarAdmin() {
        return "admin/dashboard"; // Busca templates/admin/dashboard.html
    }

}
