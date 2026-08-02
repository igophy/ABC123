# ABC123

ABC123 er en mobiltilpasset læringsapp for barn på 5–6 år. Appen skal lære bort bokstaver og telling gjennom korte, trygge aktiviteter uten tidspress.

Appen dekker hele det norske alfabetet i åtte pedagogiske nivåer og telling fra 1 til 10 i to nivåer. Hver runde har fem korte oppgaver uten tidspress. Barnet kan også bruke «Øv fritt» for å velge en bokstav eller et tall uten at det påvirker nivåprogresjonen.

Nivåene bruker norsk tale, store trykkflater, lokale SVG-illustrasjoner og vennlige forsøk uten minuspoeng. Fullførte runder gir stjerner og åpner neste nivå. Bokstaver og tall har hver sin progresjon, mens lydvalget er felles.

## Kjør lokalt

```bash
npm install
npm run dev
```

Åpne adressen Vite viser i terminalen.

## Kontroller prosjektet

```bash
npm run lint
npm test
npm run build
```

Produksjonsfilene opprettes i `dist/` og kan publiseres som statiske filer på Cloudflare.

## Lokal progresjon

Fullførte runder og stjerner lagres lokalt med nøkkelen `abc123-progress-v1`. Lydvalget lagres med `abc123-settings-v1`. Norsk tale bruker nettleserens innebygde `speechSynthesis`, og tilgjengelig stemme og uttalekvalitet avhenger derfor av enheten.
