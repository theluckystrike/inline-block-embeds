import { describe, expect, it } from 'vitest';
import { Setting } from 'obsidian';
import { App } from 'obsidian-test-mocks/obsidian';
import {
	PRO_BRAT_CTA_TEXT,
	PRO_MONTHLY_CHECKOUT_URL,
	PRO_SPONSOR_CHECKOUT_URL,
	PRO_VALUE_ACTIVATION_NOTE,
	PRO_VALUE_CTA_TEXT,
	PRO_VALUE_HEADLINE,
	PRO_VALUE_MONTHLY_CTA_TEXT,
	PRO_VALUE_PRIMARY_CTA_TEXT,
	proValueCardSettingItem,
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
		expect(primary?.getAttribute('href')).toContain('tier_id=690565');
		expect(primary?.getAttribute('href')).toContain('frequency=one-time');
		expect(primary?.getAttribute('aria-label')).toContain('$29');
		expect(primary?.textContent).toBe(PRO_VALUE_PRIMARY_CTA_TEXT);
		expect(PRO_VALUE_PRIMARY_CTA_TEXT).toBe('Unlock lifetime Pro ($29 once)');

		const monthly = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-secondary');
		expect(monthly?.getAttribute('href')).toBe(PRO_MONTHLY_CHECKOUT_URL);
		expect(monthly?.getAttribute('href')).toContain('tier_id=690564');
		expect(monthly?.getAttribute('href')).toContain('frequency=recurring');
		expect(monthly?.getAttribute('aria-label')).toContain('$9');
		expect(monthly?.textContent).toBe(PRO_VALUE_MONTHLY_CTA_TEXT);
		expect(monthly?.textContent).toContain('$9/mo');
		expect(monthly?.textContent).toContain('cancel anytime');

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

	it('renders both $29 lifetime and $9/mo monthly CTAs with aria-labels in proValueCardSettingItem', () => {
		const item = proValueCardSettingItem({ pluginId: 'inline-block-embeds' });
		const setting = new Setting(document.createElement('div'));
		if (!('render' in item) || !item.render) throw new Error('Missing render');
		item.render(setting, {} as never);

		const primary = setting.controlEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		const secondary = setting.controlEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-secondary');
		expect(primary?.getAttribute('href')).toContain('tier_id=690565');
		expect(primary?.getAttribute('aria-label')).toBeTruthy();
		expect(secondary?.getAttribute('href')).toContain('tier_id=690564');
		expect(secondary?.getAttribute('aria-label')).toBeTruthy();
	});
});
