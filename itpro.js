//-------------------------------------------------text-go


const text = "Изучите ИИ для улучшения"

const speed = 100

const el = document.getElementById("typing")

let i = 0

function typeText() {
    if (i < text.length) {
        el.textContent += text.charAt(i)

        i++

        setTimeout(typeText, speed)
    } else {
        setTimeout(() => {
            el.textContent = ""
            i = 0
            typeText()

        }, 1000)
    }
}

typeText()

//-------------------------------------------------search

const searchInput = document.getElementById('search')

const cards  = document.querySelectorAll('.card')

searchInput.addEventListener('input', function () {
    const value = searchInput.value.toLowerCase()

    cards.forEach(function (card) {
        const text = card.textContent.toLowerCase()

        if (text.includes(value)) {
            card.style.display = 'block'
        }else{
            card.style.display = 'none'
        }
    })
})



