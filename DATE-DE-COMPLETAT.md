# Date oficiale de completat înainte de lansare — ContaCristina

Acest fișier centralizează toate marcajele provizorii folosite în website, astfel încât înlocuirea lor înainte de publicare să fie rapidă și fără omisiuni.

---

## 1. Identitate & Brand (opțional, dacă se schimbă numele provizoriu)
- `ContaCristina` — dacă se alege o altă denumire comercială sau numele titularului, înlocuiți în toate cele 8 pagini `.html` și în `favicon.svg`.
- `[Nume și prenume titular]` — apare pe pagina `despre-cabinet.html` (sub cadrul fotografiei).

## 2. Date de contact & Localizare
Înlocuiți în toate paginile `.html` (header, secțiuni CTA, `contact.html`, footer, buton WhatsApp, JSON-LD în `index.html`):
- **Telefon afișat:** `07XX XXX XXX`
- **Link telefon (`tel:`):** `tel:+40700000000`
- **Link WhatsApp:** `https://wa.me/40700000000` (în format internațional fără `+`, ex. `https://wa.me/40722123456`)
- **Email:** `contact@contacristina.ro`
- **Adresă sediu (completată parțial):** `Strada Cuza Vodă (vis-à-vis de Judecătoria Ialomița), Slobozia, jud. Ialomița` — completată în toate cele 8 pagini `.html` și în JSON-LD (`index.html`). Opțional, când vor fi disponibile, se pot adăuga numărul / blocul / scara / apartamentul.
- **Program de lucru:** momentan setat `Luni – Vineri: 09:00 – 17:00` (verificați și actualizați în `contact.html` și în JSON-LD din `index.html`).
- **Hartă Google Maps (`contact.html` & JSON-LD `index.html`):** completată cu coordonatele exacte `44.56383299504264, 27.364353970361783` (zoom 17) și buton de navigație **„Deschide traseu în Google Maps”**.

## 3. Date oficiale de identificare și acreditări (CECCAR & UNPIR)
Apar în footer-ul tuturor paginilor `.html`, pe `despre-cabinet.html`, `politica-confidentialitate.html` și `termeni-conditii.html`:
- `[Denumire oficială SRL]` — denumirea societății de contabilitate / expertiză contabilă
- `[CUI]` — Cod Unic de Înregistrare al societății de contabilitate
- `[Nr. Reg. Com.]` — Număr de ordine în Registrul Comerțului
- `[Nr. autorizație CECCAR]` — Număr autorizație / carnet CECCAR
- `[CII / SPRL]` — Denumirea oficială a Cabinetului Individual de Insolvență / SPRL
- `[CIF cabinet insolvență]` — Codul de identificare fiscală al CII / SPRL (`despre-cabinet.html`, `politica-confidentialitate.html`)
- `[Nr. autorizație UNPIR]` — Număr înregistrare / Tabloul UNPIR
- `[Filiala UNPIR]` — Filiala UNPIR de apartenență (`despre-cabinet.html`)
- **Notă deontologică CCF:** Sintagma „consultanță fiscală” (rezervată membrilor Camerei Consultanților Fiscali — CCF) a fost înlocuită cu „asistență fiscală și declarații” / „consultanță financiar-contabilă”. Aceasta poate fi reintrodusă doar dacă titularul deține și calitatea de Consultant Fiscal autorizat CCF.

## 4. Documente legale
- `[Data lansării]` — înlocuiți cu data publicării în `politica-confidentialitate.html`, `politica-cookies.html` și `termeni-conditii.html`.

## 5. Fotografie titular / birou
- În `despre-cabinet.html`, înlocuiți blocul `.portrait-slot` cu o imagine reală `<img>` (recomandat raport `4:5`, format `.webp` sau `.jpg`, optimizată sub 250 KB, cu atribut `alt` descriptiv).

## 6. Conectarea formularului de contact la lansare
- În `contact.html` și `js/main.js`, formularul are validare client-side completă și afișează un mesaj de confirmare.
- Înainte de publicare:
  1. Conectați formularul la un serviciu de trimitere email (ex. **Formspree**, **Web3Forms**, **Netlify Forms** sau un script PHP/backend propriu).
  2. Eliminați paragraful `<p class="form-tech-note">...</p>` din `contact.html`.

## 7. Domeniu & SEO la publicare
- După achiziționarea domeniului final (ex. `https://contacristina.ro`), adăugați `<link rel="canonical" ...>` și `og:url` în `<head>` pe fiecare pagină și generați un fișier `sitemap.xml` și `robots.txt`.
