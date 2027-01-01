# Changelog

## [1.1.55]

### zaplanowana data wydania [01.01.2027]

- Zaktualizowano wersję i18next.
- Ujednolicono licencję w `package.json` z plikiem `LICENSE` (MIT).
- Zmieniono nazwę paczki z `@akmf/ksef-fe-invoice-converter` na `@akmf/ksef-pdf-generator`.
- Zmieniono nazwy plików wynikowych w katalogu `dist` z `ksef-fe-invoice-converter.*` na `ksef-pdf-generator.*`. Przy bezpośrednim korzystaniu z tych plików należy zaktulizować ścieżki.

---

## [1.1.54]

### Zaplanowana data wydania [18.12.2026]

- Usunięto pliki tłumaczeń json.
- Poprawiono nieklikalny link do płatności.
- Proprawiono wyświetlenie opisu płatności.
- Zaktualizowano wersję vite oraz vitest.

---

## [1.1.48]

### zaplanowana data wydania [6.11.2026]

- Dodano pola 'Producer' i 'Creator' na potrzeby metadanych wizualizacji PDF.
- Dodoano wodny znak dla faktur PEF oraz UPO.

---

## [1.1.46]

### zaplanowana data wydania [14.10.2026]

- Dodano formatowanie wartosci dla numeru faktury w nagłówku.
- Zrefaktoryzowano fakaturę korygującą PEF.
- Ujednolicono separator dzisiętny pola Rabat w korekcie zbiorczej.
- Dodoane spację w nagłówkach Faktur RR i fakur PEF.
- Ujednolicono separator dziesiętny pola Kwota podatku w podsumowanie stawek podatku w procedurze OSS.
- Poprawiono zaokrąglanie kwot.

---

## [1.1.40]

### zaplanowana data wydania [18.09.2026]

- Dodano dodatkową spację w nagłówku po labelce 'Numer KSeF'.
- Dodano obsługę plików xml w formacie utf-16.
- Podbito wersję jsdom.
- Zrefaktoryzowano faktury PEF - będą dostępne produkcyjnie z obecnym wydaniem.

---

## [1.1.39]

### zaplanowana data wydania [04.09.2026]

- Poprawiono opis dotyczący liczby części dokumentu UPO.
- Wyłączono dubug mode.
- Dodano generyczny typ dla weryfikacji spójnośći kluczy tłumaczeń.
- Dodano kod waluty do warunków transakcji.
- Dodano obsługę faktur PEF (w fazie testów, niedostępne na ten moment produkcyjnie w aplikacji podatnika)

---

## [1.1.36]

- Podbicie wersji pdfmake.

---

## [1.1.31]

- Dodano wyświetlenie wszystkich elementow pozycji faktury w korekcie zbiorczej.
- Zmodyfikowano widoczność pola P_15, zawsze wizualizowana.

---

## [1.1.30]

- Dodano `configureFonts()`. Metoda rejestrująca własną czcionkę.
- Ujednolicono separator dzisiętny dla stawki podatku OSS.
- Poprawiono opis dotyczący pola UU_IDZ.
- Ujednolicono nazewnictwo kolumn dla oznaczenia procedury.
- Ujednolicono nazewnictwo kwoty należności ogółem w korektach.
- Zmieniono nazwę 'transakcja trójstonna uproszczona' dla pola P_23.
- Poprawiono formatowanie daty w adnotacjach, wewnątrzwspólnotowe dostawy nowych środków transportu.
- Ujednolicono separator dziesiętny dla stawki ZZP.

---

## [1.1.25]

- Dodano datę nadania numeru KSEF.
- Ujednolicono separator dziesiętny dla kwoty podatku akcyzowego.
- Usunięto nadmiarową pustą stronę na końcu wizualizacji faktury.
- Ujednolicono separator dziesiętny w tabeli zamówienie w kolumnie ilość.
- Dodano kod waluty w podsumowaniu zamówienia, kwoty zapłaty (zaliczki).

---
