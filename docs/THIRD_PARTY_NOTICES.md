# Third-party notices and review status

**Review date: 2026-12-24**  
**Repository branch reviewed: `singleplayer-local-mode`**

This register consolidates third-party sources and restrictions that are already recorded in the repository. It is not a complete Software Bill of Materials (SBOM), not a legal opinion, and not proof that every asset in the current build may be redistributed. Where the source documents do not identify the exact file, creator, or terms, the item is marked **Pending verification** rather than assigned a guessed license.

## 1. Repository-wide license boundaries

| Path | Notice found | Status / action |
|---|---|---|
| `LICENSE` | AGPL-3.0 followed by additional AGPL Section 7 terms. | Keep the complete text. Preserve the “© OpenFront and Contributors” notice in a reasonably visible in-game location and do not misrepresent the fork's origin. |
| `resources/` | `resources/LICENSE` and `LICENSE-ASSETS` declare CC BY-SA 4.0 for this directory. | Verify each third-party item and its source-specific terms. The directory notice cannot grant rights a third-party owner did not grant. |
| `map-generator/assets/` | `map-generator/assets/LICENSE` declares CC BY-SA 4.0. | Preserve this notice and per-map provenance. |
| `proprietary/` | `proprietary/LICENSE` says All Rights Reserved and restricts the assets to the complete OpenFront software package; it prohibits use in another project. | **Release blocker:** do not ship these assets as part of Tides of Warfare without written permission from the relevant rights holders. Remove or replace them before independent distribution. |
| External OpenFront CDN/API/database assets | `LICENSE-ASSETS` says these are not included in the repository's open asset license. | Do not fetch, bundle, or reuse such assets without a separate license or written permission. Runtime network use remains a separate technical audit. |

The Tides of Warfare logo at `resources/images/TidesOfWarfareLogo.svg` is inside the directory declared CC BY-SA 4.0. Its creator, ownership chain, embedded fonts/icons, and authorization for that licensing must be documented. If it is intended to have different license terms, resolve the directory-level notice and a valid exception or move it to a separately licensed location before release.

## 2. Map and geographic-data sources recorded in CREDITS.md

The license labels below reproduce the existing project's credit records. They are **not independent legal verification** of the exact source file or transformation shipped in this repository.

| Source / map entry | License or terms recorded in CREDITS.md | Review status |
|---|---|---|
| OpenStreetMap (including Los Angeles and Pulicat Lake entries) | ODbL; © OpenStreetMap contributors. | Confirm each map's actual data lineage, attribution placement, and ODbL obligations. |
| Natural Earth | Public Domain. | Retain the source/version record for each derived map. |
| Bedmap3 Antarctica | CC BY 4.0. | Confirm the exact dataset release and attribution/change notice for the files used. |
| Copernicus Global DEM | DLR/Airbus/EU/ESA notice; inherited credits state “all rights reserved” and link to product license terms. | **Pending verification:** match the exact downloaded product and redistribution conditions. |
| New Jersey Topographic Map | Inherited credits identify ODbL. | **Pending verification:** identify the actual data/database and check the exact terms. |
| Geographicus New York City 1901/1915 map | Inherited credits identify Public Domain. | Confirm the exact source image and basis for the public-domain statement. |
| OpenTopography distribution of Copernicus DEM | Inherited credits state “All Rights Reserved” and link to OpenTopography Terms of Use. | **Pending verification:** satisfy the provider's terms or replace the data with a source that clearly permits redistribution. |
| NASA Earth Observatory / Blue Marble topography-bathymetry | Inherited credits identify Public Domain and link to NASA's media-use policy. | Verify the exact source image and any credited third-party content. |
| Hawaii relief map | CC BY-SA 3.0 DE, attributed to NordNordWest. | Preserve exact source page, author, license link, and changes. |
| Nile Delta map | CC BY-SA 4.0, attributed to John187. | Preserve exact source page, author, license link, and changes. |
| Arctic SDI map | CC0 1.0 according to inherited credits. | Retain the exact catalogue record and downloaded asset version. |
| Milky Way map | NASA/JPL-Caltech; inherited credits identify Public Domain. | Verify exact image and any non-NASA elements. |
| Brain Rot map | CC BY 2.5 (2006) according to inherited credits; Patrick J. Lynch named as illustrator. | Verify exact source file and license version. |
| Strait of Malacca / Sumatra topography | CC BY-SA 3.0 according to inherited credits; Sadalmelik named as creator. | Preserve source page, creator, exact license, and modifications. |
| Luna (Moon) map | NASA Scientific Visualization Studio credits name visualizer Ernie Wright and scientist Noah Petro; no license is stated in the inherited entry. | **Pending verification:** identify exact media file and its applicable NASA SVS usage notice. |
| Titan map | NASA/JPL-Caltech/ASI/USGS; inherited credits identify Public Domain. | Verify exact image and source notice. |
| Antarctica map | PGC Map Catalog/Harvard Dataverse terms and USGS material identified as Public Domain. | **Pending verification:** document which source produced each included layer and resolve the PGC terms for the combined map. |

The current branch contains **135 map `info.json` records**. The CREDITS list above is not a complete 135-row map-to-source mapping. Each map must be linked to its exact input image, layer files, author/source, license, and any modifications before a release can be called audited.

## 3. Icons and flags

### The Noun Project

CREDITS.md lists four icons (Stats by Meko; Pay Per Click by Fauzan Adiima; Medal by Snow; Guild by Trimanggolo Mulyo). It does not record the exact license tier, download terms, account plan, or proof of permission for redistribution.

**Status: Pending verification.** Retrieve and retain the license/receipt or other permission for every icon. If the terms do not allow the intended redistribution, replace the icon with an original or clearly licensed alternative.

### Wikimedia Commons flags

CREDITS.md points to Wikimedia Commons and gives CC BY-SA 3.0 DE as a general reference. Commons files can have different authors and license statuses.

**Status: Pending file-by-file verification.** For every flag shipped, record its exact Commons file page, author, license, and any changes. Do not infer the license of every flag from the category page.

## 4. Fonts, audio, and project branding

- The repository contains `proprietary/fonts/OpenFront.ttf` and files under `proprietary/sounds/`. Their governing notice is `proprietary/LICENSE`; they are not cleared for independent Tides of Warfare distribution.
- Do not use assets served from the OpenFront CDN, API, or database unless the specific asset has a separate license or written permission.
- The current Tides of Warfare logo is stored under `resources/`; its exact creator and licensing authorization remain to be confirmed as described above.
- Any newly added fonts, sound effects, music, icons, or images must have an identified author/source and a license that permits the intended distribution. Keep the original license/receipt alongside the release records.

## 5. Software dependencies — not yet audited

This documentation-only update did not generate or verify a dependency SBOM. The following still require an individual license review against the exact versions locked in the repository:

- Direct and transitive npm dependencies in `package-lock.json`.
- Go modules used by `map-generator/go.mod` and their transitive dependencies.
- Build tools, test tools, bundlers, fonts, and any binary or generated artifacts that are redistributed with the game.

Do not assume that dependencies are covered by the game's AGPL license. Record package name, exact version, license identifier, source, required notices, and any compatibility concern. Investigate packages with missing, custom, dual, or non-OSI license terms before release.

## 6. Release checklist

- [ ] Remove or replace every asset in `/proprietary` from the independent Tides of Warfare release, or obtain written permission that expressly covers the use.
- [ ] Preserve the complete root AGPL-3.0 license and additional terms.
- [ ] Keep “© OpenFront and Contributors” visible in the running game as required by the root license.
- [ ] Confirm the Tides of Warfare logo's creator, rights, embedded material, and license.
- [ ] Produce a map-by-map source and license register for all 135 map metadata entries and their input layers.
- [ ] Resolve the Copernicus/OpenTopography, PGC, Luna, and other “All Rights Reserved” or terms-of-use entries.
- [ ] Verify Noun Project permission and each Wikimedia flag file's license.
- [ ] Complete npm and Go dependency license inventories (including transitive packages).
- [ ] Check external runtime assets and network endpoints separately; this register does not certify fully offline operation.
- [ ] Package the required license copies, copyright notices, attribution, change notices, and corresponding source with each release as applicable.

## 7. Primary license references

- [GNU AGPL v3.0 — full text](https://www.gnu.org/licenses/agpl-3.0.html)
- [Creative Commons Attribution-ShareAlike 4.0 — legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode)
- [Open Data Commons ODbL 1.0 — full license](https://opendatacommons.org/licenses/odbl/1-0/)
- [OpenStreetMap copyright and attribution](https://www.openstreetmap.org/copyright)

This register is informational. It does not grant rights, replace source licenses, or establish that the project is ready for commercial or public distribution.


### Embedded Jersey 10 font in the Tides of Warfare logo

The file `resources/images/TidesOfWarfareLogo.svg` embeds the Jersey 10 Regular font in a `data:font/truetype;base64` URI. Its embedded metadata identifies Sarah Cadigan-Fried as designer, © 2023 The Soft Type Project Authors as copyright holder, and SIL Open Font License 1.1 as the font license.

- Upstream font project: https://github.com/scfried/soft-type-jersey
- License copy in this repository: [THIRD_PARTY_LICENSES/Jersey10-OFL.txt](../THIRD_PARTY_LICENSES/Jersey10-OFL.txt)
- The OFL permits embedding and redistribution with software if its conditions are met. Preserve the font copyright notice and license; the font software itself remains under OFL 1.1. The OFL does not replace or decide the license for the separate logo artwork.

**Status:** Font identity and the OFL notice were confirmed from the SVG's embedded font metadata and the font project's published OFL file. The creator and licensing authorization for the logo artwork as a whole remains a separate pending review.
