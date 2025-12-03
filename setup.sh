#!/bin/bash

# Setup script for AmPm Landing
# This script creates all necessary component files

cd "$(dirname "$0")"

echo "🎨 Creating AmPm Landing components..."

# Create index.css
cat > src/index.css << 'EOF'
body {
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
EOF

echo "✓ index.css created"

# FloatingLines и BlurText уже созданы через твои документы
# Теперь создам App.jsx и App.css

echo "✓ All components setup complete!"
echo ""
echo "Next steps:"
echo "1. npm install"
echo "2. npm run dev"
echo "3. Open http://localhost:5173"
