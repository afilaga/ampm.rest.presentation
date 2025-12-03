# 🎨 Полный код всех компонентов AmPm Landing

Скопируй каждый блок в соответствующий файл.

---

## 📁 src/components/FloatingLines.jsx

**ВАЖНО:** Этот файл ты УЖЕ ПРИСЛАЛ в документе (document index=2).
Скопируй весь код оттуда - он содержит:
- Three.js setup
- WebGL shaders (vertex + fragment)
- Анимацию волн
- Интерактивность с курсором
- Parallax эффект

Файл начинается с:
```jsx
import { useEffect, useRef } from 'react';
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  //... и т.д.
```

---

## 📁 src/components/BlurText.jsx  

**ВАЖНО:** Этот файл ты тоже ПРИСЛАЛ в документе.
Скопируй код компонента анимации текста.

Файл начинается с:
```jsx
import { motion } from 'framer-motion';
import { useEffect, useRef, useState, useMemo } from 'react';

const buildKeyframes = (from, steps) => {
  //... и т.д.
```

---

## 📁 src/App.jsx

```jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import FloatingLines from './components/FloatingLines';
import BlurText from './components/BlurText';
import './App.css';

function App() {
  const [activePackage, setActivePackage] = useState(null);

  const problems = [
    {
      title: 'Невидимость в digital',
      pain: 'У ресторана премиум-сегмента с шефом международного уровня нет собственного сайта',
      solution: 'Создание премиального web-присутствия с онлайн-бронированием',
      result: 'Повышение среднего чека на 15-20% за счёт презентации статуса'
    },
    {
      title: 'Нулевая работа с базой',
      pain: 'В кассе есть чеки, но нет маркетинговой CRM. База = 0. Повторные визиты = случайность',
      solution: 'Система накопления лояльной аудитории через эксклюзивные предложения',
      result: 'За 3 месяца — база 500+ контактов. Рост повторных визитов на 40%'
    },
    {
      title: 'Провал на Zoon (3.8)',
      pain: 'Разрыв рейтингов отпугивает премиальную аудиторию',
      solution: 'Система органического сбора отзывов + мотивация персонала',
      result: 'Рейтинг 4.5+ за 2-3 месяца. Устранение "красного флага"'
    },
    {
      title: 'Telegram — незанятая ниша',
      pain: 'Butler, Probka, MINA — ни у кого нет Telegram. Упущенная возможность',
      solution: 'Запуск закрытого канала для "клуба соседей"',
      result: 'Конверсия анонсов до 35%. Снижение no-show на 25%'
    }
  ];

  const competitors = [
    { name: 'Butler', site: '✅', instagram: '41K', rating: '4.4', telegram: '❌', crm: 'Ginza' },
    { name: 'MINA', site: '❌', instagram: '22K', rating: 'н/д', telegram: '❌', crm: 'S7 Priority' },
    { name: 'Probka', site: '❌', instagram: '21K', rating: '4.5', telegram: '❌', crm: 'S7 Priority' },
    { name: 'Margarita', site: '❌', instagram: '29K', rating: 'н/д', telegram: '❌', crm: '❌' },
    { name: 'AmPm', site: '❌', instagram: '@ampm.rest', rating: '4.7', telegram: '❌', crm: '❌', highlight: true }
  ];

  const packages = [
    {
      name: 'START',
      price: '180 000–250 000 ₽',
      monthly: '25 000–40 000 ₽/мес',
      features: [
        'Базовое web-присутствие с онлайн-бронированием',
        'Оптимизация карточек на картах',
        'Система сбора контактов гостей',
        'Автоуведомления о бронировании'
      ],
      results: [
        'Первые 100-150 контактов за месяц',
        'Рост Zoon на 0.3-0.5 пункта',
        'Снижение no-show на 15-20%'
      ]
    },
    {
      name: 'BUSINESS',
      price: '400 000–600 000 ₽',
      monthly: '60 000–90 000 ₽/мес',
      featured: true,
      features: [
        'Премиальный сайт с кастомным дизайном',
        'Маркетинговая CRM с RFM-анализом',
        'Telegram-канал с ботом 24/7',
        'Программа лояльности через эксклюзивность',
        'Полная автоматизация коммуникаций'
      ],
      results: [
        'База 500+ контактов за 3 месяца',
        'Рост повторных визитов на 40%',
        'Возможность заполнить зал за 2 часа'
      ]
    },
    {
      name: 'PREMIUM',
      price: '900 000–1 500 000 ₽',
      monthly: 'цена обсуждается',
      features: [
        'Всё из BUSINESS +',
        'Собственная CMS-система',
        'Интеграция с кассовой системой',
        'Дашборды аналитики',
        'Производство контента (фото/видео)',
        'Контент-план + постинг'
      ],
      results: [
        'Полная digital-экосистема',
        'Контент без вашего участия',
        'Performance-отчётность с ROI'
      ]
    }
  ];

  return (
    <div className="app">
      {/* Background */}
      <div className="background">
        <FloatingLines
          linesGradient={['#E947F5', '#2F4BA2', '#1a1a2e']}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[8, 12, 16]}
          lineDistance={[7, 5, 3]}
          bendRadius={6.0}
          bendStrength={-0.4}
          interactive={true}
          parallax={true}
          parallaxStrength={0.15}
          mixBlendMode="screen"
        />
      </div>

      {/* Content */}
      <div className="content">
        {/* Hero */}
        <section className="hero">
          <BlurText
            text="Digital-трансформация AmPm"
            delay={120}
            animateBy="words"
            direction="top"
            className="hero-title"
          />
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Рейтинг 4.7, но гости не возвращаются дважды в неделю
          </motion.p>
        </section>

        {/* Problems */}
        <section className="problems">
          <BlurText
            text="Критические проблемы"
            delay={100}
            animateBy="words"
            className="section-title"
          />
          <div className="problems-grid">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                className="problem-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <h3>{problem.title}</h3>
                <div className="problem-section">
                  <span className="label">Боль</span>
                  <p>{problem.pain}</p>
                </div>
                <div className="problem-section">
                  <span className="label">Решение</span>
                  <p>{problem.solution}</p>
                </div>
                <div className="problem-section result">
                  <span className="label">Результат</span>
                  <p>{problem.result}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Competitors */}
        <section className="competitors">
          <BlurText
            text="Как работают лучшие"
            delay={100}
            animateBy="words"
            className="section-title"
          />
          <motion.div
            className="competitors-table"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="table-header">
              <div>Ресторан</div>
              <div>Сайт</div>
              <div>Instagram</div>
              <div>Рейтинг</div>
              <div>Telegram</div>
              <div>CRM</div>
            </div>
            {competitors.map((comp, index) => (
              <motion.div
                key={index}
                className={`table-row ${comp.highlight ? 'highlight' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <div className="name">{comp.name}</div>
                <div>{comp.site}</div>
                <div>{comp.instagram}</div>
                <div>{comp.rating}</div>
                <div>{comp.telegram}</div>
                <div>{comp.crm}</div>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            className="competitors-insight"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            AmPm имеет лучший продукт (рейтинг 4.7), но худшее digital-присутствие
          </motion.p>
        </section>

        {/* Packages */}
        <section className="packages">
          <BlurText
            text="Три пакета решений"
            delay={100}
            animateBy="words"
            className="section-title"
          />
          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                className={`package-card ${pkg.featured ? 'featured' : ''} ${activePackage === index ? 'active' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                onHoverStart={() => setActivePackage(index)}
                onHoverEnd={() => setActivePackage(null)}
              >
                {pkg.featured && <div className="featured-badge">Рекомендуем</div>}
                <h3>{pkg.name}</h3>
                <div className="pricing">
                  <div className="price">{pkg.price}</div>
                  <div className="monthly">{pkg.monthly}</div>
                </div>
                <div className="features">
                  <h4>Что делаем</h4>
                  <ul>
                    {pkg.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="results">
                  <h4>Что получаете</h4>
                  <ul>
                    {pkg.results.map((result, i) => (
                      <li key={i}>{result}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final Statement */}
        <section className="final">
          <motion.div
            className="final-content"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <BlurText
              text="Проблема локации — это преимущество"
              delay={100}
              animateBy="words"
              className="final-title"
            />
            <motion.p
              className="final-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Digital-экосистема превращает "мёртвый переулок" в преимущество: 
              не к вам заходят случайно, к вам приходят целенаправленно
            </motion.p>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

export default App;
```

---

## 📁 src/App.css

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #0a0a0f;
  color: #ffffff;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  position: relative;
  min-height: 100vh;
}

.background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0f 100%);
}

.content {
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 80px);
}

/* Hero Section */
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 80px 0;
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ffffff 0%, #E947F5 50%, #2F4BA2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
  font-weight: 300;
  color: rgba(255, 255, 255, 0.7);
  max-width: 800px;
  line-height: 1.6;
}

/* Section Styles */
section {
  padding: clamp(60px, 10vh, 120px) 0;
}

.section-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  margin-bottom: clamp(40px, 6vh, 80px);
  text-align: center;
  background: linear-gradient(135deg, #ffffff 0%, #E947F5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Problems Section */
.problems-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: clamp(20px, 3vw, 40px);
}

.problem-card {
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(233, 71, 245, 0.2);
  border-radius: 20px;
  padding: clamp(24px, 4vw, 40px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.problem-card:hover {
  transform: translateY(-8px);
  border-color: rgba(233, 71, 245, 0.5);
  box-shadow: 0 20px 60px rgba(233, 71, 245, 0.2);
}

.problem-card h3 {
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  font-weight: 600;
  margin-bottom: 1.5rem;
  color: #E947F5;
}

.problem-section {
  margin-bottom: 1.5rem;
}

.problem-section.result {
  background: rgba(233, 71, 245, 0.1);
  padding: 1rem;
  border-radius: 12px;
}

.problem-section .label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.5rem;
}

.problem-section p {
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

/* Competitors Section */
.competitors-table {
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(233, 71, 245, 0.2);
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 2rem;
}

.table-header,
.table-row {
  display: grid;
  grid-template-columns: 1.5fr repeat(5, 1fr);
  gap: 1rem;
  padding: clamp(12px, 2vw, 20px) clamp(16px, 3vw, 32px);
  font-size: clamp(0.75rem, 1.5vw, 0.95rem);
}

.table-header {
  background: rgba(233, 71, 245, 0.1);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: clamp(0.7rem, 1.3vw, 0.85rem);
  color: rgba(255, 255, 255, 0.7);
}

.table-row {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: background 0.3s;
}

.table-row:hover {
  background: rgba(233, 71, 245, 0.05);
}

.table-row.highlight {
  background: rgba(233, 71, 245, 0.15);
  font-weight: 600;
}

.table-row .name {
  font-weight: 600;
  color: #E947F5;
}

.competitors-insight {
  text-align: center;
  font-size: clamp(1rem, 2vw, 1.25rem);
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
  padding: 2rem;
  background: rgba(233, 71, 245, 0.1);
  border-radius: 16px;
}

/* Packages Section */
.packages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: clamp(24px, 4vw, 40px);
}

.package-card {
  position: relative;
  background: rgba(26, 26, 46, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(233, 71, 245, 0.2);
  border-radius: 24px;
  padding: clamp(28px, 4vw, 48px);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.package-card.featured {
  border-color: rgba(233, 71, 245, 0.5);
  background: rgba(233, 71, 245, 0.05);
}

.package-card:hover,
.package-card.active {
  transform: translateY(-12px);
  box-shadow: 0 30px 80px rgba(233, 71, 245, 0.3);
  border-color: rgba(233, 71, 245, 0.8);
}

.featured-badge {
  position: absolute;
  top: -12px;
  right: 24px;
  background: linear-gradient(135deg, #E947F5 0%, #2F4BA2 100%);
  color: white;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.package-card h3 {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #E947F5;
}

.pricing {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.pricing .price {
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  font-weight: 600;
  color: white;
  margin-bottom: 0.5rem;
}

.pricing .monthly {
  font-size: clamp(0.85rem, 1.5vw, 1rem);
  color: rgba(255, 255, 255, 0.6);
}

.features,
.results {
  margin-bottom: 2rem;
}

.features h4,
.results h4 {
  font-size: clamp(0.9rem, 1.5vw, 1.1rem);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 1rem;
}

.features ul,
.results ul {
  list-style: none;
}

.features li,
.results li {
  position: relative;
  padding-left: 1.5rem;
  margin-bottom: 0.75rem;
  font-size: clamp(0.875rem, 1.5vw, 0.95rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

.features li::before,
.results li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: #E947F5;
  font-weight: 700;
}

.results li {
  color: rgba(233, 71, 245, 0.9);
  font-weight: 500;
}

/* Final Section */
.final {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.final-content {
  max-width: 900px;
}

.final-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ffffff 0%, #E947F5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.final-text {
  font-size: clamp(1rem, 2vw, 1.35rem);
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.8);
}

/* Tablet Portrait Optimization */
@media (min-width: 768px) and (max-width: 1024px) and (orientation: portrait) {
  .content {
    max-width: 100%;
    padding: 0 40px;
  }

  .problems-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .packages-grid {
    grid-template-columns: 1fr;
    max-width: 600px;
    margin: 0 auto;
  }

  .table-header,
  .table-row {
    font-size: 0.85rem;
  }
}

/* Tablet Landscape Optimization */
@media (min-width: 768px) and (max-width: 1366px) and (orientation: landscape) {
  section {
    padding: 80px 0;
  }

  .hero {
    min-height: 90vh;
  }
}

/* Mobile Adjustments */
@media (max-width: 767px) {
  .problems-grid {
    grid-template-columns: 1fr;
  }

  .table-header,
  .table-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    text-align: left;
  }

  .table-header div,
  .table-row div {
    padding: 0.5rem 0;
  }

  .packages-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## ✅ Чеклист финальной сборки

1. ✅ Скопируй **FloatingLines.jsx** из твоего документа
2. ✅ Скопируй **BlurText.jsx** из твоего документа  
3. ✅ Скопируй **App.jsx** отсюда (выше)
4. ✅ Скопируй **App.css** отсюда (выше)
5. ✅ Запусти `npm install`
6. ✅ Запусти `npm run dev`
7. ✅ Проверь в браузере
8. ✅ Деплой `npx vercel --prod`

Готово! 🚀
