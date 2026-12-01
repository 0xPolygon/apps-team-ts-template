# @polygonlabs/example-indexer

## 0.2.6

### Patch Changes

- [#104](https://github.com/0xPolygon/apps-team-ts-template/pull/104) [`bc8f9e2`](https://github.com/0xPolygon/apps-team-ts-template/commit/bc8f9e25e8b3183f069f9c3d3f92aca99dd7abdb) Thanks [@MaximusHaximus](https://github.com/MaximusHaximus)! - Exercise a release that tags only private packages on the newer changesets CLI.

## 0.2.5

### Patch Changes

- Updated dependencies [[`3c5a8c1`](https://github.com/0xPolygon/apps-team-ts-template/commit/3c5a8c1508cce16ffcc8a145f2c2a8c2c1982297)]:
  - @polygonlabs/example-db@0.2.4

## 0.2.4

### Patch Changes

- Updated dependencies [[`f2dc54d`](https://github.com/0xPolygon/apps-team-ts-template/commit/f2dc54dcaa9540bfb8775e6642e82111727ce7a5)]:
  - @polygonlabs/example-db@0.2.3

## 0.2.3

### Patch Changes

- Updated dependencies [[`1b6812a`](https://github.com/0xPolygon/apps-team-ts-template/commit/1b6812afeee1d9d796ed60da5b941504333a55b9)]:
  - @polygonlabs/example-db@0.2.2

## 0.2.2

### Patch Changes

- [#67](https://github.com/0xPolygon/apps-team-ts-template/pull/67) [`7135bf6`](https://github.com/0xPolygon/apps-team-ts-template/commit/7135bf677ec05e7e13b52e1e603cee7c3ae2c660) Thanks [@MaximusHaximus](https://github.com/MaximusHaximus)! - Adopt the registry-v3 package line

  Bumps `@polygonlabs/openapi-registry` to ^3.0.0 (generate-time rejection of coercing parameter schemas; configurable standard-error injection), `@polygonlabs/zod-codecs` to ^1.2.0 (`SafeIntegerCodec`), `@polygonlabs/zod-to-openapi-heyapi` to ^2.0.4 (2xx schema violations now surface as `ResponseValidationError`), and `@polygonlabs/express` to ^5.0.0 (registry v3 peer). Generated output is unchanged — the codec-based query parameters landed in the companion change.

## 0.2.1

### Patch Changes

- [#62](https://github.com/0xPolygon/apps-team-ts-template/pull/62) [`90dc551`](https://github.com/0xPolygon/apps-team-ts-template/commit/90dc551650f743fa9ab29084ae52728db6a7c213) Thanks [@MaximusHaximus](https://github.com/MaximusHaximus)! - Ship the LICENSE file inside each package directory

  The previous release added the Apache-2.0 license at the repo root and
  declared it in package.json, but npm only auto-includes a LICENSE file
  in the packed tarball when it lives in the same directory as the
  package's own package.json. These packages are all private today, but
  this keeps the pattern correct for any package that publishes later.

- Updated dependencies [[`90dc551`](https://github.com/0xPolygon/apps-team-ts-template/commit/90dc551650f743fa9ab29084ae52728db6a7c213)]:
  - @polygonlabs/example-db@0.2.1

## 0.2.0

### Minor Changes

- [#55](https://github.com/0xPolygon/apps-team-ts-template/pull/55) [`35e35fa`](https://github.com/0xPolygon/apps-team-ts-template/commit/35e35fa75acba3a2658ec96a17b6ff995c7814f7) Thanks [@MaximusHaximus](https://github.com/MaximusHaximus)! - Add an indexer → shared-db → REST-API showcase built on the new canonical
  `@polygonlabs/viem-event-watcher` package.

  ## What's new
  - **`example-db`** — a Firestore-backed library exposing an `EventStore` of
    decoded on-chain events and a per-chain `CursorStore`. Zod schemas are the
    source of truth, applied as a Firestore converter so every read is validated
    at the boundary.
  - **`example-indexer`** — a deployable service that drives
    `@polygonlabs/viem-event-watcher`'s `streamEvents` to consume a contract's
    logs and persist them to `example-db`, advancing the cursor to each scanned
    batch's high-water-mark. It owns the cursor, restart loop, and logging; the
    watcher uses `eth_getLogs` polling (not `watchEvent`) so log delivery is
    reliable on Polygon bor.
  - **`example-e2e`** — an end-to-end suite that deploys a minimal event-emitter
    contract to a live kurtosis-pos bor devnet, emits events, runs the indexer,
    and asserts they land in `example-db` with the cursor advanced.

  ## Changed
  - **`example-rest-api`** gains `GET /events`, serving the indexed events back
    out of `example-db` with optional filters and opaque-cursor pagination.
  - **`example-schemas`** / **`example-client`** add the `IndexedEvent` /
    `EventList` schemas and the `listEvents` operation (spec + generated client
    regenerated).
  - **`example-rest-api`** now follows the four-layer test doctrine: unit and
    service-integration tests run together under the one `vitest.config.ts`
    (which owns the Firestore-emulator + Redis `globalSetup`), so `pnpm test`
    runs both on every PR. The separate `vitest.integration.config.ts`, the
    `tests/integration/` directory, and the `test:integration` /
    `test:*-integration` scripts are removed — the prior split was the
    antipattern the doctrine replaces. The config now excludes
    `tests/prod-smoke/**` so a bare `pnpm test` can never reach a deployed
    instance.
  - **`example-rest-api`** gains the fourth test tier — a **prod-smoke** suite
    (`tests/prod-smoke/*.prod-smoke.test.ts` + `vitest.prod-smoke.config.ts`)
    that hits a deployed instance over HTTPS and validates each response against
    the route's own Zod schema (`HealthCheckResponse`, `EventList`). It runs only
    via the new `test:prod-smoke` / `test:dev-smoke` scripts, never in CI, and
    skips cleanly when the target URL is unset — so the template now demonstrates
    all four test tiers (unit, service-integration, e2e, prod-smoke).

### Patch Changes

- [#60](https://github.com/0xPolygon/apps-team-ts-template/pull/60) [`bcec096`](https://github.com/0xPolygon/apps-team-ts-template/commit/bcec096723b0875b7696ef63251e3580c9bf8e2b) Thanks [@MaximusHaximus](https://github.com/MaximusHaximus)! - Add Apache-2.0 license

  The repository now ships an Apache License 2.0 `LICENSE` file at the root, and every package declares `"license": "Apache-2.0"` in its `package.json`.

- Updated dependencies [[`bcec096`](https://github.com/0xPolygon/apps-team-ts-template/commit/bcec096723b0875b7696ef63251e3580c9bf8e2b), [`35e35fa`](https://github.com/0xPolygon/apps-team-ts-template/commit/35e35fa75acba3a2658ec96a17b6ff995c7814f7)]:
  - @polygonlabs/example-db@0.2.0
