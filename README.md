# Vender Escape
[Joc 3D pentru un jucător](https://danmih1980.github.io/vender-escape/)

Intră pe o bandă verde și ține înainte până ajungi la 11 m/s. Ieși lateral. Strânge taste mergând pe insulă și construiește podul peste lavă. Dincolo de fiecare pod te urmărește un boss. Sari de pe dungile galbene peste țepi, lasere și goluri. Evită cercurile roșii în care cad mingi de foc. Dacă pierzi, păstrezi podul și viteza până termini etapa.

Pe tabletă folosește joystickul și SALT. Pe calculator folosește săgețile sau WASD și Spațiu.

Pe iPad deschide în Safari, apoi alege Partajare → Adăugați la ecranul principal. Deschide aplicația prima dată cu internet. În meniul de pauză apare „Disponibil offline” după ce jocul s-a salvat pe dispozitiv.

## Dezvoltare
Editează source.js, apoi reconstruiește jocul și schimbă versiunea cache-ului în sw.js.

```sh
npm install --no-save three@0.180.0 esbuild
npx esbuild source.js --bundle --minify --outfile=game.js
```

Include Three.js sub licența MIT. Vezi THREE-LICENSE.txt.
