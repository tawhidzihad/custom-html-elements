/* class Tabs {
    constructor (selector) {
        this.container = document.querySelector(selector)
        if(!this.container){
            console.error("Tabs container not found")
            return
        }
        this.tabBtns = this.container.querySelectorAll(".tab")
        this.indicator = this.container.querySelector(".indicator")

        this.init()
    }

    render() {
        const tabs = this.tabsList
        const active = this.activeTab

        this.innerHTML =`
            <div class="tabs">
                <div class="indicator"></div>
                ${tabs.map(tab =>`
                    <button class="tab ${tab === active & "active"}">${tab}</button>
                `).join("")}
            </div>
        `
    }

    init() {
        const activeBtn = this.container.querySelector(".tab.active")
        if(activeBtn) { this.moveIndicator(activeBtn) }
        for (const btn of this.tabBtns) {
            btn.addEventListener("click", ()=> this.moveIndicator(btn))
        }
    }

    moveIndicator(btn) {
        this.indicator.style.width = `${btn.offsetWidth}px`
        this.indicator.style.transform = `translateX(${btn.offsetLeft}px)`
        for (const btn of this.tabBtns) {
            btn.classList.remove("active")
        }
        btn.classList.add("active")
    }
}
new Tabs(".tabs") */

class TabsElement extends HTMLElement {
   /*  কোন attribute পরিবর্তন হলে "নজর রাখো" */
    static get observedAttributes() {
        return ["tabs", "active"]
    }

    constructor() {
        /* HTMLElement-এর constructor কল করা বাধ্যতামূলক */
        super()
    }

    /* Element পেজে (DOM-এ) যুক্ত হওয়ার সাথে সাথে চলে */
    connectedCallback() {
        this.render()
        this.init()
    }

    /* Attribute বদলালে চলে (যেমন JS দিয়ে পরে active বদলালে) */
    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue === newValue) return

        if (this.isConnected) {
            this.render()
            this.init()
        }
    }

    get tabsList() {
        const attr = this.getAttribute("tabs") || ""
        return attr.split(" ")
    }

    get activeTab() {
        return this.getAttribute("active") || this.tabsList[0]
    }

    render() {
        const tabs = this.tabsList
        const active = this.activeTab

        this.innerHTML = `
            <div class="tabs">
                <div class="indicator"></div>
                ${tabs.map(tab => `
                    <button class="tab ${tab === active ? "active" : ""}">${tab}</button>
                `).join("")}
            </div>
        `
    }

    init() {
        this.container = this.querySelector(".tabs")
        this.tabBtns = this.container.querySelectorAll(".tab")
        this.indicator = this.container.querySelector(".indicator")

        const activeBtn = this.container.querySelector(".tab.active")
        if (activeBtn) {
            this.moveIndicator(activeBtn)
        }

        this.tabBtns.forEach((btn) => {
            btn.addEventListener("click", () => this.moveIndicator(btn))
        })
    }

    moveIndicator(btn) {
        this.indicator.style.width = `${btn.offsetWidth}px`
        this.indicator.style.transform = `translateX(${btn.offsetLeft}px)`

        this.tabBtns.forEach((b) => {
            b.classList.remove("active")
        })

        btn.classList.add("active")
    }
}

customElements.define("my-tabs", TabsElement)