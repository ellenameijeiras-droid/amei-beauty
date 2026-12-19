14:58:46.271 Running build in Washington, D.C., USA (East) – iad1
14:58:46.272 Build machine configuration: 2 cores, 8 GB
14:58:46.312 Cloning github.com/ellenameijeiras-droid/amei-beauty (Branch: main, Commit: 9b13b27)
14:58:47.194 Cloning completed: 882.000ms
14:58:47.277 Restored build cache from previous deployment (ErtZpMQNhjRex6ei7jfdv2AE7LxD)
14:58:48.036 Running "vercel build"
14:58:48.046 Vercel CLI 69.4.0
14:58:48.420 Installing dependencies...
14:58:49.027 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
14:58:53.840 
14:58:53.840 up to date in 5s
14:58:53.841 
14:58:53.841 46 packages are looking for funding
14:58:53.841   run `npm fund` for details
14:58:53.842 npm warn install-scripts 5 packages have install scripts not yet covered by allowScripts:
14:58:53.842 npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
14:58:53.842 npm warn install-scripts   prisma@6.19.3 (preinstall: node scripts/preinstall-entry.js)
14:58:53.842 npm warn install-scripts   esbuild@0.21.5 (postinstall: node install.js)
14:58:53.842 npm warn install-scripts   @prisma/client@6.19.3 (postinstall: node scripts/postinstall.js)
14:58:53.843 npm warn install-scripts   @prisma/engines@6.19.3 (postinstall: node scripts/postinstall.js)
14:58:53.843 npm warn install-scripts
14:58:53.843 npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
14:58:53.881 Detected Next.js version: 15.5.29
14:58:53.888 Running "npm run build"
14:58:53.996 npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
14:58:54.012 
14:58:54.012 > amei-beauty@1.0.5 build
14:58:54.012 > prisma generate && next build
14:58:54.012 
14:58:55.185 Prisma schema loaded from prisma/schema.prisma
14:58:55.653 
14:58:55.654 ✔ Generated Prisma Client (v6.19.3) to ./node_modules/@prisma/client in 293ms
14:58:55.654 
14:58:55.654 Start by importing your Prisma Client (See: https://pris.ly/d/importing-client)
14:58:55.654 
14:58:55.654 Tip: Need your database queries to be 1000x faster? Accelerate offers you that and more: https://pris.ly/tip-2-accelerate
14:58:55.654 
14:58:57.012    ▲ Next.js 15.5.29
14:58:57.012 
14:58:57.043    Creating an optimized production build ...
14:58:59.383 Failed to compile.
14:58:59.383 
14:58:59.383 ./src/app/checkout/page.tsx
14:58:59.383 Error:   x Unterminated string constant
14:58:59.383      ,-[/vercel/build/src/app/checkout/page.tsx:683:1]
14:58:59.383  680 |                                 imageUrl: product.imageUrl,
14:58:59.383  681 |                               })
14:58:59.383  682 |                             }
14:58:59.383  683 |                             className="shrink-0 inline-flex items-center gap-1 bg-rose-soft hover:bg-sage text-graphite hover:text-white text-[11px] font-bold
14:58:59.383      :                                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
14:58:59.384      `----
14:58:59.384   x Unexpected eof
14:58:59.384      ,-[/vercel/build/src/app/checkout/page.tsx:683:160]
14:58:59.384  681 |                               })
14:58:59.384  682 |                             }
14:58:59.384  683 |                             className="shrink-0 inline-flex items-center gap-1 bg-rose-soft hover:bg-sage text-graphite hover:text-white text-[11px] font-bold
14:58:59.384      `----
14:58:59.384 
14:58:59.384 Caused by:
14:58:59.384     Syntax Error
14:58:59.384 
14:58:59.384 Import trace for requested module:
14:58:59.384 ./src/app/checkout/page.tsx
14:58:59.384 
14:58:59.393 
14:58:59.395 > Build failed because of webpack errors
14:58:59.423 Error: [BUILD_UTILS_SPAWN_1] Command "npm run build" exited with 1
