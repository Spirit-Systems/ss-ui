// Plain Node consumer: no window/document available.
if (typeof window !== 'undefined') throw new Error('window defined')
const mod = await import('./dist/SpikeButton.js')
const { createSSRApp } = await import('vue')
const { renderToString } = await import('vue/server-renderer')
const html = await renderToString(createSSRApp(mod.default, { label: 'Hi' }))
console.log('import ok; SSR html:', html)
