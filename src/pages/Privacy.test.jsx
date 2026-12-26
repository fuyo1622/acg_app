import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { LanguageProvider } from '../contexts/LanguageContext';
import Privacy from './Privacy';

describe('Privacy', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it.each([
    ['zh-TW', '隱私與本機資料', '刪除資料'],
    ['en', 'Privacy and local data', 'Deleting data'],
    ['ja', 'プライバシーと端末内のデータ', 'データの削除'],
  ])('shows the whole policy in %s', (language, title, lastSection) => {
    localStorage.setItem('appLang', language);
    render(
      <LanguageProvider>
        <MemoryRouter>
          <Privacy />
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
    const sections = screen.getAllByRole('heading', { level: 2 });
    expect(sections).toHaveLength(6);
    expect(sections.at(-1)).toHaveTextContent(lastSection);
    expect(screen.getByText(/2026-10-08/)).toBeInTheDocument();
  });
});
