# Vender Escape
[Joc 3D pentru un jucător](https://danmih1980.github.io/vender-escape/)

Intră în portalul violet LUMI sau atinge numele lumii pentru a alege între lavă, acid, laguna crocodililor, junglă și nisip mișcător. Fiecare lume are opt etape. Progresul, viteza și cumpărăturile sunt salvate local, în același browser sau aceeași instalare a aplicației.

Intră pe o bandă SPEED, ține înainte, apoi ieși lateral. Strânge taste pe insulă și mergi spre pod pentru a-l construi. Dincolo de pod, sari de pe dungile galbene și evită atacurile bossului. Fiecare evadare aduce un trofeu. Cumpără Turbo, Fulger sau Cometă din Magazin și antrenează-te pentru a crește viteza maximă de la 11 la 12, 13 sau 14 m/s. Reînceperea unei lumi păstrează trofeele, viteza și banda.

Muzica pornește după prima interacțiune. Folosește ♫ pentru muzică și difuzorul pentru toate sunetele.

Pe tabletă folosește joystickul și SALT. Pe calculator folosește săgețile sau WASD și Spațiu.

Pe iPad deschide în Safari, apoi alege Partajare → Adăugați la ecranul principal. Deschide aplicația prima dată cu internet. În meniul de pauză apare „Disponibil offline” după ce jocul s-a salvat pe dispozitiv.

## Dezvoltare
Editează source.js, apoi reconstruiește jocul și schimbă versiunea cache-ului în sw.js.

```sh
npm install --no-save three@0.180.0 esbuild
npx esbuild source.js --bundle --minify --outfile=game.js
```

Include Three.js sub licența MIT. Vezi THREE-LICENSE.txt.
