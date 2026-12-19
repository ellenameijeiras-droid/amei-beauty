15:02:52.631 Running build in Las Vegas, USA (West) – las1
15:02:52.632 Build machine configuration: 2 cores, 8 GB
15:02:52.684 Cloning github.com/ellenameijeiras-droid/amei-beauty (Branch: main, Commit: 40cfb60)
15:02:54.115 Cloning completed: 1.430s
15:02:54.448 Restored build cache from previous deployment (FYe4r8ZG3YppmwUeqr2XuvEBnSJx)
15:02:55.032 Running "vercel build"
15:02:55.039 Vercel CLI 69.4.0
15:02:55.318 Installing dependencies...
15:02:55.874 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
15:03:01.267 
15:03:01.268 up to date in 6s
15:03:01.268 
15:03:01.268 46 packages are looking for funding
15:03:01.268   run `npm fund` for details
15:03:01.269 npm warn install-scripts 5 packages have install scripts not yet covered by allowScripts:
15:03:01.269 npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
15:03:01.269 npm warn install-scripts   prisma@6.19.3 (preinstall: node scripts/preinstall-entry.js)
15:03:01.269 npm warn install-scripts   esbuild@0.21.5 (postinstall: node install.js)
15:03:01.269 npm warn install-scripts   @prisma/client@6.19.3 (postinstall: node scripts/postinstall.js)
15:03:01.270 npm warn install-scripts   @prisma/engines@6.19.3 (postinstall: node scripts/postinstall.js)
15:03:01.270 npm warn install-scripts
15:03:01.270 npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
15:03:01.299 Detected Next.js version: 15.5.29
15:03:01.305 Running "npm run build"
15:03:01.394 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
15:03:01.412 
15:03:01.413 > amei-beauty@1.0.5 build
15:03:01.413 > prisma generate && next build
15:03:01.413 
15:03:02.361 Prisma schema loaded from prisma/schema.prisma
15:03:02.749 
15:03:02.749 ✔ Generated Prisma Client (v6.19.3) to ./node_modules/@prisma/client in 194ms
15:03:02.749 
15:03:02.749 Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)
15:03:02.749 
15:03:02.750 Tip: Need your database queries to be 1000x faster? Accelerate offers you that and more: https://pris.ly/tip-2-accelerate
15:03:02.750 
15:03:03.978    ▲ Next.js 15.5.29
15:03:03.978 
15:03:04.013    Creating an optimized production build ...
15:03:06.334 Failed to compile.
15:03:06.334 
15:03:06.334 ./src/app/checkout/page.tsx
15:03:06.334 Error:   x Expected ';', '}' or <eof>
15:03:06.334    ,-[/vercel/build/src/app/checkout/page.tsx:1:1]
15:03:06.334  1 | 14:58:46.271 Running build in Washington, D.C., USA (East) – iad1
15:03:06.334    : ^|^
15:03:06.334    :  `-- This is the expression part of an expression statement
15:03:06.334  2 | 14:58:46.272 Build machine configuration: 2 cores, 8 GB
15:03:06.334  3 | 14:58:46.312 Cloning github.com/ellenameijeiras-droid/amei-beauty (Branch: main, Commit: 9b13b27)
15:03:06.334  4 | 14:58:47.194 Cloning completed: 882.000ms
15:03:06.334    `----
15:03:06.334 
15:03:06.335 Caused by:
15:03:06.336     Syntax Error
15:03:06.336 
15:03:06.336 Import trace for requested module:
15:03:06.336 ./src/app/checkout/page.tsx
15:03:06.336 
15:03:06.338 
15:03:06.338 > Build failed because of webpack errors
15:03:06.368 Error: [BUILD_UTILS_SPAWN_1] Command "npm run build" exited with 1
