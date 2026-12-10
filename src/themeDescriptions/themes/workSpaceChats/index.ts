import { alias, staticRef } from '../../../build/helpers/tokenHelpers.ts';
import type {
	LegacyWorkSpaceChatsColorsDescriptionStruct,
	ThemeWorkSpaceChatsDescription,
} from '../../../interfaces/themes/workSpaceChats/index.ts';
import { darkTheme as paradigmBaseDark, lightTheme as paradigmBase } from '../../base/paradigm.ts';

const legacyColors: Omit<
	LegacyWorkSpaceChatsColorsDescriptionStruct,
	'colorBubbleTransparentHover' | 'colorBubbleTransparentActive'
> = {
	colorTextMediumAlpha: alias('chatColorTextMediumAlpha'),
	colorIconNotificationNeutralAlpha: alias('chatColorIconNotificationNeutralAlpha'),
	colorIconNotificationRed: alias('chatColorIconNotificationRed'),
	colorIconNotificationAccent: alias('chatColorIconNotificationAccent'),
	colorBubbleBackgroundAccent: alias('chatColorBubbleBackgroundAccent'),
	colorBubbleBackgroundNeutral: alias('chatColorBubbleBackgroundNeutral'),
	colorBubbleHighlightAccentAlpha: alias('chatColorBubbleHighlightAccentAlpha'),
	colorBubbleHighlightAccentThemedAlpha: alias('chatColorBubbleHighlightAccentThemedAlpha'),
	colorBubbleTextRed: alias('chatColorBubbleTextRed'),
	colorBubbleTextOrange: alias('chatColorBubbleTextOrange'),
	colorBubbleTextPeach: alias('chatColorBubbleTextPeach'),
	colorBubbleTextYellow: alias('chatColorBubbleTextYellow'),
	colorBubbleTextLime: alias('chatColorBubbleTextLime'),
	colorBubbleTextGreen: alias('chatColorBubbleTextGreen'),
	colorBubbleTextCyan: alias('chatColorBubbleTextCyan'),
	colorBubbleTextMint: alias('chatColorBubbleTextMint'),
	colorBubbleTextSeagreen: alias('chatColorBubbleTextSeagreen'),
	colorBubbleTextSky: alias('chatColorBubbleTextSky'),
	colorBubbleTextBlue: alias('chatColorBubbleTextBlue'),
	colorBubbleTextIndigo: alias('chatColorBubbleTextIndigo'),
	colorBubbleTextViolet: alias('chatColorBubbleTextViolet'),
	colorBubbleTextLavender: alias('chatColorBubbleTextLavender'),
	colorBubbleTextCoral: alias('chatColorBubbleTextCoral'),
	colorBubbleTextPink: alias('chatColorBubbleTextPink'),
	colorOtherTertiaryAlpha: alias('chatColorOtherTertiaryAlpha'),
	colorOtherPullBackgroundAccentAlpha: alias('chatColorOtherPullBackgroundAccentAlpha'),
	colorOtherPullProgressAccentAlpha: alias('chatColorOtherPullProgressAccentAlpha'),
	colorOtherBackgroundBlurAlpha: alias('chatColorOtherBackgroundBlurAlpha'),
	colorOtherBackgroundMediaAlpha: alias('chatColorOtherBackgroundMediaAlpha'),
	colorOtherHighlight: alias('chatColorOtherHighlight'),
	colorOtherThreadsBackgroundAlpha: alias('chatColorOtherThreadsBackgroundAlpha'),
	colorOtherViewerOverlay: alias('chatColorViewerOverlay'),
	colorMediaOverlay: alias('chatColorMediaOverlay'),
	colorAvatarTextRed: alias('chatColorAvatarTextRed'),
	colorAvatarTextOrange: alias('chatColorAvatarTextOrange'),
	colorAvatarTextPeach: alias('chatColorAvatarTextPeach'),
	colorAvatarTextYellow: alias('chatColorAvatarTextYellow'),
	colorAvatarTextLime: alias('chatColorAvatarTextLime'),
	colorAvatarTextGreen: alias('chatColorAvatarTextGreen'),
	colorAvatarTextCyan: alias('chatColorAvatarTextCyan'),
	colorAvatarTextMint: alias('chatColorAvatarTextMint'),
	colorAvatarTextSeagreen: alias('chatColorAvatarTextSeagreen'),
	colorAvatarTextSky: alias('chatColorAvatarTextSky'),
	colorAvatarTextBlue: alias('chatColorAvatarTextBlue'),
	colorAvatarTextIndigo: alias('chatColorAvatarTextIndigo'),
	colorAvatarTextViolet: alias('chatColorAvatarTextViolet'),
	colorAvatarTextLavender: alias('chatColorAvatarTextLavender'),
	colorAvatarTextCoral: alias('chatColorAvatarTextCoral'),
	colorAvatarTextPink: alias('chatColorAvatarTextPink'),
};

export const workSpaceChatsTheme: ThemeWorkSpaceChatsDescription = {
	...paradigmBase,
	themeName: 'workSpaceChats',
	themeNameBase: 'workSpaceChats',
	colorsScheme: 'light',

	fontText2: {
		regular: {
			...staticRef(paradigmBase.fontText).regular,
			fontSize: 15,
		},
		compact: {
			fontSize: 14,
			lineHeight: 18,
		},
	},

	fontTitle3400: {
		regular: {
			fontSize: 17,
			lineHeight: 24,
			fontWeight: 400,
			fontFamily: staticRef(paradigmBase.fontFamilyBase),
		},
	},
	fontCaption1500: {
		regular: {
			fontSize: 14,
			lineHeight: 19,
			fontWeight: 500,
			fontFamily: staticRef(paradigmBase.fontFamilyAccent),
		},
	},

	colors: {
		...paradigmBase.colors,
		...legacyColors,

		// Text
		chatColorTextMediumAlpha: 'rgba(17, 35, 55, 0.56)',
		colorTextLink: '#0467D8',

		// Icon
		chatColorIconNotificationNeutralAlpha: 'rgba(67, 83, 103, 0.28)',
		chatColorIconNotificationRed: '#FF5C5C',
		chatColorIconNotificationAccent: '#0077FF',

		// Background
		colorBackground: '#F1F2F4',

		// Bubble
		chatColorBubbleBackgroundAccent: '#D2E5FB',
		chatColorBubbleBackgroundNeutral: '#FFFFFF',
		chatColorBubbleHighlightAccentAlpha: 'rgba(0, 119, 255, 0.16)',
		chatColorBubbleHighlightAccentThemedAlpha: 'rgba(0, 119, 255, 0.24)',
		chatColorBubbleTextRed: '#C43131',
		chatColorBubbleTextOrange: '#C84900',
		chatColorBubbleTextPeach: '#BE6116',
		chatColorBubbleTextYellow: '#987202',
		chatColorBubbleTextLime: '#5B841D',
		chatColorBubbleTextGreen: '#1C8022',
		chatColorBubbleTextCyan: '#097F94',
		chatColorBubbleTextMint: '#1E7D70',
		chatColorBubbleTextSeagreen: '#0F815B',
		chatColorBubbleTextSky: '#2B6D94',
		chatColorBubbleTextBlue: '#205EC2',
		chatColorBubbleTextIndigo: '#4C47C8',
		chatColorBubbleTextViolet: '#7042AC',
		chatColorBubbleTextLavender: '#6D5292',
		chatColorBubbleTextCoral: '#A53848',
		chatColorBubbleTextPink: '#A22A60',

		// Other
		chatColorOtherTertiaryAlpha: {
			normal: 'rgba(0, 16, 61, 0.03)',
			hover: 'rgba(0, 16, 61, 0.06)',
			active: 'rgba(0, 16, 61, 0.08)',
		},
		chatColorOtherPullBackgroundAccentAlpha: 'rgba(0, 119, 255, 0.06)',
		chatColorOtherPullProgressAccentAlpha: 'rgba(0, 119, 255, 0.08)',
		chatColorOtherBackgroundBlurAlpha: 'rgba(255, 255, 255, 0.01)',
		chatColorOtherBackgroundMediaAlpha: 'rgba(0, 16, 61, 0.12)',
		chatColorOtherHighlight: '#FFF1AD',
		chatColorOtherThreadsBackgroundAlpha: 'rgba(17, 35, 55, 0.03)',
		chatColorViewerOverlay: 'rgba(25, 25, 26, 0.9)',
		chatColorMediaOverlay: 'rgba(0, 0, 0, 0.4)',

		// States
		chatColorBubbleTransparent: {
			normal: 'transparent',
			hover: 'rgba(0, 16, 61, 0.08)',
			active: 'rgba(0, 16, 61, 0.12)',
		},

		// Legacy state tokens retained for compatibility.
		colorBubbleTransparentHover: 'rgba(0, 16, 61, 0.08)',
		colorBubbleTransparentActive: 'rgba(0, 16, 61, 0.12)',

		// Avatar (same values in both modes)
		chatColorAvatarTextRed: '#FFE4E0',
		chatColorAvatarTextOrange: '#FFF0E5',
		chatColorAvatarTextPeach: '#C25B21',
		chatColorAvatarTextYellow: '#C76722',
		chatColorAvatarTextLime: '#2A9231',
		chatColorAvatarTextGreen: '#ECFEDF',
		chatColorAvatarTextCyan: '#F0FDFF',
		chatColorAvatarTextMint: '#189686',
		chatColorAvatarTextSeagreen: '#EBFFF8',
		chatColorAvatarTextSky: '#0088D6',
		chatColorAvatarTextBlue: '#E0ECFF',
		chatColorAvatarTextIndigo: '#E6E5FF',
		chatColorAvatarTextViolet: '#F2EAFE',
		chatColorAvatarTextLavender: '#874DD6',
		chatColorAvatarTextCoral: '#CD3D50',
		chatColorAvatarTextPink: '#C2345C',
	},
};

export const workSpaceChatsDarkTheme: ThemeWorkSpaceChatsDescription = {
	...workSpaceChatsTheme,
	...paradigmBaseDark,
	themeName: 'workSpaceChatsDark',
	themeNameBase: 'workSpaceChats',
	colorsScheme: 'dark',
	colors: {
		...workSpaceChatsTheme.colors,
		...paradigmBaseDark.colors,

		// Text
		chatColorTextMediumAlpha: 'rgba(255, 255, 255, 0.64)',
		colorTextLink: '#5CA8FF',

		// Icon
		chatColorIconNotificationNeutralAlpha: 'rgba(250, 252, 255, 0.28)',
		chatColorIconNotificationRed: '#FF5C5C',
		chatColorIconNotificationAccent: '#5A9EFF',

		// Background
		colorBackground: '#19191A',

		// Bubble
		chatColorBubbleBackgroundAccent: '#1C3450',
		chatColorBubbleBackgroundNeutral: '#303030',
		chatColorBubbleHighlightAccentAlpha: 'rgba(0, 119, 255, 0.32)',
		chatColorBubbleHighlightAccentThemedAlpha: 'rgba(255, 255, 255, 0.12)',
		chatColorBubbleTextRed: '#FF6464',
		chatColorBubbleTextOrange: '#F68E42',
		chatColorBubbleTextPeach: '#FFB980',
		chatColorBubbleTextYellow: '#FFD65C',
		chatColorBubbleTextLime: '#C3F07F',
		chatColorBubbleTextGreen: '#43CC4C',
		chatColorBubbleTextCyan: '#22CEEC',
		chatColorBubbleTextMint: '#7BEADB',
		chatColorBubbleTextSeagreen: '#42D7A5',
		chatColorBubbleTextSky: '#9EDBFF',
		chatColorBubbleTextBlue: '#629FFF',
		chatColorBubbleTextIndigo: '#8E89FF',
		chatColorBubbleTextViolet: '#B884FF',
		chatColorBubbleTextLavender: '#D3B2FF',
		chatColorBubbleTextCoral: '#FEA4A4',
		chatColorBubbleTextPink: '#FFBFDC',

		// Other
		chatColorOtherTertiaryAlpha: {
			normal: 'rgba(255, 255, 255, 0.04)',
			hover: 'rgba(255, 255, 255, 0.08)',
			active: 'rgba(255, 255, 255, 0.12)',
		},
		chatColorOtherPullBackgroundAccentAlpha: 'rgba(255, 255, 255, 0.08)',
		chatColorOtherPullProgressAccentAlpha: 'rgba(0, 119, 255, 0.24)',
		chatColorOtherBackgroundBlurAlpha: 'rgba(255, 255, 255, 0.01)',
		chatColorOtherBackgroundMediaAlpha: 'rgba(255, 255, 255, 0.08)',
		chatColorOtherHighlight: '#6C4E00',
		chatColorOtherThreadsBackgroundAlpha: 'rgba(255, 255, 255, 0.02)',
		chatColorViewerOverlay: 'rgba(25, 25, 26, 0.9)',

		// States
		chatColorBubbleTransparent: {
			normal: 'transparent',
			hover: 'rgba(255, 255, 255, 0.08)',
			active: 'rgba(255, 255, 255, 0.12)',
		},

		// Legacy state tokens retained for compatibility.
		colorBubbleTransparentHover: 'rgba(255, 255, 255, 0.08)',
		colorBubbleTransparentActive: 'rgba(255, 255, 255, 0.12)',
	},
};
