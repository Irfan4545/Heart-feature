let card=document.querySelector(".card");
let i=document.querySelector("i");

card.addEventListener("click" , function()
{
    i.style.transform="translate(-50% ,-50%) scale(1)";
    i.style.opacity=0.8;
    i.style.color="red";


    setTimeout(function (){
    i.style.opacity=0;
    },1000);

    setTimeout( function(){
    i.style.transform="trasnlate(-50%,-50%) scale(0)";
    },3000);

});

