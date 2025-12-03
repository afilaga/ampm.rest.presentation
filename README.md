# AmPm Landing - Premium Restaurant Digital Transformation

Премиальный лендинг для коммерческого предложения ресторану AmPm.

## Быстрый старт

```bash
npm install
npm run dev
```

## Деплой на Vercel

### Вариант 1: Через Vercel CLI
```bash
npm install -g vercel
vercel
```

### Вариант 2: Через GitHub
1. Залей проект на GitHub
2. Зайди на vercel.com
3. New Project → Import Git Repository
4. Готово! Vercel автоматически определит Vite

## Структура

```
src/
├── components/
│   ├── FloatingLines.jsx    # Three.js анимированный фон
│   ├── FloatingLines.css
│   └── BlurText.jsx         # Анимация текста с блюром
├── App.jsx                   # Главный компонент
├── App.css                   # Стили лендинга
└── index.css                 # Базовые стили
```

## Фичи

- ✨ Интерактивный Three.js фон с реакцией на курсор
- 🎭 Плавные анимации текста (blur effect)
- 📱 Адаптив для планшетов (portrait/landscape)
- ⚡ Optimized для Vercel
- 🎨 Премиальный дизайн в стиле "quiet luxury"

## Технологии

- React 18
- Vite
- Framer Motion
- Three.js
- Modern CSS (backdrop-filter, blend-modes)

## Кастомизация цветов

В `App.jsx` секция FloatingLines:

```jsx
linesGradient={['#E947F5', '#2F4BA2', '#1a1a2e']}
```

Меняй hex-цвета для изменения градиента линий.

## Performance

Build size: ~810KB (gzipped: ~229KB)
- Three.js: ~650KB
- Framer Motion: ~100KB
- React: ~50KB

Для уменьшения размера можно:
1. Использовать dynamic imports
2. Lazy load секций
3. Code splitting через React.lazy()

## Браузеры

- Chrome/Edge 90+
- Firefox 88+
- Safari 14.1+
- Mobile Safari 14.5+

## Контакты

Разработка: Андрей Филатьев
