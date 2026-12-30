---
title: "Witaj w Softwear Lab: krótki przewodnik po wszystkich 5 narzędziach"
date: "Grudzień 2026"
readingTime: "4 min czytania"
badge: "Przewodnik po Studio"
badgeIcon: "fas fa-table"
author: "Anna (Softwear Lab)"
avatar: "https://avatars.githubusercontent.com/u/5852683?v=4"
tags: ["SoftwearLab", "DziewiarstwoMaszynowe", "BrotherKH930", "NarzedziaDziewiarskie", "OpenSource"]
slug: "welcome-to-softwear-lab-tools"
excerpt: "Krótki przegląd pięciu darmowych narzędzi dziewiarskich w przeglądarce — od kalkulatora wykrojów i skanera kart perforowanych po pikselowe alfabety, generator schematów i bibliotekę ściegów KH-930."
ctaTitle: "Przejdź do Interaktywnego Studio"
ctaDesc: "Każde narzędzie działa bezpośrednio w przeglądarce — bez instalacji, bez konta, z synchronizacją języka EN/PL i motywu."
ctaTool: "shaping"
ctaText: "Otwórz Studio narzędzi"
---

> **Wersja rozwojowa:** Wszystkie narzędzia są w trakcie aktywnego rozwoju i mogą jeszcze zawierać błędy. Jeśli zauważysz usterkę albo masz pomysł na zmianę, napisz do mnie wiadomość na [Instagramie (@softwear.lab)](https://instagram.com/softwear.lab) lub [zgłoś issue na GitHubie](https://github.com/softwear-lab/machine-knitting-workspace/issues/new).

Witaj w **Softwear Lab** — rosnącym zestawie darmowych, otwartych narzędzi w przeglądarce dla osób dziergających ręcznie oraz na starych maszynach dziewiarskich. Wszystko działa lokalnie w przeglądarce, bez instalacji i zakładania konta, korzysta ze wspólnego przełącznika języka **EN / PL** oraz motywu **jasny / ciemny**, a gotowe wzory można jednym kliknięciem przekazywać między aplikacjami.

Poniżej znajdziesz krótki przegląd wszystkich pięciu narzędzi dostępnych w menu Studio u góry strony, wraz z przykładowym zastosowaniem każdego z nich.

## 1. Kalkulator wykrojów

Przelicz swoją próbkę ściegu i wymiary na pozycje igieł w maszynie Brother (`L` / `R` od `0`) oraz interaktywną rozpiskę rzędów z licznikiem (`RC`) — bez walki z arkuszami kalkulacyjnymi. Zawiera dedykowane tryby dla płaskich **skarpet** na jednej płycie (z piętą i noskiem rzędami skróconymi), **kapturów / kominiarek**, prostych **skosów** (rękawy, talia, raglan), **ramion rzędami skróconymi** oraz **łuków pach i dekoltów**.

![Kalkulator wykrojów pokazujący rozrysowanie płaskiej skarpety w rozmiarze EU 39–40 na igłach L28–R28 wraz z listą kroków licznika rzędów Brother RC](./blog/images/shaping-calculator.png)
*Przykład użycia: Rozplanowanie płaskiej skarpety od ściągacza (EU 39–40, próbka 28×38) z oznaczeniem igieł i checklistą kroków dla licznika rzędów RC.*

[Otwórz Kalkulator wykrojów w Studio ->](#shaping)

## 2. Generator schematów

Zamień zdjęcia, pixel art lub zeskanowane motywy w schematy dziewiarskie dopasowane do rzeczywistych proporcji oczek (ponieważ oczka dzianiny są szersze niż wyższe). Obsługuje redukcję kolorów (K-Means i dithering), pracę z żakardem (Fair Isle) oraz koronką AYAB, szacowanie zużycia włóczki i eksport do PNG, 1-bitowych bitmap dla KH-930, SVG, Excela oraz PDF.

![Generator schematów zamieniający czterokolorowy motyw gwiazdy nordyckiej w schemat 64×64 oczka z widoczną siatką i opcjami eksportu](./blog/images/chart-generator.png)
*Przykład użycia: Zamiana motywu gwiazdy nordyckiej w czterokolorowy schemat 64×64 oczka z siatką, podsumowaniem kolorów i eksportem do PNG / PDF / XLS.*

[Otwórz Generator schematów w Studio ->](#knitting)

## 3. Skaner kart perforowanych

Odnawiaj fizyczne 24-oczkowe karty perforowane, schematy haftu krzyżykowego i wzory siatki szydełkowej prosto ze zdjęcia lub skanu. Wbudowany algorytm wizji komputerowej automatycznie wykrywa narożniki i rozmiar siatki, prostuje przekrzywione lub wygięte strony, pozwala ręcznie poprawić pojedyncze kratki i eksportuje czyste, 1-bitowe pliki PNG (1 piksel = 1 oczko).

![Skaner kart perforowanych automatycznie wykrywający narożniki starej karty 24×40 i wyświetlający obok gotową 1-bitową siatkę wzoru](./blog/images/punchcard-scanner.png)
*Przykład użycia: Automatyczne wykrycie konturu karty 24×40 ze zdjęcia, podgląd wyprostowanej siatki 1-bit obok oryginału i wysłanie wzoru prosto do Generatora schematów.*

[Otwórz Skaner kart perforowanych w Studio ->](#punchcard)

## 4. Składacz alfabetów

Składaj imiona, daty, metki i wieloliniowe napisy w precyzyjne 1-bitowe schematy dziewiarskie z użyciem **58 wbudowanych czcionek pikselowych** zdigitalizowanych z dawnych książek z wzorami (w tym z polskimi znakami diakrytycznymi). Podglądaj rzeczywiste proporcje dzianiny, wcześnie wyłapuj zbyt długie przeciągnięcia nitek (floaty) i eksportuj numerowane siatki w stylu Brothera lub odbite lustrzanie bitmapy do transferu na KH-930.

![Składacz alfabetów generujący napis Softwear Lab czcionką Small Script 7 na numerowanej siatce Brothera 58×25 z paskiem polskich znaków i eksportem KH-930](./blog/images/alphabet-typesetter.png)
*Przykład użycia: Złożenie dwuliniowego napisu („Softwear Lab”) w 7-rzędowej czcionce pisanej na numerowanej siatce 58×25 gotowej do eksportu 1-bit na KH-930.*

[Otwórz Składacz alfabetów w Studio ->](#alphabet)

## 5. Biblioteka ściegów KH-930

Zbiór **14 struktur ściegów** dla maszyny **Brother KH-930** oraz dolnej płyty **KR-850**, przygotowany z myślą o oryginalnej elektronice. Każdy wpis łączy podgląd próbki w SVG z ustawieniami sanek, schematami układu igieł na płytach, instrukcją krok po kroku oraz gotowymi 1-bitowymi plikami wzorów do pobrania na KH-930.

![Biblioteka ściegów Brother KH-930 i KR-850 z próbkami SVG dla ściegu waflowego, patentowego, półpatentowego, Milano oraz Ottoman](./blog/images/stitch-library.png)
*Przykład użycia: Przeglądanie struktur jedno- i dwupłytowych według techniki, numeru wzoru z pamięci ROM lub dostępności gotowego pliku 1-bit PNG.*

[Otwórz Bibliotekę ściegów w Studio ->](#stitches)

## Jak narzędzia współpracują ze sobą

Każdego narzędzia możesz używać osobno albo łączyć je w jeden przepływ pracy w ramach Studio:

> **Przykładowy obieg pracy:**
> 1. Zeskanuj starą kartę w **Skanerze kart perforowanych** albo złóż napis w **Składaczu alfabetów**.
> 2. Kliknij **Otwórz w Generatorze schematów**, aby przenieść 1-bitowy wzór prosto do edytora — tam sprawdzisz proporcje próbki, powielisz raport lub wyeksportujesz plik.
> 3. Połącz wzór z **Kalkulatorem wykrojów**, by przełożyć liczbę oczek i rzędów na sweter, kaptur lub parę skarpet — a gdy szukasz nowej faktury dzianiny, zajrzyj do **Biblioteki ściegów**.
