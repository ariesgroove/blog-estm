import { expect, test } from "@playwright/test";

test("le lien d'evitement place le focus sur le contenu", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: /aller au contenu/i });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator("#contenu")).toBeFocused();
  await expect(page).toHaveURL(/#contenu$/);
});

test("parcourt la liste puis le detail d'un sujet", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /blog officiel/i })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(4);
  await page.getByRole("link", { name: /forum estm/i }).click();
  await expect(page.getByRole("heading", { level: 1, name: /forum estm/i })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: /commentaires/i })).toBeVisible();
});

test("affiche un etat explicite pour un sujet inconnu", async ({ page }) => {
  await page.goto("/topics/sujet-inconnu");
  await expect(page.getByRole("heading", { level: 1, name: /introuvable/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /revenir aux sujets/i })).toBeVisible();
});
