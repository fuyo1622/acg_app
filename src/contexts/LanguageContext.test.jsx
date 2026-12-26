import { describe, expect, it } from 'vitest';
import { translations } from './LanguageContext';

const otherLanguages = Object.keys(translations).filter(language => language !== 'en');

describe('translations', () => {
  it('come in Traditional Chinese, English and Japanese', () => {
    expect(Object.keys(translations).sort()).toEqual(['en', 'ja', 'zh-TW']);
  });

  it.each(otherLanguages)('define every interface string in %s', (language) => {
    expect(Object.keys(translations[language]).sort()).toEqual(Object.keys(translations.en).sort());
    expect(Object.entries(translations[language]).filter(([, text]) => !text.trim())).toEqual([]);
  });

  it.each(otherLanguages)('keep the same placeholders in %s', (language) => {
    const placeholders = text => (text.match(/\{\w+\}/g) ?? []).sort();

    for (const [key, english] of Object.entries(translations.en)) {
      expect(placeholders(translations[language][key]), key).toEqual(placeholders(english));
    }
  });

  // The guide and the longer messages quote button names, which must be the buttons' own.
  it('quote the names of the Japanese buttons as the buttons show them', () => {
    const texts = translations.ja;
    for (const key of ['importMissingParts', 'importMissingLastPart', 'backupSharedMessage', 'backupPartsSavedMessage']) {
      expect(texts[key], key).toContain(`「${texts.importBackup}」`);
    }
    for (const key of ['backupStoppedMessage', 'backupShareFailedResumeMessage']) {
      expect(texts[key], key).toContain(`「${texts.exportBackup}」→「${texts.continue}」`);
    }
    expect(texts.backupResumeMessage).toContain(`「${texts.continue}」`);
    expect(texts.backupShareFailedMessage).toContain(`「${texts.sendFeedback}」`);
    expect(texts.albumGroupHint).toContain(`「${texts.mergeGroups}」`);
    expect(texts.albumGroupHint).toContain(`「${texts.addMorePhotos}」`);
    for (const key of ['saveUnfinishedMessage', 'deleteTermInUse']) {
      expect(texts[key], key).toContain(`「${texts.needsDetails}」`);
    }
  });
});
