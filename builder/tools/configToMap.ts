import fs from 'node:fs';
import path from 'node:path';

export interface AppConfig {
  host?: {
    url?: string;
  };
  client?: {
    api_url?: Record<string, string>;
    [key: string]: unknown;
  };
  api_url?: Record<string, string>;
}

const CAMEL_CASE_PATTERN = /[a-z][A-Z]/;
const ENV_CONFIG_NAMES = ['development', 'test', 'production'] as const;
type EnvConfigName = (typeof ENV_CONFIG_NAMES)[number];

const toEnvKey = (key: string) => key.toUpperCase();

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function collectKeyPaths(value: unknown, prefix = ''): string[] {
  if (!isPlainObject(value)) return [];

  return Object.entries(value).flatMap(([key, nested]) => {
    const keyPath = prefix ? `${prefix}.${key}` : key;
    return [keyPath, ...collectKeyPaths(nested, keyPath)];
  });
}

function assertNoCamelCaseKeys(keyPaths: string[]): void {
  const offenders = keyPaths.filter((keyPath) =>
    CAMEL_CASE_PATTERN.test(keyPath.split('.').pop() as string),
  );

  if (offenders.length > 0) {
    throw new Error(
      `Config keys must be snake_case, found camelCase key(s): ${offenders.join(', ')}`,
    );
  }
}

function assertEqualKeyShape(
  keyPathsByEnv: Record<EnvConfigName, Set<string>>,
): void {
  const allKeyPaths = new Set(
    Object.values(keyPathsByEnv).flatMap((keyPaths) => [...keyPaths]),
  );

  const mismatches = [...allKeyPaths]
    .filter(
      (keyPath) =>
        !ENV_CONFIG_NAMES.every((env) => keyPathsByEnv[env].has(keyPath)),
    )
    .map((keyPath) => {
      const missingFrom = ENV_CONFIG_NAMES.filter(
        (env) => !keyPathsByEnv[env].has(keyPath),
      );
      return `  - "${keyPath}" missing from: ${missingFrom.join(', ')}`;
    });

  if (mismatches.length > 0) {
    throw new Error(
      `config/{${ENV_CONFIG_NAMES.join(',')}}.json must define the same keys, including nested ones:\n${mismatches.join('\n')}`,
    );
  }
}

export function validateConfigFiles(
  configDir = path.join(process.cwd(), 'config'),
): void {
  const keyPathsByEnv = {} as Record<EnvConfigName, Set<string>>;

  for (const env of ENV_CONFIG_NAMES) {
    const raw = fs.readFileSync(path.join(configDir, `${env}.json`), 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    const keyPaths = collectKeyPaths(parsed);

    assertNoCamelCaseKeys(keyPaths);
    keyPathsByEnv[env] = new Set(keyPaths);
  }

  assertEqualKeyShape(keyPathsByEnv);
}

export function generateEnv(config: AppConfig): Record<string, string> {
  const env: Record<string, string> = {};

  // Host
  if (config.host?.url) {
    env.HOST_URL = config.host.url;
    env.NEXT_PUBLIC_HOST_URL = config.host.url;
  }

  // Client APIs
  Object.entries(config.client?.api_url ?? {}).forEach(([key, value]) => {
    env[`NEXT_PUBLIC_${toEnvKey(key)}_API_URL`] = value;
  });

  // Other client values
  Object.entries(config.client ?? {}).forEach(([key, value]) => {
    if (key === 'api_url') return;

    env[`NEXT_PUBLIC_${toEnvKey(key)}`] = String(value);
  });

  // Server APIs
  Object.entries(config?.api_url ?? {}).forEach(([key, value]) => {
    env[`${toEnvKey(key)}_API_URL`] = value;
  });

  return env;
}
