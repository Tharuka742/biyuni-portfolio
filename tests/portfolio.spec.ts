import { expect, test, type Page } from '@playwright/test'
import { profile } from '../src/data/profile'

const github = 'https://api.github.com/users/Tharuka742'
const cinna = '/projects/cinna-ceylon-management-system'
const habit = '/projects/habitmind-wellness-app'

async function mockGitHub(page: Page, options: { empty?: boolean; rateLimited?: boolean } = {}) {
  await page.route(`${github}**`, async (route) => {
    if (options.rateLimited) {
      await route.fulfill({ status: 403, headers: {
        'Access-Control-Expose-Headers': 'X-RateLimit-Remaining', 'X-RateLimit-Remaining': '0',
      }, json: {} })
      return
    }
    const isRepos = new URL(route.request().url()).pathname.endsWith('/repos')
    await route.fulfill({
      json: isRepos
        ? options.empty ? [] : [
          { id: 1, name: 'demo-repository', html_url: 'https://github.com/Tharuka742/demo-repository',
            language: 'Kotlin', stargazers_count: 3, forks_count: 2, updated_at: '2025-04-15T00:00:00Z' },
          { id: 2, name: 'IT00000000_coursework' },
        ]
        : { public_repos: options.empty ? 0 : 2 },
    })
  })
}

test('navigates the hero, filters projects and opens the linked case studies', async ({ page }, testInfo) => {
  await mockGitHub(page)
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Biyuni Tharuka', exact: true, level: 1 })).toBeVisible()
  const portrait = page.getByRole('img', { name: 'Portrait of Biyuni Tharuka' })
  await expect(portrait).toBeVisible()
  await expect.poll(() => portrait.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  if (process.env.PORTFOLIO_CAPTURE) {
    await page.screenshot({ path: testInfo.outputPath('desktop.png'), animations: 'disabled' })
  }

  const socialProfiles = page.getByRole('group', { name: 'Social profiles' })
  await expect(socialProfiles.locator('.hero-social-icon')).toHaveCount(3)
  const gitHubProfile = socialProfiles.getByRole('link', { name: 'GitHub profile' })
  await expect(gitHubProfile).toHaveAttribute('href', profile.github)
  await gitHubProfile.hover()
  await expect(socialProfiles.getByText('GitHub', { exact: true })).toBeVisible()

  const facebookLabel = profile.facebook ? 'Facebook profile' : 'Facebook link coming soon'
  const facebookIcon = socialProfiles.getByRole(profile.facebook ? 'link' : 'button', { name: facebookLabel })
  await page.mouse.move(0, 0)
  await facebookIcon.focus()
  await expect(socialProfiles.getByText(profile.facebook ? 'Facebook' : facebookLabel, { exact: true })).toBeVisible()

  if (profile.cv) {
    const cv = page.getByRole('link', { name: 'Download CV' })
    await expect(cv).toHaveAttribute('href', profile.cv)
    await expect(cv).toHaveAttribute('download', '')
  } else {
    await expect(page.getByRole('button', { name: 'Download CV (coming soon)' })).toBeDisabled()
  }

  await page.getByRole('link', { name: 'Explore my work' }).click()
  await expect(page).toHaveURL('/#projects')
  await expect(page.getByRole('heading', { name: 'Featured projects' })).toBeFocused()
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByText('Projects'))
    .toHaveAttribute('aria-current', 'location')

  await page.getByRole('button', { name: 'Mobile Applications' }).click()
  await expect(page.getByRole('heading', { name: 'HabitMind Wellness App' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Cinna Ceylon Management System' })).toHaveCount(0)
  await page.getByRole('link', { name: 'View project details for HabitMind Wellness App' }).click()
  await expect(page).toHaveURL(habit)
  await expect(page.getByRole('heading', { name: 'HabitMind Wellness App', exact: true })).toBeFocused()
  await expect(page).toHaveTitle(/HabitMind Wellness App/)
  await expect(page.getByText('Screenshots haven’t been added')).toBeVisible()

  await page.getByRole('link', { name: /Previous project.*Cinna Ceylon/ }).click()
  await expect(page).toHaveURL(cinna)
  await expect(page.getByRole('heading', { name: 'Cinna Ceylon Management System', exact: true })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'System architecture' })).toBeVisible()
})

test('persists the theme and supports keyboard dismissal of the mobile menu', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await mockGitHub(page)
  await page.goto('/')
  if (process.env.PORTFOLIO_CAPTURE) {
    await page.locator('#home').screenshot({ path: testInfo.outputPath('mobile.png'), animations: 'disabled' })
  }

  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden()

  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Education' }).click()
  await expect(page).toHaveURL('/#education')
  await expect(page.getByRole('region', { name: 'Academic background' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeHidden()
  await page.getByRole('button', { name: 'Back to top' }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('lists the ESOFT diplomas and opens each certificate on demand', async ({ page }, testInfo) => {
  await mockGitHub(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#about')

  const diplomas = ['Assured Diploma in Information Technology (DITEC)', 'Diploma in English']
  const about = page.locator('#about')
  await expect(about.getByText(/At ESOFT Metro Campus, I completed/)).toContainText(diplomas.join(' and '))
  await about.getByRole('link', { name: 'View diplomas' }).click()
  await expect(page).toHaveURL('/#education')

  const education = page.locator('#education')
  for (const title of diplomas) {
    const open = education.getByRole('button', { name: `View certificate for ${title}` })
    await expect(education.getByRole('heading', { name: title, exact: true })).toBeVisible()
    await expect(education.locator('dialog img')).toHaveCount(0)
    await open.click()

    const viewer = page.getByRole('dialog', { name: title })
    const photo = viewer.getByRole('img', { name: `Certificate for ${title}` })
    await expect(viewer).toBeVisible()
    await expect.poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    if (process.env.PORTFOLIO_CAPTURE && title === diplomas[0]) {
      await page.screenshot({ path: testInfo.outputPath('certificate.png'), animations: 'disabled' })
    }

    if (title === diplomas[0]) await page.keyboard.press('Escape')
    else await viewer.getByRole('button', { name: 'Close certificate' }).click()
    await expect(viewer).toBeHidden()
    await expect(open).toBeFocused()
  }
})

test('shows the production empty state and treats a draft URL as missing', async ({ page }) => {
  await mockGitHub(page)
  await page.goto('/#projects')
  await page.getByRole('button', { name: 'UI/UX Design' }).click()
  await expect(page.getByText('No projects are published in this category yet.')).toBeVisible()
  await page.getByRole('button', { name: 'Show all projects' }).click()
  await expect(page.getByRole('heading', { name: 'SmartStock', exact: true })).toBeVisible()

  await page.goto('/projects/zerowaste')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.getByRole('link', { name: 'Browse projects' }).click()
  await expect(page).toHaveURL('/#projects')
  await page.goto('/unrecognized-route')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})

test('renders the GitHub count, stars, forks and languages', async ({ page }) => {
  await mockGitHub(page)
  await page.goto('/#github')
  await expect(page.getByText('2 public repositories')).toBeVisible()
  const repo = page.getByRole('listitem').filter({ hasText: 'demo-repository' })
  await expect(repo).toContainText('Kotlin')
  await expect(repo).toContainText('Stars 3')
  await expect(repo).toContainText('Forks 2')
  await expect(page.getByText('IT00000000_coursework')).toHaveCount(0)
})

test('handles GitHub rate limits and empty responses', async ({ page }) => {
  await mockGitHub(page, { rateLimited: true })
  await page.goto('/#github')
  const region = page.getByRole('region', { name: 'Repository activity' })
  await expect(region.getByText('GitHub’s API limit was reached.', { exact: false })).toBeVisible()
  await expect(region.getByRole('link', { name: 'Cinna Ceylon Management System' })).toBeVisible()

  await page.unroute(`${github}**`)
  await mockGitHub(page, { empty: true })
  await page.reload()
  await expect(region.getByText('There are no public repositories to display here.')).toBeVisible()
})

test('offers a GitHub fallback and retries failed network requests', async ({ page }) => {
  await page.route(`${github}**`, (route) => route.abort())
  await page.goto('/#github')
  await expect(page.getByText('Live GitHub activity is temporarily unavailable.', { exact: false })).toBeVisible()
  await page.unroute(`${github}**`)
  await mockGitHub(page)
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByText('2 public repositories')).toBeVisible()
})

test('discloses the unavailable contact form and links to GitHub', async ({ page }) => {
  await mockGitHub(page)
  await page.goto('/#contact')
  await expect(page.getByText('Form submissions are unavailable.', { exact: false })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeDisabled()
  await expect(page.getByRole('region', { name: 'Let’s connect' }).getByRole('link', { name: 'GitHub' }))
    .toHaveAttribute('href', 'https://github.com/Tharuka742')
})

test('validates contact data and requires confirmed delivery', async ({ page }) => {
  await mockGitHub(page)
  let confirmation = false
  await page.route('**/api/contact', async (route) => {
    expect(route.request().postDataJSON()).toEqual({
      name: 'Demo Visitor', email: 'visitor@example.test', subject: 'Portfolio question',
      message: 'Could we discuss your projects?',
    })
    if (confirmation) {
      await route.fulfill({ json: { success: true } })
    } else {
      await route.fulfill({ contentType: 'text/html', body: '<p>Unexpected response</p>' })
    }
  })

  await page.goto('http://127.0.0.1:4175/#contact')
  const send = page.getByRole('button', { name: 'Send message' })
  await send.click()
  const name = page.getByRole('textbox', { name: 'Name' })
  await expect(name).toBeFocused()
  await expect(name).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Enter a valid email address.')).toBeVisible()

  await name.fill('Demo Visitor')
  await page.getByRole('textbox', { name: 'Email' }).fill('visitor@example.test')
  await page.getByRole('textbox', { name: 'Subject' }).fill('Portfolio question')
  await page.getByRole('textbox', { name: 'Message' }).fill('Could we discuss your projects?')
  await send.click()
  await expect(page.getByText('Your message could not be delivered.', { exact: false })).toBeVisible()
  confirmation = true
  await send.click()
  await expect(page.getByText('Your message was sent.')).toBeVisible()
  await expect(name).toHaveValue('')
})

test('shows the verified ZeroWaste concept locally as a draft', async ({ page }) => {
  await page.goto('http://127.0.0.1:4175/projects/zerowaste')
  await expect(page.getByRole('heading', { name: 'ZeroWaste' })).toBeVisible()
  await expect(page.getByText('A verified source link is pending.', { exact: false })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
})

test('can pause and resume the rotating hero titles', async ({ page }) => {
  await mockGitHub(page)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 320, height: 820 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Pause rotating titles' }).click()
  await page.getByRole('button', { name: 'Resume rotating titles' }).click()
  await expect(page.getByRole('button', { name: 'Pause rotating titles' })).toBeFocused()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('loads public GitHub activity from the live API', async ({ page }) => {
  test.skip(!process.env.PORTFOLIO_LIVE_GITHUB, 'Enable the live GitHub smoke test explicitly.')
  await page.goto('/#github')
  const region = page.getByRole('region', { name: 'Repository activity' })
  await expect(region.getByText(/\d+ public repositor/)).toBeVisible({ timeout: 10_000 })
  await expect(region.locator('time').first()).toBeVisible()
})

for (const width of [320, 768, 1440]) {
  test(`fits a ${width}px viewport without horizontal overflow`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await mockGitHub(page)
    for (const path of ['/', cinna]) {
      await page.goto(path)
      await page.getByRole('main').getByRole('heading', { level: 1 }).waitFor()
      await page.evaluate(() => document.fonts.ready)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}
