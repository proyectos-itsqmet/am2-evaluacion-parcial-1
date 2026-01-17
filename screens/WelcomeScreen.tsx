import { Button, ImageBackground, StyleSheet, Text, View } from "react-native";
import React from "react";

export default function WelcomeScreen({ navigation }: any) {
  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1678153184494-1f6fc14a673d",
      }}
      style={styles.container}
    >
      <View style={{ flex: 1, justifyContent: "space-between" }}>
        <Text
          style={{
            marginTop: 150,
            textAlign: "center",
            fontSize: 30,
            color: "white",
            fontWeight: "bold",
          }}
        >
          GERARDO ARAQUE
        </Text>
        <View
          style={{
            marginBottom: 150,
            width: "40%",
            alignSelf: "center",
          }}
        >
          <Button
            title="Ingresar"
            onPress={() => navigation.navigate("bottomTabs")}
          />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
