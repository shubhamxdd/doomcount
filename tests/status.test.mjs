import assert from "node:assert/strict";
import test from "node:test";
import { connectionState } from "../src/tracking/status.ts";

test("declined or revoked access overrides a stale connection", () => {
  for (const connected of [true, false]) {
    assert.equal(connectionState({ enabled: false, connected }), "off");
  }
});

test("granting access does not imply that binding succeeded", () => {
  assert.equal(connectionState({ enabled: true, connected: false }), "waiting");
  assert.equal(
    connectionState({ enabled: true, connected: true }),
    "connected",
  );
});
