import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Alert,
  ScrollView,
  Picker,
  Modal,
} from "react-native";
import { obtenerEquipos, obtenerPartidos, crearPartido, actualizarPartido } from "../services/api";

export default function HomeScreen() {
  const [equipos, setEquipos] = useState([]);
  const [partidos, setPartidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [modalEquiposVisible, setModalEquiposVisible] = useState(false);
  
  // Crear partido
  const [equipoLocalId, setEquipoLocalId] = useState("");
  const [equipoVisitanteId, setEquipoVisitanteId] = useState("");
  
  // Actualizar resultado
  const [editandoId, setEditandoId] = useState(null);
  const [golesLocal, setGolesLocal] = useState("");
  const [golesVisitante, setGolesVisitante] = useState("");

  const cargarDatos = async () => {
    try {
      setCargando(true);
      const [resEquipos, resPartidos] = await Promise.all([
        obtenerEquipos(),
        obtenerPartidos(),
      ]);
      setEquipos(resEquipos.data);
      setPartidos(resPartidos.data);
    } catch (error) {
      console.error("Error cargando datos:", error.message);
      Alert.alert("Error", "No se pudieron cargar los datos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleCrearPartido = async () => {
    if (!equipoLocalId || !equipoVisitanteId) {
      Alert.alert("Error", "Selecciona ambos equipos");
      return;
    }
    if (equipoLocalId === equipoVisitanteId) {
      Alert.alert("Error", "Los equipos deben ser diferentes");
      return;
    }
    try {
      await crearPartido(parseInt(equipoLocalId), parseInt(equipoVisitanteId), "Liga");
      Alert.alert("Éxito", "Partido creado correctamente");
      setEquipoLocalId("");
      setEquipoVisitanteId("");
      cargarDatos();
    } catch (error) {
      console.error("Error creando partido:", error.message);
      Alert.alert("Error", "No se pudo crear el partido");
    }
  };

  const handleActualizarResultado = async (id) => {
    if (golesLocal === "" || golesVisitante === "") {
      Alert.alert("Error", "Ingresa los goles de ambos equipos");
      return;
    }
    try {
      await actualizarPartido(id, parseInt(golesLocal), parseInt(golesVisitante));
      Alert.alert("Éxito", `Resultado actualizado: ${golesLocal} - ${golesVisitante}`);
      setEditandoId(null);
      setGolesLocal("");
      setGolesVisitante("");
      cargarDatos();
    } catch (error) {
      console.error("Error actualizando resultado:", error.message);
      Alert.alert("Error", "No se pudo actualizar el resultado");
    }
  };

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#00d1b2" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>⚽ Champions Simulator 26/27</Text>

      <TouchableOpacity 
        style={styles.botonVerEquipos}
        onPress={() => setModalEquiposVisible(true)}
      >
        <Text style={styles.botonTexto}>Ver Equipos ({equipos.length})</Text>
      </TouchableOpacity>

      <Modal
        visible={modalEquiposVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalEquiposVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Equipos</Text>
            <FlatList
              data={equipos}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <View style={styles.equipoCard}>
                  <Text style={styles.equipoNombre}>{item.nombre}</Text>
                  <Text style={styles.equipoDato}>ATA: {item.fuerzaOfensiva}</Text>
                  <Text style={styles.equipoDato}>DEF: {item.fuerzaDefensiva}</Text>
                </View>
              )}
            />
            <TouchableOpacity 
              style={styles.botonCerrar}
              onPress={() => setModalEquiposVisible(false)}
            >
              <Text style={styles.botonTexto}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Text style={styles.subtitulo}>Crear Partido</Text>
      <View style={styles.formulario}>
        <Text style={styles.label}>Equipo Local:</Text>
        <Picker
          selectedValue={equipoLocalId}
          onValueChange={(itemValue) => setEquipoLocalId(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecciona un equipo" value="" />
          {equipos.map((equipo) => (
            <Picker.Item key={equipo.id} label={equipo.nombre} value={equipo.id.toString()} />
          ))}
        </Picker>

        <Text style={styles.label}>Equipo Visitante:</Text>
        <Picker
          selectedValue={equipoVisitanteId}
          onValueChange={(itemValue) => setEquipoVisitanteId(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecciona un equipo" value="" />
          {equipos.map((equipo) => (
            <Picker.Item key={equipo.id} label={equipo.nombre} value={equipo.id.toString()} />
          ))}
        </Picker>

        <TouchableOpacity style={styles.botonCrear} onPress={handleCrearPartido}>
          <Text style={styles.botonTexto}>Crear Partido</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitulo}>Partidos</Text>
      <FlatList
        scrollEnabled={false}
        data={partidos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.partidoCard}>
            {editandoId === item.id ? (
              <View style={styles.editarForm}>
                <Text style={styles.equipoTexto}>{item.equipoLocal?.nombre}</Text>
                <TextInput
                  style={styles.inputGoles}
                  placeholder="Goles"
                  placeholderTextColor="#9fb3c8"
                  value={golesLocal}
                  onChangeText={setGolesLocal}
                  keyboardType="numeric"
                />
                <Text style={styles.vs}>vs</Text>
                <TextInput
                  style={styles.inputGoles}
                  placeholder="Goles"
                  placeholderTextColor="#9fb3c8"
                  value={golesVisitante}
                  onChangeText={setGolesVisitante}
                  keyboardType="numeric"
                />
                <Text style={styles.equipoTexto}>{item.equipoVisitante?.nombre}</Text>
                <TouchableOpacity
                  style={styles.botonGuardar}
                  onPress={() => handleActualizarResultado(item.id)}
                >
                  <Text style={styles.botonTexto}>Guardar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.botonCancelar}
                  onPress={() => setEditandoId(null)}
                >
                  <Text style={styles.botonTexto}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.partidoContenido}>
                <Text style={styles.partidoTexto}>
                  {item.equipoLocal?.nombre} {item.golesLocal !== null ? item.golesLocal : "-"} vs{" "}
                  {item.golesVisitante !== null ? item.golesVisitante : "-"} {item.equipoVisitante?.nombre}
                </Text>
                <TouchableOpacity
                  style={styles.boton}
                  onPress={() => {
                    setEditandoId(item.id);
                    setGolesLocal(item.golesLocal?.toString() || "");
                    setGolesVisitante(item.golesVisitante?.toString() || "");
                  }}
                >
                  <Text style={styles.botonTexto}>Editar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b1622", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b1622" },
  titulo: { fontSize: 22, fontWeight: "bold", color: "#fff", marginBottom: 16 },
  subtitulo: { fontSize: 16, fontWeight: "600", color: "#00d1b2", marginTop: 12, marginBottom: 8 },
  botonVerEquipos: { backgroundColor: "#00d1b2", paddingVertical: 12, borderRadius: 8, alignItems: "center", marginBottom: 16 },
  equipoCard: {
    backgroundColor: "#132436",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  equipoNombre: { color: "#fff", fontWeight: "bold", marginBottom: 4 },
  equipoDato: { color: "#9fb3c8", fontSize: 12 },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#0b1622",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: "80%",
  },
  modalTitulo: { fontSize: 20, fontWeight: "bold", color: "#fff", marginBottom: 12, textAlign: "center" },
  formulario: { backgroundColor: "#132436", padding: 12, borderRadius: 10, marginBottom: 12 },
  label: { color: "#fff", fontWeight: "600", marginBottom: 4 },
  picker: { backgroundColor: "#0b1622", color: "#fff", marginBottom: 8 },
  botonCrear: { backgroundColor: "#00d1b2", paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  partidoCard: {
    backgroundColor: "#132436",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  partidoContenido: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  partidoTexto: { color: "#fff", flex: 1 },
  boton: { backgroundColor: "#00d1b2", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  botonTexto: { color: "#0b1622", fontWeight: "bold", fontSize: 14 },
  editarForm: { flexDirection: "column", alignItems: "center" },
  equipoTexto: { color: "#fff", fontWeight: "600", marginBottom: 8 },
  inputGoles: {
    backgroundColor: "#0b1622",
    color: "#fff",
    padding: 8,
    marginBottom: 8,
    borderRadius: 8,
    borderColor: "#00d1b2",
    borderWidth: 1,
    width: 60,
  },
  vs: { color: "#fff", marginBottom: 8, fontWeight: "bold" },
  botonGuardar: { backgroundColor: "#00d1b2", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, marginBottom: 8 },
  botonCancelar: { backgroundColor: "#ff4444", paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  botonCerrar: { backgroundColor: "#00d1b2", paddingVertical: 12, borderRadius: 8, alignItems: "center", marginTop: 16 },
});
