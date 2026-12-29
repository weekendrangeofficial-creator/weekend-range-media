set -e
D=(2.4 3.4 3 3 3.2 3 3); X=0.25; IN=""; F=""
for i in 0 1 2 3 4 5 6; do n=$((i+1)); d=${D[$i]}; fr=$(python3 -c "print(round($d*30))")
IN="$IN -loop 1 -framerate 30 -t $d -i out/r$n-bg.png -loop 1 -framerate 30 -t $d -i out/r$n-text.png"
if [ $((i%2)) = 0 ]; then z="1+0.10*on/$fr"; else z="1.10-0.10*on/$fr"; fi
F="$F[$((2*i)):v]scale=2160:3840,zoompan=z='$z':x='iw/2-(iw/zoom/2)':y='ih*0.35-(ih/zoom*0.35)':d=1:s=1080x1920:fps=30[b$i];"
if [ $i = 0 ]; then F="$F[1:v]format=rgba[t0];[b0][t0]overlay=0:0,format=yuv420p,setsar=1[v0];"
else F="$F[$((2*i+1)):v]format=rgba[t$i];[b$i][t$i]overlay=x=0:y='70*pow(max(0,1-t/0.45),3)',format=yuv420p,setsar=1[v$i];"; fi; done
o=0; p=v0; for i in 1 2 3 4 5 6; do o=$(python3 -c "print($o+${D[$((i-1))]}-$X)"); t=slideleft; F="$F[$p][v$i]xfade=transition=$t:duration=$X:offset=$o[x$i];"; p=x$i; done
ffmpeg -y -v error $IN -f lavfi -i anullsrc=r=44100:cl=stereo -filter_complex "${F%;}" -map "[x6]" -map 14:a -shortest -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -movflags +faststart reel.mp4
