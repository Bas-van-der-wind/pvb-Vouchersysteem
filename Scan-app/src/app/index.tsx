import { Text, View, StyleSheet, Pressable, Linking, Alert, type LayoutRectangle } from "react-native";
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from "expo-camera";
import { useState, useRef } from "react";
import { supabase } from "../library/supabase";

export default function Index() {
  const [Toestemming, Vraagtoestemming] = useCameraPermissions();
  const [bezig, setbezig] = useState(false);
  const bezigRef = useRef(false);
  const [VakPositie, setVakPositie] = useState<LayoutRectangle | null>(null);

  function gescand({ data, bounds }: BarcodeScanningResult) {
    if (bezigRef.current) {
      return;
    }

    if (!VakPositie) {
      return;
    }

    const middenX = bounds.origin.x + bounds.size.width / 2;
    const middenY = bounds.origin.y + bounds.size.height / 2;

    const binnenVak =
      middenX >= VakPositie.x &&
      middenX <= VakPositie.x + VakPositie.width &&
      middenY >= VakPositie.y &&
      middenY <= VakPositie.y + VakPositie.height;

    if (!binnenVak) {
      return;
    }

    bezigRef.current = true;
    setbezig(true);

    Alert.alert("QR-code gescand", data, [
      {
        text: "OK",
        onPress: () => {
          bezigRef.current = false;
          setbezig(false)
        }
      },
    ]);
  }

  if (!Toestemming) {
    return <View style={styles.container} />;
  }

  if (!Toestemming.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.uitleg}>
          Toegang tot de camera is vereist om QR-codes te scannen.
        </Text>

        {Toestemming.canAskAgain ? (
          <Pressable style={styles.Knop} onPress={Vraagtoestemming}>
            <Text style={styles.KnopTekst}>Toestemming vragen</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.Knop} onPress={() => Linking.openSettings()}>
            <Text style={styles.KnopTekst}>Open instellingen</Text>
          </Pressable>
        )}
      </View>
    )
  }
  return (
    <View style={styles.container}>
      <CameraView
        style={styles.Camera}
        facing="back"
        onBarcodeScanned={bezig ? undefined : gescand}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />
      <View style={styles.ScanVak} onLayout={(e) => setVakPositie(e.nativeEvent.layout)} />

      <Pressable style={styles.uitlogKnop} onPress={() => supabase.auth.signOut()}>
        <Text style={styles.uitlogText}>Uitloggen</Text>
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
  uitleg: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  Knop: {
    backgroundColor: "lightblue",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  KnopTekst: {
    color: "blue",
    fontSize: 16,
    fontWeight: "bold",
  },
  uitlogText: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
  },
  uitlogKnop: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
});
