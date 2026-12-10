# Mountain View High School Science Olympiad

The public site at [mvhsscioly.com](https://mvhsscioly.com/) lives in `docs/` and runs on GitHub Pages. It uses HTML, CSS, and a small JavaScript file for the mobile navigation and photo gallery.

## Preview and publish

Run this command from the repository root.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

Open [localhost:8765](http://localhost:8765/). GitHub Pages publishes the **master** branch from **/docs**. Homepage content is in `docs/index.html`. Each subpage has its own folder and `index.html`. Shared styles, JavaScript, fonts, and photos are in `docs/assets/`.

## Content sources

The gallery uses 20 team photos recovered from the [December 2025 Wayback capture](https://web.archive.org/web/20251231012310/https://mvhsscioly.com/). The original PHP site is at the repository root.

Tournament placements come from the [Duosmium school score sheets](https://www.duosmium.org/results/school/Mountain_View_High_School_%28Mountain_View%2C_CA%29/) and the [archived achievements page](https://web.archive.org/web/20210331001324/https://mvhsscioly.com/achievements). The school published medal counts for the [2026 regional tournament](https://mvhs.mvla.net/index.php?articleID=78456200&pageID=smartSiteFeed&psqFeed=true) and [state tournament](https://mvhs.mvla.net/index.php?articleID=79495299&pageID=smartSiteFeed&psqFeed=true). The competition schedule covers the season from 2025 to 2026.

The alumni directory restores the former club page’s college destinations and reconstructs the corresponding high school classes. Additional names were matched from club team records to the Town Crier’s published graduation lists for [2022](https://bloximages.newyork1.vip.townnews.com/losaltosonline.com/content/tncms/assets/v3/editorial/1/bb/1bbf34a8-e682-11ec-88ab-039bd1dec754/629f82761dea3.pdf.pdf#page=19), [2023](https://bloximages.newyork1.vip.townnews.com/losaltosonline.com/content/tncms/assets/v3/editorial/9/93/993ca082-0a35-11ee-a605-135f00aa2703/6488e7f955ed5.pdf.pdf#page=17), and [2024](https://bloximages.newyork1.vip.townnews.com/losaltosonline.com/content/tncms/assets/v3/editorial/a/9c/a9c757da-2825-11ef-b975-930eb234c2ef/6668a068e0d1a.pdf.pdf#page=17).

Club rosters, graduation maps, and published alumni profiles supply additional surnames and college destinations. [Oracle Class of 2020 graduation map](https://mvhsoracle.com/wp-content/uploads/2020/06/Oracle-grad-map-2020-1.pdf) and [Oracle Class of 2021 graduation map](https://mvhsoracle.com/wp-content/uploads/2021/09/updated-grad-map-eliana.pdf).
