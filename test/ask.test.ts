import { beforeEach, expect, test } from "bun:test";
import { ask } from "../src/ui/ask";

type Resp = { error?: string; [k: string]: unknown };

let dispatched: boolean;

beforeEach(() => {
  dispatched = false;
});

function installRuntime(runtime: unknown): void {
  (globalThis as Record<string, unknown>).chrome = { runtime };
}

test("ask forwards the message and response when the extension context is live", () => {
  const sent: unknown[] = [];
  installRuntime({
    id: "app-id",
    sendMessage: (message: unknown, cb: (resp: { ok: boolean }) => void) => {
      sent.push(message);
      cb({ ok: true });
    },
  });
  const replies: Resp[] = [];
  ask({ type: "ping" }, (resp) => replies.push(resp));
  expect(sent).toEqual([{ type: "ping" }]);
  expect(replies).toEqual([{ ok: true }]);
});

test("ask reports a reloaded extension without sending when the context is stale", () => {
  installRuntime({
    id: undefined,
    sendMessage: () => {
      dispatched = true;
    },
  });
  const replies: Resp[] = [];
  ask({ type: "ping" }, (resp) => replies.push(resp));
  expect(dispatched).toBe(false);
  expect(replies).toEqual([{ error: "Extension was reloaded - refresh this page." }]);
});

test("ask folds chrome.runtime.lastError into the response error", () => {
  const runtime: Record<string, unknown> & { id: string } = { id: "app-id" };
  runtime.sendMessage = (message: unknown, cb: (resp: unknown) => void) => {
    runtime.lastError = { message: "port closed" };
    cb(undefined);
    runtime.lastError = undefined;
  };
  installRuntime(runtime);
  const replies: Resp[] = [];
  ask({ type: "ping" }, (resp) => replies.push(resp));
  expect(replies).toEqual([{ error: "port closed" }]);
});
