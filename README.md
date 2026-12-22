# Memo

A desktop in the browser where a tender creature lives. You ask for something and it makes what you need appear, built from your own memory: a sheet, a list, a map, a note.

Memo barely speaks. It answers with gestures and short sounds, and it works by typing too.

> **Status:** first version. Memo listens and shows what it heard. The desktop and its memory come next.

Built for the AWS "Amplify Your Ideas" competition, category `#daily-life-enhancement`.

## Run it

You need Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000, hold **space** and talk, or press and hold Memo. Speech needs a browser with speech recognition, such as Chrome; the browser may send your voice to its provider, and Memo says so before listening. In any other browser, type.

## Check it

```bash
npm run lint
npm run typecheck
npm test            # logic
npm run test:e2e    # the page, in your installed Chrome
```

## Deploy it to your own AWS account

Memo runs on AWS Amplify Gen 3. With AWS CLI v2 and credentials in place:

```bash
aws amplifygen3 create --region us-east-1
aws amplifygen3 deploy --region us-east-1
```

If the name is taken, change `name` in `amplify.jsonc`.

## How it is made

| Path | What it does |
|---|---|
| `src/lib/hold-to-talk.ts` | One spoken request per hold, on top of the browser's speech recognition |
| `src/lib/memo-body.ts` | Memo's body: one living outline whose ears grow with the mood and the voice |
| `src/lib/audio.ts` | Sounds, synthesized in the browser, and the volume meter |
| `src/components/` | The page and Memo's drawing |
| `design/` | Mockups that came before the code |
| `docs/amplify-skill.md` | How the AWS Amplify skill was used |
| `prd.md` | Product decisions, in Spanish |

## License

[MIT](LICENSE)
