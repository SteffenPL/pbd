const { test, expect } = require('@playwright/test');

test('simulation loads, playback advances the slider, and seeking pauses it', async ({ page }) => {
  await page.goto('/pbd/');

  const slider = page.locator('#progressSlider');
  await expect(slider).toBeVisible();
  await expect(slider).toBeEnabled({ timeout: 60_000 });

  const pause = page.getByRole('button', { name: 'Pause' });
  if (await pause.isVisible()) await pause.click();
  const play = page.getByRole('button', { name: 'Play' });
  await expect(play).toBeVisible();
  await play.click();
  await expect.poll(() => slider.inputValue()).not.toBe('0');

  await slider.fill('2');
  await expect(page.getByText(/2\.00 \/ 12\.00/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();

  await page.getByRole('button', { name: 'Restart' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
  await expect.poll(async () => Number(await slider.inputValue())).toBeGreaterThan(0);
});

test('playback does not schedule multiple animation loops on repeated play/pause', async ({ page }) => {
  await page.goto('/pbd/');
  const slider = page.locator('#progressSlider');
  await expect(slider).toBeEnabled({ timeout: 60_000 });

  // Repeat toggles and verify the single displayed playhead remains bounded and responsive.
  for (let i = 0; i < 4; i += 1) {
    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Pause' })).toBeVisible();
    await page.waitForTimeout(100);
    await page.getByRole('button', { name: 'Pause' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
  }
  const value = Number(await slider.inputValue());
  expect(value).toBeGreaterThan(0);
  expect(value).toBeLessThan(12);
});
