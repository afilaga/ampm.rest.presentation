# 🚀 QuickStart: AmPm Landing

## За 2 минуты до деплоя

### 1. Установка (30 сек)
```bash
npm install
```

### 2. Локальный запуск (10 сек)
```bash
npm run dev
```
Открой http://localhost:5173

### 3. Production build (20 сек)
```bash
npm run build
```

### 4. Деплой на Vercel (1 мин)
```bash
npx vercel
```

При первом запуске:
- Выбери "Continue with GitHub/Email"
- Подтверди проект: Y
- Scope: твой username
- Link to project: N (новый проект)
- Название: ampm-landing (или любое)
- Directory: ./ (default)
- Override settings: N

Готово! Получишь URL типа: https://ampm-landing-xxx.vercel.app

## Production деплой
```bash
npx vercel --prod
```

## Структура файлов
```
ampm-landing-deploy/
├── src/
│   ├── components/
│   │   ├── FloatingLines.jsx  ← Three.js анимации
│   │   ├── FloatingLines.css
│   │   └── BlurText.jsx       ← Текстовые эффекты
│   ├── App.jsx                ← Главный компонент
│   ├── App.css                ← Стили
│   ├── main.jsx               ← Entry point
│   └── index.css
├── public/                     ← Статика (пока пустая)
├── index.html
├── package.json
├── vite.config.js
└── vercel.json                ← Конфиг для Vercel

```

## Быстрые правки

### Изменить цвета линий
`src/App.jsx` → строка 143:
```jsx
linesGradient={['#E947F5', '#2F4BA2', '#1a1a2e']}
```

### Изменить контент
`src/App.jsx` → массивы:
- `problems` (строка 11)
- `competitors` (строка 44)
- `packages` (строка 52)

### Изменить стили
`src/App.css` → переменные цветов, размеры, отступы

## Helpful Commands

```bash
# Превью production build локально
npm run build && npm run preview

# Проверить размер бандла
npm run build
# Смотри dist/assets/

# Обновить зависимости
npm update

# Проблемы? Чистая установка
rm -rf node_modules package-lock.json
npm install
```

## Browser Support
✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14.1+
✅ Mobile Safari 14.5+

## Performance
- Initial load: ~230KB (gzipped)
- FCP: < 1.5s
- TTI: < 3s
- WebGL обязателен для фона

Enjoy! 🎨
