import { addons } from '@storybook/manager-api'
import { create } from '@storybook/theming'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: '影 KAGE — composants',
    brandUrl: '../',
    colorPrimary: '#151517',
    colorSecondary: '#c8392b',
    appBg: '#e2ded3',
    appContentBg: '#ece9e1',
    appPreviewBg: '#ece9e1',
    appBorderColor: 'rgba(21,21,23,.14)',
    appBorderRadius: 0,
    barBg: '#ece9e1',
    textColor: '#151517',
    textMutedColor: '#5b5a55',
    inputBorderRadius: 0,
    fontCode: 'ui-monospace, monospace',
  }),
})
