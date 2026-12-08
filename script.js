const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEYS={appointments:"hh_multi_appointments",saved:"hh_multi_saved"};
function read(key){try{let v=JSON.parse(localStorage.getItem(key));return Array.isArray(v)?v:[]}catch{return []}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v));return true}catch{return false}}
function toast(msg){let el=$("#toast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2600)}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderAppointments(){
 const items=read(KEYS.appointments).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 const dashboard=$("#dashboardAppointments"),list=$("#appointmentList");
 const html=items.length?items.map(x=>`<div class="list-item"><div class="date-box">${safe(new Date(x.date+"T12:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short"}))}<br>${safe(x.time)}</div><div><b>${safe(x.type)}</b><small>${safe(x.notes||"Personal reminder")}</small></div><button class="remove" data-remove="${safe(x.id)}">Remove</button></div>`).join(""):'<p class="muted">No appointments added yet.</p>';
 if(dashboard)dashboard.innerHTML=html;if(list)list.innerHTML=html;
 const count=$("#statAppointments");if(count)count.textContent=items.length;
}
function renderSaved(){
 let saved=read(KEYS.saved);const count=$("#statSaved");if(count)count.textContent=saved.length;
 $$(".save").forEach(b=>{let yes=saved.includes(b.dataset.save);b.classList.toggle("saved",yes);b.textContent=yes?"♥ Saved":"♡ Save service"});
}
$("#menuToggle")?.addEventListener("click",()=>{let nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});
$$(".nav-link,.nav-cta").forEach(a=>a.addEventListener("click",()=>$("#mainNav")?.classList.remove("open")));
$("#appointmentForm")?.addEventListener("submit",e=>{
 e.preventDefault();let date=$("#date").value;
 if(date<new Date().toISOString().slice(0,10)){ $("#formMessage").textContent="Choose today or a future date.";return;}
 let items=read(KEYS.appointments);items.push({id:String(Date.now()),type:$("#type").value,date,time:$("#time").value,notes:$("#notes").value.trim()});write(KEYS.appointments,items);
 e.target.reset();$("#formMessage").textContent="Your demo appointment has been saved.";renderAppointments();toast("Appointment added to your demo planner.");
});
document.addEventListener("click",e=>{
 let del=e.target.closest("[data-remove]");if(del){write(KEYS.appointments,read(KEYS.appointments).filter(x=>x.id!==del.dataset.remove));renderAppointments();toast("Appointment removed.");}
 let save=e.target.closest("[data-save]");if(save){let s=read(KEYS.saved),name=save.dataset.save;s=s.includes(name)?s.filter(x=>x!==name):[...s,name];write(KEYS.saved,s);renderSaved();toast(s.includes(name)?"Service saved.":"Service removed.");}
});
$("#date")?.setAttribute("min",new Date().toISOString().slice(0,10));
$("#serviceSearch")?.addEventListener("input",e=>{let q=e.target.value.toLowerCase();let count=0;$$(".service-card").forEach(c=>{c.hidden=!(c.dataset.name+" "+c.textContent).toLowerCase().includes(q);if(!c.hidden)count++});$("#noResults").hidden=count>0});
const topics={
 hydration:"Hydration is part of everyday wellbeing. Needs vary with activity, weather and individual circumstances. Water is a useful everyday choice. Explore NHS healthy eating guidance: https://www.nhs.uk/live-well/eat-well/",
 sleep:"A regular sleep routine can support general wellbeing. Try keeping a consistent bedtime and making time to wind down. Explore NHS sleep guidance: https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/",
 activity:"Regular movement can support physical and mental wellbeing. Choose activities appropriate for your circumstances. Explore NHS exercise guidance: https://www.nhs.uk/live-well/exercise/",
 stress:"People experience stress differently. Taking a pause and talking with someone you trust may help. Explore NHS mental wellbeing guidance: https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/"
};
$("#assistant")?.addEventListener("click",e=>{let b=e.target.closest("[data-topic]");if(!b)return;$$(".topic-btn").forEach(x=>x.classList.toggle("active",x===b));let t=topics[b.dataset.topic];$("#response").textContent=t;});
$("#year")&&($("#year").textContent=new Date().getFullYear());
renderAppointments();renderSaved();
