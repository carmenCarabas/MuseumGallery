# Museum Gallery – Plan de proiect

Proiectul 13 din lista de teme pentru anul III. Scris marți, 1 decembrie 2026, înainte de implementare.

## 1. Ideea inițială

**Problema:** Art Institute of Chicago are o colecție publică foarte mare, dar e greu să cauți prin ea, să găsești lucrări care îți plac și să ții evidența lor.

**Utilizatori:** studenți și pasionați de artă care vor să caute opere, să le vadă detaliile și să-și grupeze lucrările preferate.

**Obiective:**
- căutarea operelor și parcurgerea rezultatelor pagină cu pagină
- o pagină dedicată fiecărei opere, cu informațiile principale
- salvarea operelor în colecții personale, fiecare cu numele ei

**De ce am ales proiectul:** folosește un API public cu imagini, deci exersez cereri către API, paginare, construirea URL-urilor de imagine și conținut de rezervă. Colecțiile sunt un motiv bun pentru Context și `useReducer`.

## 2. Scope

**Obligatoriu:**
- căutare după cuvânt-cheie, cu rezultate paginate
- pagina unei opere: imagine, titlu, artist, dată, tehnică, dimensiuni, descriere
- crearea și ștergerea colecțiilor cu nume
- adăugarea unei opere într-o colecție și scoaterea ei de acolo
- preferință de afișare grilă / listă, păstrată între vizite
- imagine de rezervă când opera nu are imagine sau imaginea nu se încarcă
- stări de încărcare, rezultat gol și eroare pentru fiecare cerere
- pagină „nu există” pentru rute necunoscute și pentru id-uri de opere inexistente

**Opțional (doar dacă rămâne timp):**
- redenumirea unei colecții
- filtrarea rezultatelor doar la operele din domeniul public

**Exclus intenționat:**
- conturi, autentificare sau partajarea colecțiilor cu alți utilizatori
- backend sau bază de date (colecțiile rămân în localStorage)
- un al doilea API

## 3. Parcursul utilizatorului

1. Utilizatorul deschide pagina principală și scrie un cuvânt-cheie (de exemplu „cat”) în câmpul de căutare.
2. Rezultatele apar sub formă de carduri; cât timp se încarcă, se vede un indicator de încărcare.
3. Utilizatorul trece de la grilă la listă și navighează prin paginile de rezultate.
4. Deschide o operă și îi citește detaliile.
5. Din pagina operei, creează o colecție nouă (de exemplu „Favorite”) și adaugă opera în ea.
6. Merge pe pagina Colecții, deschide colecția, vede operele salvate și scoate una dintre ele.
7. Când revine mai târziu, colecțiile și preferința de afișare sunt tot acolo.

## 4. Structura aplicației

**Rute:**

| Cale | Pagină | Rol |
|---|---|---|
| `/` | `SearchPage` | formularul de căutare, rezultatele, comutatorul grilă / listă, paginarea |
| `/artworks/:id` | `ArtworkPage` | detaliile unei opere, adăugarea într-o colecție |
| `/collections` | `CollectionsPage` | crearea și ștergerea colecțiilor, operele salvate și scoaterea lor |
| `*` | `NotFoundPage` | mesaj și link înapoi la pagina principală |

Cuvântul căutat și numărul paginii se păstrează în URL (`/?q=cat&page=2`) cu `useSearchParams`. Așa, după ce deschizi o operă, butonul Back din browser te întoarce la aceleași rezultate.

**Structura folderelor:**

```
src/
├── api/
│   └── artic.js              # requests to the Art Institute API + response normalising
├── components/
│   ├── Layout.jsx            # AppBar, navigation, <Outlet />
│   ├── SearchForm.jsx        # controlled search form
│   ├── ArtworkCard.jsx       # one result (used in grid and list view)
│   ├── ArtworkImage.jsx      # image with fallback
│   └── AddToCollection.jsx   # choose / create a collection
├── context/
│   └── CollectionsContext.jsx  # collections state (useReducer) + useCollections
├── hooks/
│   ├── useFetch.jsx
│   └── useLocalStorage.jsx
├── pages/
│   ├── SearchPage.jsx
│   ├── ArtworkPage.jsx
│   ├── CollectionsPage.jsx
│   └── NotFoundPage.jsx
├── theme.js
├── App.jsx                   # BrowserRouter + routes
└── main.jsx                  # entry point, ThemeProvider, CssBaseline
```

**Starea partajată:**
- `CollectionsContext`: toate colecțiile, citite și modificate din `ArtworkPage` și din `CollectionsPage`. Folosește `useReducer` și salvează în localStorage prin `useLocalStorage`.
- Preferința grilă / listă e folosită doar în `SearchPage`, așa că rămâne acolo, cu `useLocalStorage`.

## 5. Modelul de date

**Operă** (modelul intern, construit din răspunsul API-ului):

```js
{
  id: 129884,
  title: 'Starry Night and the Astronauts',
  artist: 'Alma Thomas (American, 1891–1978)',
  date: '1972',
  medium: 'Acrylic on canvas',
  dimensions: '152.4 × 134.6 cm (60 × 53 in.)',
  description: '...',          // may be empty
  imageId: 'e966799b-...',     // may be null
  altText: '...',              // may be empty
  isPublicDomain: false
}
```

Valorile care lipsesc primesc un text de rezervă la afișare: „Artist necunoscut”, „Dată necunoscută”. Secțiunea de descriere nu apare dacă opera nu are descriere.

**Colecție** (salvată în localStorage):

```js
{
  id: '1733065200000',
  name: 'Favorite',
  artworks: [
    { id: 129884, title: 'Starry Night and the Astronauts', artist: '...', imageId: '...', altText: '...' }
  ]
}
```

O colecție păstrează o copie scurtă a fiecărei opere, ca pagina Colecții să meargă fără cereri noi.

**Relații:** o colecție are mai multe opere; aceeași operă poate fi în mai multe colecții, dar o singură dată în fiecare.

**Reguli de validare:**
- cuvântul căutat: obligatoriu, minimum 2 caractere după eliminarea spațiilor de la capete
- numele colecției: obligatoriu, 1–40 de caractere după eliminarea spațiilor, și să nu mai existe deja (fără să conteze literele mari sau mici)
- o operă care e deja într-o colecție nu mai poate fi adăugată încă o dată în aceeași colecție

## 6. Sursa datelor

**API:** Art Institute of Chicago API, https://api.artic.edu/docs/ (nu necesită cheie).

| La ce folosește | Cerere |
|---|---|
| Căutare | `GET https://api.artic.edu/api/v1/artworks/search?q={keyword}&page={page}&limit=12&fields=id,title,artist_display,date_display,image_id,thumbnail` |
| Detalii | `GET https://api.artic.edu/api/v1/artworks/{id}?fields=id,title,artist_display,date_display,medium_display,dimensions,description,image_id,thumbnail,is_public_domain` |
| Imagine | `{config.iiif_url}/{image_id}/full/843,/0/default.jpg` |

**Ce am reținut din documentație:**
- cer doar câmpurile de care am nevoie, cu `fields`
- API-ul permite 60 de cereri pe minut pentru utilizatorii anonimi, așa că fac cereri doar când se trimite formularul sau se schimbă pagina, nu la fiecare tastă apăsată
- căutarea nu poate trece de 10.000 de rezultate, deci numărul de pagini e limitat la cât permite API-ul
- `description` vine ca text HTML; îl afișez ca text simplu

**Stări:**
- încărcare: indicator de progres cât timp rulează cererea
- gol: „Nu am găsit opere pentru …” când căutarea nu întoarce nimic; un mesaj pe pagina Colecții când nu există încă nicio colecție
- eroare: un `Alert` cu mesajul erorii și un buton „Încearcă din nou”
- nu există: un id de operă necunoscut afișează mesajul „Această operă nu există” și un link înapoi

**Chei în localStorage:** `museum-collections`, `museum-view-mode`

## 7. Planul interfeței

**Componente Material UI:** `AppBar`, `Toolbar`, `Container`, `Grid`, `Stack`, `Card`, `CardMedia`, `CardContent`, `CardActions`, `TextField`, `Button`, `IconButton`, `ToggleButtonGroup`, `Pagination`, `Dialog`, `Alert`, `Snackbar`, `CircularProgress`, `Chip`, `Typography`

**Așezarea în pagină:**
- antet: numele aplicației și linkuri către Căutare și Colecții
- pagina de căutare: sus formularul, apoi comutatorul grilă / listă, rezultatele și paginarea
- grilă: o coloană pe telefon, 2 de la `sm`, 3 de la `md`, 4 de la `lg`
- listă: câte un rând pentru fiecare operă, cu imaginea mică în stânga și textul în dreapta
- pagina operei: imaginea și informațiile una lângă alta de la `md`, una sub alta pe telefon
- pagina Colecții: câte o secțiune pentru fiecare colecție, cu operele salvate și un buton de ștergere

**Tema:** `createTheme` în `theme.js`, cu culorile principală și secundară, fontul și raza colțurilor. Deciziile de design care se repetă stau în temă; ajustările punctuale se fac cu `sx`.

## 8. Planul de accesibilitate

- tastatură: toate acțiunile (căutare, paginare, comutator, adăugare / scoatere, dialoguri) merg cu Tab, Enter și Space
- etichete: fiecare câmp are o etichetă vizibilă; butoanele care au doar iconiță au `aria-label` (de exemplu „Scoate din colecție”)
- titluri: un singur `h1` pe pagină, apoi `h2` pentru secțiuni, în ordine
- text alternativ: `thumbnail.alt_text` din API când există, altfel titlul operei; imaginea de rezervă are un text alternativ care spune că imaginea nu e disponibilă
- contrast: verific că culorile temei au contrast suficient cu textul alb
- feedback la validare: erorile apar sub câmp, cu `helperText` și `error`, nu doar prin culoare
- navigare: zona de navigare folosește `component="nav"` cu `aria-label`

## 9. Planul de testare

**Parcursuri principale:**
- căutare → rezultate → deschid o operă → o adaug într-o colecție nouă → o văd pe pagina Colecții
- scot o operă dintr-o colecție, apoi șterg colecția
- trec pe listă și reîncarc pagina: lista e tot selectată
- deschid o operă și apăs Back: apare aceeași pagină de rezultate

**Cazuri-limită:**
- căutare goală sau cu un singur caracter → mesaj de validare, nicio cerere
- căutare fără rezultate (de exemplu „qwxzqwxz”)
- operă fără imagine → imaginea de rezervă
- operă fără artist, dată sau descriere
- id necunoscut (`/artworks/999999999`) și rută necunoscută (`/abc`)
- fără conexiune la internet → starea de eroare, apoi „Încearcă din nou” funcționează
- nume de colecție gol, prea lung sau deja folosit
- aceeași operă adăugată de două ori în aceeași colecție

**Logica de verificat:**
- normalizarea răspunsului (câmpurile lipsă devin `null` sau text gol)
- reducer-ul: creare, ștergere, adăugare și scoatere întorc obiecte noi și nu modifică starea veche

**Dispozitive:** browser pe desktop și lățime de telefon (modul de dispozitiv din DevTools).

## 10. Împărțirea pe zile

| Zi | Ce fac |
|---|---|
| Marți, 1 dec. | scriu planul; creez proiectul Vite; instalez MUI și React Router; șterg fișierele de start nefolosite |
| Miercuri, 2 dec. | tema; `Layout`; rutele cu pagini goale și `NotFoundPage`; `api/artic.js` cu normalizarea; `useFetch` |
| Joi, 3 dec. | `SearchForm` cu validare; rezultatele cu `ArtworkCard`; paginarea; stările de încărcare, gol și eroare; imaginea de rezervă în `ArtworkImage` |
| Vineri, 4 dec. | `ArtworkPage` cu `useParams`; `useLocalStorage`; `CollectionsContext` cu `useReducer`; `AddToCollection` |
| Sâmbătă, 5 dec. | `CollectionsPage`; comutatorul grilă / listă; verificări pe telefon; verificări de accesibilitate |
| Duminică, 6 dec. | parcurg planul de testare și repar bug-urile; README; secțiunile 11 și 12; verific o clonă curată și build-ul |

## 11. Schimbări pe parcurs

- **2 dec.** — Am ales un stil vintage (maro, crem, verde pădure, titluri în Georgia) și picturile încadrate într-o ramă simplă, ca să amintească de o galerie clasică. Planul nu fixa culorile și fontul, iar rama este o idee nouă.
- **3 dec.** — API-ul refuză cererile făcute direct din browser de pe `localhost` („Failed to fetch”, apoi 403). Am adăugat un proxy în `vite.config.js`, prin care cererile trec prin serverul Vite.
- **3 dec.** — Serverul de imagini al muzeului răspunde cu 403 la imaginile afișate în aplicație ([problemă cunoscută](https://github.com/art-institute-of-chicago/api-data/issues/9)). În loc de imagine, afișăm previzualizarea estompată din răspunsul API-ului (`thumbnail.lqip`). Câmpul `preview` a fost adăugat în modelul de date.
- **4 dec.** — Pe pagina operei am adăugat butonul „Vezi imaginea la muzeu”, care deschide opera pe site-ul muzeului într-un tab nou.
- **4 dec.** — Planul spunea că colecțiile folosesc `useReducer` și `useLocalStorage`. În cod, funcția reducer (`collectionsReducer`) este aplicată prin setter-ul din `useLocalStorage`, ca fiecare schimbare să fie salvată automat și sincronizată între taburi. Cerința „Context sau useReducer” este acoperită de context.
- **4 dec.** — Contextul este împărțit în trei fișiere (`CollectionsContext.js`, `CollectionsProvider.jsx`, `hooks/useCollections.js`), pentru că regula de lint `only-export-components` cere ca fișierele `.jsx` să exporte doar componente.
- **5 dec.** — Copia operei salvată într-o colecție păstrează și data (`date`), ca să apară pe pagina Colecții. Eticheta „Previzualizare” este ascunsă în ramele mici din modul listă.

## 12. Dovada finalizării

### Capturi de ecran

| Pagina | Desktop | Telefon |
|---|---|---|
| Căutare (grilă) | ![](screenshots/cautare-desktop.png) | ![](screenshots/cautare-telefon.png) |
| Căutare (listă) | ![](screenshots/lista-desktop.png) | – |
| Pagina operei | ![](screenshots/opera-desktop.png) | ![](screenshots/opera-telefon.png) |
| Adaugă în colecție | ![](screenshots/dialog-colectie.png) | – |
| Colecții | ![](screenshots/colectii-desktop.png) | ![](screenshots/colectii-telefon.png) |
| Pagina „nu există” | ![](screenshots/404-desktop.png) | – |

### Plan față de rezultat

| Din plan | Rezultat |
|---|---|
| Căutare după cuvânt-cheie, cu paginare | realizat |
| Pagina operei cu detalii | realizat |
| Creare și ștergere colecții | realizat (ștergerea cere confirmare) |
| Adăugare și scoatere opere din colecții | realizat |
| Preferință grilă / listă salvată | realizat |
| Imagine de rezervă | realizat — previzualizare estompată sau „Imagine indisponibilă” |
| Stări de încărcare, gol și eroare | realizat |
| Pagină „nu există” | realizat (rute necunoscute și id-uri inexistente) |
| Imaginile operelor | înlocuite cu previzualizări, din cauza blocării de pe serverul muzeului |
| Opțional: redenumirea colecțiilor | nerealizat |
| Opțional: filtru domeniu public | nerealizat (pe pagina operei apare eticheta „Domeniu public”) |