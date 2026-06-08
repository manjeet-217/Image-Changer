let img = document.querySelector('img');
let h2 = document.querySelector('h2')
let prevSrc = img.src
let prevText = h2.innerText

img.addEventListener('mouseover',()=>{
    img.src = 'newyork.jpg'
    h2.innerText = 'New York'
    img.style.border = '2px solid yellow'
})
img.addEventListener('mouseleave',()=>{
    img.src = prevSrc
    h2.innerText = prevText
    img.style.border = '2px solid blue'

})


// let container = document.querySelector('.image-container');
// let img = container.querySelector('img');
// let h2 = container.querySelector('h2');

// container.addEventListener('mouseenter', () => {
//     img.src = 'newyork.jpg';
//     h2.innerText = 'New York';
// });

// container.addEventListener('mouseleave', () => {
//     img.src = 'london.jpg';
//     h2.innerText = 'London';
// });

// This is for when i hover on text also then it changes 