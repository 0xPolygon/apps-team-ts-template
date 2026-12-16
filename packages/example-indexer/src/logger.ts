import * as Sentry from '@sentry/node';

import type { Logger, SentryAdapter } from '@polygonlabs/logger';

import { createLogger as createPinoLogger } from '@polygonlabs/logger';

import { getEnv } from './env.ts';

export type { Logger };

const sentryLevels: readonly Sentry.SeverityLevel[] = [
  'fatal',
  'error',
  'warning',
  'log',
  'info',
  'debug'
];

function isSentryLevel(level: string): level is Sentry.SeverityLevel {
  return sentryLevels.some((known) => known === level);
}

// The logger's adapter takes any level string, while Sentry accepts only its
// own severity levels. Guarding the level here keeps the adapter typed without
// asserting that the whole Sentry module satisfies it.
const sentryAdapter: SentryAdapter = {
  captureException: (err) => {
    Sentry.captureException(err);
  },
  captureMessage: (msg, level) => {
    Sentry.captureMessage(msg, isSentryLevel(level) ? level : undefined);
  }
};

/**
 * Builds the process logger. Called once at the entry point (`index.ts`) and
 * injected into services — never created at module scope elsewhere. Sentry is
 * wired only when `SENTRY_DSN` is set, so `logger.error` reaches Sentry while
 * `logger.warn` (retried failures) does not.
 */
export async function createLogger(): Promise<Logger> {
  const { PRETTY_LOGS, SENTRY_DSN } = getEnv();
  return createPinoLogger({
    pretty: PRETTY_LOGS,
    ...(SENTRY_DSN ? { sentry: sentryAdapter } : {})
  });
}
