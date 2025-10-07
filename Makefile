all: build

# Generate PNG icons from SVG source
icons:
	@echo "Generating PNG icons from SVG..."
	@command -v convert >/dev/null 2>&1 || { echo "Error: ImageMagick not installed. Run: sudo apt install imagemagick"; exit 1; }
	cd icons && convert -background none icon.svg -resize 16x16 icon16.png
	cd icons && convert -background none icon.svg -resize 48x48 icon48.png
	cd icons && convert -background none icon.svg -resize 128x128 icon128.png
	cp icons/*.png public/icons/
	@echo "Done! Icons generated with transparency"

build: icons
	npm run build

# Package extension into .crx file
crx: build
	@echo "Packaging extension into .crx file..."
	@if [ ! -f stereo-check.pem ]; then \
		echo "Error: stereo-check.pem not found!"; \
		echo "First time? Use Chrome's Pack Extension feature at chrome://extensions/"; \
		echo "Or create a key with: chromium --pack-extension=./dist"; \
		exit 1; \
	fi
	chromium --pack-extension=./dist --pack-extension-key=./stereo-check.pem
	@echo "Done! Check for dist.crx file"

# Create a .zip file for Chrome Web Store upload
zip: build
	@echo "Creating ZIP file for Chrome Web Store..."
	cd dist && zip -r ../stereo-check.zip .
	@echo "Done! Upload stereo-check.zip to Chrome Web Store"

clean:
	rm -rf dist
	rm -f stereo-check.zip
	rm -f dist.crx

.PHONY: all build icons crx zip clean