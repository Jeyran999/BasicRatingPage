let rating = document.querySelectorAll(".rating")
let btn = document.querySelector(".btn")
let selected = null
let infoMessage = document.querySelector(".info")

rating.forEach(digit => {
    digit.addEventListener("click", ()=>{
        if(digit.classList.contains("active")){
            digit.classList.remove("active")
            selected = null;
        }
        else{
            rating.forEach(c => c.classList.remove("active"))
            digit.classList.add("active")
            selected = digit
            let id = selected.getAttribute("id")
            infoMessage.innerHTML = `
                  <div class="info"><p class="info">You selected ${id} out of 5</p></div>

            `
        }
    })
})


let page1 = document.querySelector(".box")
let page2 = document.querySelector(".box-2")

btn.addEventListener("click", () =>{
    page1.style.display = "none"
    page2.style.display = "flex"
})



