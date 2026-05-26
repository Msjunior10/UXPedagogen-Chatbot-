# UXPedagogen Student Support Chatbot

En flersprakig chatbot for studentstod i UXPedagogens portal. Projektet ar byggt som en enkel och robust Node.js-app dar frontend och backend levereras fran samma tjanst.

## Innehall

1. Om projektet
2. Funktioner
3. Arkitektur
4. Teknisk stack
5. Projektstruktur
6. Kom igang
7. Konfiguration
8. API
9. Sprakstod
10. Drift och sakerhet
11. Felsokning
12. Vidareutveckling
13. Licens

## Om projektet

Chatboten ar designad for att ge snabba, korrekta och praktiska svar pa vanliga studentfragor, till exempel om lektioner, inlamning, feedback och Figma-lankar.

Svarflodet ar FAQ-forst:
1. Systemet forsoker hitta ett lokalt FAQ-svar pa valt sprak.
2. Om ingen tillrackligt bra traff hittas kan systemet falla tillbaka till AI.

Detta ger snabbare svar, lagre kostnad och battre kontroll pa informationen.

## Funktioner

- FAQ-forst med lokal matchning
- AI-fallback via OpenAI vid behov
- Flersprakigt grannssnitt och FAQ-data
- Statiskt frontend + API i samma Express-app
- Skydd via Helmet och konfigurerbar CORS
- Enkel lokal utveckling med nodemon

## Arkitektur

```mermaid
flowchart LR
  U[Student i webbgrannssnitt] --> F[Frontend: index.html + script.js]
  F -->|POST /api/chat| B[Express backend: app.js]
  F -->|GET /api/faqs?lang=xx| B
  B --> M[FAQ-matchning i faq-data.js]
  M -->|Traff| R1[FAQ-svar]
  M -->|Ingen tydlig traff| O[OpenAI API]
  O --> R2[AI-svar]
  R1 --> F
  R2 --> F
```

## Teknisk stack

- Node.js
- Express
- Axios
- Helmet
- CORS
- dotenv

## Projektstruktur

```text
Aichatbot-main/
  app.js              # Backend, API och serverstart
  faq-data.js         # FAQ-katalog med lokala oversattningar
  i18n.js             # UI-texter per sprak
  script.js           # Frontendlogik och API-anrop
  floating-orbs.js    # Visuell bakgrundseffekt
  index.html          # UI-struktur
  style.css           # Styling
  package.json        # Scripts och beroenden
  README.md           # Dokumentation
```

## Kom igang

### Krav

- Node.js 18 eller senare
- npm

### Installation

```bash
cd Aichatbot-main
npm install
```

### Starta lokalt

Utvecklingslage:

```bash
cd Aichatbot-main
npm run dev
```

Standardkornning:

```bash
cd Aichatbot-main
npm start
```

Oppna i webblasaren:

```text
http://localhost:8000
```

## Konfiguration

Skapa en fil med namnet `.env` i projektroten (`Aichatbot-main`).

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=8000
CORS_ORIGIN=http://localhost:8000
```

### Miljovariabler

- OPENAI_API_KEY
  Beskriver API-nyckel for AI-fallback. Om denna saknas fungerar FAQ-flodet, men AI-svar ar inte tillgangliga.

- PORT
  Port som Express-servern lyssnar pa. Standard ar 8000.

- CORS_ORIGIN
  Tillaten origin for CORS. Standard ar http://localhost:8000.

## API

### GET /api/faqs

Returnerar lokaliserade FAQ-poster.

Query-parametrar:
- lang (valfri), till exempel: sv, en, es

Exempel:

```http
GET /api/faqs?lang=es
```

Exempelsvar:

```json
{
  "faqs": [
    {
      "id": "next-lesson",
      "locale": "es",
      "question": "Cuando sera la proxima clase?",
      "answer": "La proxima clase es el lunes de 09:00 a 12:00. Encontraras el enlace en la plataforma educativa."
    }
  ],
  "lang": "es"
}
```

### POST /api/chat

Tar emot en fraga och returnerar FAQ-svar eller AI-svar.

Request body:

```json
{
  "message": "How do I submit my assignment?",
  "lang": "en",
  "forceAi": false
}
```

Svar vid FAQ-traff:

```json
{
  "response": "You submit the assignment in the learning platform by uploading the file or pasting the link to your prototype.",
  "source": "faq",
  "matchedQuestion": "How do I submit my assignment?"
}
```

Svar vid AI-fallback:

```json
{
  "response": "...",
  "source": "ai"
}
```

Svar nar AI inte ar konfigurerad:

```json
{
  "error": "AI fallback is not configured yet",
  "source": "fallback-unavailable"
}
```

## Sprakstod

Projektet innehaller UI och FAQ-innehall for flera sprak, inklusive:
- Svenska
- English
- العربية
- ܣܘܪܝܝܐ (Syriac)
- Espanol
- Francais
- Deutsch
- Italiano
- Portugues
- Русский
- 中文
- 日本語
- 한국어

## Drift och sakerhet

- Helmet aktiverar grundlaggande sakerhetshuvuden.
- CSP ar konfigurerad for frontendens script/style/font-kallor.
- CORS ar begransad via CORS_ORIGIN.
- Statiska filer serveras fran projektkatalogen.

## Felsokning

### Porten ar redan upptagen

Fel: EADDRINUSE pa port 8000.

Atgard:
1. Stoppa processen som anvander porten.
2. Starta om applikationen med npm start.

### AI-svar fungerar inte

Kontrollera:
1. Att OPENAI_API_KEY finns i .env.
2. Att nyckeln ar giltig.
3. Att servern startats om efter andrad .env.

### Endast FAQ-svar kommer

Det ar forvantat om:
1. Fragorna matchar FAQ bra.
2. forceAi inte ar satt till true.

## Vidareutveckling

Forslag pa nasta steg:
1. Logga matcher och fallback-frekvens for kvalitetssakring.
2. Lagg till automatiserade tester for FAQ-matchning och API-svar.
3. Bryt ut konfigurerbar FAQ-threshold till miljo-variabel.
4. Lagg till versionshantering av FAQ-innehall.

## NPM Scripts

- npm start
  Startar servern via node app.js.

- npm run dev
  Startar servern via nodemon app.js.

## Licens

MIT
