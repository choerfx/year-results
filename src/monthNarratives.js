import narrativeText from './month-narratives.txt?raw';

export const monthNarratives = narrativeText.trim().split(/\r?\n===\r?\n/).map(text => text.trim());
