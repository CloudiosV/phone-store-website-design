//slideshow

var i = 0;
var images = [];
var time = 3000;

images[0] = 'phone slide show 1.png';
images[1] = 'phone slide show 2.png';
images[2] = 'phone slide show 3.png';
images[3] = 'phone slide show 4.png';

function changeImg(){
    document.slide.src = images[i];

    if(i < images.length - 1){
        i++;
    } else {
        i = 0;
    }

    setTimeout("changeImg()", time);

}

window.onload = changeImg;

//pop up box

function Email(){
    const alert = document.getElementById("alert1");
    alert.style.display="block"

    const blur = document.getElementById("container1");
    blur.classList.toggle("active");
}

function closeAlert(){
    const closealert = document.getElementById("alert1");
    closealert.style.display="none"

    const blur = document.getElementById("container1");
    blur.classList.toggle("active");
}

var input = document.getElementById("input");
input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
      document.getElementById("button").click(); 
    }
});   

//Login

function login(){
    const openform = document.getElementById("container-login");
    openform.style.display="block";

    const blur = document.getElementById("container1");
    blur.classList.toggle("active");
}

function closeLogin(){
    const closeform = document.getElementById("container-login");
    closeform.style.display="none"

    const blur = document.getElementById("container1");
    blur.classList.toggle("active");
}

document.getElementById('form').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === "Cloudio" && password === "123") {

        const name = document.getElementById('name');
        name.style.display="none"

        const profile = document.getElementById('profile');
        profile.style.display="block"
        profile.style.marginBottom="10px"

        alert('selamat datang');

        const closeform = document.getElementById("container-login");
        closeform.style.display="none"

        const blur = document.getElementById("container1");
        blur.classList.toggle("active");

    } else {
        alert('Username atau Password Salah!');
    }
})

function profile(){
    const form = document.getElementById('container-logout');
    form.classList.toggle("actives");
}

function logout(){
    const profile = document.getElementById('profile');
    profile.style.display="none"

    const name = document.getElementById('name');
    name.style.display="block"

    const form = document.getElementById('container-logout');
    form.style.display="none"
}


