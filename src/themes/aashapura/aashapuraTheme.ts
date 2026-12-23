import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Red display velvet and gold, on plain white. The gold is the dark-surface accent.
export const aashapuraTheme = defineTheme({
  name: 'aashapura',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.22},
    body: {family: 'Anek Latin Variable', fallbacks: 'system-ui, sans-serif'},
    heading: {
      family: 'Anek Latin Variable',
      fallbacks: 'system-ui, sans-serif',
      weight: '600',
    },
  },
  localTokens: {'--shop-velvet': '#5A0A12'},
  tokens: {
    '--color-accent': ['#8F1322', '#F2BC55'],
    '--color-text-accent': ['#8F1322', '#F2BC55'],
    '--color-on-accent': ['#FFFFFF', '#2B0508'],
    '--color-background-body': ['#FFFFFF', '#170607'],
    '--color-background-surface': ['#FFFFFF', '#210A0C'],
    '--color-background-card': ['#FFFFFF', '#2A0E11'],
    '--text-display-1-size': 'clamp(2.75rem, 4.5vw, 5.5rem)',
    '--text-display-1-leading': '0.98',
    '--text-display-2-size': 'clamp(2.25rem, 4.4vw, 3.75rem)',
    '--text-display-2-leading': '1.05',
  },
  onDark: {
    tokens: {
      '--color-accent': '#F2BC55',
      '--color-text-accent': '#F2BC55',
      '--color-on-accent': '#2B0508',
    },
    components: {
      button: {
        'variant:primary': {backgroundColor: '#F2BC55', color: '#2B0508'},
      },
    },
  },
  components: {
    section: {
      'variant:velvet': {backgroundColor: 'var(--shop-velvet)'},
    },
  },
});
