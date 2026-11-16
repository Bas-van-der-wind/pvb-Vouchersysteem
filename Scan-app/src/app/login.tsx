import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, StyleSheet } from "react-native";
import { supabase } from "../library/supabase";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);

    async function signIn() {
        setBusy(true);
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: password,
        });
        setBusy(false);

        if (error) {
            Alert.alert("Inloggen mislukt", "Je e-mailadres of wachtwoord is onjuist.");
        } else {
            Alert.alert("Succes", "Je bent succesvol ingelogd!");
        }
    }
    async function createAccount() {
        setBusy(true);
        const { error } = await supabase.auth.signUp({
            email: email.trim(),
            password: password,
        });
        setBusy(false);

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
                style={styles.input}
                placeholder="E-mailadres"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Wachtwoord"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Pressable style={styles.button} onPress={signIn} disabled={busy}>
                <Text style={styles.buttonText}>Inloggen</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={createAccount} disabled={busy}>
                <Text style={styles.buttonText}>Account aanmaken</Text>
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
    input: {
        width: "100%",
        height: 40,
        borderColor: "gray",
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    button: {
        backgroundColor: "blue",
        padding: 10,
        borderRadius: 5,
        marginBottom: 10,
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});