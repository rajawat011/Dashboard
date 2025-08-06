const menu = document.getElementById('menu')
const arrow = document.getElementById('arrow')
const navBar = document.getElementById('nav-bar')

menu.addEventListener('click', ()=> {
    
    
    menu.classList.remove("show")
    menu.classList.add("no-show")
    
    arrow.classList.remove("no-show")
    arrow.classList.add("show")

    navBar.classList.add("nav-bar")


})

arrow.addEventListener('click', ()=> {
    
    
    arrow.classList.remove("show")
    arrow.classList.add("no-show")
    
    menu.classList.remove("no-show")
    menu.classList.add("show")

    navBar.classList.remove("nav-bar")
})