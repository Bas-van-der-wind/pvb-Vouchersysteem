import { Text, View, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";

export default function Index() {
 
  return (
    <View style={styles.container}>
      <CameraView 
      style={styles.Camera} 
      facing="back" 
      barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  Camera: {
    flex: 1,
    width: "100%",
  },
});
