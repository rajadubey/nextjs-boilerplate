import fs from 'node:fs';
import path from 'node:path';
import config from 'config';
import type { NextConfig } from 'next';
import { generateEnv, validateConfigFiles } from '../tools/configToMap';

const exportMode = process.env.DEPLOYMENT_MODE === 'BUILD';
const startMode = process.env.DEPLOYMENT_MODE === 'START';
const ENV_FILE_PATH = path.join(process.cwd(), '.env');

function getEnv() {
  validateConfigFiles();
  console.log(`🍀 env file loaded: ${config.get('env')}.json`);
  return generateEnv(config.util.toObject());
}

export default function nextEnvPlugin(nextConfig: NextConfig): NextConfig {
  if (exportMode) {
    exportEnv(getEnv());
    return nextConfig;
  }
  if (startMode) {
    return nextConfig;
  }
  // clean .env in dev mode
  fs.writeFileSync(ENV_FILE_PATH, '', 'utf-8');
  return {
    ...nextConfig,
    env: {
      ...nextConfig.env,
      ...getEnv(),
    },
  };
}

function exportEnv(envs: Record<string, string>) {
  const content = Object.entries(envs)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${key}="${value}"`)
    .join('\n');
  fs.writeFileSync(ENV_FILE_PATH, content, 'utf-8');
}
