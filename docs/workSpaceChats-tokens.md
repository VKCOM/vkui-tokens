# Имена цветовых токенов WorkSpaceChats

Локальные цвета `workSpaceChats` и `workSpaceChatsDark` используют префикс
`chatColor` в JS/TS и `--vkui--chat_color_` в CSS.

```css
.reply {
  background: var(--vkui--chat_color_other_tertiary_alpha);
}

.reply:hover {
  background: var(--vkui--chat_color_other_tertiary_alpha--hover);
}
```

| Старое имя JS/TS                      | Основное имя JS/TS                  | CSS                                             |
| ------------------------------------- | ----------------------------------- | ----------------------------------------------- |
| `colorOtherTertiaryAlpha`             | `chatColorOtherTertiaryAlpha`       | `--vkui--chat_color_other_tertiary_alpha`       |
| `colorBubbleBackgroundAccent`         | `chatColorBubbleBackgroundAccent`   | `--vkui--chat_color_bubble_background_accent`   |
| `colorOtherViewerOverlay`             | `chatColorViewerOverlay`            | `--vkui--chat_color_viewer_overlay`             |
| `colorBubbleTransparentHover.normal`  | `chatColorBubbleTransparent.hover`  | `--vkui--chat_color_bubble_transparent--hover`  |
| `colorBubbleTransparentActive.normal` | `chatColorBubbleTransparent.active` | `--vkui--chat_color_bubble_transparent--active` |

Остальные локальные цвета, включая цвета текста аватаров, получают `chat` перед
прежним JS/TS-именем: `colorAvatarTextRed` → `chatColorAvatarTextRed`.
У `chatColorBubbleTransparent` обычное состояние — `transparent`, а hover и active
содержат прежние явно заданные значения.

Старые JS/TS-имена и CSS-переменные сохранены для совместимости; в описании типов
они помечены `@deprecated`. Для нового кода используйте имена с `chat`.
Общие `colorTextLink`, `colorBackground`, остальные унаследованные токены Paradigm
и типографика сохраняют свои имена и значения.
