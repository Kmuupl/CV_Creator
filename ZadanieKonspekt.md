Konspekt pracy licencjackiej

Temat roboczy
Aplikacja webowa do tworzenia CV programisty
na podstawie wybranych repozytoriów GitHub

Cel
Zaprojektowanie i wytworzenie aplikacji, która realizuje proces:
użytkownik wskazuje repozytoria, system pobiera z nich metadane:
Analiza repozytorium ma dwa kroki.
Krok 1, dane: GitHub API (nazwa, opis, język, data push, flaga fork, fragment README).
Krok 2, propozycje: zależności z zamkniętej listy manifestów
(package.json, pom.xml, requirements.txt albo pyproject.toml, go.mod).
Każda pozycja szkicu ma treść i źródło (pole API albo ścieżka pliku).
Aplikacja nie orzeka, że użytkownik opanował technologię.
Do CV trafia wyłącznie pozycja zatwierdzona przez użytkownika.
Model opłat jest hipotezą: płatna historia wersji CV i szablony CV. Bramka płatności jest poza zakresem pracy.
tworzy szkic opisów projektów, użytkownik poprawia treść i publikuje CV.
Proces ma wariant bezpłatny i płatny.

Problem
Opis projektów w CV programista zwykle przepisuje ręcznie z GitHuba.
Istnieją kreatory CV oraz narzędzia importujące profil GitHub.
Luka: wybór konkretnych repozytoriów, w tym prywatnych,
oraz obowiązkowe zatwierdzenie treści przez człowieka przed publikacją.

Zakres pracy
W pracy: React (Vite), jeden backend Spring Boot, PostgreSQL,
GitHub App, konto użytkownika, role user/admin, PWA, szkic CV i korekta.
Poza pierwszą demonstracją, ale w zakresie pracy:
rejestracja, panel admina, PDF, hosting, cennik.
Poza pracą: obsługa dowolnego języka programowania,
osobny serwis analityczny, model językowy do pisania CV.

Proces i monetyzacja
Bezpłatnie: ograniczona liczba szablonów.
Płatnie: zdjęcie limitu.
Hasła wyłącznie jako skrót. Klucz GitHub App tylko po stronie serwera.

Spis treści
1. Wprowadzenie
   1.1. Cel, problem i zakres
   1.2. Przegląd podobnych aplikacji (gitconnected, Reactive Resume)
   1.3. Analiza SWOT
2. Założenia projektowe
   2.1. Wymagania funkcjonalne i niefunkcjonalne
   2.2. Narzędzia i technologie oraz uzasadnienie wyboru
   2.3. Architektura i schemat danych
   2.4. Prototyp UX
3. Implementacja
   3.1. Integracja GitHub App
   3.2. Analiza metadanych repozytorium
   3.3. Szkic CV i korekta przez użytkownika
   3.4. Konto, role i panel administratora
4. Testy, bezpieczeństwo i archiwizacja
5. Wdrożenie i dystrybucja
6. Podsumowanie

Harmonogram
do 7.12.2026 — działający przekrój: lista własnych repozytoriów
do 18.12.2026 — złożenie konspektu
do końca stycznia 2027 — szkic opisu projektu, edycja, zapis w PostgreSQL
dalej — rejestracja, PWA, panel admina, testy, wdrożenie, tekst rozdziałów

Literatura do uzupełnienia po otwarciu źródeł
Dokumentacja GitHub Apps, Spring Boot, React.
OWASP Password Storage Cheat Sheet.
Strony gitconnected i Reactive Resume.
Podręcznik z inżynierii oprogramowania z zajęć.