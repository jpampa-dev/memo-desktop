import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HoldToTalk, type Recognizer } from "./hold-to-talk";

class Fake implements Recognizer {
  static all: Fake[] = [];
  lang = "";
  continuous = false;
  interimResults = false;
  onresult: Recognizer["onresult"] = null;
  onerror: Recognizer["onerror"] = null;
  onend: Recognizer["onend"] = null;
  aborted = false;
  stopped = false;
  constructor() {
    Fake.all.push(this);
  }
  start() {}
  stop() {
    this.stopped = true;
  }
  abort() {
    this.aborted = true;
  }
  hear(...parts: string[]) {
    this.onresult?.({ results: parts.map((transcript) => [{ transcript }]) });
  }
}

const setup = () => {
  const on = { listening: vi.fn(), text: vi.fn(), done: vi.fn(), error: vi.fn() };
  return { on, talk: new HoldToTalk(Fake, on) };
};
const last = () => Fake.all[Fake.all.length - 1];

beforeEach(() => {
  Fake.all = [];
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("HoldToTalk", () => {
  it("reports words while the key is held and delivers them once it is released", () => {
    const { on, talk } = setup();
    talk.press("es-PE");
    last().hear("me voy", " a Cusco");
    expect(on.text).toHaveBeenLastCalledWith("me voy a Cusco");
    expect(on.done).not.toHaveBeenCalled();
    talk.release();
    expect(last().stopped).toBe(true);
    expect(on.listening.mock.calls).toEqual([[true], [false]]);
    last().hear("me voy a Cusco en mayo");
    last().onend?.();
    expect(on.done.mock.calls).toEqual([["me voy a Cusco en mayo"]]);
  });

  it("keeps listening when the browser stops by itself while the key is held", () => {
    const { on, talk } = setup();
    talk.press("es-PE");
    last().hear("me voy");
    vi.advanceTimersByTime(1000);
    last().onend?.();
    expect(Fake.all).toHaveLength(2);
    last().hear("a Cusco");
    expect(on.text).toHaveBeenLastCalledWith("me voy a Cusco");
    expect(on.done).not.toHaveBeenCalled();
  });

  it("gives up instead of restarting forever when the browser ends at once", () => {
    const { on, talk } = setup();
    talk.press("es-PE");
    last().onend?.();
    expect(Fake.all).toHaveLength(1);
    expect(on.done.mock.calls).toEqual([[""]]);
    expect(on.listening).toHaveBeenLastCalledWith(false);
  });

  it("ignores a repeated press and a release without a press", () => {
    const { on, talk } = setup();
    talk.release();
    talk.press("es-PE");
    talk.press("es-PE");
    expect(Fake.all).toHaveLength(1);
    expect(on.listening.mock.calls).toEqual([[true]]);
  });

  it("delivers the previous words before starting again", () => {
    const { on, talk } = setup();
    talk.press("es-PE");
    const first = last();
    first.hear("hola");
    talk.release();
    talk.press("es-PE");
    expect(on.done.mock.calls).toEqual([["hola"]]);
    expect(first.aborted).toBe(true);
    first.onend?.();
    expect(on.done).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["not-allowed", "denied"],
    ["service-not-allowed", "denied"],
    ["network", "failed"],
  ])("reports %s as %s and stops", (code, kind) => {
    const { on, talk } = setup();
    talk.press("es-PE");
    const engine = last();
    engine.onerror?.({ error: code });
    engine.onend?.();
    expect(on.error.mock.calls).toEqual([[kind]]);
    expect(on.done).not.toHaveBeenCalled();
    expect(on.listening).toHaveBeenLastCalledWith(false);
  });

  it("does not treat silence as an error", () => {
    const { on, talk } = setup();
    talk.press("es-PE");
    last().onerror?.({ error: "no-speech" });
    expect(on.error).not.toHaveBeenCalled();
  });
});
