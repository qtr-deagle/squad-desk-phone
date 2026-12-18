// Landing page helpers.
// 1. On a phone, the main button becomes "Open phone remote" (the PC app is Windows-only).
// 2. Ask GitHub for the newest release, so the Download button points straight at
//    the installer and the small line under it shows the real version and size.
//    If GitHub can't be reached, the button still works: it opens the releases page.

const REPO = 'qtr-deagle/squad-desk-phone'

if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) document.body.classList.add('on-phone')

fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
  .then((r) => (r.ok ? r.json() : null))
  .then((rel) => {
    const exe = rel?.assets?.find((a) => a.name.endsWith('.exe'))
    if (!exe) return
    document.getElementById('download').href = exe.browser_download_url
    const mb = Math.round(exe.size / 1024 / 1024)
    document.getElementById('meta').textContent = `${rel.tag_name} · ${mb} MB · Windows 10 / 11 · free, no ads`
  })
  .catch(() => {})
