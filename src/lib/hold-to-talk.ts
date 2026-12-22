/** The part of the browser's SpeechRecognition that Memo uses. */
export interface Recognizer {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export type TalkError = "denied" | "failed";

export interface TalkEvents {
  listening(on: boolean): void;
  /** Everything heard so far in this hold; it may still change. */
  text(text: string): void;
  /** The final words of one hold, or "" when nothing was heard. */
  done(text: string): void;
  error(kind: TalkError): void;
}

const RESTART_AFTER_MS = 400;
const clean = (text: string) => text.replace(/\s+/g, " ").trim();

/** One spoken request per hold: starts on press, and what was heard counts on release. */
export class HoldToTalk {
  private engine: Recognizer | null = null;
  private held = false;
  private startedAt = 0;
  private before = "";
  private heard = "";

  constructor(
    private readonly Engine: new () => Recognizer,
    private readonly on: TalkEvents,
  ) {}

  press(lang: string) {
    if (this.held) return;
    if (this.engine) {
      const previous = this.engine;
      this.finish();
      previous.abort();
    }
    this.held = true;
    this.before = this.heard = "";
    this.on.listening(true);
    this.start(lang);
  }

  release() {
    if (!this.held) return;
    this.held = false;
    this.on.listening(false);
    // The engine still delivers the last words before onend.
    this.engine?.stop();
  }

  private start(lang: string) {
    const engine = new this.Engine();
    this.engine = engine;
    this.startedAt = Date.now();
    engine.lang = lang;
    engine.continuous = true;
    engine.interimResults = true;
    engine.onresult = ({ results }) => {
      if (this.engine !== engine) return;
      const now = Array.from(results, (result) => result[0].transcript).join(" ");
      this.heard = clean(`${this.before} ${now}`);
      this.on.text(this.heard);
    };
    engine.onerror = ({ error }) => {
      if (this.engine !== engine || error === "no-speech" || error === "aborted") return;
      this.fail(/not-allowed/.test(error) ? "denied" : "failed");
    };
    engine.onend = () => {
      if (this.engine !== engine) return;
      if (this.held && Date.now() - this.startedAt > RESTART_AFTER_MS) {
        this.before = this.heard;
        this.start(lang);
      } else this.finish();
    };
    try {
      engine.start();
    } catch {
      this.fail("failed");
    }
  }

  private stopHolding() {
    this.engine = null;
    if (!this.held) return;
    this.held = false;
    this.on.listening(false);
  }

  private fail(kind: TalkError) {
    this.stopHolding();
    this.on.error(kind);
  }

  private finish() {
    this.stopHolding();
    this.on.done(this.heard);
  }
}
