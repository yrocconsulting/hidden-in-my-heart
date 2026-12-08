# Hidden in My Heart

A scripture memory app that runs offline on your phone. It gives you one verse a week from a list of 50 (NIV 1984) and drills it with nine methods: read and listen, fill in the blanks, build the verse, letter cues, disappearing words, first-letter typing, type it out (reference and verse), name the reference, and a reference quiz. Daily recall checks bring back earlier verses. A word find, a crossword and a match-up test (verses to references, from week 3), generated fresh from the verses reached so far, are always available.

## Install on a phone
Open the GitHub Pages address once while online, then:
- **iPhone:** Safari, then Share, then **Add to Home Screen**
- **Android:** Chrome, then ⋮, then **Install app**

After that it works with no connection. Progress is stored on the phone only; use **Verses → Settings → Copy backup code** now and then to keep a backup.

## Files
- `index.html`: the whole app
- `sw.js`: service worker that caches the app for offline use (bump `C` in it after changing files so phones pick up the update)
- `manifest.webmanifest`, `icon-*.png`: home-screen install

Scripture taken from the HOLY BIBLE, NEW INTERNATIONAL VERSION®. Copyright © 1973, 1978, 1984 by International Bible Society. Used by permission of Zondervan. All rights reserved.
