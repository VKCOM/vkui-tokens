import type {
	ColorDescription,
	ColorsDescriptionStruct,
	ColorWithStates,
} from '../../general/colors/index.ts';
import type { ThemeCssVars } from '../../general/index.ts';
import type { Adaptive } from '../../general/tools/index.ts';
import type { Font } from '../../general/typography/index.ts';
import type {
	LocalParadigmColorsDescriptionStruct,
	ParadigmTheme,
	ParadigmThemeDescription,
} from '../../namespaces/paradigm/index.ts';

/**
 * Локальная типографика WorkSpaceChats.
 */
export interface LocalWorkSpaceChatsTypography {
	/**
	 * @desc Text 2. Compact (desktop): 14 px, line-height 18 px, weight 400.
	 * @tags font
	 */
	fontText2: Adaptive<Font>;

	/**
	 * @desc Title 3 • 400. Regular (mobile)
	 * @tags font
	 */
	fontTitle3400: Adaptive<Font>;

	/**
	 * @desc Caption 1 • 500. Regular (mobile)
	 * @tags font
	 */
	fontCaption1500: Adaptive<Font>;
}

/**
 * Локальные цвета темы WorkSpaceChats с префиксом chatColor.
 */
export interface LocalWorkSpaceChatsColorsDescriptionStruct {
	// Text
	/**
	 * @desc Цвет для системных сообщений в чате
	 * @tags color, text, alpha
	 */
	chatColorTextMediumAlpha: ColorDescription;

	// Icon
	/**
	 * @desc Цвет для замьюченных уведомлений в рисентах
	 * @tags color, icon, alpha
	 */
	chatColorIconNotificationNeutralAlpha: ColorDescription;

	/**
	 * @desc Цвет для акцентного уведомления о реакции в рисентах
	 * @tags color, icon
	 */
	chatColorIconNotificationRed: ColorDescription;

	/**
	 * @desc Цвет для акцентных уведомлений в рисентах
	 * @tags color, icon
	 */
	chatColorIconNotificationAccent: ColorDescription;

	// Bubble
	/**
	 * @desc Акцентный фон пузыря сообщения
	 * @tags color, bubble, background
	 */
	chatColorBubbleBackgroundAccent: ColorDescription;

	/**
	 * @desc Нейтральный фон пузыря сообщения
	 * @tags color, bubble, background
	 */
	chatColorBubbleBackgroundNeutral: ColorDescription;

	/**
	 * @desc Акцентная подсветка пузыря сообщения
	 * @tags color, bubble, background, alpha
	 */
	chatColorBubbleHighlightAccentAlpha: ColorDescription;

	/**
	 * @desc Тематическая акцентная подсветка пузыря сообщения
	 * @tags color, bubble, background, alpha
	 */
	chatColorBubbleHighlightAccentThemedAlpha: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — красный
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextRed: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — оранжевый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextOrange: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — персиковый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextPeach: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — жёлтый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextYellow: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — лаймовый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextLime: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — зелёный
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextGreen: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — cyan
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextCyan: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — мятный
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextMint: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — салатовый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextSeagreen: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — небесный
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextSky: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — синий
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextBlue: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — индиго
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextIndigo: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — фиолетовый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextViolet: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — лавандовый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextLavender: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — коралловый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextCoral: ColorDescription;

	/**
	 * @desc Цвет текста в пузыре — розовый
	 * @tags color, bubble, text
	 */
	chatColorBubbleTextPink: ColorDescription;

	// Other
	/**
	 * @desc Третичный полупрозрачный фон чатов
	 * @tags color, other, background, alpha
	 */
	chatColorOtherTertiaryAlpha: ColorDescription;

	/**
	 * @desc Фон pull-to-refresh с акцентом
	 * @tags color, other, alpha
	 */
	chatColorOtherPullBackgroundAccentAlpha: ColorDescription;

	/**
	 * @desc Прогресс pull-to-refresh с акцентом
	 * @tags color, other, alpha
	 */
	chatColorOtherPullProgressAccentAlpha: ColorDescription;

	/**
	 * @desc Фоновый размытый слой
	 * @tags color, other, background, alpha
	 */
	chatColorOtherBackgroundBlurAlpha: ColorDescription;

	/**
	 * @desc Фон медиа в пузыре сообщения
	 * @tags color, other, background, alpha
	 */
	chatColorOtherBackgroundMediaAlpha: ColorDescription;

	/**
	 * @desc Цвет подсветки
	 * @tags color, other, background
	 */
	chatColorOtherHighlight: ColorDescription;

	/**
	 * @desc Фон веток обсуждения
	 * @tags color, other, background, alpha
	 */
	chatColorOtherThreadsBackgroundAlpha: ColorDescription;

	/**
	 * @desc Затемнение фона в просмотрщике медиа
	 * @tags color, other, overlay, alpha
	 */
	chatColorViewerOverlay: ColorDescription;

	/**
	 * @desc Затемнение поверх медиа
	 * @tags color, other, overlay, alpha
	 */
	chatColorMediaOverlay: ColorDescription;

	// States
	/**
	 * @desc Прозрачный фон пузыря с состояниями Hover и Active
	 * @tags color, bubble, alpha
	 */
	chatColorBubbleTransparent: ColorDescription;

	// Avatar
	/**
	 * @desc Цвет текста аватара — красный
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextRed: ColorDescription;

	/**
	 * @desc Цвет текста аватара — оранжевый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextOrange: ColorDescription;

	/**
	 * @desc Цвет текста аватара — персиковый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextPeach: ColorDescription;

	/**
	 * @desc Цвет текста аватара — жёлтый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextYellow: ColorDescription;

	/**
	 * @desc Цвет текста аватара — лаймовый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextLime: ColorDescription;

	/**
	 * @desc Цвет текста аватара — зелёный
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextGreen: ColorDescription;

	/**
	 * @desc Цвет текста аватара — циановый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextCyan: ColorDescription;

	/**
	 * @desc Цвет текста аватара — мятный
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextMint: ColorDescription;

	/**
	 * @desc Цвет текста аватара — цвет морской волны
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextSeagreen: ColorDescription;

	/**
	 * @desc Цвет текста аватара — небесный
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextSky: ColorDescription;

	/**
	 * @desc Цвет текста аватара — синий
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextBlue: ColorDescription;

	/**
	 * @desc Цвет текста аватара — индиго
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextIndigo: ColorDescription;

	/**
	 * @desc Цвет текста аватара — фиолетовый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextViolet: ColorDescription;

	/**
	 * @desc Цвет текста аватара — лавандовый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextLavender: ColorDescription;

	/**
	 * @desc Цвет текста аватара — коралловый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextCoral: ColorDescription;

	/**
	 * @desc Цвет текста аватара — розовый
	 * @tags color, avatar, text
	 */
	chatColorAvatarTextPink: ColorDescription;
}

/** Устаревшие имена для совместимости. Используйте токены с префиксом chat. */
export interface LegacyWorkSpaceChatsColorsDescriptionStruct {
	/** @deprecated Use chatColorTextMediumAlpha. */
	colorTextMediumAlpha: ColorDescription;
	/** @deprecated Use chatColorIconNotificationNeutralAlpha. */
	colorIconNotificationNeutralAlpha: ColorDescription;
	/** @deprecated Use chatColorIconNotificationRed. */
	colorIconNotificationRed: ColorDescription;
	/** @deprecated Use chatColorIconNotificationAccent. */
	colorIconNotificationAccent: ColorDescription;
	/** @deprecated Use chatColorBubbleBackgroundAccent. */
	colorBubbleBackgroundAccent: ColorDescription;
	/** @deprecated Use chatColorBubbleBackgroundNeutral. */
	colorBubbleBackgroundNeutral: ColorDescription;
	/** @deprecated Use chatColorBubbleHighlightAccentAlpha. */
	colorBubbleHighlightAccentAlpha: ColorDescription;
	/** @deprecated Use chatColorBubbleHighlightAccentThemedAlpha. */
	colorBubbleHighlightAccentThemedAlpha: ColorDescription;
	/** @deprecated Use chatColorBubbleTextRed. */
	colorBubbleTextRed: ColorDescription;
	/** @deprecated Use chatColorBubbleTextOrange. */
	colorBubbleTextOrange: ColorDescription;
	/** @deprecated Use chatColorBubbleTextPeach. */
	colorBubbleTextPeach: ColorDescription;
	/** @deprecated Use chatColorBubbleTextYellow. */
	colorBubbleTextYellow: ColorDescription;
	/** @deprecated Use chatColorBubbleTextLime. */
	colorBubbleTextLime: ColorDescription;
	/** @deprecated Use chatColorBubbleTextGreen. */
	colorBubbleTextGreen: ColorDescription;
	/** @deprecated Use chatColorBubbleTextCyan. */
	colorBubbleTextCyan: ColorDescription;
	/** @deprecated Use chatColorBubbleTextMint. */
	colorBubbleTextMint: ColorDescription;
	/** @deprecated Use chatColorBubbleTextSeagreen. */
	colorBubbleTextSeagreen: ColorDescription;
	/** @deprecated Use chatColorBubbleTextSky. */
	colorBubbleTextSky: ColorDescription;
	/** @deprecated Use chatColorBubbleTextBlue. */
	colorBubbleTextBlue: ColorDescription;
	/** @deprecated Use chatColorBubbleTextIndigo. */
	colorBubbleTextIndigo: ColorDescription;
	/** @deprecated Use chatColorBubbleTextViolet. */
	colorBubbleTextViolet: ColorDescription;
	/** @deprecated Use chatColorBubbleTextLavender. */
	colorBubbleTextLavender: ColorDescription;
	/** @deprecated Use chatColorBubbleTextCoral. */
	colorBubbleTextCoral: ColorDescription;
	/** @deprecated Use chatColorBubbleTextPink. */
	colorBubbleTextPink: ColorDescription;
	/** @deprecated Use chatColorOtherTertiaryAlpha. */
	colorOtherTertiaryAlpha: ColorDescription;
	/** @deprecated Use chatColorOtherPullBackgroundAccentAlpha. */
	colorOtherPullBackgroundAccentAlpha: ColorDescription;
	/** @deprecated Use chatColorOtherPullProgressAccentAlpha. */
	colorOtherPullProgressAccentAlpha: ColorDescription;
	/** @deprecated Use chatColorOtherBackgroundBlurAlpha. */
	colorOtherBackgroundBlurAlpha: ColorDescription;
	/** @deprecated Use chatColorOtherBackgroundMediaAlpha. */
	colorOtherBackgroundMediaAlpha: ColorDescription;
	/** @deprecated Use chatColorOtherHighlight. */
	colorOtherHighlight: ColorDescription;
	/** @deprecated Use chatColorOtherThreadsBackgroundAlpha. */
	colorOtherThreadsBackgroundAlpha: ColorDescription;
	/** @deprecated Use chatColorViewerOverlay. */
	colorOtherViewerOverlay: ColorDescription;
	/** @deprecated Use chatColorMediaOverlay. */
	colorMediaOverlay: ColorDescription;
	/** @deprecated Use chatColorBubbleTransparent.hover. */
	colorBubbleTransparentHover: ColorDescription;
	/** @deprecated Use chatColorBubbleTransparent.active. */
	colorBubbleTransparentActive: ColorDescription;
	/** @deprecated Use chatColorAvatarTextRed. */
	colorAvatarTextRed: ColorDescription;
	/** @deprecated Use chatColorAvatarTextOrange. */
	colorAvatarTextOrange: ColorDescription;
	/** @deprecated Use chatColorAvatarTextPeach. */
	colorAvatarTextPeach: ColorDescription;
	/** @deprecated Use chatColorAvatarTextYellow. */
	colorAvatarTextYellow: ColorDescription;
	/** @deprecated Use chatColorAvatarTextLime. */
	colorAvatarTextLime: ColorDescription;
	/** @deprecated Use chatColorAvatarTextGreen. */
	colorAvatarTextGreen: ColorDescription;
	/** @deprecated Use chatColorAvatarTextCyan. */
	colorAvatarTextCyan: ColorDescription;
	/** @deprecated Use chatColorAvatarTextMint. */
	colorAvatarTextMint: ColorDescription;
	/** @deprecated Use chatColorAvatarTextSeagreen. */
	colorAvatarTextSeagreen: ColorDescription;
	/** @deprecated Use chatColorAvatarTextSky. */
	colorAvatarTextSky: ColorDescription;
	/** @deprecated Use chatColorAvatarTextBlue. */
	colorAvatarTextBlue: ColorDescription;
	/** @deprecated Use chatColorAvatarTextIndigo. */
	colorAvatarTextIndigo: ColorDescription;
	/** @deprecated Use chatColorAvatarTextViolet. */
	colorAvatarTextViolet: ColorDescription;
	/** @deprecated Use chatColorAvatarTextLavender. */
	colorAvatarTextLavender: ColorDescription;
	/** @deprecated Use chatColorAvatarTextCoral. */
	colorAvatarTextCoral: ColorDescription;
	/** @deprecated Use chatColorAvatarTextPink. */
	colorAvatarTextPink: ColorDescription;
}

type WorkSpaceChatsLocalColors = {
	[key in keyof (LocalWorkSpaceChatsColorsDescriptionStruct &
		LegacyWorkSpaceChatsColorsDescriptionStruct)]: ColorWithStates;
};

export interface ThemeWorkSpaceChats
	extends ParadigmTheme,
		LocalWorkSpaceChatsTypography,
		WorkSpaceChatsLocalColors {}

export interface ThemeWorkSpaceChatsDescription
	extends ParadigmThemeDescription,
		LocalWorkSpaceChatsTypography {
	colors: LocalParadigmColorsDescriptionStruct &
		ColorsDescriptionStruct &
		LocalWorkSpaceChatsColorsDescriptionStruct &
		LegacyWorkSpaceChatsColorsDescriptionStruct;
}

export interface ThemeWorkSpaceChatsCssVars
	extends ThemeCssVars<ThemeWorkSpaceChats, 'breakpoints'> {}
