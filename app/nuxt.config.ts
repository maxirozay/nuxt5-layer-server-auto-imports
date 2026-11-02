export default defineNuxtConfig({
  // the layer installed from npm (here a tarball): /api/hello fails
  // swap for '../layer', the same layer from a local folder: /api/hello works
  extends: [process.env.LOCAL_LAYER ? '../layer' : 'repro-layer'],
  compatibilityDate: '2025-07-15',
})
