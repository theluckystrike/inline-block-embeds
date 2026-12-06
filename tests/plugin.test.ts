import { describe, expect, it, vi } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import InlineBlockEmbedsPlugin from '../src/main';
import { DEFAULT_SETTINGS, effectiveOptions, normalizeSettings } from '../src/settings';
import manifest from '../manifest.json';

describe('InlineBlockEmbedsPlugin', () => {
	it('loads with default settings against an in-memory vault', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': '# Hello world' } });
		const plugin = new InlineBlockEmbedsPlugin(app as never, manifest as never);
		await plugin.loadSettings();
		expect(plugin.settings).toEqual(DEFAULT_SETTINGS);
		expect(DEFAULT_SETTINGS.drawAll).toBe(false);
	});

	it('repairs bad saved settings', () => {
		expect(normalizeSettings({ drawAll: 'yes' as never, style: 'loud' as never })).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings({ style: 'toString' as never })).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings('corrupted' as never)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings([] as never)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings(null)).toEqual(DEFAULT_SETTINGS);
		expect(normalizeSettings({ style: 'background' }).style).toBe('background');
	});

	it('clears state cleanly on unload', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': '# Hello world' } });
		const plugin = new InlineBlockEmbedsPlugin(app as never, manifest as never);
		await plugin.onload();
		expect(plugin.inline).not.toBeNull();
		expect(plugin.reading).not.toBeNull();
		expect(plugin.pro).not.toBeNull();
		plugin.onunload();
		expect(plugin.inline).toBeNull();
		expect(plugin.reading).toBeNull();
		expect(plugin.pro).toBeNull();
		// Post-unload redrawAll should be a safe no-op.
		expect(() => plugin.redrawAll()).not.toThrow();
	});

	it('keeps the Pro options off without Pro', () => {
		const saved = { drawAll: true, style: 'none' as const };
		expect(effectiveOptions(saved, false)).toEqual({ drawAll: false, listItems: false, style: 'underline' });
		expect(effectiveOptions(saved, true)).toEqual({ drawAll: true, listItems: true, style: 'none' });
	});

	it('registers and runs the open-source-block-at-cursor command', async () => {
		const app = App.createConfigured__({ files: { 'notes/a.md': 'Check ![[Sources#^yield]] today.' } });
		const plugin = new InlineBlockEmbedsPlugin(app as never, manifest as never);
		const commands: Array<{ id: string; editorCheckCallback?: (checking: boolean, editor: unknown, ctx: unknown) => boolean }> = [];
		vi.spyOn(plugin, 'addCommand').mockImplementation((cmd) => {
			commands.push(cmd as never);
			return cmd;
		});
		const openSpy = vi.spyOn(app.workspace, 'openLinkText').mockResolvedValue(undefined);
		await plugin.onload();

		const cmd = commands.find((c) => c.id === 'open-source-block-at-cursor');
		expect(cmd?.editorCheckCallback).toBeDefined();

		const editorAtPlain = { getCursor: () => ({ line: 0, ch: 1 }), getLine: () => 'Check ![[Sources#^yield]] today.' };
		expect(cmd!.editorCheckCallback!(true, editorAtPlain, { file: { path: 'notes/a.md' } })).toBe(false);
		expect(openSpy).not.toHaveBeenCalled();

		const editorAtEmbed = { getCursor: () => ({ line: 0, ch: 12 }), getLine: () => 'Check ![[Sources#^yield]] today.' };
		expect(cmd!.editorCheckCallback!(true, editorAtEmbed, { file: { path: 'notes/a.md' } })).toBe(true);
		expect(openSpy).not.toHaveBeenCalled();

		expect(cmd!.editorCheckCallback!(false, editorAtEmbed, { file: { path: 'notes/a.md' } })).toBe(true);
		expect(openSpy).toHaveBeenCalledWith('Sources#^yield', 'notes/a.md', 'tab');
		plugin.onunload();
	});
});
