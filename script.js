const FORM_ENDPOINT='/api/lead';
const burger=document.getElementById('burger'),nav=document.getElementById('nav');
burger.onclick=()=>nav.classList.toggle('open');
document.querySelectorAll('.nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
const modal=document.getElementById('modal');
document.querySelectorAll('.open-modal').forEach(b=>b.onclick=()=>modal.classList.add('show'));
document.getElementById('close').onclick=()=>modal.classList.remove('show');
function closeOnBg(e){if(e.target.classList.contains('modal'))e.target.classList.remove('show')}
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',closeOnBg));
document.querySelectorAll('.legal').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.modal).classList.add('show'));
document.querySelectorAll('.legal-close').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('show'));
document.querySelectorAll('.faq button').forEach(b=>b.onclick=()=>{const item=b.parentElement;item.classList.toggle('open');b.querySelector('span').textContent=item.classList.contains('open')?'−':'+';});
const form=document.getElementById('form'),msg=document.getElementById('formMessage'),submitBtn=document.getElementById('submitBtn');
function showMessage(type,text){msg.className='form-message '+type;msg.textContent=text;}
form.onsubmit=async e=>{e.preventDefault();msg.style.display='none';const data=Object.fromEntries(new FormData(form));submitBtn.disabled=true;submitBtn.textContent='Отправка...';try{const res=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:data.phone,source:'margo-site',page:location.href,createdAt:new Date().toISOString()})});if(!res.ok)throw new Error('bad status');showMessage('success','Спасибо! Заявка отправлена. Мы свяжемся с вами в ближайшее время.');form.reset();}catch(err){showMessage('error','Не удалось отправить заявку автоматически. Позвоните нам: +7 (918) 555-55-55 или напишите в WhatsApp/Telegram.');}finally{submitBtn.disabled=false;submitBtn.textContent='Отправить';}};
