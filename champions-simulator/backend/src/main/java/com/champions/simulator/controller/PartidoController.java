package com.champions.simulator.controller;

import com.champions.simulator.model.Equipo;
import com.champions.simulator.model.Partido;
import com.champions.simulator.repository.EquipoRepository;
import com.champions.simulator.repository.PartidoRepository;
import com.champions.simulator.service.SimulacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/partidos")
@CrossOrigin(origins = "*")
public class PartidoController {

    @Autowired
    private PartidoRepository partidoRepository;

    @Autowired
    private EquipoRepository equipoRepository;

    @Autowired
    private SimulacionService simulacionService;

    @GetMapping
    public List<Partido> listar() {
        return partidoRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Partido> obtener(@PathVariable Long id) {
        return partidoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Crea un partido pendiente entre dos equipos (sin resultado aún)
    @PostMapping
    public ResponseEntity<Partido> crear(@RequestBody Map<String, Object> body) {
        Long localId = Long.valueOf(body.get("equipoLocalId").toString());
        Long visitanteId = Long.valueOf(body.get("equipoVisitanteId").toString());
        String fase = (String) body.getOrDefault("fase", "Fase de liga");

        Equipo local = equipoRepository.findById(localId).orElseThrow();
        Equipo visitante = equipoRepository.findById(visitanteId).orElseThrow();

        Partido partido = new Partido();
        partido.setEquipoLocal(local);
        partido.setEquipoVisitante(visitante);
        partido.setFase(fase);
        partido.setSimulado(false);

        return ResponseEntity.ok(partidoRepository.save(partido));
    }

    // Simula el resultado de un partido ya creado
    @PostMapping("/{id}/simular")
    public ResponseEntity<Partido> simular(@PathVariable Long id) {
        return partidoRepository.findById(id)
                .map(partido -> ResponseEntity.ok(simulacionService.simularPartido(partido)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Actualiza el resultado de un partido manualmente
    @PutMapping("/{id}")
    public ResponseEntity<Partido> actualizar(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return partidoRepository.findById(id)
                .map(partido -> {
                    Integer golesLocal = body.get("golesLocal") != null ? 
                        Integer.valueOf(body.get("golesLocal").toString()) : 0;
                    Integer golesVisitante = body.get("golesVisitante") != null ? 
                        Integer.valueOf(body.get("golesVisitante").toString()) : 0;
                    
                    partido.setGolesLocal(golesLocal);
                    partido.setGolesVisitante(golesVisitante);
                    partido.setSimulado(true);
                    
                    return ResponseEntity.ok(partidoRepository.save(partido));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!partidoRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        partidoRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
