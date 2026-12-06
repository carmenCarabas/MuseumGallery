# Museum Gallery

Aplicație web în care poți căuta opere de artă din colecția publică a **Art Institute of Chicago**, le poți vedea detaliile și le poți salva în colecții personale.

Proiect pentru disciplina Web avansat (anul III), tema 13 din lista de proiecte.

## Funcționalități

- Căutare de opere după cuvânt-cheie, cu rezultate paginate
- Afișare în grilă sau în listă (alegerea rămâne salvată între vizite)
- Pagina fiecărei opere: titlu, artist, dată, tehnică, dimensiuni, descriere
- Colecții personale cu nume: creare, adăugare de opere, scoatere de opere, ștergere (cu confirmare)
- Datele utilizatorului (colecțiile și modul de afișare) sunt păstrate în `localStorage`
- Stări de încărcare, rezultat gol și eroare (cu buton „Încearcă din nou”) la fiecare cerere
- Pagină „nu există” pentru adrese necunoscute și pentru opere inexistente
- Interfață responsive (desktop și telefon), în stil vintage, cu picturile încadrate într-o ramă

## Tehnologii

React 19, Vite, React Router, Material UI.

## Instalare și pornire

Este nevoie de Node.js 20.19+ sau 22.12+.

```bash
git clone https://github.com/carmenCarabas/MuseumGallery.git
cd MuseumGallery
npm install
npm run dev
```

Aplicația pornește la `http://localhost:5173`.

## Scripturi

| Comandă | Ce face |
|---|---|
| `npm run dev` | pornește serverul de dezvoltare |
| `npm run build` | creează versiunea finală în folderul `dist` |
| `npm run preview` | pornește local versiunea din `dist` |
| `npm run lint` | verifică codul cu Oxlint |

## Sursa datelor

[Art Institute of Chicago API](https://api.artic.edu/docs/) — API public, fără cheie. Se folosesc căutarea (`/api/v1/artworks/search`) și detaliile unei opere (`/api/v1/artworks/{id}`).

## Structura proiectului

```
src/
├── api/          cereri către API și transformarea răspunsurilor
├── components/   componente reutilizabile (Layout, SearchForm, ArtworkCard, ArtworkImage, AddToCollection)
├── context/      contextul și provider-ul pentru colecții
├── hooks/        useFetch, useLocalStorage, useCollections
├── pages/        SearchPage, ArtworkPage, CollectionsPage, NotFoundPage
├── theme.js      tema Material UI
├── App.jsx       rutele
└── main.jsx      punctul de pornire
```

Planul proiectului se află în [`docs/plan.md`](docs/plan.md).

## Limitări cunoscute

- **Imaginile operelor nu pot fi afișate în aplicație.** Serverul de imagini al muzeului (`www.artic.edu/iiif`) răspunde cu 403 la imaginile cerute din alte aplicații ([problemă cunoscută](https://github.com/art-institute-of-chicago/api-data/issues/9)), deși ele se deschid direct în browser. În locul lor, aplicația afișează o previzualizare estompată primită de la API (`thumbnail.lqip`), iar pe pagina operei există butonul „Vezi imaginea la muzeu”. Dacă problema este rezolvată de muzeu, imaginile reale apar automat.
- **Proxy pentru API.** API-ul refuză cererile făcute direct din browser de pe `localhost`, așa că cererile trec printr-un proxy configurat în `vite.config.js`. Aplicația funcționează cu `npm run dev` și `npm run preview`; pentru publicarea pe un hosting static ar fi nevoie de alt proxy.
- Căutarea poate afișa cel mult 10.000 de rezultate (limita API-ului).
- API-ul permite aproximativ 60 de cereri pe minut.
- Colecțiile sunt salvate doar în browserul curent (`localStorage`); nu se sincronizează între dispozitive.

## Versiunea predată

Versiunea de pe branch-ul `main` conține toate funcționalitățile obligatorii din plan. Funcționalitățile opționale (redenumirea colecțiilor, filtrul pentru domeniul public) nu au fost implementate. Diferențele față de plan sunt descrise în secțiunea 11 din [`docs/plan.md`](docs/plan.md).