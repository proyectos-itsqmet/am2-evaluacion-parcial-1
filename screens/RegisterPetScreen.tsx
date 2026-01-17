import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { onValue, ref, set } from "firebase/database";
import { db } from "../firebase/config";
import React, { useState } from "react";

export default function RegisterPetScreen() {
  const [id, setId] = useState(1);
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("");
  const [edad, setEdad] = useState(0);
  const [tiempo, setTiempo] = useState("");
  const [sexo, setSexo] = useState("");

  async function getId() {
    const startCountRef = ref(db, "pets/");

    onValue(startCountRef, (snapshot) => {
      const data = snapshot.val();

      let listaSeries: any = Object.keys(data).map(() => ({
        ...data,
      }));

      if (listaSeries.length > 0) {
        {
          setId(listaSeries.length + 1);
        }
      } else {
        setId(1);
      }
    });
  }

  async function register() {
    await getId();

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

    set(ref(db, "pets/" + id), {
      id: id,
      nombre: nombre,
      especie: especie,
      edad: edad,
      tiempo: tiempo,
      sexo: sexo,
    });

    Alert.alert("Éxito", "Mascota registrada correctamente");

    clear();
  }

  function clear() {
    setId(0);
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
          marginTop: 150,
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Registro
      </Text>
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
      <View
        style={{
          marginTop: 50,
          width: "40%",
          alignSelf: "center",
        }}
      >
        <Button title="Registrar" onPress={register} />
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
