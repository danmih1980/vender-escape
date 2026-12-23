# Vender Escape
[Joc 3D pentru un jucător](https://danmih1980.github.io/vender-escape/)

Mergi pe insule pentru a aduna taste. Tastele aurii dau câte două în plus. Urmează săgețile și mergi spre lavă pentru a construi automat cele opt poduri până la ESC. Dacă rămâi fără taste, întoarce-te pe insulă. Podul rămâne construit chiar dacă ai căzut în lavă. Pe tabletă folosește joystickul, iar pe calculator săgețile sau WASD. Saltul este opțional.

Pe iPad deschide în Safari, apoi alege Partajare → Adăugați la ecranul principal. Deschide aplicația prima dată cu internet. În meniul de pauză apare „Disponibil offline” după ce jocul s-a salvat pe dispozitiv.

## Dezvoltare
Editează source.js, apoi reconstruiește jocul și schimbă versiunea cache-ului în sw.js.

```sh
npm install --no-save three@0.180.0 esbuild
npx esbuild source.js --bundle --minify --outfile=game.js
```

Include Three.js sub licența MIT. Vezi THREE-LICENSE.txt.
