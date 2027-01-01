import { requireOptionalNativeModule } from "expo";
import { useCallback, useEffect, useState } from "react";
import { Alert, AppState } from "react-native";
import {
  connectionState,
  type ServiceFlags,
  type ServiceState,
} from "./status";

type Action = "start" | "stop" | "reset";
export type Probe = {
  running: boolean;
  qualified: number;
  entries: number;
  exits: number;
  changes: number;
  repeats: number;
  ambiguous: number;
  scrolls: number;
  indexed: number;
  comments: number;
  gaps: number;
  samples: number;
  markers: number;
};
const tracker = requireOptionalNativeModule<{
  getStatus(): Promise<ServiceFlags & { probe?: Probe }>;
  controlProbe(action: Action): Promise<void>;
}>("DoomTracker");

export function useServiceStatus() {
  const [status, setStatus] = useState<ServiceState>(
    typeof tracker?.controlProbe === "function" ? "checking" : "missing",
  );
  const [probe, setProbe] = useState<Probe>();
  const [version, refreshNow] = useState(0);
  const [busy, setBusy] = useState(false);
  const control = useCallback(
    async (action: Action) => {
      if (!tracker || busy) return;
      setBusy(true);
      try {
        await tracker.controlProbe(action);
      } catch {
        Alert.alert(
          "Could not change the test",
          "Check the service in Android Accessibility settings. Turning it off also stops the test.",
        );
      } finally {
        refreshNow((n) => n + 1);
        setBusy(false);
      }
    },
    [busy],
  );

  useEffect(() => {
    if (!tracker || typeof tracker.controlProbe !== "function") {
      return;
    }
    const module = tracker;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let generation = 0;
    function stop() {
      generation++;
      clearTimeout(timer);
    }
    async function refresh(token: number) {
      let next: ServiceState;
      let result: Probe | undefined;
      try {
        const flags = await module.getStatus();
        next = connectionState(flags);
        result = flags.probe;
      } catch {
        next = "error";
      }
      if (token !== generation) return;
      setStatus(next);
      if (result) setProbe(result);
      timer = setTimeout(
        () => refresh(token),
        next === "waiting" || result?.running ? 1000 : 4000,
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
  }, [version]);
  return { status, probe, control, busy } as const;
}
