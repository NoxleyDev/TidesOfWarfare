# Tides of Warfare — licensing and provenance

**Last documentation review: 2026-12-24**

This file explains the licensing records currently present in this repository. It is an index and status note, not a replacement for the license texts and not a legal opinion. If this file conflicts with a license included with a work, the applicable license text and the rights actually held by the relevant copyright owner control.

Tides of Warfare is a modified fork of [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO). It is not an official OpenFront release. The root [LICENSE](LICENSE) has been retained and contains GNU AGPL version 3 followed by additional terms. Do not remove, shorten, or silently replace those terms.

## 1. Code

### Current repository notice

The root [LICENSE](LICENSE) contains the GNU Affero General Public License, version 3 (AGPL-3.0), followed by additional terms expressly identified as AGPL Section 7 terms.

The additional terms in the current file require modified versions to:

- Preserve the copyright notice **“© OpenFront and Contributors”** in reasonably visible locations, such as the footer, loading screen, splash screen, or main menu.
- Avoid misrepresenting the origin of the modified version or its relationship with OpenFront.
- Avoid using “OpenFront” as the primary title or implying official endorsement without permission.

These terms are part of the license notice present in this repository. The game interface must retain the required attribution notice; mentioning it only in documentation does not satisfy the interface requirement described in the root license.

When conveying a modified source version, review the complete AGPL requirements, including the prominent modification notice and date, preservation of license and warranty notices, licensing of the covered work, and the corresponding-source obligations. Section 13 applies to modified versions that support remote interaction through a computer network; where it applies, users interacting remotely must be prominently offered access to the corresponding source at no charge.

The source for this branch is published at:

https://github.com/NoxleyDev/TidesOfWarfare/tree/singleplayer-local-mode

For a release, link to the exact tag or commit that produced the deployed build, not merely to a moving branch name.

### Historical licensing timeline recorded by the upstream project

The following timeline reproduces the history recorded in the inherited upstream `LICENSING.md`. It is useful provenance information, but it does **not** by itself determine the license of every individual file. For a disputed or particularly old file, inspect its copyright headers and the Git history at the relevant commit.

| Recorded phase | Starting point recorded upstream | License information recorded upstream |
|---|---|---|
| Phase 1 — MIT | Initial history through the commit before `25d5cc370207fd39e0c3bcaa69873b8fc6c60e68`; 2024 to March 25, 2025 | MIT for the project at that stage; the upstream note also credits WarFront.io Team and OpenFront contributors. |
| Phase 2 — mixed MIT/GPL | `25d5cc370207fd39e0c3bcaa69873b8fc6c60e68`; March 25, 2025 | GPL v3 for `src/client`; MIT for other directories, as recorded in the historical document. |
| Phase 3 — AGPL and CC BY-SA | After `9d5c108b83937a30ab42de6b1dca5a64e577aaac`; September 4, 2025 | AGPL v3 for code and CC BY-SA 4.0 for non-code assets, as recorded upstream. |
| Phase 4 — mixed asset licensing | After `c2cf2ce65f74ac91859f68a84aec89aeda5722ee`; September 28, 2025 | AGPL v3 code; CC BY-SA 4.0 for `/resources`; All Rights Reserved for `/proprietary`. |
| Phase 5 — additional attribution terms | After `9edf0349cb54db84d81f229091870242fabadce3`; December 16, 2025 | The root AGPL file gained the Section 7 additional terms described above. |

The historical timeline is a record of the upstream project's licensing notices, not a blanket relicensing of all historical contributions. Do not state that every file is MIT, GPL, or AGPL solely because of its date or directory. Where a file's provenance is unclear, record it as unresolved rather than guessing.

## 2. Assets included in this repository

| Location | Notice currently present in the repository | Handling |
|---|---|---|
| `/resources` | [resources/LICENSE](resources/LICENSE) and [LICENSE-ASSETS](LICENSE-ASSETS) declare CC BY-SA 4.0 for this directory; LICENSE-ASSETS specifies an OpenFront attribution requirement for upstream open assets. | Keep attribution and ShareAlike obligations. Check individual third-party rights; this declaration cannot grant rights that the project did not receive. |
| `/map-generator/assets` | [map-generator/assets/LICENSE](map-generator/assets/LICENSE) declares CC BY-SA 4.0. | Keep the license notice and map-specific provenance. |
| `/proprietary` | [proprietary/LICENSE](proprietary/LICENSE) states All Rights Reserved and restricts use to the complete OpenFront software package; it prohibits use in another project. | Treat these files as a release blocker for Tides of Warfare. Do not include them in a Tides distribution without written permission from the relevant rights holders; replace or remove them first. |
| External assets or services | [LICENSE-ASSETS](LICENSE-ASSETS) says assets hosted on upstream servers, databases, or APIs are not covered by the repository's open asset license. | Do not download, extract, bundle, or reuse them unless a separate permission or license authorizes the use. |

CC BY-SA 4.0 permits sharing and adaptation, including commercial use, provided its conditions are met. Those conditions include appropriate attribution, identifying changes, ShareAlike for adaptations, and not imposing additional restrictions. It is not a non-commercial-only license. See the [official CC BY-SA 4.0 deed](https://creativecommons.org/licenses/by-sa/4.0/) and [legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode).

### Tides of Warfare logo

The current Tides of Warfare logo is stored at `resources/images/TidesOfWarfareLogo.svg`. Because it is inside `/resources`, the repository's current directory-level notices purport to apply CC BY-SA 4.0 to it.

Before release, confirm and record:

1. Who created the logo and who owns the relevant rights.
2. That the rights holder permits the logo to be distributed under the license currently stated for `/resources`, or that a clear, valid separate license/exception is documented.
3. The correct creator attribution and whether the file contains any third-party font, icon, or other embedded material.

Do not describe the logo as exclusively proprietary while it remains under a directory-level CC BY-SA notice without first resolving that conflict.

## 3. Third-party maps, datasets, icons, flags, and other content

[CREDITS.md](CREDITS.md) contains the sources and license descriptions currently recorded by the project. [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md) groups the known entries and identifies gaps.

Important distinctions:

- OpenStreetMap data is recorded as ODbL. ODbL has attribution and ShareAlike conditions for adapted databases; consult the [official ODbL text and summary](https://opendatacommons.org/licenses/odbl/).
- Some sources in CREDITS are recorded as public domain or CC0; keep the cited source and proof/terms with the relevant map.
- Some entries are recorded with CC BY or CC BY-SA; preserve attribution, license links, and change notices.
- Some sources are marked All Rights Reserved or governed by separate terms of use. A credit line alone is not permission to redistribute them.
- Wikimedia Commons flags must be checked file by file. A general Commons category link is not a substitute for the license and author information for each source file.
- The current CREDITS list does not yet map every one of the 135 map `info.json` files to its exact source assets and applicable terms. Treat those unmapped entries as pending review.

Do not rely on the CC BY-SA notice for `/resources` as a substitute for verifying the provenance and license of third-party material included in that directory.

## 4. Software dependencies

The licensing of npm packages, transitive npm dependencies, Go modules, build tools, and bundled runtime components is not inventoried in this documentation update. A separate dependency-license/SBOM review is still required before redistribution. In particular, check the exact locked versions and any license files or notices shipped with each dependency; do not assume that the repository's AGPL license automatically relicenses third-party packages.

## 5. Release and contribution checklist

Before publishing a downloadable build or hosting a public version:

- [ ] Keep the complete root AGPL-3.0 text and its additional Section 7 terms.
- [ ] Mark the version prominently as a modified Tides of Warfare build and state the relevant modification date.
- [ ] Preserve the required “© OpenFront and Contributors” notice in a reasonably visible in-game location.
- [ ] Do not use OpenFront as the primary title or imply official endorsement.
- [ ] Provide the corresponding source for the exact distributed build; evaluate the Section 13 source-offer requirement for network-hosted versions.
- [ ] Remove or replace all `/proprietary` assets from the Tides distribution, or obtain written permission that expressly covers this use.
- [ ] Verify the author and license of the Tides of Warfare logo and any fonts, iconography, audio, or embedded materials it contains.
- [ ] Map every shipped map to its source, applicable license, creator/attribution, and any adaptation status.
- [ ] Verify each third-party icon and flag at its original source.
- [ ] Complete the npm, transitive dependency, and Go module license inventory.
- [ ] Check that the release package contains the notices and license texts required by each applicable license.

## 6. Files that define the current notices

- [LICENSE](LICENSE) — AGPL-3.0 text and additional Section 7 terms.
- [LICENSE-ASSETS](LICENSE-ASSETS) — upstream asset-license summary.
- [resources/LICENSE](resources/LICENSE) — CC BY-SA 4.0 notice for `/resources`.
- [map-generator/assets/LICENSE](map-generator/assets/LICENSE) — CC BY-SA 4.0 notice for map-generator assets.
- [proprietary/LICENSE](proprietary/LICENSE) — restrictive notice for `/proprietary`.
- [CREDITS.md](CREDITS.md) — current source acknowledgements.
- [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md) — known third-party source/license register and open review items.

This document is informational and does not replace review by a qualified copyright/licensing professional.
