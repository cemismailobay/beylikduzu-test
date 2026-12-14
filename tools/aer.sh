#!/bin/bash
# aer.sh x z <çıktı adı> [yükseklik] [pitch] [yaw]: drv.js açıkken havadan foto, $OUT/<ad>.png
OUT=${OUT:-$(pwd)}
curl -s -X POST localhost:9123/ev -d "g.teleport($1,$2); await new Promise(r=>setTimeout(r,2500)); const P=g.PHOTO; if(!P.on) g.enterPhoto(); P.x=$1; P.z=$2+(${4:-45})*0.5; P.y=${4:-45}; P.yaw=${6:-0}; P.pitch=${5:--1.1}; P.fov=60; await new Promise(r=>setTimeout(r,2500)); return 1" >/dev/null
curl -s -X POST localhost:9123/key?k=KeyH >/dev/null; curl -s -X POST "localhost:9123/shot?f=$OUT/$3.png" >/dev/null; curl -s -X POST localhost:9123/key?k=KeyH >/dev/null
