---
---

Remove the type assertions, unsafe `any` arguments and returns, and `export *` re-exports that the stricter type-safety lint rules report in the example packages. Runtime behaviour is unchanged except in one place: the example REST API's and indexer's Sentry adapter. Its `captureMessage` used to pass any level string through to Sentry; it now passes only Sentry's own levels (`fatal`, `error`, `warning`, `log`, `info`, `debug`) and leaves any other level out, so Sentry uses its default, `info`. pino's `warn` and `trace` are not Sentry level names, so they get the default too. `@polygonlabs/logger` does not call `captureMessage` itself, so this applies only to code that calls the adapter directly.
