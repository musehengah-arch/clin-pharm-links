
// Mobile nav
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.setAttribute('aria-expanded', 'false');
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.addEventListener('click', event => {
    if (event.target.closest('a')) {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

const notice = document.createElement('aside');
notice.className = 'prototype-notice';
notice.setAttribute('role', 'status');
notice.textContent = 'Prototype website: listings, photos, products, prices, and offers are illustrative examples only. This site does not process bookings, payments, or form submissions.';
document.querySelector('header')?.insertAdjacentElement('afterend', notice);

// Toast helper
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3200);
}

// Static prototype forms do not send or store submissions.
document.querySelectorAll('form[data-demo]').forEach(f=>{
  f.addEventListener('submit', e=>{
    e.preventDefault();
    toast('This is a demo form. Nothing was sent or saved; please contact us directly.');
    f.reset();
  });
});

// ===== Customer Support Chat Widget =====
const chatFab = document.getElementById('chatFab');
const chatBox = document.getElementById('chatBox');
window.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (navLinks?.classList.contains('open')) {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.focus();
  }
  if (chatBox?.classList.contains('open')) {
    chatBox.classList.remove('open');
    chatFab.setAttribute('aria-expanded', 'false');
    chatFab.focus();
  }
});
if (chatFab && chatBox){
  chatFab.setAttribute('aria-controls', 'chatBox');
  chatFab.setAttribute('aria-expanded', 'false');
  chatFab.addEventListener('click', ()=>{
    const isOpen = chatBox.classList.toggle('open');
    chatFab.setAttribute('aria-expanded', String(isOpen));
  });
  document.getElementById('chatClose').addEventListener('click', ()=>{
    chatBox.classList.remove('open');
    chatFab.setAttribute('aria-expanded', 'false');
    chatFab.focus();
  });

  const chatLog = document.getElementById('chatLog');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');

  const brain = [
    {keys:['book','appointment','consult'], r:'The booking page is a demonstration only; it does not send requests or confirm appointments. Contact us directly at +254 704 751 598 or moelonpoint@gmail.com.'},
    {keys:['advertise','ad rate','rates','advertis','pricing','banner'], r:'The advertising packages and prices shown are examples, not current offers. Please contact moelonpoint@gmail.com to discuss availability and pricing.'},
    {keys:['refill','prescription','repeat'], r:'This prototype cannot process prescription refills. Do not enter medical information in the demo form. Contact a licensed pharmacy directly for prescription services.'},
    {keys:['cosmetic','beauty','skin'], r:'The products shown on the Shop page are sample listings only and cannot be purchased through this prototype.'},
    {keys:['gym','fitness','wellness','supplement','protein'], r:'The Gyms & Wellness page contains sample listings only. No providers or products are currently enrolled through this prototype.'},
    {keys:['location','where','find','nairobi'], r:'The contact details on this site are provided by the site owner. The directory currently contains no verified partner listings.'},
    {keys:['contact','phone','email','whatsapp'], r:'Reach us at +254 704 751 598 or moelonpoint@gmail.com.'},
    {keys:['payment','mpesa','pay'], r:'This website does not accept or process payments.'},
    {keys:['hi','hello','hey','habari'], r:'Karibu CLIN-PHARM LINKS! 😊 This is a prototype. Ask me about sample listings, the demo forms, or how to contact us.'},
    {keys:['thank','asante'], r:'Karibu sana! Is there anything else I can help you with?'},
  ];

  function addMsg(text, who){
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.textContent = text;
    chatLog.appendChild(d);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function botReply(q){
    q = q.toLowerCase();
    for (const b of brain){
      if (b.keys.some(k => q.includes(k))){ addMsg(b.r, 'bot'); return; }
    }
    addMsg('I don\'t have an exact answer. Contact us at moelonpoint@gmail.com or +254 704 751 598. This prototype does not provide medical advice or process requests.', 'bot');
  }

  function send(){
    const v = chatInput.value.trim();
    if(!v) return;
    addMsg(v, 'user');
    chatInput.value = '';
    setTimeout(()=> botReply(v), 500);
  }
  chatSend.addEventListener('click', send);
  chatInput.addEventListener('keydown', e=>{ if(e.key==='Enter') send(); });

  document.querySelectorAll('.chat-quick button').forEach(b=>{
    b.addEventListener('click', ()=>{ addMsg(b.textContent,'user'); setTimeout(()=>botReply(b.dataset.q || b.textContent), 400); });
  });

  // Welcome message
  addMsg('Hello! 👋 Welcome to the CLIN-PHARM LINKS prototype. Listings, products, and forms are examples only.', 'bot');
}
