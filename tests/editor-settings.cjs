const { chromium, expect } = require('playwright/test');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1500, height: 1000 },
    });
    let config = {
      version: 1,
      disabledFilters: [],
      disabledLayouts: [],
      suggestions: [],
    };
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route('**/api/admin/v1/**', async (route) => {
      const path = new URL(route.request().url()).pathname;
      let data = { items: [], total: 0 };
      if (path.endsWith('/auth/login')) data = { accessToken: 'fixture' };
      else if (path.endsWith('/auth/codes'))
        data = ['canvas:read', 'canvas:write', 'user:read'];
      else if (path.endsWith('/user/info'))
        data = {
          id: '1',
          userId: '1',
          username: 'fixture',
          realName: '测试管理员',
          roles: ['super'],
          homePath: '/design-users',
        };
      else if (path.endsWith('/editor-settings')) {
        if (route.request().method() === 'PUT') {
          const body = route.request().postDataJSON();
          assert.equal(body.version, config.version);
          config = { ...body, version: config.version + 1 };
        }
        data = config;
      }
      await route.fulfill({
        contentType: 'application/json',
        body: JSON.stringify({ code: 0, data }),
      });
    });
    await page.goto('http://localhost:5666/auth/login');
    await page.getByPlaceholder('请输入管理员账号').fill('fixture');
    await page.getByPlaceholder('请输入密码').fill('Fixture-123');
    await page.getByRole('button', { name: 'login', exact: true }).click();
    await page.waitForURL('**/design-users');
    await page.goto('http://localhost:5666/design-editor-settings');
    await expect(
      page.getByRole('button', { name: '添加快捷描述' }),
    ).toBeEnabled();
    await page.getByText('清新', { exact: true }).click();
    await page.getByRole('button', { name: '添加快捷描述' }).click();
    await page
      .getByRole('textbox', { name: '快捷描述标题' })
      .fill('公司产品展示');
    await page
      .getByRole('textbox', { name: '快捷描述内容' })
      .fill('标题“新产品”，使用蓝色海报');
    await page.getByRole('button', { name: '保存配置' }).click();
    await expect.poll(() => config.version).toBe(2);
    assert.deepEqual(config.disabledFilters, ['fresh']);
    assert.equal(config.suggestions[0].title, '公司产品展示');
    await page.reload();
    await expect(
      page.getByRole('textbox', { name: '快捷描述标题' }),
    ).toHaveValue('公司产品展示');
    await page.getByRole('button', { name: /删\s*除/ }).click();
    await page.getByRole('button', { name: '保存配置' }).click();
    await expect.poll(() => config.version).toBe(3);
    assert.deepEqual(config.suggestions, []);
    assert.deepEqual(errors, []);
    console.log(
      'PASS: admin menu, edit, disable preset, save, reload and delete suggestion',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
