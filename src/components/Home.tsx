"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { chirp, followVolume } from "@/lib/audio";
import { HoldToTalk, type Recognizer, type TalkError } from "@/lib/hold-to-talk";
import type { Mood } from "@/lib/memo-body";
import { STRINGS, type Language } from "@/lib/strings";
import { Memo } from "./Memo";

type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognizer;
  webkitSpeechRecognition?: new () => Recognizer;
};
type Bubble = { text: string; consent?: boolean } | null;

const CONSENT_KEY = "memo:voice-ok";
const HOLD_MS = 220;
const PHONE = /Android|iPhone|iPad/;

const never = () => () => {};
const readLanguage = (): Language => (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
const readTouch = () => matchMedia("(pointer: coarse)").matches;
const agreed = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === "1";
  } catch {
    return false;
  }
};
const inTextField = (target: EventTarget | null) => target instanceof HTMLInputElement;

export function Home() {
  const language = useSyncExternalStore<Language>(never, readLanguage, () => "es");
  const touch = useSyncExternalStore(never, readTouch, () => false);
  const t = STRINGS[language];

  const [mood, setMood] = useState<Mood>("asleep");
  const [heard, setHeard] = useState("");
  const [listening, setListening] = useState(false);
  const [bubble, setBubble] = useState<Bubble>(null);
  const [typing, setTyping] = useState(false);

  const level = useRef(0);
  const talk = useRef<HoldToTalk | null>(null);
  const consent = useRef(false);
  const moodTimer = useRef(0);
  const input = useRef<HTMLInputElement>(null);

  /** Shows a gesture and returns to calm, so Memo never stays stuck in a reaction. */
  const react = useCallback((next: "happy" | "doubt" | "worry", text: string) => {
    clearTimeout(moodTimer.current);
    setMood(next);
    chirp(next);
    setBubble({ text });
    moodTimer.current = window.setTimeout(() => {
      setMood("calm");
      setBubble(null);
    }, 3200);
  }, []);

  const answer = useCallback(
    (text: string) => {
      setHeard(text);
      if (text) react("happy", t.heard);
      else react("doubt", t.nothing);
    },
    [react, t],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    consent.current = agreed();
    const Engine = (window as SpeechWindow).SpeechRecognition ?? (window as SpeechWindow).webkitSpeechRecognition;
    if (!Engine) return;
    let stopMeter = () => {};
    talk.current = new HoldToTalk(Engine, {
      listening(on) {
        setListening(on);
        stopMeter();
        stopMeter = () => {};
        if (!on) return setMood("calm");
        clearTimeout(moodTimer.current);
        setBubble(null);
        setHeard("");
        setMood("listen");
        chirp("listen");
        // Phones give the microphone to one reader at a time: there the words themselves move Memo.
        if (!PHONE.test(navigator.userAgent)) stopMeter = followVolume((value) => (level.current = value));
      },
      text(text) {
        setHeard(text);
        if (!PHONE.test(navigator.userAgent)) return;
        level.current = 0.7;
        setTimeout(() => (level.current = 0), 180);
      },
      done: answer,
      error(kind: TalkError) {
        react("worry", kind === "denied" ? t.denied : t.failed);
        setTyping(true);
      },
    });
    return () => {
      talk.current?.release();
      talk.current = null;
      stopMeter();
    };
  }, [answer, language, react, t]);

  const press = useCallback(() => {
    if (!talk.current) {
      react("doubt", t.unsupported);
      setTyping(true);
    } else if (!consent.current) {
      clearTimeout(moodTimer.current);
      setMood("doubt");
      chirp("doubt");
      setBubble({ text: t.consent, consent: true });
    } else {
      setTyping(false);
      talk.current.press(t.speech);
    }
  }, [react, t]);

  const allow = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch {
      react("worry", t.denied);
      setTyping(true);
      return;
    }
    consent.current = true;
    try {
      localStorage.setItem(CONSENT_KEY, "1");
    } catch {
      // Private windows may refuse storage: Memo simply asks again next time.
    }
    react("happy", touch ? t.readyTouch : t.readyKey);
  };

  // Space talks from anywhere except text fields. On a focused button a short tap still presses it.
  useEffect(() => {
    let waiting = 0;
    let button: HTMLElement | null = null;
    const down = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        talk.current?.release();
        setTyping(false);
        return;
      }
      if (event.code !== "Space" || event.ctrlKey || event.altKey || event.metaKey || inTextField(event.target)) return;
      event.preventDefault();
      if (event.repeat || waiting) return;
      button = event.target instanceof HTMLElement ? event.target.closest<HTMLElement>("button, a") : null;
      if (!button) return press();
      waiting = window.setTimeout(() => {
        waiting = 0;
        press();
      }, HOLD_MS);
    };
    const up = (event: KeyboardEvent) => {
      if (event.code !== "Space" || inTextField(event.target)) return;
      event.preventDefault();
      if (waiting) {
        clearTimeout(waiting);
        waiting = 0;
        button?.click();
      } else talk.current?.release();
    };
    const away = () => talk.current?.release();
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    addEventListener("blur", away);
    document.addEventListener("visibilitychange", away);
    return () => {
      clearTimeout(waiting);
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
      removeEventListener("blur", away);
      document.removeEventListener("visibilitychange", away);
    };
  }, [press]);

  useEffect(() => {
    if (typing) input.current?.focus();
  }, [typing]);

  const pointer = useRef({ timer: 0, held: false });
  const letGo = () => {
    clearTimeout(pointer.current.timer);
    talk.current?.release();
  };

  return (
    <main className="desk">
      <header className="intro">
        <h1>Memo</h1>
        <p>{t.tagline}</p>
        <p className="stage">{t.stage}</p>
      </header>

      <div className="home">
        <div className="bubble-space" role="status">
          {bubble && (
            <div className="bubble">
              <p>{bubble.text}</p>
              {bubble.consent && (
                <div>
                  <button className="button primary" onClick={allow}>
                    {t.consentYes}
                  </button>
                  <button
                    className="button"
                    onClick={() => {
                      setBubble(null);
                      setMood("calm");
                      setTyping(true);
                    }}
                  >
                    {t.consentNo}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <button
          className="memo"
          aria-label={t.memo}
          onContextMenu={(event) => event.preventDefault()}
          onPointerDown={(event) => {
            if (event.button) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            pointer.current.held = false;
            pointer.current.timer = window.setTimeout(() => {
              pointer.current.held = true;
              press();
            }, HOLD_MS);
          }}
          onPointerUp={letGo}
          onPointerCancel={letGo}
          onClick={() => {
            if (pointer.current.held) pointer.current.held = false;
            else if (!bubble?.consent) react("happy", touch ? t.hintTouch : t.readyKey);
          }}
        >
          <Memo mood={mood} level={level} />
        </button>
        <p className={heard ? "words" : "words hint"}>
          {heard ||
            (listening ? t.listening : touch ? t.hintTouch : (
              <>
                {t.hintKey[0]} <kbd>{t.hintKey[1]}</kbd> {t.hintKey[2]}
              </>
            ))}
        </p>
      </div>

      <footer className="dock">
        {typing ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const text = input.current?.value.trim();
              if (!text) return;
              setTyping(false);
              answer(text);
            }}
          >
            <input ref={input} aria-label={t.placeholder} placeholder={t.placeholder} autoComplete="off" maxLength={300} />
            <button className="button primary">{t.send}</button>
            <button type="button" className="button" onClick={() => setTyping(false)}>
              {t.close}
            </button>
          </form>
        ) : (
          <button className="button" onClick={() => setTyping(true)}>
            {t.write}
          </button>
        )}
      </footer>
    </main>
  );
}
