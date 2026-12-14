#!/bin/bash
# incar.sh <araba tipi> <çıktı adı> [yaw] [pitch]: drv.js açıkken (node drv.js) araca bin, FPS kameradan ileri bak, $OUT/<ad>.png çek
OUT=${OUT:-$(pwd)}
curl -s -X POST localhost:9123/ev -d "g.teleport(-652,-2265); await new Promise(r=>setTimeout(r,3000)); g.addCar('$1','#2b2f36',-652,-2270,Math.PI/2); await new Promise(r=>setTimeout(r,1500)); const cc=g.cars[g.cars.length-1]; g.enterCar(cc); await new Promise(r=>setTimeout(r,800)); if(!g.fps) g.toggleCam(); cc.v=${V:-0}; g.me.yaw=cc.yaw+Math.PI+${3:-0}; g.me.pitch=${4:--0.05}; await new Promise(r=>setTimeout(r,2500)); return 1" >/dev/null
curl -s -X POST "localhost:9123/shot?f=$OUT/$2.png" >/dev/null
