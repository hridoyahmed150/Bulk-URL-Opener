#!/bin/bash

# Chrome Web Store Extension Packaging Script
# Run this script to create a ZIP file ready for Chrome Web Store submission

echo "🚀 Packaging Bulk URL Opener for Chrome Web Store..."

# Create a temporary directory for clean files
TEMP_DIR="bulk-url-opener-package"
rm -rf "$TEMP_DIR"
mkdir "$TEMP_DIR"

# Copy required files for Chrome Web Store
echo "📁 Copying extension files..."

# Core extension files (required)
cp manifest.json "$TEMP_DIR/"
cp popup.html "$TEMP_DIR/"
cp popup.js "$TEMP_DIR/"

# Icons (add if they exist)
if [ -f "icon-16.png" ]; then
    cp icon-16.png "$TEMP_DIR/"
    echo "✅ Added icon-16.png"
else
    echo "⚠️  Missing icon-16.png - create using create-icons.html"
fi

if [ -f "icon-48.png" ]; then
    cp icon-48.png "$TEMP_DIR/"
    echo "✅ Added icon-48.png"
else
    echo "⚠️  Missing icon-48.png - create using create-icons.html"
fi

if [ -f "icon-128.png" ]; then
    cp icon-128.png "$TEMP_DIR/"
    echo "✅ Added icon-128.png"
else
    echo "⚠️  Missing icon-128.png - create using create-icons.html"
fi

# Create the ZIP file
ZIP_NAME="bulk-url-opener-v1.0.zip"
echo "📦 Creating ZIP file: $ZIP_NAME"

cd "$TEMP_DIR"
zip -r "../$ZIP_NAME" .
cd ..

# Clean up
rm -rf "$TEMP_DIR"

# Show final status
if [ -f "$ZIP_NAME" ]; then
    echo "✅ Package created successfully!"
    echo "📁 File: $ZIP_NAME"
    echo "📊 Size: $(du -h "$ZIP_NAME" | cut -f1)"
    echo ""
    echo "🎯 Ready for Chrome Web Store submission!"
    echo ""
    echo "📋 Before submitting, make sure you have:"
    echo "   ✅ Created icons (use create-icons.html)"
    echo "   ✅ Taken screenshots (see screenshot-guide.md)"
    echo "   ✅ Privacy policy ready (privacy-policy.md)"
    echo "   ✅ Store description ready (store-listing.md)"
else
    echo "❌ Failed to create package"
fi