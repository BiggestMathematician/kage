import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  addons: [
    {
      name: '@storybook/addon-essentials',
      options: { backgrounds: false, measure: false, outline: false, viewport: false },
    },
  ],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  viteFinal: (c) => ({ ...c, base: './' }),
}
export default config
