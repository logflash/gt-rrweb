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

## Click positions

The recorder saves the fractional position of a press inside its target so
replay can follow a control that moves or resizes in translation. Older
recordings retain the viewport-coordinate fallback.

If you use rrweb directly, capture the target while it is still on screen,
before harvesting translations or storing the events.

```ts
import { record } from '@rrweb/record'
import { captureClickPosition } from 'gt-rrweb/harvest'

record({ emit: (event) => events.push(captureClickPosition(event, record.mirror)) })
```

## ICU message trees

For a single rendered text node, record the catalog key in `data-_gt-hash` and
the JSON variable map in `data-_gt-icu`. Supply this option alongside
`loadTranslations` for GT v12 message trees. Keep `formatMessage` for ICU strings.

```ts
import { formatMessageTree, isMessageTree } from '@generaltranslation/icu'
import type { MessageTreeFormatter } from 'gt-rrweb'

const formatTree: MessageTreeFormatter = (tree, locale, variables) =>
  isMessageTree(tree)
    ? formatMessageTree(tree, locale, variables, { formats: {}, timeZone: 'UTC' })
    : undefined

const harvest = { loadTranslations, formatMessageTree: formatTree }
```

The optional fourth callback parameter is the message hash. Use it to look up
external formatting options when needed. Missing or invalid translations keep
the recorded text. The formatter runs during harvesting, so replay needs no ICU runtime.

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
