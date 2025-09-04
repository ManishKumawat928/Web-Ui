const ourItemDiv = document.getElementsByClassName("item")
const openIcons = document.getElementsByClassName("iconOpen")
const closeIcon = document.getElementsByClassName("iconClose")

// console.log(ourItemDiv)

for(let i=0; i<ourItemDiv.length; i++){
    closeIcon[i].style.display = "none"
    ourItemDiv[i].addEventListener('click',()=>{
       const result= ourItemDiv[i].classList.toggle("active")
       if (result) {
        closeIcon[i].style.display = "block"
        openIcons[i].style.display = "none"
       }
       else{
        closeIcon[i].style.display = "none"
        openIcons[i].style.display = "block"
       }
    });
}
