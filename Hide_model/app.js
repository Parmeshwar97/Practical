const btn = document.getElementById('btn');
const box = document.getElementById('box');

btn?.addEventListener('click',()=>{
    console.log('clicked')
    box?.classList.toggle("visiblity");
});
