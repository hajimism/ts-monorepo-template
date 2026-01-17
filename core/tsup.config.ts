import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    user: 'src/schemas/user.ts',
    'model/common': 'src/model/common/index.ts',
    'model/article': 'src/model/article/index.ts',
  },
  format: ['esm'],
  dts: {
    compilerOptions: {
      composite: false,
    },
  },
  clean: true,
})
