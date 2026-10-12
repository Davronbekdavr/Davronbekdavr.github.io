const modal=document.getElementById('diplomaModal'),openBtn=document.getElementById('openDiploma'),closeBtn=document.getElementById('closeDiploma');
function openDiploma(){modal.classList.add('open');document.body.style.overflow='hidden';closeBtn.focus()}
function closeDiploma(){modal.classList.remove('open');document.body.style.overflow='';openBtn.focus()}
openBtn.addEventListener('click',openDiploma);
openBtn.addEventListener('mouseenter',openDiploma);
openBtn.addEventListener('mouseleave',()=>{if(!modal.matches(':hover') && !openBtn.matches(':focus')) closeDiploma()});
closeBtn.addEventListener('click',closeDiploma);
modal.addEventListener('click',e=>{if(e.target===modal)closeDiploma()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeDiploma()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
