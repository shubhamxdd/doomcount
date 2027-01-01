import { requireOptionalNativeModule } from "expo";
import { useEffect, useState } from "react";
import { AppState } from "react-native";
import {
  connectionState,
  type ServiceFlags,
  type ServiceState,
} from "./status";

const tracker = requireOptionalNativeModule<{
  getStatus(): Promise<ServiceFlags>;
}>("DoomTracker");

export function useServiceStatus() {
  const [status, setStatus] = useState<ServiceState>(
    tracker ? "checking" : "missing",
  );
  useEffect(() => {
    if (!tracker) return;
    const module = tracker;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let generation = 0;

    function stop() {
      generation++;
      clearTimeout(timer);
    }

    async function refresh(token: number) {
      let next: ServiceState;
      try {
        next = connectionState(await module.getStatus());
      } catch {
        next = "error";
      }
      if (token !== generation) return;
      setStatus(next);
      // Binding can lag behind returning from Android settings.
      timer = setTimeout(
        () => refresh(token),
        next === "waiting" ? 1000 : 4000,
      );
    }

    function onChange(state: string) {
      stop();
      if (state === "active") void refresh(generation);
    }

    const subscription = AppState.addEventListener("change", onChange);
    onChange(AppState.currentState ?? "active");
    return () => {
      stop();
      subscription.remove();
    };
  }, []);
  return status;
}
