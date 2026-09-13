import type { NextConfig } from 'next';
import nextEnvPlugin from './next.env.plugin';
import nextHeaderPlugin from './next.header.plugin';
import nextImagePlugin from './next.image.plugin';

const plugins = [nextEnvPlugin, nextImagePlugin, nextHeaderPlugin];

export const withNextjsPlugins = (nextConfig: NextConfig) =>
  plugins.reduce((config, plugin) => plugin(config), nextConfig);
