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
