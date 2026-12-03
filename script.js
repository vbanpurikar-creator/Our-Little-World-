// Password gate. This is a front-end gate, not server-side access control.
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('sitePassword');
const passwordError = document.getElementById('passwordError');
const siteContent = document.getElementById('siteContent');
passwordForm.addEventListener('submit', event => {
  event.preventDefault();
  if (passwordInput.value === '25NOV2024') {
    document.body.classList.add('unlocked');
    siteContent.removeAttribute('inert');
    siteContent.setAttribute('aria-hidden', 'false');
    passwordError.textContent = '';
  } else {
    passwordError.textContent = 'That password is not correct. Please try again.';
    passwordInput.value = '';
    passwordInput.focus();
  }
});

// Mobile navigation and keyboard dismissal.
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
// Expand letters without changing their original wording.
function toggleLetter(button){const open=button.closest('.open-card').classList.toggle('expanded');button.setAttribute('aria-expanded',String(open));}
// Replay the hug animation without introducing new copy.
let hugTimeout;
function sendHug(){const scene=document.querySelector('.penguin-scene');scene.classList.add('hugging');clearTimeout(hugTimeout);hugTimeout=setTimeout(()=>scene.classList.remove('hugging'),1800);}
// Countdown to the next November 25 in the visitor's local time.
function updateCountdown(){const now=new Date();let target=new Date(now.getFullYear(),10,25);if(now>=target)target=new Date(now.getFullYear()+1,10,25);let s=Math.max(0,Math.floor((target-now)/1000));for(const [id,value] of [['days',Math.floor(s/86400)],['hours',Math.floor(s/3600)%24],['minutes',Math.floor(s/60)%60],['seconds',s%60]])document.getElementById(id).textContent=String(value).padStart(2,'0');}
updateCountdown();setInterval(updateCountdown,1000);
