import { addTurkish, addTurkishPlurals } from './core';
import { appTurkish, appTurkishPlurals } from './tr';
import { kitTurkish } from './kit-tr';

// #151: the kit's Turkish, then this app's. Import '@/i18n' (not core) wherever text is rendered.
addTurkish(kitTurkish);
addTurkish(appTurkish);
// #27: this app's counted nouns (one/other each), used by tn().
addTurkishPlurals(appTurkishPlurals);

export * from './core';
export * from './device';
