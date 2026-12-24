# RAPORT.md

# Raport — Proiectul Civic

## Eroarea 1 — Navigarea către ghid

- **Pași de reproducere și date folosite:** Am pornit aplicația și am accesat meniul principal. Am apăsat pe linkul „Ghid”.
- **Rezultat observat:** Linkul din meniu indica ruta `/ajutor`, care nu corespundea rutei definite pentru ghid.
- **Rezultat așteptat:** La apăsarea linkului „Ghid”, aplicația trebuie să deschidă pagina la adresa `/ghid`.
- **Fișier, componentă și cauză:** `src/App.jsx`, componenta `App`. Cauza era utilizarea unei adrese incorecte în proprietatea `to` a componentei `NavLink`.
- **Modificare efectuată:** Am înlocuit ruta `/ajutor` cu `/ghid` în linkul din meniu.
- **Retestare și rezultat:** Am accesat din nou linkul „Ghid”. Pagina s-a deschis corect la `/ghid`. Am verificat și existența paginii pentru adrese necunoscute, care afișează mesajul „Pagină inexistentă” și linkul „Înapoi la servicii”.

## Eroarea 2 — Resetarea filtrelor din catalog

- **Pași de reproducere și date folosite:** Am accesat catalogul, am introdus termenul `domiciliu` în câmpul de căutare și am selectat categoria „Acte”. Am apăsat butonul „Resetează”.
- **Rezultat observat:** Funcția de resetare nu elimina corect toate filtrele active, deoarece nu reseta și categoria selectată.
- **Rezultat așteptat:** După resetare, câmpul de căutare trebuie să fie gol, categoria trebuie să revină la „Toate categoriile”, iar catalogul trebuie să afișeze toate cele șase servicii.
- **Fișier, componentă și cauză:** `src/Catalog.jsx`, componenta `Catalog`. Funcția `reset()` nu actualiza ambele stări React.
- **Modificare efectuată:** Am adăugat `setCategory('')` în funcția `reset()`, alături de `setQuery('')`. Filtrarea după titlu utilizează `toLowerCase()` pentru a ignora diferențele dintre majuscule și minuscule, iar rezultatele sunt combinate cu filtrul de categorie. Contorul utilizează `filtered.length`.
- **Retestare și rezultat:** Am căutat `domiciliu`, apoi `DOMICILIU`, selectând categoria „Acte”. În ambele cazuri a fost afișat rezultatul corespunzător. După apăsarea butonului „Resetează”, filtrele au fost golite și au revenit toate cele șase servicii.

## Eroarea 3 — Afișarea taxei serviciilor

- **Pași de reproducere și date folosite:** Am deschis fișele serviciilor cu taxă zero și am comparat informațiile cu cele afișate în catalog. Am verificat și un serviciu cu taxă pozitivă, precum eliberarea permisului.
- **Rezultat observat:** În pagina de detalii, taxa zero nu era afișată conform cerinței.
- **Rezultat așteptat:** Pentru serviciile cu taxa `0` trebuie afișat textul „Gratuit”. Pentru serviciile cu taxă pozitivă trebuie afișată suma în lei. Titlul și taxa trebuie să corespundă datelor din catalog.
- **Fișier, componentă și cauză:** `src/Details.jsx`, componenta `Details`. Cauza era condiția de afișare a taxei, care nu trata separat valoarea numerică zero.
- **Modificare efectuată:** Am modificat expresia condițională pentru a verifica explicit `service.fee === 0`. În acest caz se afișează „Gratuit”, iar pentru o taxă pozitivă se afișează valoarea urmată de „lei”.
- **Retestare și rezultat:** Am verificat serviciul pentru domiciliu, unde taxa este zero și apare „Gratuit”, precum și serviciul pentru permis, unde apare taxa de 180 lei. Termenul și actele necesare sunt afișate din datele locale.

## Servicii favorite

- **Componente create sau modificate:**
  - `src/Favorites.jsx` — componentă nouă pentru afișarea serviciilor favorite.
  - `src/App.jsx` — gestionează starea favoritelor, salvează datele și definește ruta `/favorite`.
  - `src/Catalog.jsx` — transmite starea favoritelor și funcția de modificare către carduri.
  - `src/ServiceCard.jsx` — afișează butonul pentru adăugarea sau eliminarea unui serviciu din favorite.
- **Unde se păstrează starea și cum se actualizează:** Starea este gestionată cu `useState` în componenta `App`. Identificatorii serviciilor favorite sunt păstrați în `localStorage`, folosind cheia `civic-favorites`. Hook-ul `useEffect` actualizează datele salvate atunci când se modifică lista. Funcția de modificare permite adăugarea și eliminarea serviciilor fără duplicate. Lista este transmisă componentelor prin props.
- **Teste efectuate și rezultate:**
  1. Am adăugat două servicii la favorite. Numărul din meniu s-a actualizat la „Favorite (2)”.
  2. Am deschis pagina `/favorite` și au fost afișate serviciile selectate.
  3. Am eliminat un serviciu, iar contorul s-a actualizat la „Favorite (1)”.
  4. Am reîncărcat pagina și serviciul rămas a fost păstrat în listă.
  5. Am eliminat ultimul serviciu. A fost afișat mesajul „Nu ai niciun serviciu la favorite” și linkul „Vezi catalogul”, iar contorul a devenit „Favorite (0)”.

## Verificare finală

- Am executat comanda `npm run build`.
- Compilarea proiectului s-a încheiat cu succes, fără erori.
- Modificările au fost salvate în Git și încărcate pe ramura `examen` de pe GitHub.
