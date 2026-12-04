import type { StorybookConfig } from '@storybook/react-vite';
import { cssModules } from '../../../packages/react/css-modules.ts';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx', '../../../packages/*/src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  // props 표와 JSDoc 설명을 TypeScript 타입에서 읽는다. HTML 기본 속성은 표에서 뺀다.
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
    },
  },
  viteFinal: (config) => {
    config.css = { ...config.css, modules: cssModules };
    return config;
  },
};

export default config;
