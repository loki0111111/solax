const middleNav = document.getElementById('middle-nav')
const openNav = document.getElementById('open-nav')
const closeNav = document.getElementById('close-nav')


if (window.innerWidth <= 700 ){
    openNav.addEventListener('click', () => {
        middleNav.style.display = 'block'
        openNav.style.display = 'none'
        closeNav.style.display = 'block'
    })

    closeNav.addEventListener('click', () => {
        middleNav.style.display = 'none'
        openNav.style.display = 'block'
        closeNav.style.display = 'none'
    })
}

const dropdown  = document.querySelectorAll(".dropdown-cont-h")
const dropdownList = document.querySelectorAll(".dropdown-bg")


dropdown.forEach((drop, index) => {
    drop.addEventListener("click", () => {
        const dropdownLi = dropdownList[index]


        dropdownLi.style.display = 
            dropdownLi.style.display === "block" ? "none" : "block";
    })
})