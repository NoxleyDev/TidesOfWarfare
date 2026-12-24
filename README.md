<p align="center">
  <img src="resources/images/TidesOfWarfareLogo.svg" alt="Tides of Warfare" width="420">
</p>

<h1 align="center">Tides of Warfare (ALPHA)</h1>

<p align="center">
  A single-player-focused real-time strategy game for the browser.
</p>

> **Development and licensing status:** Tides of Warfare is a work-in-progress modified fork of OpenFrontIO. This branch is focused on single-player play. It is not yet certified as fully offline, and this repository is **not yet cleared for independent distribution** while restricted assets and third-party licensing checks remain unresolved. See [Licensing and provenance](LICENSING.md) and [Third-party notices and review status](docs/THIRD_PARTY_NOTICES.md).

## About

Tides of Warfare is an independently maintained, single-player-focused modification of [OpenFrontIO](https://github.com/openfrontio/OpenFrontIO), which in turn records its origins in [WarFront.io](https://github.com/WarFrontIO).

The current branch is intended to keep the single-player experience and its tutorial available while temporarily hiding multiplayer-facing features. The game uses the inherited simulation engine and bot behaviour; this does not mean that every legacy multiplayer module or external service has been removed.

**This project is not an official OpenFront release and is not affiliated with or endorsed by OpenFront Inc., OpenFront.io, or the WarFront.io team.** The name and branding of this project are Tides of Warfare.

## Current development status

- Single-player mode and tutorial are the focus of this branch.
- The existing simulation engine, maps, and bot logic are retained from the upstream project.
- Multiplayer-facing menus are being kept out of the current single-player interface; legacy multiplayer code may still exist in the repository.
- Full offline operation has not been certified. The development command still starts the project's local development server, and runtime requests, map delivery, or other external integrations must be checked separately before claiming that no network service is used.

Please report reproducible bugs with the branch name and commit hash.

## Upstream attribution and required notices

This project is based on OpenFrontIO and retains code and assets from that project and its contributors. The root [LICENSE](LICENSE) includes additional terms under AGPL-3.0 Section 7. Those terms require modified versions to preserve the notice **“© OpenFront and Contributors”** in reasonably visible locations and prohibit misrepresenting the project's origin or relationship with OpenFront.

The copyright notice must also be preserved in the running game's interface in a reasonably visible location, as required by the root license. A statement in this README is not a substitute for an in-game notice.

## Licensing

The repository contains more than one licensing regime. Do not assume that one license applies to every file:

- **Code:** the root [LICENSE](LICENSE) contains GNU AGPL version 3 and additional terms. Read the complete file, including the additional terms after the standard AGPL text.
- **Open assets:** [LICENSE-ASSETS](LICENSE-ASSETS) and [resources/LICENSE](resources/LICENSE) declare CC BY-SA 4.0 for the `/resources` directory. [map-generator/assets/LICENSE](map-generator/assets/LICENSE) separately declares CC BY-SA 4.0 for that directory.
- **Restricted assets:** `/proprietary` has its own [LICENSE](proprietary/LICENSE), marked All Rights Reserved. That license does not grant a general right to use those assets in an independently branded Tides of Warfare distribution.
- **Third-party material:** maps, datasets, flags, icons, fonts, sounds, and other third-party material may carry their own terms. The Tides of Warfare logo SVG embeds the Jersey 10 font under SIL Open Font License 1.1; its license is included at [THIRD_PARTY_LICENSES/Jersey10-OFL.txt](THIRD_PARTY_LICENSES/Jersey10-OFL.txt). See [CREDITS.md](CREDITS.md) and [docs/THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md). A directory-level license statement does not override rights that a third-party creator has not granted.

The Tides of Warfare logo currently lives in `/resources/images`, a directory that the repository's asset-license files declare to be CC BY-SA 4.0. Confirm that the logo's creator has authorized that licensing before distribution. If the logo is intended to have different terms, its location and an explicit, valid license exception must be resolved before release.

See [LICENSING.md](LICENSING.md) for the licensing history recorded by the upstream project, the scope of each license, and the remaining review items.

### Distribution blocker

The current repository tree still contains the `/proprietary` directory. Its [license](proprietary/LICENSE) restricts use to the complete OpenFront software package and prohibits use in another project. Do not include those files in a Tides of Warfare release unless the relevant rights holders give written permission. They should be removed from the Tides distribution or replaced with assets for which distribution rights are documented.

The third-party map, icon, flag, and software-dependency reviews are also not complete. This README is a disclosure of the current state, not a legal clearance certificate.

## Requirements

- [Node.js](https://nodejs.org/) v24.15.0 or newer in the Node 24 release line.
- [npm](https://www.npmjs.com/) v12.1.0 or newer in the npm 12 release line.
- A modern web browser.

Node.js may bundle an older npm version. The project requires npm 12.1.0 or newer in the npm 12 release line.

## Run locally

Clone the single-player branch:

```bash
git clone --branch singleplayer-local-mode --single-branch https://github.com/NoxleyDev/TidesOfWarfare.git
cd TidesOfWarfare
```

Install the locked dependencies:

```bash
npm run inst
```

On Windows PowerShell, use the Windows command shim if PowerShell blocks the npm script:

```powershell
npm.cmd run inst
```

Start the development environment:

```bash
npm run dev
```

On Windows PowerShell:

```powershell
npm.cmd run dev
```

The `dev` script starts the Vite client and the local Node.js development server, as defined in `package.json`. This is the development environment; it is not a statement that a public multiplayer server is required for the single-player simulation, nor does it prove that all runtime network requests have been eliminated.

To run only the Vite client:

```bash
npm run start:client
```

Some application flows may still expect local development endpoints or external resources. Full offline operation must be verified separately.

## Development checks

- Type-check and build the development bundle: `npm run build-dev`
- Run tests: `npm test`
- Lint: `npm run lint`
- Check formatting: `npm run format:check`

## Project documentation

- [Licensing and provenance](LICENSING.md)
- [Credits and source acknowledgements](CREDITS.md)
- [Third-party notices and review status](docs/THIRD_PARTY_NOTICES.md)
- [Contributing guide](CONTRIBUTING.md)

## Corresponding source

The source for this branch is publicly available at:

https://github.com/NoxleyDev/TidesOfWarfare/tree/singleplayer-local-mode

For every distributed build or network-hosted version, identify the exact source revision corresponding to that build and comply with the applicable source-offer requirements in the root [LICENSE](LICENSE), including Section 13 where it applies.
