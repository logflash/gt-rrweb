# gt-rrweb fork

Record a product walkthrough once with [rrweb](https://www.rrweb.io/), then replay it
per-locale using the host application's published translations.

This repository is a standalone fork of `gt-rrweb@0.2.0`, copied from the
official `generaltranslation/gt` tag at commit
`ad4f69ed7847a055ea555a102f4e597b7a138d5d`. The unmodified upstream package tree is
`f8a44c1d425da0a993a6783b01cdb237681052ab`.

See [the fork notes](FORK.md) for changes to recording, translation harvesting,
replay and optional Glyphflux support.

## Development

Run these commands from the repository root with Node.js 24 and Corepack.
The browser suite uses an installed Chrome or a running browser specified by
`GT_RRWEB_E2E_CDP`.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm typecheck
corepack pnpm lint
corepack pnpm test
corepack pnpm e2e
```

`e2e:fixture` regenerates the generic browser recording used by the E2E suite.

## Font morph replay

The optional `gt-rrweb/glyphflux` entry adapts compact Glyphflux semantic
events to the directed replay clock:

```ts
import {
  createFontMorphReplayDirector,
  prepareFontMorphReplay,
  reserveFontMorphSettledTextHolds,
} from 'gt-rrweb/glyphflux'
```

Install and configure `glyphflux` in the host application before using this
entry. The adapter owns rrweb event parsing, locale resolution, settled-text holds,
seeking, and invisible-animation advancement. Compiled contours, distance fields,
pixel buffers, and per-frame output are never stored in the recording.

## License

MIT © 2026 General Translation, Inc. and Ian Henriques. See [LICENSE.md](LICENSE.md).
