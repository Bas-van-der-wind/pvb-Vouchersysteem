import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../library/supabase";
import type { Session } from "@supabase/supabase-js";

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoaded(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <Stack>
      <Stack.Protected guard={session !== null}>
        <Stack.Screen name="index" options={{ title: "Scannen" }} />
      </Stack.Protected>
      <Stack.Protected guard={session === null}>
        <Stack.Screen name="login" options={{ title: "Inloggen" }} />
      </Stack.Protected>
    </Stack>
  );
}
