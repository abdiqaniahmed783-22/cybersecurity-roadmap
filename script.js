(() => {
'use strict';

/* ---------- Content ---------- */
const CIA = [
  {l:'C', t:'Confidentiality', s:'Sirnimo', c:'var(--blue)', d:'Xogta waxaa arki kara oo keliya dadka loo oggolyahay. Tusaale: password-ka adag, encryption, iyo MFA.'},
  {l:'I', t:'Integrity', s:'Sugnaan', c:'var(--amber)', d:'Xogta ma la beddelo, ma la musuqo, mana la burburiyo iyada oo aan ogolaansho jirin. Tusaale: hashing iyo digital signatures.'},
  {l:'A', t:'Availability', s:'Helitaan', c:'var(--mint)', d:'Nidaamyada iyo xogta waa diyaar marka loo baahdo. Tusaale: backup, redundancy, iyo difaaca DDoS.'}
];

const STAGES = [
  {t:'IT iyo Linux/Windows aasaaska', s:'Fahan sida kombiyuutarku u shaqeeyo', items:[
    ['Hardware iyo software','CPU, RAM, storage, iyo nidaamka hawlgalka'],
    ['Windows aasaaska','Command Prompt, PowerShell, users iyo Active Directory'],
    ['Linux commands','ls, cd, grep, chmod, sudo iyo file system-ka'],
    ['Permissions iyo users','Sida loo maareeyo xuquuqda faylasha iyo akoonnada'],
    ['Virtual Machines','Ku rakib VirtualBox ama VMware, samayna lab-kaaga']
  ]},
  {t:'Networking', s:'Sida xogtu ugu socoto shabakadaha', items:[
    ['OSI iyo TCP/IP models','Fahan lakabyada iyo shaqada mid kasta'],
    ['IP addressing iyo subnetting','IPv4, IPv6, CIDR iyo subnet masks'],
    ['Protocols muhiim ah','DNS, DHCP, HTTP/HTTPS, SSH, FTP'],
    ['Qalabka shabakadda','Routers, switches, firewalls iyo VPN'],
    ['Packet analysis','Isticmaal Wireshark si aad u aragto traffic-ga']
  ]},
  {t:'Security iyo Scripting aasaaska', s:'Fahan khatarta oo bilow otomaatig', items:[
    ['Noocyada weerarrada','Phishing, malware, ransomware iyo social engineering'],
    ['Cryptography aasaaska','Hashing, symmetric/asymmetric encryption, certificates'],
    ['Python scripting','Qor scripts yaryar oo hawlaha otomaatig ka dhiga'],
    ['Bash scripting','Otomaatig ka dhig hawlaha Linux'],
    ['OWASP Top 10','Fahan nuqsaannada ugu badan ee web applications']
  ]},
  {t:'Blue Team vs Red Team iyo Labs', s:'Ku dhaqan, dooro jihadaada', items:[
    ['Blue Team: logs iyo SIEM','Falanqee logs, ogow dhacdooyinka tuhunka leh'],
    ['Red Team: Nmap iyo Metasploit','Scan-garayn iyo aasaaska penetration testing'],
    ['TryHackMe','Dhammaystir learning paths-ka bilowga'],
    ['Hack The Box','Ku dhaqan machines iyo challenges heer sare ah'],
    ['Home lab iyo CTF','Samayso lab gaar ah oo ka qaybgal CTF competitions']
  ]},
  {t:'Heer sare: Cloud, GRC iyo shahaadooyin', s:'Takhasus, shahaado iyo diyaar-garow shaqo', items:[
    ['Cloud security','AWS ama Azure: IAM, storage security, monitoring'],
    ['GRC','ISO 27001, NIST, risk assessment iyo policies'],
    ['Incident response iyo forensics','Sida loo maareeyo weerarka iyo loo ururiyo caddaymaha'],
    ['Dooro takhasuska','Blue Team, Red Team, ama GRC/Cloud'],
    ['Shahaado iyo portfolio','Qaado shahaado, ku dhis GitHub portfolio iyo CV']
  ]}
];

const CAREERS = [
  {g:'blue', n:'Blue Team', t:'SOC Analyst', d:'La socota alerts-ka 24/7, falanqeeya logs, una jawaabta dhacdooyinka.', k:'SIEM · Splunk · Wazuh'},
  {g:'blue', n:'Blue Team', t:'Incident Responder', d:'Xakameeya weerarka, soo celiya nidaamyada, qoraana warbixinno.', k:'EDR · Forensics'},
  {g:'blue', n:'Blue Team', t:'Threat Hunter', d:'Si firfircoon u raadiya khatarta ku qarsoon shabakadda.', k:'MITRE ATT&CK · YARA'},
  {g:'red', n:'Red Team', t:'Penetration Tester', d:'Si sharci ah u tijaabiya nidaamyada si loo helo nuqsaannada.', k:'Nmap · Burp · Metasploit'},
  {g:'red', n:'Red Team', t:'Red Team Operator', d:'Ku dayo weerarrada dhabta ah si loo tijaabiyo difaaca ururka.', k:'C2 · Active Directory'},
  {g:'red', n:'Red Team', t:'Web App Security', d:'Ku takhasusa ammaanka websaydhada iyo API-yada.', k:'OWASP · Burp Suite'},
  {g:'grc', n:'GRC iyo Cloud', t:'GRC Analyst', d:'Maamula khatarta, siyaasadaha iyo hoggaansanaanta heerarka.', k:'ISO 27001 · NIST'},
  {g:'grc', n:'GRC iyo Cloud', t:'Cloud Security Engineer', d:'Ammaan geliya kheyraadka cloud-ka iyo ilaalinta identity-ga.', k:'AWS · Azure · IAM'},
  {g:'grc', n:'GRC iyo Cloud', t:'Security Auditor', d:'Hubiya in xakamaynta amniga ay shaqeyneyso, qoraana natiijooyinka.', k:'Audit · Compliance'}
];
const GROUPS = [['all','Dhammaan'],['blue','Blue Team'],['red','Red Team'],['grc','GRC iyo Cloud']];
const GCOLOR = {blue:'var(--blue)', red:'var(--rose)', grc:'var(--amber)'};

const CERTS = [
  {n:'Networking / CCNA', o:'Cisco', lv:'Bilow', c:'var(--mint)', d:'Aasaaska shabakadaha: routing, switching, IP iyo subnetting. Ku habboon marxalada 2.', t:'3–5 bilood', f:'Dhammaan'},
  {n:'Security+', o:'CompTIA', lv:'Bilow', c:'var(--mint)', d:'Shahaadada aasaaska ugu caansan ee amniga; waxay daboolaysaa khataraha, difaaca iyo GRC.', t:'2–4 bilood', f:'Dhammaan'},
  {n:'eJPT / PNPT', o:'INE / TCM Security', lv:'Dhexe', c:'var(--amber)', d:'Tijaabo practical ah oo penetration testing; waddo wanaagsan oo loo marayo OSCP.', t:'2–4 bilood', f:'Red Team'},
  {n:'CySA+ / BTL1', o:'CompTIA / Security Blue Team', lv:'Dhexe', c:'var(--amber)', d:'Falanqaynta khatarta, SOC iyo incident response ee Blue Team.', t:'3–5 bilood', f:'Blue Team'},
  {n:'OSCP', o:'OffSec', lv:'Heer sare', c:'var(--rose)', d:'Imtixaan 24-saac ah oo gacan-ku-dhiig ah; calaamad xoog leh oo penetration testers ah.', t:'6–12 bilood', f:'Red Team'},
  {n:'CISSP', o:'ISC2', lv:'Heer sare', c:'var(--rose)', d:'Shahaadada maamulka amniga; waxay u baahan tahay ugu yaraan 5 sano oo khibrad ah.', t:'4–6 bilood', f:'GRC / Maamul'}
];

const TOOLS = [
  ['🦈','Wireshark','Aqriso oo falanqee packets-ka shabakadda.'],
  ['📡','Nmap','Raadi hosts-ka, ports-ka iyo adeegyada furan.'],
  ['🐉','Kali Linux','Nidaam hawlgal oo ay ku jiraan boqolaal qalab pentest ah.'],
  ['🧨','Metasploit','Framework loogu tijaabiyo nuqsaannada si sharci ah.'],
  ['🕸️','Burp Suite','Hubi ammaanka web applications iyo API-yada.'],
  ['📊','Splunk / Wazuh','SIEM loogu falanqeeyo logs-ka iyo digniinaha.'],
  ['🔑','Hashcat / John','Tijaabi xoogga password-yada iyo hashes-ka.'],
  ['🔍','Autopsy','Forensics: baar disks-ka iyo faylasha la tirtiray.']
];

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'cyberjid-progress-v2';
const esc = s => String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

/* ---------- Render ---------- */
$('#ciaGrid').innerHTML = CIA.map(x => `
  <article class="cia-card" style="--c:${x.c}">
    <div class="cia-letter">${x.l}</div>
    <h3>${x.t}</h3><small>${x.s}</small><p>${x.d}</p>
  </article>`).join('');

$('#stages').innerHTML = STAGES.map((st, i) => `
  <li class="stage" data-i="${i}">
    <span class="marker" aria-hidden="true">${i + 1}</span>
    <button class="s-head" aria-expanded="false" aria-controls="sb${i}" id="sh${i}">
      <span class="s-title"><h3>Marxalad ${i + 1}: ${esc(st.t)}</h3><span>${esc(st.s)}</span></span>
      <span class="s-count"></span><span class="chev" aria-hidden="true"></span>
    </button>
    <div class="s-body" id="sb${i}" role="region" aria-labelledby="sh${i}"><div class="s-inner">
      <div class="s-bar"><i></i></div>
      <ul class="checks">${st.items.map((it, j) => `
        <li><label class="check">
          <input type="checkbox" id="c${i}-${j}" data-k="${i}-${j}">
          <span class="box"></span>
          <span><b>${esc(it[0])}</b><small>${esc(it[1])}</small></span>
        </label></li>`).join('')}
      </ul>
    </div></div>
  </li>`).join('');

$('#filters').innerHTML = GROUPS.map(([k, l], i) =>
  `<button class="chip" role="tab" data-f="${k}" aria-selected="${i === 0}">${l}</button>`).join('');

$('#careerGrid').innerHTML = CAREERS.map(c => `
  <article class="card" data-g="${c.g}" style="--c:${GCOLOR[c.g]}">
    <span class="tag">${c.n}</span><h3>${c.t}</h3><p>${c.d}</p>
    <span class="cert-org">${c.k}</span>
  </article>`).join('');

$('#certGrid').innerHTML = CERTS.map(c => `
  <article class="card" style="--c:${c.c}">
    <div class="cert-top"><span class="tag">${c.lv}</span><span class="cert-org">${c.o}</span></div>
    <h3>${c.n}</h3><p>${c.d}</p>
    <div class="cert-meta"><div>Waqtiga<b>${c.t}</b></div><div>Jihada<b>${c.f}</b></div></div>
  </article>`).join('');

$('#toolGrid').innerHTML = TOOLS.map(t => `
  <article class="card tool"><span class="tool-ic" aria-hidden="true">${t[0]}</span>
    <div><h3>${t[1]}</h3><p>${t[2]}</p></div></article>`).join('');

$('#year').textContent = new Date().getFullYear();

/* ---------- Progress ---------- */
const boxes = $$('.check input');
const stageEls = $$('.stage');
const total = boxes.length;
const CIRC = 2 * Math.PI * 52;
boxes.forEach(b => { b.checked = !!saved[b.dataset.k]; });

function updateRail() {
  const list = $('#stages');
  let last = -1;
  stageEls.forEach((el, i) => { if (el.classList.contains('started') || el.classList.contains('done')) last = i; });
  if (last < 0) { list.style.setProperty('--fill', '0px'); return; }
  const m = $('.marker', stageEls[last]);
  list.style.setProperty('--fill', (stageEls[last].offsetTop + m.offsetTop + m.offsetHeight / 2 - 24) + 'px');
}

function update() {
  let done = 0, next = null;
  stageEls.forEach((el, i) => {
    const bs = $$('input', el), n = bs.filter(b => b.checked).length;
    done += n;
    el.classList.toggle('done', n === bs.length);
    el.classList.toggle('started', n > 0 && n < bs.length);
    $('.s-count', el).textContent = `${n}/${bs.length}`;
    $('.s-bar i', el).style.width = (n / bs.length * 100) + '%';
    if (!next && n < bs.length) next = [i + 1, bs.find(b => !b.checked)];
  });
  const pct = Math.round(done / total * 100);
  $('#heroPct').textContent = $('#navPct').textContent = pct + '%';
  $('#heroDone').textContent = done;
  $('#heroTotal').textContent = total;
  $('#heroBarFill').style.width = pct + '%';
  $('#heroBar').setAttribute('aria-valuenow', pct);
  $('#ringFg').style.strokeDashoffset = CIRC * (1 - pct / 100);
  $('#nextUp').innerHTML = next
    ? `Xigta: <b>${esc($('b', next[1].closest('label')).textContent)}</b> (Marxalad ${next[0]})`
    : '🎉 Hambalyo! Roadmap-ka dhammaantiis waad dhammaysay.';
  updateRail();
}

boxes.forEach(b => b.addEventListener('change', () => {
  if (b.checked) saved[b.dataset.k] = 1; else delete saved[b.dataset.k];
  persist(); update();
}));

/* ---------- Accordion ---------- */
function setOpen(el, open) {
  el.classList.toggle('open', open);
  $('.s-head', el).setAttribute('aria-expanded', open);
}
stageEls.forEach(el => $('.s-head', el).addEventListener('click', () => {
  setOpen(el, !el.classList.contains('open'));
}));
const toggleAll = $('#toggleAll');
toggleAll.addEventListener('click', () => {
  const open = toggleAll.dataset.open !== '1';
  stageEls.forEach(el => setOpen(el, open));
  toggleAll.dataset.open = open ? '1' : '';
  toggleAll.textContent = open ? 'Xidh dhammaan' : 'Fur dhammaan';
});
// Open the first stage that still has unfinished skills
const firstOpen = stageEls.find(el => $$('input', el).some(b => !b.checked)) || stageEls[0];
setOpen(firstOpen, true);

$('#resetBtn').addEventListener('click', () => {
  if (!confirm('Ma hubtaa inaad rabto inaad tirtirto dhammaan horumarkaaga?')) return;
  saved = {}; persist();
  boxes.forEach(b => b.checked = false);
  update();
});

/* ---------- Career filter ---------- */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $$('.chip').forEach(c => c.setAttribute('aria-selected', c === b));
  $$('#careerGrid .card').forEach(card => {
    const show = b.dataset.f === 'all' || card.dataset.g === b.dataset.f;
    card.classList.toggle('hide', !show);
    card.classList.remove('in');
    if (show) { void card.offsetWidth; card.classList.add('in'); }
  });
});

/* ---------- Nav ---------- */
const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
const closeMenu = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
burger.addEventListener('click', () => {
  const o = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', o);
});
menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), {passive: true});

const links = $$('.menu a[href^="#"]');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, {rootMargin: '-45% 0px -50% 0px'});
links.forEach(a => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

addEventListener('resize', updateRail);
if ('ResizeObserver' in window) new ResizeObserver(updateRail).observe($('#stages'));
update();
})();
