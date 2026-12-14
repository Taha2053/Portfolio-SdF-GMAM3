import { test, expect } from '@playwright/test'
import CAS1 from '../src/donnees/cas1.json' with { type: 'json' }
import CAS2 from '../src/donnees/cas2.json' with { type: 'json' }
import { RESSOURCES } from '../src/contenu/ressources.js'

// Nombres à la française, comme dans le site (espace insécable fine entre les milliers)
const fr = (x, dec) => Number(x).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec })
// Texte sans espaces, pour comparer « 206,3 cycles » et « 206,3cycles »
const compact = (s) => s.replace(/\s+/g, '')

// Erreurs de la console et requêtes en échec, relevées sur chaque page
test.beforeEach(async ({ page }, info) => {
  const erreurs = []
  page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()) })
  page.on('pageerror', (e) => erreurs.push(e.message))
  info.erreurs = erreurs
})
test.afterEach(async ({}, info) => {
  expect(info.erreurs, 'erreurs dans la console').toEqual([])
})

// Fait défiler la page (ou une section) d'un écran à l'autre, pour déclencher les apparitions et monter les graphiques
async function toutDefiler(page, selecteur) {
  const [debut, fin, pas] = await page.evaluate((sel) => {
    const el = sel ? document.querySelector(sel) : document.documentElement
    const r = el.getBoundingClientRect()
    return [r.top + window.scrollY, r.bottom + window.scrollY, window.innerHeight]
  }, selecteur)
  for (let y = debut; y <= fin; y += pas) {
    await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(80)
  }
}

async function pasDeDebordement(page) {
  const { large, ecran } = await page.evaluate(() => ({ large: document.documentElement.scrollWidth, ecran: document.documentElement.clientWidth }))
  expect(large, 'débordement horizontal').toBeLessThanOrEqual(ecran)
}

// Ouvre un onglet d'une étude
async function onglet(page, section, nom) {
  const t = page.locator(`#${section}`).getByRole('tab', { name: nom })
  await t.scrollIntoViewIfNeeded()
  await t.click()
  await expect(t).toHaveAttribute('aria-selected', 'true')
  // Attend la fin de la transition : un seul panneau, celui de l'onglet choisi
  const panneaux = page.locator(`#${section} [role=tabpanel]`)
  await expect(panneaux).toHaveCount(1)
  await expect(panneaux).toHaveAttribute('aria-labelledby', await t.getAttribute('id'))
}

test('aucun débordement horizontal, onglets compris', async ({ page }) => {
  test.setTimeout(180_000)
  await page.goto('./')
  await toutDefiler(page)
  await pasDeDebordement(page)
  for (const s of ['cas1', 'cas2']) {
    for (const nom of await page.locator(`#${s} [role=tab]`).allInnerTexts()) {
      await onglet(page, s, nom)
      await toutDefiler(page, `#${s}`)
      await pasDeDebordement(page)
    }
  }
})

test('navigation vers les trois sections', async ({ page }, info) => {
  await page.goto('./')
  const mobile = info.project.name.startsWith('telephone')
  for (const [nom, id] of [['Ressources', 'ressources'], ['Étude de cas 1', 'cas1'], ['Étude de cas 2', 'cas2']]) {
    if (mobile) await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
    await page.locator(mobile ? '#menu-mobile' : 'header nav').getByRole('link', { name: nom, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect.poll(() => page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id)).toBeLessThan(120)
  }
})

test('recherche « Reason » dans tous les thèmes, filtres et message vide', async ({ page }) => {
  await page.goto('./#ressources')
  const section = page.locator('#ressources')
  // Le thème choisi n'est pas celui de l'article : la recherche porte quand même sur tous les thèmes
  await section.getByRole('button', { name: /^Analyse des risques/ }).click()
  await section.getByRole('searchbox').fill('reason')
  await expect(section.locator('a[href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1070929"]')).toBeVisible()
  await expect(section.getByText(/résultats? pour « reason »/)).toBeVisible()
  // Insensible aux accents
  await section.getByRole('searchbox').fill('evaluation')
  await expect(section.getByText('Évaluation des risques professionnels', { exact: true })).toBeVisible()
  // Filtre par type : seules les vidéos restent
  await section.getByRole('searchbox').fill('')
  await section.getByRole('button', { name: /^Tous les thèmes/ }).click()
  for (const nom of ['Sites et liens', 'Logiciels et outils', 'Pour découvrir']) await section.getByRole('button', { name: new RegExp(`^${nom}`) }).click()
  await expect(section.locator('a[target=_blank]').filter({ hasText: "s'ouvre dans un nouvel onglet" })).toHaveCount(0)
  await expect(section.getByRole('button', { name: /^Lire la vidéo/ })).toHaveCount(RESSOURCES.filter((r) => r.ty === 'video').length)
  // Aucun résultat, puis « Effacer les filtres »
  await section.getByRole('searchbox').fill('zzzz')
  await section.getByRole('button', { name: 'Effacer les filtres' }).click()
  await expect(section.getByRole('searchbox')).toHaveValue('')
})

test('fenêtre vidéo : ouverture, Échap, focus rendu à la carte', async ({ page }) => {
  await page.goto('./#ressources')
  const carte = page.locator('#ressources').getByRole('button', { name: /^Lire la vidéo/ }).first()
  await carte.click()
  const fenetre = page.getByRole('dialog')
  await expect(fenetre).toBeVisible()
  await expect(fenetre.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toHaveCount(1)
  await expect(fenetre.getByRole('link', { name: 'Ouvrir sur YouTube' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(fenetre).toHaveCount(0)
  await expect(carte).toBeFocused()
})

test('quiz jusqu’à l’écran final, puis recommencer', async ({ page }) => {
  await page.goto('./#ressources')
  const quiz = page.getByRole('region', { name: /Testez-vous/ })
  await quiz.scrollIntoViewIfNeeded()
  for (let i = 1; i <= 5; i++) {
    await expect(quiz.getByText(`Question ${i} sur 5`)).toBeVisible()
    await quiz.getByRole('group', { name: 'Choix de réponse' }).getByRole('button').first().click()
    await quiz.getByRole('button', { name: i < 5 ? 'Question suivante' : 'Voir le score' }).click()
  }
  await expect(quiz.getByText('Quiz terminé')).toBeVisible()
  await quiz.getByRole('button', { name: 'Recommencer' }).click()
  await expect(quiz.getByText('Question 1 sur 5')).toBeVisible()
})

test('chaque onglet des deux études s’affiche', async ({ page }) => {
  await page.goto('./')
  const onglets = {
    cas1: ['Contexte et objectif', 'Méthodologie', 'Résultats interactifs', 'Conclusions'],
    cas2: ['Projet référencé', 'Ce qui a été repris', 'Travail effectué', 'Résultats interactifs', 'Conclusions'],
  }
  for (const [s, noms] of Object.entries(onglets)) {
    for (const nom of noms) {
      await onglet(page, s, nom)
      await expect(page.locator(`#${s} [role=tabpanel]`)).toBeVisible()
    }
  }
  // Méthodologie : une étape se déplie au clic
  await onglet(page, 'cas1', 'Méthodologie')
  const etape = page.locator('#cas1 [role=tabpanel] button[aria-expanded]').nth(2)
  await etape.click()
  await expect(etape).toHaveAttribute('aria-expanded', 'true')
})

test('curseurs d’âge : les valeurs lues changent', async ({ page }) => {
  await page.goto('./')
  for (const s of ['cas1', 'cas2']) {
    await onglet(page, s, 'Résultats interactifs')
    const panneau = page.locator(`#${s} [role=tabpanel]`)
    const curseur = panneau.locator('input[type=range]').first()
    const valeurs = panneau.locator('[data-valeur]').first()
    await valeurs.scrollIntoViewIfNeeded()
    await expect(valeurs).not.toHaveText(/^0,0/)
    const avant = await valeurs.innerText()
    await curseur.fill(String(Number(await curseur.getAttribute('max')) - 50))
    await expect(valeurs).not.toHaveText(avant)
  }
})

test('choisir un moteur et un roulement change le graphique', async ({ page }) => {
  await page.goto('./')
  const trace = (fig) => fig.locator('.recharts-line path.recharts-curve').first().getAttribute('d')

  await onglet(page, 'cas1', 'Résultats interactifs')
  const moteur = page.locator('#cas1').getByRole('combobox', { name: 'Moteur de test' })
  await moteur.scrollIntoViewIfNeeded()
  const figMoteur = () => page.locator('#cas1').getByRole('figure', { name: /^RUL du moteur/ })
  await expect(figMoteur().locator('.recharts-line')).not.toHaveCount(0)
  const d1 = await trace(figMoteur())
  await moteur.selectOption(String(CAS1.table[0].unit))
  await expect(figMoteur()).toHaveAccessibleName(`RUL du moteur ${CAS1.table[0].unit}`)
  await expect.poll(() => trace(figMoteur())).not.toBe(d1)

  await onglet(page, 'cas2', 'Résultats interactifs')
  const roulement = page.locator('#cas2').getByRole('combobox', { name: 'Roulement de test' })
  await roulement.scrollIntoViewIfNeeded()
  const figRoulement = () => page.locator('#cas2').getByRole('figure', { name: /^RUL du roulement/ })
  await expect(figRoulement().locator('.recharts-line')).not.toHaveCount(0)
  const d2 = await trace(figRoulement())
  const autre = Object.keys(CAS2.courbes).find((n) => n !== 'Bearing1_3')
  await roulement.selectOption(autre)
  await expect.poll(() => trace(figRoulement())).not.toBe(d2)
})

test('chiffres clés égaux aux fichiers JSON', async ({ page }) => {
  await page.goto('./')
  const wiener = CAS2.metriques.find((m) => m.modele === 'Wiener')
  const attendus = {
    cas1: [`${fr(CAS1.mttf, 1)}cycles`, `${fr(CAS1.metrics.lstm.rmse, 2)}cycles`],
    cas2: [`β=${fr(CAS2.weibull.beta, 2)}`, `${fr(wiener.rmse_min, 1)}min`],
  }
  // Les valeurs du sujet : MTTF 206,3 cycles, RMSE LSTM 15,35, β = 1,85, RMSE Wiener 16,4
  expect(attendus.cas1).toEqual(['206,3cycles', '15,35cycles'])
  expect(attendus.cas2).toEqual(['β=1,85', '16,4min'])
  for (const [s, valeurs] of Object.entries(attendus)) {
    // Les quatre chiffres clés sous l'en-tête : chacun compte jusqu'à sa valeur une fois à l'écran
    const cartes = page.locator(`#${s} [data-valeur]`)
    for (let i = 0; i < 4; i++) { await cartes.nth(i).scrollIntoViewIfNeeded(); await page.waitForTimeout(100) }
    await page.waitForTimeout(1500)
    const textes = (await cartes.allInnerTexts()).slice(0, 4).map(compact)
    for (const v of valeurs) expect(textes).toContain(v)
  }
})

test.describe('animations réduites', () => {
  test.use({ reducedMotion: 'reduce' })
  test('tout s’affiche directement, sans mouvement', async ({ page }) => {
    await page.goto('./#cas1')
    // Les chiffres ont leur valeur finale dès l'arrivée à l'écran
    const mttf = page.locator('#cas1 [data-valeur]').first()
    await mttf.scrollIntoViewIfNeeded()
    await expect.poll(async () => compact(await mttf.innerText()), { timeout: 2000 }).toBe(`${fr(CAS1.mttf, 1)}cycles`)
    // Aucun bloc ne reste transparent ou décalé
    await toutDefiler(page)
    const caches = await page.evaluate(() => [...document.querySelectorAll('main *')]
      .filter((e) => { const s = getComputedStyle(e); return s.opacity === '0' && e.getBoundingClientRect().height > 0 && !e.closest('[aria-hidden=true]') })
      .length)
    expect(caches).toBe(0)
    await pasDeDebordement(page)
  })
})
