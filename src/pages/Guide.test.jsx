import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { LanguageProvider, translations } from '../contexts/LanguageContext';
import Guide from './Guide';

function renderGuide(language) {
  localStorage.setItem('appLang', language);
  return render(
    <LanguageProvider>
      <MemoryRouter>
        <Guide />
      </MemoryRouter>
    </LanguageProvider>,
  );
}

describe('Guide', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('explains updates and backups in Traditional Chinese', () => {
    renderGuide('zh-TW');

    expect(screen.getByRole('heading', { name: '使用說明' })).toBeInTheDocument();
    expect(screen.getByText(/一般 App 更新不需要重新匯出或匯入備份/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '備份與還原' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '願望清單' })).toBeInTheDocument();
    expect(screen.getByText(/0\.4\.0 之前建立的備份只含收藏/)).toBeInTheDocument();
  });

  it('shows the English guide when the interface language is English', () => {
    renderGuide('en');

    expect(screen.getByRole('heading', { name: 'User guide' })).toBeInTheDocument();
    expect(screen.getByText(/Normal app updates do not require exporting or importing a backup again/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Browser storage and app updates' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Wishlist' })).toBeInTheDocument();
    expect(screen.getByText(/made before version 0\.4\.0 holds only the collection/)).toBeInTheDocument();
  });

  it('shows the Japanese guide, with the names the buttons have', () => {
    renderGuide('ja');

    expect(screen.getByRole('heading', { name: '使い方' })).toBeInTheDocument();
    expect(screen.getByText(/バックアップの書き出しや読み込みをやり直す必要はありません/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'バックアップと復元' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'ほしい物リスト' })).toBeInTheDocument();
    expect(screen.getByText(/バージョン0\.4\.0より前に作ったバックアップ/)).toBeInTheDocument();

    const guide = document.body.textContent;
    for (const key of [
      'addItem', 'editItem', 'needsDetails', 'fillInDetails', 'importAlbum', 'addMorePhotos', 'mergeGroups',
      'manageTerms', 'sortTermsByName', 'wishlistTab', 'moveToCollection', 'statusOrdered', 'protectStorage',
      'storageLabel', 'saveBackup', 'exportBackup', 'continue', 'sendFeedback',
    ]) {
      expect(guide, key).toContain(`「${translations.ja[key]}」`);
    }
  });

  it('covers the same topics in every language', () => {
    const topics = ['zh-TW', 'en', 'ja'].map((language) => {
      renderGuide(language);
      const counts = [...document.querySelectorAll('.guide-content section')].map(section => section.querySelectorAll('li').length);
      cleanup();
      return counts;
    });

    expect(topics[0]).toEqual([7, 5, 4, 11, 3]);
    expect(topics[1]).toEqual(topics[0]);
    expect(topics[2]).toEqual(topics[0]);
  });
});
