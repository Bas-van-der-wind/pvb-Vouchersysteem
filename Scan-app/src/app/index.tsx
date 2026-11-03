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
      <View style={styles.ScanVak} />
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
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  ScanVak: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: "black",
    borderRadius: 20,
  },
});
