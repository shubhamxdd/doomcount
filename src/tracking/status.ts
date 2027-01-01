export type ServiceFlags = { enabled: boolean; connected: boolean };

export function connectionState(
  flags: ServiceFlags,
): "off" | "connected" | "waiting" {
  if (!flags.enabled) return "off";
  return flags.connected ? "connected" : "waiting";
}

export type ServiceState =
  ReturnType<typeof connectionState> | "checking" | "missing" | "error";
