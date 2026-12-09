# Mountain View High School Science Olympiad

The public site at [mvhsscioly.com](https://mvhsscioly.com/) lives in `docs/` and runs on GitHub Pages. It uses HTML, CSS, and a small JavaScript file for the mobile navigation and photo gallery.

## Preview and publish

Run this command from the repository root.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

Open [localhost:8765](http://localhost:8765/). GitHub Pages publishes the **master** branch from **/docs**. Homepage content is in `docs/index.html`. Each subpage has its own folder and `index.html`. Shared styles, JavaScript, fonts, and photos are in `docs/assets/`.

## Content sources

The gallery uses 20 team photos recovered from the [December 2025 Wayback capture](https://web.archive.org/web/20251231012310/https://mvhsscioly.com/). Historical results come from the [archived achievements page](https://web.archive.org/web/20210331001324/https://mvhsscioly.com/achievements). The school published the [2026 regional results](https://mvhs.mvla.net/index.php?articleID=78456200&pageID=smartSiteFeed&psqFeed=true) and [state results](https://mvhs.mvla.net/index.php?articleID=79495299&pageID=smartSiteFeed&psqFeed=true). The alumni list comes from the original PHP source, and the competition schedule covers the season from 2025 to 2026. The original PHP site is at the repository root.
