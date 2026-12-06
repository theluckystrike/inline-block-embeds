# Inline Block Embeds

Inline Block Embeds draws a block embed that sits inside a sentence as text in the line, like a quote. Obsidian draws `![[Note#^block]]` as a framed box on its own line. With this plugin, `Confirm the facts in ![[Sources#^yield]] today.` reads as one sentence. You see the block text with a dotted underline, a hover preview and a way back to the source.

## Features

### Inline block embeds

Write a block embed the usual way, inside a sentence. The plugin finds each `![[note#^id]]` and `![[note#^id|alias]]` with other text on its line and shows the block text in the line. The animation shows the same sentence before and after, and then the cursor in the embed.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/inline-block-embeds.gif" alt="A sentence with a block embed: first a framed box that breaks the line, then the block text inside the sentence, then the raw link when the cursor enters it" width="720">

The free version handles paragraph blocks inline in Live Preview and Reading view with hover preview and Ctrl or Cmd click. Pro adds list item blocks, every block embed inline, and two more styles for [$29 lifetime one-time](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=inline-block-embeds) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=inline-block-embeds).

### The box that it replaces

Without the plugin, Obsidian draws a block embed as a box with a frame, even in the middle of a sentence. The sentence breaks in two around it.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/without-plugin.png" alt="Live Preview without the plugin: each block embed in a sentence is a framed box on its own line" width="720">

### Live Preview

In Live Preview, the block text takes the place of the embed link. Bold, italic, links and inline code in the block look as they do in the source note. The block id marker `^yield` does not show. Put the cursor in the embed, or select text that touches it, and the raw `![[...]]` link comes back so that you can edit it. A plain click on the inline text does the same thing.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/live-preview.png" alt="Live Preview with the plugin: two sentences with block text inside them, underlined with dots" width="720">

### Reading view and PDF export

Reading view shows the same inline text in a span inside the paragraph. PDF export from Reading view keeps it, because export uses the same Markdown post processor.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/reading-view.png" alt="Reading view with the block text inside the sentences" width="720">

### Hover preview and jump to the source

Rest the pointer on the inline text to see the source block in the core page preview. Hold Ctrl (Cmd on macOS) and click to open the source note at the block in a new tab, or run the "Open source block at cursor" command while editing to jump from the keyboard. The plugin adds itself to the list in "Settings → Page preview", so you can ask for Ctrl or Cmd there too.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/hover.png" alt="The core page preview of the source block, shown under the inline text" width="720">

### Missing blocks

When the note or the block does not exist, the plugin shows the alias, or the link text such as `Sources#^old-claim`, in the style of an unresolved link. Create the block, and the text fills in.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/missing.png" alt="The alias of a missing block, in the faded style of an unresolved link" width="720">

### Nested embeds and loops

A block can hold an inline embed of its own. The plugin follows them three levels deep, and a heading or note embed in between counts as a level. At the fourth level, or when a block comes back to itself, also through a heading embed, it shows the link text and stops. Two notes that embed each other cannot freeze the editor.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/loop.png" alt="Two blocks that embed each other: the text stops at the link text of the first block" width="720">

### List items (Pro)

With Pro, a list item block is inline too. The plugin removes the bullet, the number and the task box, so `- [ ] Call the field office ^call` reads as "Call the field office" inside your sentence.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/list-items.png" alt="A task from another note shown inline in a sentence, without its bullet and check box" width="720">

### Every embed inline and styles (Pro)

The Pro setting "Draw every block embed inline" also draws an embed that is alone on its line as plain text. Pro also adds two styles: a soft background, and none for text that looks like your own.

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/styles.png" alt="Block text with a soft background, including an embed alone on its line" width="720">

## Install

1. Open "Settings → Community plugins" and turn off restricted mode.
2. Select "Browse", search for "Inline Block Embeds", then select "Install" and "Enable".

To install by hand, copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/inline-block-embeds/`. Then enable the plugin. You need Obsidian 1.13.4 or later.

## Usage

There is nothing to set up. Open a note that has a block embed inside a sentence.

1. Give a paragraph a block id: end it with a space and `^id`, or copy a block link from its menu.
2. In another note, write a sentence with `![[Note#^id]]` in it. Add `|alias` to name it.
3. Read the sentence in Live Preview or Reading view.

The plugin draws paragraph blocks inline (and list items with Pro). It leaves tables, code blocks, callouts, math blocks and headings as Obsidian draws them. An embed alone on its line also stays a box, unless the Pro setting is on. Embeds inside callouts and table cells follow the same rules in Reading view.

The inline text follows the source. Edit the block in the other note, and the sentence changes in less than a second, also before Obsidian saves the file. The plugin never writes to your notes. It only changes how they look.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

| Setting | What it does |
| --- | --- |
| Draw every block embed inline | Pro. Also draws an embed that is alone on its line inline. Off by default. |
| Inline style | Pro. Dotted underline, soft background or none. Free uses the dotted underline. |

<img src="https://raw.githubusercontent.com/theluckystrike/inline-block-embeds/HEAD/docs/settings.png" alt="The settings tab with the two settings first and the Pro section below them" width="720">

## Pro

Follow these steps to sign in and enable Pro.

1. Sponsor via GitHub Sponsors for [$29 lifetime one-time](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time&metadata_source=inline-block-embeds) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring&metadata_source=inline-block-embeds). A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply.
2. In Obsidian, open the settings of Inline Block Embeds and select "Sign in with GitHub".
3. The plugin copies a code and opens github.com/login/device. Paste the code there and approve.

If you sponsor after you sign in, select Refresh. A negative sponsorship answer turns Pro off.

## FAQ

### Does it change my notes?

No. The embed stays `![[Note#^id]]` in the file. Open and close a note, and the file is the same, byte for byte.

### Why is my embed still a box?

The embed is alone on its line, or the block is a table, a code block, a callout, a math block or a heading. Those keep the core look. A list item needs Pro.

### Does it work with heading embeds or whole notes?

No. It draws block embeds only, with `#^id`. Heading embeds, whole note embeds and ranges of blocks stay as Obsidian draws them.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. The current lifetime price is [$29 lifetime one-time on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) before the next tier moves to $49 and then $79, or [$9/mo monthly on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime).

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro | $29 lifetime once or $9/mo monthly (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |

Browse the free [NoteMods tools](https://notemods.com/tools/), explore the [NoteMods starter vault](https://notemods.com/starter-vault/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=inline-block-embeds&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Inline Block Embeds makes no network requests. Sign in uses the GitHub device flow. Inline Block Embeds sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Inline Block Embeds sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Plugin page: [inline-block-embeds](https://notemods.com/plugins/inline-block-embeds/).

Report bugs and ask for features in the GitHub issues of this repository. Add your Obsidian version and a small sample note.

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Add a block id to any paragraph by typing a space and `^yield` at the end of the line.
2. Open another note and place `![[Sources#^yield]]` inside a sentence with text before or after it.
3. Read the sentence in Live Preview or Reading view to see the block text inline, hover for a preview, or hold Ctrl (Cmd on macOS) and click to jump back to the source.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Sponsor $9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs tailored vault automation or a private workflow plugin, see [NoteMods custom builds](https://notemods.com/custom/) for a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For ready-made plugins across the full catalog, [NoteMods Pro](https://notemods.com/pro/) is $9/mo monthly or $29 lifetime.
