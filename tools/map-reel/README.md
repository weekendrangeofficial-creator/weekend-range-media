# Animated map Reel builder

Run `node map.js` in this folder: it writes 600 frames (20 s at 30 fps) to fr/. `node map.js test` writes every 50th frame for a quick look. Then:

    ffmpeg -framerate 30 -i fr/%04d.jpg -f lavfi -i anullsrc=r=44100:cl=stereo -shortest -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -movflags +faststart reel.mp4

The map is a simplified drawing of downtown Denver. `P(along, across)` places a point in metres from 16th and Wynkoop: along 16th to the southeast, across to the northeast. Keep routes on the street grid, change the stops, cards and camera keys (`K`) together, and keep the "Simplified map" label.
