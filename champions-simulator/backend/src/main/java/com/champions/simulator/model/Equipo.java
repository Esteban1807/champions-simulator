package com.champions.simulator.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "equipos")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Equipo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String nombre;

    @Column(length = 100)
    private String pais;

    @Column(name = "fuerza_ofensiva")
    private Integer fuerzaOfensiva; // 1-100, usado para el simulador

    @Column(name = "fuerza_defensiva")
    private Integer fuerzaDefensiva; // 1-100, usado para el simulador
}
