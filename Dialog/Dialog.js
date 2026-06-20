class Dialog {
    constructor() {
        this.style = document.createElement('style')
        this.dialogOut = document.createElement('div')
        this.dialogIn = document.createElement('div')

        this.dialogOut.className = 'dialog-out'
        this.dialogIn.className = 'dialog-in'
        this.styleStr = `.dialog-out {width: 100vw;height: 100vh;position: fixed;top: 0px;left: 0px;background-color: #00000055;display: flex;justify-content: center;align-items: center; }.dialog-in { max-width: 90vw;max-height: 90vh;background-color: white;} /* on */.dialog-on{transition: 0.5s;opacity: 1;pointer-events: initial;}.dialog-on .dialog-in{transition: 0.5s;translate: 0 0px;}/* off */.dialog-off{transition: 0.5s;opacity: 0;pointer-events: none;}.dialog-off .dialog-in{transition: 0.5s;translate: 0 -50px;}`

        this.off()

        this.style.innerHTML = this.styleStr

        document.head.appendChild(this.style)
        this.dialogOut.appendChild(this.dialogIn)

        this.dialogOut.addEventListener('click', () => { this.off() })
        this.dialogIn.addEventListener('click', (e) => { e.stopPropagation() })

        window.addEventListener('keyup', e => { if (e.key == "Escape") this.off() })

        document.body.append(this.dialogOut)
    }

    on() {
        this.dialogOut.classList.add('dialog-on')
        this.dialogOut.classList.remove('dialog-off')
    }

    off() {
        this.dialogOut.classList.add('dialog-off')
        this.dialogOut.classList.remove('dialog-on')

        if(this.clickOut){ setTimeout(()=>{ this.dialogIn.innerHTML = '' }, 500) }
        
    }

    set html(content) {
        this.dialogIn.innerHTML = content
    }

    removeClickOut(bool){
        this.clickOut = bool
    }
}