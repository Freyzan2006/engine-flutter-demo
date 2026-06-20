

dev:
	bun build ./embedder/rasterizer.ts --outfile=./embedder/rasterizer.js
	bun run index.ts
