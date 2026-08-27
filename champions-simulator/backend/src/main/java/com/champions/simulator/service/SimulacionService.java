package com.champions.simulator.service;

import com.champions.simulator.model.Equipo;
import com.champions.simulator.model.Partido;
import com.champions.simulator.repository.PartidoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Random;

@Service
public class SimulacionService {

    @Autowired
    private PartidoRepository partidoRepository;

    private final Random random = new Random();

    /**
     * Simula el resultado de un partido a partir de la fuerza ofensiva/defensiva
     * de cada equipo. Es un modelo sencillo, pensado como base del proyecto.
     */
    public Partido simularPartido(Partido partido) {
        Equipo local = partido.getEquipoLocal();
        Equipo visitante = partido.getEquipoVisitante();

        int golesLocal = calcularGoles(local.getFuerzaOfensiva(), visitante.getFuerzaDefensiva(), true);
        int golesVisitante = calcularGoles(visitante.getFuerzaOfensiva(), local.getFuerzaDefensiva(), false);

        partido.setGolesLocal(golesLocal);
        partido.setGolesVisitante(golesVisitante);
        partido.setSimulado(true);

        return partidoRepository.save(partido);
    }

    private int calcularGoles(int fuerzaAtaque, int fuerzaDefensaRival, boolean esLocal) {
        double base = (fuerzaAtaque - fuerzaDefensaRival / 2.0) / 20.0;
        double ventajaLocal = esLocal ? 0.3 : 0.0;
        double media = Math.max(0.2, base + ventajaLocal);

        return poisson(media);
    }

    // Genera un número de goles siguiendo una distribución de Poisson simplificada
    private int poisson(double media) {
        double l = Math.exp(-media);
        int k = 0;
        double p = 1.0;
        do {
            k++;
            p *= random.nextDouble();
        } while (p > l);
        return k - 1;
    }
}
