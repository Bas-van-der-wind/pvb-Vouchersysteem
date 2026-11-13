import { Text, View, StyleSheet, Pressable, Linking, Alert, type LayoutRectangle } from "react-native";
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from "expo-camera";
import { useState, useRef } from "react";
import { supabase } from "../library/supabase";

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const [scanArea, setScanArea] = useState<LayoutRectangle | null>(null);

  function handleScan({ data, bounds }: BarcodeScanningResult) {
    if (busyRef.current) {
      return;
    }

    if (!scanArea) {
      return;
    }

    const centerX = bounds.origin.x + bounds.size.width / 2;
    const centerY = bounds.origin.y + bounds.size.height / 2;

    const insideScanArea =
      centerX >= scanArea.x &&
      centerX <= scanArea.x + scanArea.width &&
      centerY >= scanArea.y &&
      centerY <= scanArea.y + scanArea.height;

    if (!insideScanArea) {
      return;
    }

    busyRef.current = true;
    setBusy(true);

    Alert.alert("QR-code gescand", data, [
      {
        text: "OK",
        onPress: () => {
          busyRef.current = false;
          setBusy(false)
        }
      },
    ]);
  }

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          Toegang tot de camera is vereist om QR-codes te scannen.
        </Text>

        {permission.canAskAgain ? (
          <Pressable style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Toestemming vragen</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.button} onPress={() => Linking.openSettings()}>
            <Text style={styles.buttonText}>Open instellingen</Text>
          </Pressable>
        )}
      </View>
    )
  }
  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={busy ? undefined : handleScan}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />
      <View style={styles.scanArea} onLayout={(e) => setScanArea(e.nativeEvent.layout)} />

      <Pressable style={styles.logoutButton} onPress={() => supabase.auth.signOut()}>
        <Text style={styles.logoutText}>Uitloggen</Text>
      </Pressable>
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  camera: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 3,
    borderColor: "black",
    borderRadius: 20,
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  button: {
    backgroundColor: "lightblue",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: "blue",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoutText: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
  },
  logoutButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
});
