#!/bin/bash

echo "📦 Packaging eCFR Analyzer for submission..."

# Create dist directory
mkdir -p dist

# Copy source code
echo "📁 Copying source files..."
cp -r backend dist/
cp -r frontend dist/
cp -r docs dist/
cp docker-compose.yml dist/
cp start.sh dist/
cp README.md dist/

# Remove unnecessary files
echo "🧹 Cleaning up unnecessary files..."
find dist -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true
find dist -name "__pycache__" -type d -exec rm -rf {} + 2>/dev/null || true
find dist -name "*.pyc" -delete 2>/dev/null || true
find dist -name ".git" -type d -exec rm -rf {} + 2>/dev/null || true
find dist -name ".DS_Store" -delete 2>/dev/null || true

# Create zip file
echo "🗜️ Creating zip archive..."
cd dist
zip -r ../usds-ecfr-analyzer.zip . -x "*.git*" "node_modules/*" "__pycache__/*"
cd ..

echo "✅ Package created: usds-ecfr-analyzer.zip"
echo "📊 Package size: $(du -h usds-ecfr-analyzer.zip | cut -f1)"
echo ""
echo "📋 Contents:"
echo "   - Backend (FastAPI + Python)"
echo "   - Frontend (React + TypeScript + Tailwind)"
echo "   - Docker configuration"
echo "   - Documentation"
echo "   - Sample data"
echo "   - Startup scripts"
echo ""
echo "🚀 To run:"
echo "   1. Extract the zip file"
echo "   2. Run: ./start.sh"
echo "   3. Visit: http://localhost:3000"
