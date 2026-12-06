import { describe, expect, it } from 'vitest';
import { Setting } from 'obsidian';
import { App } from 'obsidian-test-mocks/obsidian';
import {
	PRO_BRAT_CTA_TEXT,
	PRO_SPONSOR_CHECKOUT_URL,
	PRO_VALUE_ACTIVATION_NOTE,
	PRO_VALUE_CTA_TEXT,
	PRO_VALUE_HEADLINE,
	PRO_VALUE_PRIMARY_CTA_TEXT,
} from '../src/license/github-obsidian';
import InlineBlockEmbedsPlugin from '../src/main';
import { InlineBlockEmbedsSettingTab } from '../src/settings';
import manifest from '../manifest.json';

function fakePro(active: boolean) {
	return {
		isPro: () => active,
		hasToken: () => active,
		isChecking: () => false,
		getState: () => ({ status: active ? 'pro' : 'signed-out', lastAttemptAt: 0 }),
		onChange: () => () => undefined,
	};
}

describe('ProValueCard in settings', () => {
	it('renders the Pro value card when free and hides it when Pro', () => {
		const app = App.createConfigured__({ files: { 'a.md': '' } });
		const plugin = new InlineBlockEmbedsPlugin(app as never, manifest as never);
		const tab = new InlineBlockEmbedsSettingTab(app as never, plugin);
		const row = tab.getSettingDefinitions().find((item) => 'name' in item && item.name === 'Pro catalog value');
		expect(row).toBeDefined();
		if (!row || !('render' in row) || !row.render || !('visible' in row) || !row.visible) throw new Error('Missing Pro value card row');
		expect(row.visible()).toBe(true);
		const setting = new Setting(document.createElement('div'));
		row.render(setting, {} as never);
		expect(setting.settingEl.textContent).toContain(PRO_VALUE_HEADLINE);
		expect(PRO_VALUE_HEADLINE).toBe('One $29 payment unlocks lifetime Pro across 278+ NoteMods plugins');

		const primary = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		expect(primary?.getAttribute('href')).toBe(PRO_SPONSOR_CHECKOUT_URL);
		expect(primary?.textContent).toBe(PRO_VALUE_PRIMARY_CTA_TEXT);
		expect(PRO_VALUE_PRIMARY_CTA_TEXT).toBe('Unlock lifetime Pro ($29 once)');

		const features = Array.from(setting.settingEl.querySelectorAll('ul.pf-pro-value-card-features li')).map((el) => el.textContent);
		expect(features).toHaveLength(3);
		expect(features[0]).toContain('list item blocks inline');

		const link = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta');
		expect(link?.getAttribute('href')).toBe('https://notemods.com/pro/go?p=inline-block-embeds&s=settings');
		expect(link?.textContent).toBe(PRO_VALUE_CTA_TEXT);
		expect(PRO_VALUE_CTA_TEXT).toBe('Compare all 278+ Pro plugins');

		const brat = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-brat');
		expect(brat?.textContent).toBe(PRO_BRAT_CTA_TEXT);
		expect(PRO_BRAT_CTA_TEXT).toBe('Install 141+ Bases and MCP plugins via BRAT');

		expect(setting.settingEl.textContent).toContain(PRO_VALUE_ACTIVATION_NOTE);

		plugin.pro = fakePro(true) as never;
		expect(row.visible()).toBe(false);
	});
});
