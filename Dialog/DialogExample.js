const dialog = new Dialog()

dialog.html = "testando"

dialog.removeClickOut(true)

window.addEventListener('keyup', e => {
    if (e.key == "q") { dialog.off() }
    if (e.key == "w") { dialog.on() }
})