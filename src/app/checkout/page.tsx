15:04:18.936 Running build in Washington, D.C., USA (East) – iad1
15:04:18.937 Build machine configuration: 2 cores, 8 GB
15:04:18.985 Cloning github.com/ellenameijeiras-droid/amei-beauty (Branch: main, Commit: 83a16b7)
15:04:19.730 Cloning completed: 744.000ms
15:04:20.042 Restored build cache from previous deployment (ErtZpMQNhjRex6ei7jfdv2AE7LxD)
15:04:20.744 Running "vercel build"
15:04:20.755 Vercel CLI 69.4.0
15:04:21.076 Installing dependencies...
15:04:21.537 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
15:04:26.594 
15:04:26.594 up to date in 5s
15:04:26.595 
15:04:26.595 46 packages are looking for funding
15:04:26.595   run `npm fund` for details
15:04:26.596 npm warn install-scripts 5 packages have install scripts not yet covered by allowScripts:
15:04:26.596 npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
15:04:26.597 npm warn install-scripts   prisma@6.19.3 (preinstall: node scripts/preinstall-entry.js)
15:04:26.597 npm warn install-scripts   esbuild@0.21.5 (postinstall: node install.js)
15:04:26.597 npm warn install-scripts   @prisma/client@6.19.3 (postinstall: node scripts/postinstall.js)
15:04:26.598 npm warn install-scripts   @prisma/engines@6.19.3 (postinstall: node scripts/postinstall.js)
15:04:26.598 npm warn install-scripts
15:04:26.598 npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
15:04:26.628 Detected Next.js version: 15.5.29
15:04:26.635 Running "npm run build"
15:04:26.743 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
15:04:26.760 
15:04:26.760 > amei-beauty@1.0.5 build
15:04:26.760 > prisma generate && next build
15:04:26.760 
15:04:28.093 Prisma schema loaded from prisma/schema.prisma
15:04:28.715 
15:04:28.716 ✔ Generated Prisma Client (v6.19.3) to ./node_modules/@prisma/client in 305ms
15:04:28.722 
15:04:28.726 Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)
15:04:28.726 
15:04:28.726 Tip: Interested in query caching in just a few lines of code? Try Accelerate today! https://pris.ly/tip-3-accelerate
15:04:28.726 
15:04:30.038    ▲ Next.js 15.5.29
15:04:30.039 
15:04:30.079    Creating an optimized production build ...
15:04:32.670 Failed to compile.
15:04:32.672 
15:04:32.672 ./src/app/checkout/page.tsx
15:04:32.672 Error:   x Expected ';', '}' or <eof>
15:04:32.672    ,-[/vercel/build/src/app/checkout/page.tsx:1:1]
15:04:32.672  1 | 15:02:52.631 Running build in Las Vegas, USA (West) – las1
15:04:32.672    : ^|^
15:04:32.672    :  `-- This is the expression part of an expression statement
15:04:32.672  2 | 15:02:52.632 Build machine configuration: 2 cores, 8 GB
15:04:32.672  3 | 15:02:52.684 Cloning github.com/ellenameijeiras-droid/amei-beauty (Branch: main, Commit: 40cfb60)
15:04:32.672  4 | 15:02:54.115 Cloning completed: 1.430s
15:04:32.673    `----
15:04:32.673 
15:04:32.673 Caused by:
15:04:32.673     Syntax Error
15:04:32.673 
15:04:32.673 Import trace for requested module:
15:04:32.673 ./src/app/checkout/page.tsx
15:04:32.673 
15:04:32.678 
15:04:32.679 > Build failed because of webpack errors
15:04:32.717 Error: [BUILD_UTILS_SPAWN_1] Command "npm run build" exited with 1
