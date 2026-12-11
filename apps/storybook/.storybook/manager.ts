import { addons } from 'storybook/manager-api';
import { light } from './sbTheme';

addons.setConfig({
  theme: light,
  sidebar: { showRoots: true },
});
