# Инструкция по деплою на Vercel

## Шаг 1: Установка зависимостей

```bash
npm install
```

## Шаг 2: Деплой

### Способ A: Через Vercel CLI (рекомендуется)

```bash
# Установи Vercel CLI
npm install -g vercel

# Логин (если первый раз)
vercel login

# Деплой
vercel

# Production деплой
vercel --prod
```

### Способ B: Через GitHub + Vercel Dashboard

1. Создай репозиторий на GitHub
2. Залей проект:
```bash
git init
git add .
git commit -m "Initial commit: AmPm landing"
git branch -M main
git remote add origin [твой-репозиторий]
git push -u origin main
```

3. Зайди на vercel.com
4. New Project
5. Import Git Repository
6. Выбери свой репозиторий
7. Vercel автоматически определит Vite и настроит билд
8. Deploy!

## Шаг 3: Custom Domain (опционально)

В Vercel Dashboard:
1. Settings → Domains
2. Добавь свой домен
3. Настрой DNS записи согласно инструкциям Vercel

## Troubleshooting

### Ошибка "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Three.js не работает
Проверь что браузер поддерживает WebGL:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14.1+

### Анимации тормозят
Уменьши количество линий в App.jsx:
```jsx
lineCount={[6, 10, 14]} // вместо [8, 12, 16]
```

## Environment Variables (если нужны)

Создай `.env.local`:
```
VITE_API_URL=your_api_url
```

Добавь в Vercel:
Settings → Environment Variables

## Performance Tips

1. **Lazy loading**: Для дальнейшей оптимизации используй React.lazy()
2. **Image optimization**: Добавь изображения в WebP формате
3. **Font loading**: Уже настроен font-display: swap для Google Fonts
