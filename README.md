# ABC123

ABC123 er en mobiltilpasset læringsapp for barn på 5–6 år. Appen skal lære bort bokstaver og telling gjennom korte, trygge aktiviteter uten tidspress.

Appen har et første bokstavnivå med fem blandede oppgaver for A (ape), I (is) og O (orm), og et første tallnivå for tallene 1–5. Tallnivået lar barnet både telle gjenstander og finne gruppen med riktig antall. Fri øving kommer i en senere utviklingsfase.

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
