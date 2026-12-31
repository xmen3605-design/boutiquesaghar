import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

console.log('🚀 Starting WordPress single-file build process...');

try {
  // 1. Run standard Vite build
  console.log('📦 Running standard Vite build...');
  execSync('npm run build', { stdio: 'inherit' });

  // 2. Define paths
  const distDir = path.join(process.cwd(), 'dist');
  const assetsDir = path.join(distDir, 'assets');
  const htmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(htmlPath)) {
    throw new Error('Vite build did not produce index.html in dist/');
  }

  let htmlContent = fs.readFileSync(htmlPath, 'utf8');

  // 3. Find CSS & JS files in assets
  const files = fs.readdirSync(assetsDir);
  const cssFile = files.find(f => f.endsWith('.css'));
  const jsFile = files.find(f => f.endsWith('.js'));

  if (!cssFile || !jsFile) {
    throw new Error('Could not find CSS or JS bundle in dist/assets');
  }

  console.log(`🔍 Found bundles:\n   CSS: ${cssFile}\n   JS:  ${jsFile}`);

  // 4. Read contents
  const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
  const jsContent = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');

  // 5. Replace stylesheet tag with inlined style
  // Regex to match <link rel="stylesheet" ... href="/assets/index-...">
  const cssRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="\/assets\/[^"]*"[^>]*>/gi;
  htmlContent = htmlContent.replace(cssRegex, `<style>\n${cssContent}\n</style>`);

  // 6. Replace script tag with inlined script
  // Regex to match <script type="module" ... src="/assets/index-...">
  const jsRegex = /<script\s+[^>]*type="module"[^>]*src="\/assets\/[^"]*"[^>]*><\/script>/gi;
  htmlContent = htmlContent.replace(jsRegex, `<script type="module">\n${jsContent}\n</script>`);

  // 7. Save the bundled HTML file to root
  const outputPath = path.join(process.cwd(), 'saghar_wordpress_bundle.html');
  fs.writeFileSync(outputPath, htmlContent, 'utf8');

  console.log('✅ Success! WordPress single-file bundle has been generated.');
  console.log(`📁 File saved to: ${outputPath}`);
  console.log(`📊 Size of bundle: ${(fs.statSync(outputPath).size / 1024).toFixed(2)} KB`);

} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}
