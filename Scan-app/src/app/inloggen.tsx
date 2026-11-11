import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, StyleSheet } from "react-native";
import { supabase } from "../library/supabase";

export default function inloggen() {
    const [email, setEmail] = useState("");
    const [wachtwoord, setWachtwoord] = useState("");
    const [bezig, setBezig] = useState(false);

    async function Inloggen() {
        setBezig(true);
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: wachtwoord,
        });
        setBezig(false);

        if (error) {
            Alert.alert("Inloggen mislukt", "Je e-mailadres of wachtwoord is onjuist.");
        } else {
            Alert.alert("Succes", "Je bent succesvol ingelogd!");
        }
    }
    async function AccountAanmaken() {
        setBezig(true);
        const { error } = await supabase.auth.signUp({
            email: email.trim(),
            password: wachtwoord,
        });
        setBezig(false);

        if (error) {
            Alert.alert("Account aanmaken mislukt", error.message);
        } else {
            Alert.alert("Succes", "Je account is succesvol aangemaakt!");
        }
    }

    return (
        <View style={styles.container}>
            <Text>Inloggen</Text>
            <TextInput
                style={styles.invoer}
                placeholder="E-mailadres"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.invoer}
                placeholder="Wachtwoord"
                value={wachtwoord}
                onChangeText={setWachtwoord}
                secureTextEntry
            />
            <Pressable style={styles.knop} onPress={Inloggen} disabled={bezig}>
                <Text style={styles.knopText}>Inloggen</Text>
            </Pressable>
            <Pressable style={styles.knop} onPress={AccountAanmaken} disabled={bezig}>
                <Text style={styles.knopText}>Account aanmaken</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    invoer: {
        width: "100%",
        height: 40,
        borderColor: "gray",
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    knop: {
        backgroundColor: "blue",
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
    },
    knopText: {
        color: "white",
        fontWeight: "bold",
    },
});