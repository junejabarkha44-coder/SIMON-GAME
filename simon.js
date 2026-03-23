// let gameSeq= [];
// let userSeq= [];
// let started= false;
// let level=0;
// document.addEventListener("keypress",function(){
//     if(started==false)
//     console.log("game is started");
//     started=true;
// });
// let btn=document.querySelector("button");
// console.dir(btn);
// function sayHello()
// {
//     console.log("button was clicled");
// }
// btn.onclick=sayHello;
// // {
// //     alert("button was clicked");
// // } 
// let btns=document.querySelectorAll("button");
// for(btn of btns)
// {
//     btn.addEventListener("dblclick",function()
// {
//     console.log("console was callled");
// });
//     // btn.addEventListener("click",sayName);
//     // btn.onmouseenter=function()
//     // {
//     //     console.log("you roam near the button");
//     // }
// };
// function sayHello()
//  {
//      alert("button was clicled");
//  }
//  function sayName()
//  {
//     alert("again page is clicked");
//  }
// let btn=document.querySelector("button");
// btn.addEventListener("click",function(){
//     let h1=document.querySelector("h1");
//     let randomColor=getRandomColor();
//     h1.innerText= randomColor;
//     let div=document.querySelector("div");
//     div.style.backgroundColor=randomColor;
//     console.log("color updated");
// });
//  function getRandomColor()
// {
//     let red=Math.floor(Math.random()*255);
//     let green=Math.floor(Math.random()*255);
//     let blue=Math.floor(Math.random()*255);

//     let color=`rgb(${red},${green},${blue})`;
//     return color;
// }

// let p=document.querySelector("p");

// p.addEventListener("click",function(){
//     console.log("name of barkha was clicked ");
// });
// let box=document.querySelector(".box1");
// box.addEventListener("mouseenter",function()
// {
//     console.log("mouse is roaming around the box");
// })
// let p =document.querySelector("p");
// let btn=document.querySelector("button");
// let h1=document.querySelector("h1");
// function changeColor()
// {
//     console.log("color was changed");
//     this.style.backgroundColor="blue"
// }
// p.addEventListener("click",changeColor);
// btn.addEventListener("click",changeColor);
// h1.addEventListener("click",changeColor);--

//keyboard events
// let btn=document.querySelector("button");
// let inp=document.querySelector("input");
// inp.addEventListener("keydown",function(event)
// {
//     console.log(event);
//     console.log("key was pressed");
// });
    // console.log("Code=" ,event.code);
//     if(event.code=="keyU"){
//         console.log("chracter moves upward");
//     }
//     else if(event.code=="keyD")
//     {
//         console.log("chracter moves downwward");
//     }else if (event.code=="keyR")
//     {
//         console.log("arrow moves rightward");
//     }
//     else if(event.code=="keyL"){
//         console.log("arrow moves leftward");
//     }
// });

// //form events 
// let form=document.querySelector("form");
// form.addEventListener("submit",function(){
//     event.preventDefault();
//     alert("form was submitted");
// });

// //extracting from data
// let form=document.querySelector("form");
// form.addEventListener("submit",function(){
//     event.preventDefault();
//     let user=this.elements[0];
//     let pass=this.elements[1];
//     console.log(user.value);
//     console.log(pass.value);
//     alert(`HI ${user.value},your password is ${pass.value}`);
// });

//chaneg events
// let user=document.querySelector("#user");
// user.addEventListener("change",function()
// {
//     console.log("value updated");
//     console.log("the value change to ",this.value);
// });
// pass.addEventListener("input",function(){
//     console.log("input changed");
//     console.log("the value changes to",this.value);
// })

//text editor
// let box=document.querySelector("#box");
// box.addEventListener("scroll",function()
// {
//     // console.log(event);
// console.log("you scrolled",box.scrollTop);
// //     console.log(this.value);
// //     let p=document.querySelector("p");
// //     p.innerText=this.value;
//  });
//events
// let box = document.querySelector("#box");

//     box.addEventListener("scroll", function() {
//       console.log("You scrolled! Current scrollTop:", box.scrollTop);
//     });

//practice questions
// let btn=document.querySelector("button");
// btn.addEventListener("click",function()
// {
//   let randomColor=changeColor();
//   btn.style.backgroundColor=randomColor;
//   console.log("color  or change is updated");
// });
// function changeColor()
// {
//   let green=Math.floor(Math.random()*255);
//   // let red=Math.floor(Math.random()*255);
//   // let blue=Math.floor(Math.random()*255);
//   let color=`rgb(0,${green},0)`;
//   return color;
//}

//practice question
let inp=document.querySelector("#user");
inp.addEventListener("input",function(event)
{
  console.log(event);
  let value=this.value;
  if(/^[A-Za-z]+$/.test(value)){
  console.log(this.value);
  console.log("change was updated");
  let h1=document.querySelector("h1");
  h1.innerText=this.value;
  }
  else 
    console.log("no change");
})

//s1 key press on document then game starts
//btn falsh+level increase 
