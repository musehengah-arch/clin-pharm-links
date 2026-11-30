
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
notice.className = 'service-notice';
notice.setAttribute('role', 'status');
notice.textContent = 'Appointment requests open WhatsApp for manual follow-up; a booking is not confirmed until our team replies. This website does not take payments or collect prescriptions.';
document.querySelector('header')?.insertAdjacentElement('afterend', notice);

// Toast helper
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3200);
}

document.querySelectorAll('form[data-whatsapp-form]').forEach(form=>{
  form.addEventListener('submit', event=>{
    event.preventDefault();
    if (!form.reportValidity()) return;

    const fields = Array.from(new FormData(form).entries())
      .filter(([, value]) => String(value).trim())
      .map(([label, value]) => `${label}: ${String(value).trim()}`);
    const message = [`CLIN-PHARM LINKS — ${form.dataset.enquiryTitle || 'Enquiry'}`, '', ...fields].join('\n');
    const url = `https://wa.me/254704751598?text=${encodeURIComponent(message)}`;
    window.location.assign(url);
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
    {keys:['book','appointment','consult'], r:'Send your preferred service, date and time through the booking form. WhatsApp opens with your request; our team will check availability and reply. Your appointment is not reserved until confirmed.'},
    {keys:['advertise','ad rate','rates','advertis','pricing','banner'], r:'Message us on WhatsApp through the Advertise page for current listing options and pricing.'},
    {keys:['refill','prescription','repeat'], r:'We do not process prescription refills through this website. Do not send prescriptions or medical details here; contact a licensed pharmacy directly.'},
    {keys:['cosmetic','beauty','skin'], r:'Our product catalogue is being updated. Contact us on WhatsApp to ask about current availability; no online checkout is available.'},
    {keys:['gym','fitness','wellness','supplement','protein'], r:'Provider listings are being updated. Contact us to ask about current gym and wellness availability.'},
    {keys:['location','where','find','nairobi'], r:'The directory is being updated. Contact us to ask about a provider or to recommend one for verification.'},
    {keys:['contact','phone','email','whatsapp'], r:'Reach us at +254 704 751 598 or moelonpoint@gmail.com.'},
    {keys:['payment','mpesa','pay'], r:'This website does not take payments. Confirm any payment details directly with the provider after your service is confirmed.'},
    {keys:['hi','hello','hey','habari'], r:'Karibu CLIN-PHARM LINKS! 😊 You can request appointments on WhatsApp or contact us about provider and product availability.'},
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
    addMsg('I don\'t have an exact answer. Contact us at moelonpoint@gmail.com or +254 704 751 598. This website does not provide medical advice.', 'bot');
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

  addMsg('Hello! 👋 Welcome to CLIN-PHARM LINKS. You can request an appointment through WhatsApp or ask about provider availability.', 'bot');
}
