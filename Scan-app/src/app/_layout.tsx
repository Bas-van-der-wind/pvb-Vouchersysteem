import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../library/supabase";
import type { Session } from "@supabase/supabase-js";

export default function RootLayout() {
  const [sessie, setSessie] = useState<Session | null>(null);
  const [geladen, setgeladen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessie(data.session);
      setgeladen(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nieuweSession) => {
      setSessie(nieuweSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  if (!geladen) {
    return null;
  }

  return (
    <Stack>
      <Stack.Protected guard={sessie !== null}>
        <Stack.Screen name="index" options={{ title: "Scannen" }} />
      </Stack.Protected>
      <Stack.Protected guard={sessie === null}>
        <Stack.Screen name="inloggen" options={{ title: "Inloggen" }} />
      </Stack.Protected>
    </Stack>
  );
}
