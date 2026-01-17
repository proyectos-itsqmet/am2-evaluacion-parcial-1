import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";
import { ref, remove, set, update } from "firebase/database";
import { db } from "../firebase/config";

export default function ManagePetScreen() {
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [edad, setEdad] = useState(0);
  const [tiempo, setTiempo] = useState("");
  const [sexo, setSexo] = useState("");

  const [deleteId, setDeleteId] = useState("");

  async function actualizar() {
    if (id.trim() === "") {
      Alert.alert("Error", "Por favor ingrese un ID");
      return;
    }

    if (
      nombre.trim() === "" ||
      especie.trim() === "" ||
      sexo.trim() === "" ||
      tiempo.trim() === "" ||
      edad <= 0
    ) {
      Alert.alert("Error", "Por favor complete todos los campos");
      return;
    }

    update(ref(db, "pets/" + id), {
      nombre: nombre,
      especie: especie,
      anio: edad,
      tiempo: tiempo,
      sexo: sexo,
    });

    Alert.alert("Éxito", "El registro se actualizó correctamente");

    clear();
  }

  function eliminarSerie() {
    Alert.alert("Advertencia", "Desea eliminar el elemento seleccionado?", [
      {
        text: "Eliminar",
        onPress: () => {
          try {
            remove(ref(db, "pets/" + deleteId));
            setDeleteId("");
          } catch (error) {
            Alert.alert("Error", "No se pudo eliminar el registro");
          }
        },
      },
      { text: "Cancelar" },
    ]);
  }

  function clear() {
    setId("");
    setNombre("");
    setEspecie("");
    setEdad(0);
    setTiempo("");
    setSexo("");
  }

  return (
    <View style={styles.container}>
      <Text
        style={{
          marginTop: 80,
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Editar
      </Text>
      <View
        style={{ marginTop: 50, gap: 20, width: "40%", alignSelf: "center" }}
      >
        <TextInput
          placeholder="Ingresar ID"
          style={styles.input}
          onChangeText={(value) => setId(value)}
          value={id.toString()}
        />
      </View>
      <View style={{ marginTop: 50, gap: 20 }}>
        <TextInput
          placeholder="Nombre"
          style={styles.input}
          onChangeText={(value) => setNombre(value)}
          value={nombre}
        />
        <TextInput
          placeholder="Especie"
          style={styles.input}
          onChangeText={(value) => setEspecie(value)}
          value={especie}
        />
        <View
          style={{
            flexDirection: "row",
            gap: 20,
            justifyContent: "space-between",
          }}
        >
          <TextInput
            placeholder="Edad"
            style={[styles.input, { flex: 1 }]}
            onChangeText={(value) => {
              if (isNaN(parseInt(value))) {
                return 0;
              } else {
                setEdad(parseInt(value));
              }
            }}
            value={edad.toString()}
            keyboardType="numeric"
          />
          <TextInput
            placeholder="Mes / Año"
            style={[styles.input, { flex: 1 }]}
            onChangeText={(value) => setTiempo(value)}
            value={tiempo}
          />
        </View>
        <TextInput
          placeholder="Sexo"
          style={styles.input}
          onChangeText={(value) => setSexo(value)}
          value={sexo}
        />
      </View>
      <View style={{ marginVertical: 20 }}>
        <Button title="Actualizar" onPress={actualizar} />
      </View>
      <View
        style={{
          borderColor: "#D1D5DC",
          borderBottomWidth: 0.5,
          marginVertical: 30,
        }}
      />
      <Text
        style={{
          marginBottom: 20,
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Eliminar
      </Text>
      <View
        style={{
          flexDirection: "row",
          gap: 20,
          alignItems: "center",
        }}
      >
        <TextInput
          placeholder="Ingresar ID"
          style={[styles.input, { flex: 1 }]}
          onChangeText={(value) => setDeleteId(value)}
          value={deleteId.toString()}
        />
        <View>
          <Button title="Eliminar" onPress={eliminarSerie} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 40,
  },
  input: {
    height: 50,
    borderColor: "#D1D5DC",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
  },
});
