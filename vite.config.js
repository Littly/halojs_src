import { defineConfig } from 'vite';
import glob from 'fast-glob';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  build: {
    lib: {
      entry: glob.sync('dev/*.js').reduce((acc, file) => {
          const name = path.basename(file, '.js');
          acc[name] = path.resolve(__dirname, file);
          return acc;
      }, {}),
      formats: ['es'],
      fileName: (format, entryName) => `${entryName}.js`
    },
    outDir: 'min',
    emptyOutDir: true
  }
});
