 let myImage = document.querySelector("img");

myImage.onclick = () => {
    let mySrc = myImage.getAttribute("src");
    if(mySrc === "images/HTML.png"){
        myImage.setAttribute("src", "images/HTML2.png");
    }else{
        myImage.setAttribute("src", "images/HTML.png");
    };
};    


//mensagem de boas0vindasd ao usuário
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName(){
    let myName = prompt("Por favor, digite seu nome: ");
    localStorage.setItem("name", myName);
    myHeading.textContent = `Seja bem-vindo à minha página, ${myName}!`;
}

if(!localStorage.getItem("name")){
    setUserName();
}else{
    let storedName = localStorage.getItem('name');
    myHeading.textContent = `Seja bem-vindo à minha página, ${storedName}`;
}

myButton.onclick = () => {
    setUserName();
}
