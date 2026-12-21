# Vender Escape
[Joc 3D pentru un jucător](https://danmih1980.github.io/vender-escape/)

Sari pe taste, adună cele 24 de stele și treci prin porțile de salvare până la ESC. Mișcă joystickul și apasă SALT. Pe computer folosește săgețile sau WASD și bara de spațiu.

Pe iPad deschide în Safari, apoi alege Partajare → Adăugați la ecranul principal. Deschide aplicația prima dată cu internet. În meniul de pauză apare „Disponibil offline” după ce jocul s-a salvat pe dispozitiv.

## Dezvoltare
Editează source.js, apoi reconstruiește jocul și schimbă versiunea cache-ului în sw.js.

```sh
npm install --no-save three@0.180.0 esbuild
npx esbuild source.js --bundle --minify --outfile=game.js
```

Include Three.js sub licența MIT. Vezi THREE-LICENSE.txt.
