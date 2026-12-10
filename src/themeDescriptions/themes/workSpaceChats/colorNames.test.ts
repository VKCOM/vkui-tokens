import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { expandAll } from '../../../build/expandTheme.ts';
import { workSpaceChatsDarkTheme, workSpaceChatsTheme } from './index.ts';

// Public CSS variable names supported by the chat themes.
const expectedCssNames = [
	'--vkui--chat_color_icon_notification_neutral_alpha',
	'--vkui--chat_color_icon_notification_red',
	'--vkui--chat_color_icon_notification_accent',
	'--vkui--chat_color_bubble_text_red',
	'--vkui--chat_color_bubble_text_orange',
	'--vkui--chat_color_bubble_text_peach',
	'--vkui--chat_color_bubble_text_yellow',
	'--vkui--chat_color_bubble_text_lime',
	'--vkui--chat_color_bubble_text_green',
	'--vkui--chat_color_bubble_text_cyan',
	'--vkui--chat_color_bubble_text_mint',
	'--vkui--chat_color_bubble_text_seagreen',
	'--vkui--chat_color_bubble_text_sky',
	'--vkui--chat_color_bubble_text_blue',
	'--vkui--chat_color_bubble_text_indigo',
	'--vkui--chat_color_bubble_text_violet',
	'--vkui--chat_color_bubble_text_lavender',
	'--vkui--chat_color_bubble_text_coral',
	'--vkui--chat_color_bubble_background_accent',
	'--vkui--chat_color_bubble_background_neutral',
	'--vkui--chat_color_text_medium_alpha',
	'--vkui--chat_color_bubble_transparent--hover',
	'--vkui--chat_color_bubble_transparent--active',
	'--vkui--chat_color_other_pull_background_accent_alpha',
	'--vkui--chat_color_other_pull_progress_accent_alpha',
	'--vkui--chat_color_other_background_blur_alpha',
	'--vkui--chat_color_bubble_highlight_accent_themed_alpha',
	'--vkui--chat_color_bubble_text_pink',
	'--vkui--chat_color_other_background_media_alpha',
	'--vkui--chat_color_other_highlight',
	'--vkui--chat_color_bubble_highlight_accent_alpha',
	'--vkui--chat_color_other_threads_background_alpha',
	'--vkui--chat_color_viewer_overlay',
	'--vkui--chat_color_other_tertiary_alpha',
	'--vkui--chat_color_other_tertiary_alpha--hover',
	'--vkui--chat_color_other_tertiary_alpha--active',
	'--vkui--chat_color_media_overlay',
	'--vkui--chat_color_avatar_text_lime',
	'--vkui--chat_color_avatar_text_yellow',
	'--vkui--chat_color_avatar_text_orange',
	'--vkui--chat_color_avatar_text_lavender',
	'--vkui--chat_color_avatar_text_green',
	'--vkui--chat_color_avatar_text_indigo',
	'--vkui--chat_color_avatar_text_seagreen',
	'--vkui--chat_color_avatar_text_sky',
	'--vkui--chat_color_avatar_text_cyan',
	'--vkui--chat_color_avatar_text_peach',
	'--vkui--chat_color_avatar_text_pink',
	'--vkui--chat_color_avatar_text_coral',
	'--vkui--chat_color_avatar_text_blue',
	'--vkui--chat_color_avatar_text_violet',
	'--vkui--chat_color_avatar_text_mint',
	'--vkui--chat_color_avatar_text_red',
	'--vkui--color_text_link',
	'--vkui--color_background',
] as const;

describe('workSpaceChats color names', () => {
	for (const description of [workSpaceChatsTheme, workSpaceChatsDarkTheme]) {
		const expanded = expandAll(description);
		it(`${description.themeName}: exports the public chat color names`, () => {
			const cssNames = new Set(
				Object.values(expanded.cssVarsTheme).flatMap((value) =>
					typeof value === 'object' && value !== null && 'normal' in value
						? Object.values(value).map((state) => state.name)
						: [],
				),
			);
			for (const name of expectedCssNames) {
				assert.ok(cssNames.has(name), `Missing CSS variable: ${name}`);
			}
		});

		it(`${description.themeName}: retains legacy color values and states`, () => {
			for (const key of Object.keys(description.colors).filter((key) =>
				key.startsWith('chatColor'),
			)) {
				if (key === 'chatColorBubbleTransparent') continue;
				const legacyKey =
					key === 'chatColorViewerOverlay'
						? 'colorOtherViewerOverlay'
						: key.slice(4, 5).toLowerCase() + key.slice(5);
				assert.deepEqual(
					Reflect.get(expanded.theme, legacyKey),
					Reflect.get(expanded.theme, key),
					legacyKey,
				);
			}
			const bubble = Reflect.get(expanded.theme, 'chatColorBubbleTransparent');
			assert.equal(bubble.normal, 'transparent');
			assert.equal(Reflect.get(expanded.theme, 'colorBubbleTransparentHover').normal, bubble.hover);
			assert.equal(
				Reflect.get(expanded.theme, 'colorBubbleTransparentActive').normal,
				bubble.active,
			);
		});
	}
});
