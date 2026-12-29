import { test, expect } from '@playwright/test';

test.describe('Story Viewer Multi-Page Site & Exhibition E2E', () => {
  test('Index page renders semantic title, MicroPasts logo, and links to demo & docs', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/index.html');
    await expect(page).toHaveTitle(/MicroPasts Story Viewer/i);
    await expect(page.getByRole('img', { name: 'MicroPasts' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: /launch full-screen demo/i })).toHaveAttribute(
      'href',
      './demo.html'
    );
    await expect(page.getByRole('link', { name: /read documentation/i })).toHaveAttribute(
      'href',
      './docs.html'
    );
    expect(errors).toEqual([]);
  });

  test('Documentation page renders TOC, institutional theming, and code blocks', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/docs.html');
    await expect(page).toHaveTitle(/Documentation — MicroPasts Story Viewer/i);
    await expect(
      page.getByRole('heading', { level: 1, name: /MicroPasts Story Viewer Documentation/i })
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Institutional Theming' })).toBeVisible();
    await page.getByRole('link', { name: 'Institutional Theming' }).click();
    await expect(page.locator('#theming')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('Full-Screen Demo: Begin Exhibition, navigate beats, open TOC & Citations, switch layout & language', async ({
    page,
  }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/demo.html');
    await expect(page).toHaveTitle(/Full-Screen Exhibition Demo/i);

    // Playwright pierces Open Shadow DOM automatically
    const beginBtn = page.getByRole('button', { name: /begin exhibition/i });
    await expect(beginBtn).toBeVisible();
    await beginBtn.click();

    // Beat 01 should be active
    await expect(page.getByText(/Beat 01 \/ /)).toBeVisible();

    // Advance to Beat 02 via Next button
    await page.getByRole('button', { name: /next beat/i }).click();
    await expect(page.getByText(/Beat 02 \/ /)).toBeVisible();

    // Open Table of Contents dialog and close it
    await page.getByRole('button', { name: /toggle table of contents/i }).click();
    await expect(page.getByRole('dialog', { name: /table of contents/i })).toBeVisible();
    await page.getByRole('button', { name: /close table of contents/i }).click();

    // Open Citation Modal and switch to BibTeX
    await page.getByRole('button', { name: /cite this exhibition/i }).click();
    await expect(page.getByRole('dialog', { name: /cite this exhibition/i })).toBeVisible();
    await page.getByRole('tab', { name: 'BibTeX' }).click();
    await expect(page.locator('pre')).toContainText('@misc{');
    await page.getByRole('button', { name: /close citation dialog/i }).click();

    // Switch layout from folio to split-left and back
    await page.getByLabel('Layout mode').selectOption('split-left');
    await expect(page.getByLabel('Layout mode')).toHaveValue('split-left');
    await page.getByLabel('Layout mode').selectOption('folio');

    // Switch exhibition language to French
    const langSelect = page.getByLabel('Exhibition language');
    if (await langSelect.isVisible()) {
      await langSelect.selectOption('fr');
      await expect(langSelect).toHaveValue('fr');
    }

    expect(errors).toEqual([]);
  });

  test('Story Builder: Chapters & Beats loads cleanly, adds translation & Image Section', async ({
    page,
  }) => {
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/demo.html?tab=builder');
    await expect(page).toHaveTitle(/Story Builder/i);

    // Open Chapters & Beats tab (verifies no crash on localized {en, fr} titles)
    await page.getByRole('tab', { name: /2\. Chapters & Beats/i }).click();
    await expect(page.getByText(/Editing Beat/i)).toBeVisible();

    // Add a Spanish translation language
    await page.getByLabel('Add translation language').selectOption('es');
    await expect(page.getByText(/Translating into/i)).toBeVisible();

    // Add an Image Section beat
    await page.getByTitle('Add a full-bleed image section with an overlaid caption').click();
    await expect(page.getByText(/Image & Overlaid Caption/i)).toBeVisible();

    expect(errors).toEqual([]);
  });
});
