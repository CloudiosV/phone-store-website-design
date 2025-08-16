function callAlert(){
    const alert = document.getElementById("alert1")
    alert.style.display="block"

    const blur = document.getElementById("container1")
    blur.classList.toggle("active")
}

function closeAlert(){
    const closealert = document.getElementById("alert1")
    closealert.style.display="none"

    const blur = document.getElementById("container1")
    blur.classList.toggle("active")
}