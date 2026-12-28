// Self-hosted fonts (work offline). Chinese body text uses Noto Serif SC from Google Fonts
// when online, falling back to the system's CJK serif font.
import '@fontsource/noto-serif/latin-400.css'
import '@fontsource/noto-serif/cyrillic-400.css'
import '@fontsource/noto-serif/latin-600.css'
import '@fontsource/noto-serif/cyrillic-600.css'
import '@fontsource/noto-serif/latin-400-italic.css'
import '@fontsource/noto-serif/cyrillic-400-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/cyrillic-600.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import '@fontsource/cormorant-garamond/cyrillic-700.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/cyrillic-500-italic.css'
import '@fontsource/ma-shan-zheng/latin-400.css'

// Brush font (Ma Shan Zheng) for Chinese glyphs: a ~180 KB subset with the characters the
// app uses, plus the full 2.6 MB file as a fallback that the browser fetches only when some
// other character is shown in the brush style (faces declared later win for their range).
import coreUrl from 'src/assets/fonts/ma-shan-zheng-core.woff2?url'
import fullUrl from '@fontsource/ma-shan-zheng/files/ma-shan-zheng-chinese-simplified-400-normal.woff2?url'
import coreRange from 'src/assets/fonts/brush-core-range.js'

const face = (url, range) => `@font-face{font-family:'Ma Shan Zheng';font-style:normal;font-weight:400;font-display:swap;src:url(${url}) format('woff2');unicode-range:${range}}`

export default () => {
  const style = document.createElement('style')
  style.textContent = face(fullUrl, 'U+3000-303F,U+3400-4DBF,U+4E00-9FFF,U+F900-FAFF,U+FF00-FFEF') + face(coreUrl, coreRange)
  document.head.appendChild(style)
}
