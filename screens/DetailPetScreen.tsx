import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { child, get, getDatabase, onValue, ref } from "firebase/database";
import { db } from "../firebase/config";

export default function DetailPetScreen() {
  const [id, setId] = useState("");
  const [pet, setPet] = useState<any>(null);
  const [lista, setLista] = useState<any[]>([]);

  useEffect(() => {
    pets();
  }, []);

  function getPet() {
    const dbRef = ref(getDatabase());
    get(child(dbRef, `pets/${id}`))
      .then((snapshot) => {
        if (snapshot.exists()) {
          if (snapshot.val()) {
            setPet(snapshot.val());
          }
        } else {
          console.log("No data available");
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function pets() {
    const startCountRef = ref(db, "pets/");
    onValue(startCountRef, (snapshot) => {
      const data = snapshot.val();

      let lista: any[] = Object.keys(data).map((id) => ({
        id,
        ...data[id],
      }));

      if (lista.length > 0) {
        setLista(lista);
      }
    });
  }

  return (
    <View style={styles.container}>
      <Text
        style={{
          marginTop: 100,
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Mascota
      </Text>
      <View
        style={{
          flexDirection: "row",
          gap: 20,
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 50,
        }}
      >
        <TextInput
          placeholder="ID"
          style={[styles.input, { flex: 1 }]}
          onChangeText={(value) => setId(value)}
          value={id.toString()}
        />
        <View>
          <Button title="Leer" onPress={getPet} />
        </View>
      </View>
      <View>
        {pet && (
          <View style={{ marginTop: 50, gap: 10 }}>
            <Text>ID: {pet.id}</Text>
            <Text>Nombre: {pet.nombre}</Text>
            <Text>Especie: {pet.especie}</Text>
            <Text>Edad: {pet.edad}</Text>
            <Text>Tiempo: {pet.tiempo}</Text>
            <Text>Género: {pet.sexo}</Text>
          </View>
        )}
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
        Lista
      </Text>
      <FlatList
        data={lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemList}
            onPress={() =>
              Alert.alert(
                item.nombre,
                `Especie: ${item.especie}\nEdad: ${item.edad}\nTiempo: ${item.tiempo}\nGénero: ${item.sexo}`,
              )
            }
          >
            <Text>{item.nombre}</Text>
          </TouchableOpacity>
        )}
      />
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
  itemList: {
    flex: 1,
    borderColor: "#D1D5DC",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
  },
});
