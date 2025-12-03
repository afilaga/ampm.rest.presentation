#!/usr/bin/env python3
import os

# Создаём все недостающие файлы

# src/index.css
os.makedirs('src', exist_ok=True)
with open('src/index.css', 'w', encoding='utf-8') as f:
    f.write('''body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}
''')

print("✓ All files created successfully!")
print("\nNext steps:")
print("1. npm install")
print("2. npm run dev")
print("3. Deploy: npx vercel")
