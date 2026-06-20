// add script
let dialog;
fetch('https://hatatori.github.io/utilities/Dialog/Dialog.js')
.then(e => e.text())
.then(e => {
  const script = document.createElement('script')
  script.innerHTML = e
  document.head.appendChild(script)
  dialog = new Dialog()
})
