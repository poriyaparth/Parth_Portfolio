// Apply the saved preference before the first paint, including on slow connections.
(() => {
  let theme
  try {
    theme = localStorage.getItem('portfolio-theme')
  } catch {
    // Private browsers may disable storage.
  }
  if (theme !== 'dark' && theme !== 'light') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'dark' ? '#101010' : '#ffffff'
})()
