import { expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { photoTest, solidPng } from './fixtures';

// No page may be wider than the phone's screen, which longer words could cause.
async function expectToFit(page) {
  const { width, screen } = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    screen: document.documentElement.clientWidth,
  }));
  expect(width, `width of ${page.url()}`).toBeLessThanOrEqual(screen);
}

// Japanese has no spaces, so a label too wide for its place would break inside a word.
async function expectOneLine(locator) {
  const lines = await locator.evaluate((element) => {
    const tops = new Set();
    const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(texts.currentNode);
      for (const line of range.getClientRects()) tops.add(Math.round(line.top));
    }
    return tops.size;
  });
  expect(lines, `lines of ${await locator.innerText()}`).toBe(1);
}

async function chooseValue(page, label, value) {
  await page.getByRole('combobox', { name: label }).fill(value);
  await page.getByRole('option', { name: `「${value}」を追加`, exact: true }).click();
}

photoTest('works in Japanese on a phone screen, and stays in Japanese once reopened', async ({ page: firstPage, browserName, reopenApp }) => {
  photoTest.slow(browserName === 'webkit', 'A walk through every page and a restart take about 20 s in WebKit');
  let page = firstPage;
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await page.getByLabel('語言').selectOption({ label: '日本語' });
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.getByRole('heading', { name: 'コレクション' })).toBeVisible();
  await expectToFit(page);
  await expectOneLine(page.getByRole('link', { name: 'ほしい物リスト' }));

  await page.getByRole('button', { name: 'アイテムを追加' }).click();
  await page.locator('input[type="file"]').first().setInputFiles(solidPng('asuka.png', 600, 800));
  await chooseValue(page, '作品', '新世紀エヴァンゲリオン');
  await chooseValue(page, 'キャラクター', '惣流・アスカ・ラングレー');
  await page.getByLabel('グッズの種類').selectOption({ label: 'フィギュア' });
  await page.getByLabel('メモ（任意）').fill('未開封');
  await expectToFit(page);
  await expectOneLine(page.getByRole('button', { name: 'アイテムを追加', exact: true }));
  await page.getByRole('button', { name: 'アイテムを追加', exact: true }).click();

  const card = page.getByRole('link', { name: /惣流・アスカ・ラングレー/ });
  await expect(card).toContainText('フィギュア');
  await expectToFit(page);
  expect((await new AxeBuilder({ page }).analyze()).violations
    .filter(violation => ['serious', 'critical'].includes(violation.impact))).toEqual([]);
  await card.click();
  await expect(page.getByText('未開封')).toBeVisible();
  await expectOneLine(page.locator('.detail-badge'));
  await expectToFit(page);

  await page.goto('/wishlist');
  await expect(page.getByRole('heading', { name: 'ほしい物リスト', level: 1 })).toBeVisible();
  await expect(page.getByText('ほしい物リストは空です')).toBeVisible();
  await expectToFit(page);

  await page.goto('/');
  await page.getByRole('link', { name: '分類の管理' }).click();
  await expectOneLine(page.getByRole('button', { name: 'キャラクター', exact: true }));
  await page.getByRole('button', { name: '作品', exact: true }).click();
  await page.getByRole('button', { name: '新世紀エヴァンゲリオン 1件で使用中' }).click();
  await expect(page.getByRole('button', { name: '名前を変更' })).toBeVisible();
  await expectToFit(page);

  await page.goto('/guide');
  await expect(page.getByRole('heading', { name: '使い方', level: 1 })).toBeVisible();
  await expectToFit(page);
  await page.goto('/privacy');
  await expect(page.getByRole('heading', { name: 'プライバシーと端末内のデータ', level: 1 })).toBeVisible();
  await expectToFit(page);

  page = await reopenApp(page);
  await expect(page.getByRole('heading', { name: 'コレクション' })).toBeVisible();
  await expect(page.getByRole('link', { name: /惣流・アスカ・ラングレー/ })).toBeVisible();
});
