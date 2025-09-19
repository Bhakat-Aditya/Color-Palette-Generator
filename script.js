const clrbox = document.querySelectorAll(".clr")
const hexval = document.querySelectorAll(".hex")
const copyBtns = document.querySelectorAll(".fa-copy")
const btn = document.querySelector(".generate-btn")
const autoBtn = document.querySelector(".auto-btn")
const footerColor = document.getElementById("foot")

let autoInterval = null

btn.addEventListener("click", generateclr)
autoBtn.addEventListener("click", toggleAuto)

setInterval(() => {
    let r = Math.floor(Math.random() * 255)
    let g = Math.floor(Math.random() * 255)
    let b = Math.floor(Math.random() * 255)
    footerColor.style.color = `rgb(${r},${g},${b})`
}, 200)


generateclr()

function generateclr() {
    const colors = []
    for (let i = 0; i < clrbox.length; i++) {
        colors.push(generateRandomColor())
    }
    updatepalettedisplay(colors)
}

function generateRandomColor() {
    let color = "#"
    let code = "0123456789ABCDEF"
    for (let i = 0; i < 6; i++) {
        color += code[Math.floor(Math.random() * 16)]
    }
    return color
}

function updatepalettedisplay(colors) {
    colors.forEach((color, i) => {
        clrbox[i].style.backgroundColor = color
        hexval[i].textContent = color
    })
    addCopyListeners()
}

function addCopyListeners() {
    clrbox.forEach((box, i) => {
        box.onclick = () => copyColor(i)
    })
    copyBtns.forEach((btn, i) => {
        btn.onclick = () => copyColor(i, btn)
    })
}

function copyColor(i, btn) {
    const color = hexval[i].textContent
    navigator.clipboard.writeText(color).then(() => {
        if (btn) {
            btn.classList.replace("fa-copy", "fa-check")
            setTimeout(() => {
                btn.classList.replace("fa-check", "fa-copy")
            }, 1000)
        } else {
            hexval[i].textContent = "✔ Copied!"
            setTimeout(() => {
                hexval[i].textContent = color
            }, 1000)
        }
    })
}

function toggleAuto() {
    if (autoInterval) {
        clearInterval(autoInterval)
        autoInterval = null
        autoBtn.innerHTML = '<i class="fa-solid fa-play"></i> Auto Generate'
    } else {
        generateclr()
        autoInterval = setInterval(generateclr, 2000)
        autoBtn.innerHTML = '<i class="fa-solid fa-stop"></i> Stop Auto'
    }
}
