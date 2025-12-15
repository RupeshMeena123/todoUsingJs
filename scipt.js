let btn = document.querySelector("button");
let input = document.querySelector("input");

btn.addEventListener("click", function(){
    let ul = document.querySelector("ul");
    let li = document.createElement("li");
    li.innerText = input.value;
    let dltbtn = document.createElement("button");
    dltbtn.innerText = "❌Remove";
    dltbtn.classList.add("remove");

    li.appendChild(dltbtn);
    ul.appendChild(li);
    input.value = "";

});


let removebtns = document.getElementsByClassName("remove");

function removeItem(event){
    if(event.target.classList.contains("remove"))
{
    event.target.parentElement.remove();
}};

let ul = document.querySelector("ul");
ul.addEventListener("click", removeItem);