# Portfolio JavaScript
The public `portfolio/` files are deployed as checked in. The optional Three.js scene is a separate, same-origin bundle. Keep the revision in `portfolio/index.html` and the scene URL current when publishing changes.

Install the pinned tools in a disposable directory outside the checkout (do not commit or deploy node_modules). Point BUILD at that directory:
 
```sh
npm install --prefix "$BUILD" --save-exact esbuild@0.28.2 react@18.3.1 react-dom@18.3.1 lucide-react@0.468.0 three@0.187.0
export NODE_PATH="$BUILD/node_modules"
"$BUILD/node_modules/.bin/esbuild" .github/scripts/portfolio-entry.jsx --bundle --minify --define:process.env.NODE_ENV='"production"' '--external:./hero-scene.js?v=*' --outfile=portfolio/app.js
"$BUILD/node_modules/.bin/esbuild" .github/scripts/portfolio-scene.js --minify --bundle --format=esm --outfile=portfolio/hero-scene.js
cp "$BUILD/node_modules/three/LICENSE" portfolio/three-LICENSE.txt
```

For motion CSS changes, replace the last, clearly marked portfolio motion block in `portfolio/app.css` with the contents of `.github/scripts/portfolio-motion.css`. The rest of the stylesheet holds the existing Tailwind output and layout rules.

Before deploying, serve the static directory and test Home, Projects and Contact with desktop and phone layouts, reduced motion, and WebGL unavailable. Check that Projects and Contact don't fetch the scene, that navigation remains immediate, and that no canvas is left mounted on other routes.
