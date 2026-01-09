const buttons = document.querySelectorAll('#button button');
const b1 = document.querySelector('#b1')
const b2 = document.querySelector('#b2')
const b3 = document.querySelector('#b3')
const input = document.querySelector('#search input')
const pop = document.querySelector('#popular');
buttons.forEach(e => {
  e.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active-btn'));

      // Add 'active-btn' to the clicked button
      e.classList.add('active-btn');

    });
}); 
b1.addEventListener('click',function(){
  pop.innerHTML= `<h4>Popular:</h4>
                    <a href="">branding</a>
                    <a href="">logo design</a>
                    <a href="">mobile app</a>
                    <a href="">illustration</a>
                    <a href="">animation</a>`
});
b2.addEventListener('click',function(){
  input.placeholder='What type of designer do you need?'
  pop.innerHTML= `<h4>Popular:</h4>
                    <a href="">app design</a>
                    <a href="">landing page</a>
                    <a href="">web design</a>
                    <a href="">dashboard</a>`
});
b3.addEventListener('click',function(){
  input.placeholder='What do you need designed?'
  pop.innerHTML= `<h4>Popular:</h4>
                    <a href="">branding</a>
                    <a href="">logo design</a>
                    <a href="">mobile app</a>
                    <a href="">illustration</a>
                    <a href="">animation</a>`

})

var arr =[
  'https://cdn.dribbble.com/uploads/63545/original/bc696c3bb1a79c75527d8b34d093df0b.mp4?1750255527',
  'https://cdn.dribbble.com/uploads/64272/original/ddb73928792680b665e4a811d5151051.mp4?1753184061',
  'https://cdn.dribbble.com/uploads/64265/original/f46b3b2232cc29f42eb772d80c2ba40f.mp4?1753183650',
  'https://cdn.dribbble.com/uploads/64274/original/eb2f6ef78068134d14efc9600609b3e9.mp4?1753184090',
  'https://cdn.dribbble.com/uploads/64266/original/ec94a59f06655ec78aede785401cb9b7.mp4?1753183682',
  'https://cdn.dribbble.com/uploads/64267/original/7e210cb606fd5a6a00d0855e75906c72.mp4?1753183692'
];
const vid = document.querySelector('#part2 video');
// arr.forEach((e,index)=>{
//   setTimeout(()=>{
//     vid.src = e;
//   },index * 2000)
// })
let index = 0;
// function changevid(){
//   vid.src= arr[index];
//   vid.classList.add('fade-out');
//   // vid.play();
//   index++;
//   if (index >= arr.length) {
//       index = 0;
//   }
//   setTimeout(changevid, 5000);
// }
// changevid();

function playNextVideo() {
    // Fade out
    vid.classList.add("fade-out");

    setTimeout(() => {
      // Change video after fade-out
      vid.src = arr[index];
      vid.play();
      // Fade in
      vid.classList.remove("fade-out");

      // Move to next video index
      index++;
      if (index >= arr.length) index = 0;

      // Schedule next video
      setTimeout(playNextVideo, 5000);
    }, 200); // match the CSS transition duration
  }
  playNextVideo()

  const darkmode = document.querySelector('#dark');
  const body = document.querySelector('body');
  darkmode.addEventListener('click',()=>{
    if(darkmode.innerHTML ==='<i class="ri-moon-fill"></i>'){
      darkmode.innerHTML ='<i class="ri-moon-line"></i>';
      body.classList.add('dark');
      
    }
    else{
      darkmode.innerHTML ='<i class="ri-moon-fill"></i>'
      body.classList.remove('dark');
    }
  })

const container = document.querySelector("#xyz");
const leftArrow = document.querySelector("#xyz .left");
const rightArrow = document.querySelector("#xyz .right");

function updateArrows() {
  // Check if we are at the start
  if (container.scrollLeft <= 0) {
    leftArrow.style.display = "none";
  } else {
    leftArrow.style.display = "initial";
  }

  // Check if we are at the end
  if (container.scrollLeft + container.clientWidth >= container.scrollWidth -1) {
    rightArrow.style.display = "none";
  } else {
    rightArrow.style.display = "block";
  }
}
updateArrows();

// Run when scrolling
container.addEventListener("scroll", updateArrows);

// Clicking arrows → scroll container
rightArrow.addEventListener("click", () => {
  container.scrollBy({ left: 150, behavior: "smooth" });
});

leftArrow.addEventListener("click", () => {
  container.scrollBy({ left: -150, behavior: "smooth" });
});
