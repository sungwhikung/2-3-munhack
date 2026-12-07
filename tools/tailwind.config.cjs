// 디자인 토큰: 공책(종이) · 파란 볼펜 · 빨간 암기 시트 · 형광펜
module.exports = {
  content: [], // build.mjs가 채움
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', '"Apple SD Gothic Neo"', '"Malgun Gothic"', '"Noto Sans KR"', 'system-ui', 'sans-serif'],
        serif: ['"Gowun Batang"', '"Nanum Myeongjo"', '"AppleMyungjo"', '"Batang"', 'serif'],
      },
      colors: {
        // 파란 볼펜 (기존 indigo 자리)
        indigo: {
          50: '#EEF2FD', 100: '#DDE5FB', 200: '#BCCBF6', 300: '#93A9EF', 400: '#6B88EA',
          500: '#4467E0', 600: '#2447C8', 700: '#1D3AA6', 800: '#1B3185', 900: '#1A2A63', 950: '#111B40',
        },
        // 연필 · 잉크 계열 중성색 (기존 slate 자리)
        slate: {
          50: '#F5F6F9', 100: '#ECEEF3', 200: '#DDE1E9', 300: '#C3C9D6', 400: '#8E97AB',
          500: '#646E84', 600: '#4A5368', 700: '#363E52', 800: '#242B3D', 900: '#181D2C', 950: '#0F1320',
        },
        sheet: { DEFAULT: '#D8283A', dark: '#FF5D6B' },
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgb(24 29 44 / 0.05)',
        paper: '0 1px 0 rgb(24 29 44 / 0.04), 0 8px 24px -12px rgb(24 29 44 / 0.18)',
      },
      backdropBlur: { xs: '2px' },
    },
  },
  plugins: [],
};
