# ABC123

ABC123 er en mobiltilpasset læringsapp for barn på 5–6 år. Appen skal lære bort bokstaver og telling gjennom korte, trygge aktiviteter uten tidspress.

Denne første fasen inneholder appens grunnmur, forside og navigasjon til menyene for bokstaver og tall. Selve oppgavene kommer i senere utviklingsfaser.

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

Progresjonsmodellen er klargjort i `src/lib/progress.ts` med lagringsnøkkelen `abc123-progress-v1`. Nivålogikk og belønninger er ikke aktivert ennå.
