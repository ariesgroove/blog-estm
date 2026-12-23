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
  expect(await page.getByRole("article").count()).toBeGreaterThanOrEqual(4);
  await page.getByRole("link", { name: /forum estm/i }).click();
  await page.waitForURL(/\/topics\/forum-estm-mode-emploi$/, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: /forum estm/i })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: /commentaires/i })).toBeVisible();
  await expect(page.getByText(/aucun commentaire de démonstration/i)).toBeVisible();
});

test("affiche un etat explicite pour un sujet inconnu", async ({ page }) => {
  await page.goto("/topics/sujet-inconnu");
  await expect(page.getByRole("heading", { level: 1, name: /introuvable/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /revenir aux sujets/i })).toBeVisible();
});

test("les vues de consultation tiennent dans un viewport de 375 px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  await page.goto("/");
  expect(await page.getByRole("article").count()).toBeGreaterThanOrEqual(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.getByRole("link", { name: /forum estm/i }).click();
  await page.waitForURL(/\/topics\/forum-estm-mode-emploi$/, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { level: 1, name: /forum estm/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.goto("/topics/sujet-inconnu");
  await expect(page.getByRole("heading", { level: 1, name: /introuvable/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("filtre les sujets par catégorie au clavier sur mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const categoryNavigation = page.getByRole("navigation", { name: /catégories/i });
  const technologyLink = categoryNavigation.getByRole("link", { name: "Technologie" });
  await expect(technologyLink).toHaveAttribute("href", /\?categorie=.+/);
  await technologyLink.focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\?categorie=/);
  await expect(categoryNavigation.getByRole("link", { name: "Technologie" }))
    .toHaveAttribute("aria-current", "page");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await categoryNavigation.getByRole("link", { name: "Toutes les catégories" }).click();
  await expect(page).toHaveURL("/");
  expect(await page.getByRole("article").count()).toBeGreaterThanOrEqual(4);
});

test("parcourt les sujets au clavier depuis le lien d'évitement", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: /aller au contenu/i });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenu")).toBeFocused();

  const topicTitles = [
    "Le forum ESTM : mode d'emploi",
    "Préparer la démonstration d'un projet étudiant",
    "Trois repères pour une interface React accessible",
    "Questions à préparer avant un entretien de stage",
  ];

  for (const title of topicTitles) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: title, exact: true })).toBeFocused();
  }

  await page.goto("/topics/forum-estm-mode-emploi");
  const backLink = page.getByRole("link", { name: /Retour aux sujets/ });
  await expect(backLink).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(backLink).toBeFocused();
});
