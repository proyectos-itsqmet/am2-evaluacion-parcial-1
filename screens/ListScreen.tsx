import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";

export default function ListScreen() {
  let url = "https://jritsqmet.github.io/web-api/peliculas2.json";
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    leer();
  }, []);

  async function leer() {
    const resp = await fetch(url);
    const json = await resp.json();
    setDatos(json.peliculas);
  }

  return (
    <View style={styles.container}>
      <Text
        style={{
          marginTop: 80,
          marginBottom: 40,
          textAlign: "center",
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Registro
      </Text>
      <FlatList
        style={{ marginHorizontal: 40 }}
        data={datos}
        renderItem={({ item }: any) => (
          <View style={styles.itemContainer}>
            <Image
              source={{ uri: item.enlaces.image }}
              style={{ width: 100, height: 100, resizeMode: "cover" }}
            />
            <View>
              <Text>{item.titulo}</Text>
              <Text>Año: {item.anio}</Text>
              <Text>Duracion: {item.detalles.duracion}</Text>
              <Text>Director: {item.detalles.director}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  itemContainer: {
    borderColor: "#D1D5DC",
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    overflow: "hidden",
  },
});
