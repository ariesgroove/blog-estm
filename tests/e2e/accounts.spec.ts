import { expect, test } from "@playwright/test";

test("navigation visiteur et formulaires de compte sont disponibles sans mutation", async ({ page }) => {
  await page.goto("/");

  const accountNavigation = page.getByRole("navigation", { name: "Compte" });
  await expect(accountNavigation.getByRole("link", { name: "Accueil" })).toBeVisible();
  await expect(accountNavigation.getByRole("link", { name: "Connexion" })).toBeVisible();
  await expect(accountNavigation.getByRole("link", { name: "Inscription" })).toBeVisible();
  await expect(accountNavigation.getByRole("link", { name: "Profil" })).toHaveCount(0);
  await expect(accountNavigation.getByRole("button", { name: "Déconnexion" })).toHaveCount(0);

  await page.getByRole("link", { name: "Connexion", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Connexion" })).toBeVisible();
  await expect(page.getByLabel("Adresse e-mail")).toBeVisible();
  await expect(page.getByLabel("Mot de passe")).toBeVisible();

  await page.getByRole("link", { name: "Inscription", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Inscription" })).toBeVisible();
  await expect(page.getByLabel("Adresse e-mail")).toBeVisible();
  await expect(page.getByText(/la demande de code ne crée pas de compte/i)).toBeVisible();
});

test("accès profil sans session redirige vers la connexion sans exposer de données", async ({ page }) => {
  await page.goto("/profil");

  await expect(page).toHaveURL(/\/connexion\?next=%2Fprofil$/);
  await expect(page.getByRole("heading", { level: 1, name: "Connexion" })).toBeVisible();
  await expect(page.getByText(/Membre Test/)).toHaveCount(0);
});

test("parcours des comptes au clavier et largeur 375 px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Aller au contenu" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenu")).toBeFocused();
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Aller au contenu" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Blog ESTM" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Accueil", exact: true })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Connexion", exact: true })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.goto("/connexion");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Aller au contenu" })).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Adresse e-mail")).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);

  await page.goto("/inscription");
  await expect(page.getByRole("heading", { level: 1, name: "Inscription" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
