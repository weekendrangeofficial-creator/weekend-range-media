# Photo carousel and Reel builder

`node build.js` writes slides c1..cN.png (1080x1350) and Reel layers r1..rN to out/. `bash reel.sh` (run from this folder) joins the Reel layers into reel.mp4 with moving photos.

To make a new week: edit the `slides` list in build.js (one cover, the events, one end slide with weekendrange.com) and put photos in img/. If the number of slides changes, change D, both loops, the last `[x6]` and `-map 14:a` in reel.sh (14 = 2 x slides).

Photos in img/ are from Unsplash under the Unsplash License; credits are in build.js. `skyc`/`skyr` are the Denver skyline cut for the swipe post and the Reel. The font is Bricolage Grotesque (OFL).
