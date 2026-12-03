const publications=[
  [
    "2025",
    "journal",
    "A Hybrid Human-AI Model for Enhanced Automated Vulnerability Scoring in Modern Vehicle Sensor Systems",
    "Future Internet · Vol. 17, No. 8",
    "10.3390/fi17080339"
  ],
  [
    "2025",
    "journal",
    "Harnessing the Power of an Integrated Artificial Intelligence Model for Enhancing Reliable and Efficient Dental Healthcare Systems",
    "Applied System Innovation · Vol. 8, No. 1",
    "10.3390/asi8010007"
  ],
  [
    "2025",
    "book",
    "Advanced Research Trends in Sustainable Solutions, Policy, and Governance",
    "Ahmed Radwan, Salwa Abd-El-Hafiz, Islam Tharwat Abdel Halim, Yuhong Liu & Meikang Qiu · IGI Global",
    "https://www.igi-global.com/book/advanced-research-trends-sustainable-solutions/346981"
  ],
  [
    "2024",
    "conference",
    "Machine Learning in Windows Malware Detection",
    "International Mobile, Intelligent, and Ubiquitous Computing Conference (MIUCC)",
    "10.1109/MIUCC62295.2024.10783639"
  ],
  [
    "2023",
    "journal",
    "Toward efficient vehicular-based virtual network infrastructure for smart cities",
    "Engineering Science and Technology, an International Journal · Vol. 44",
    "10.1016/j.jestch.2023.101456"
  ],
  [
    "2023",
    "journal",
    "Redefining Governmental Services Through Blockchain and Smart Contracts",
    "Mathematical Modelling of Engineering Problems · Vol. 10, No. 5",
    "10.18280/mmep.100503"
  ],
  [
    "2023",
    "conference",
    "Research Trends, Challenges, and Future Directions in Vehicular Networks",
    "ACS/IEEE International Conference on Computer Systems and Applications (AICCSA)",
    "10.1109/AICCSA59173.2023.10479290"
  ],
  [
    "2022",
    "journal",
    "HSAS-MD Analyzer: A Hybrid Security Analysis System Using Model-Checking Technique and Deep Learning for Malware Detection in IoT Apps",
    "Sensors · Vol. 22, No. 3",
    "10.3390/s22031079"
  ],
  [
    "2021",
    "journal",
    "Mobility Prediction in Vehicular Ad-Hoc Networks: Prediction Aims, Techniques, Use Cases, and Research Challenges",
    "IEEE Intelligent Transportation Systems Magazine · Vol. 13, No. 2",
    "10.1109/MITS.2018.2889708"
  ],
  [
    "2019",
    "journal",
    "Mobility Prediction-based Efficient Clustering Scheme for Connected and Automated Vehicles in VANETs",
    "Computer Networks · Vol. 150",
    "10.1016/j.comnet.2018.12.016"
  ]
];
const container=document.querySelector('#publications');
for(const [year,type,title,venue,url] of publications){const article=document.createElement('article');article.className='publication';article.dataset.type=type;const date=document.createElement('span');date.className='pub-year';date.textContent=year;const body=document.createElement('div');const heading=document.createElement('h4');heading.textContent=title;const info=document.createElement('p');info.textContent=venue;body.append(heading,info);const link=document.createElement('a');link.href=url.startsWith('https:')?url:'https://doi.org/'+url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=type==='book'?'View book':'Read paper';link.setAttribute('aria-label',link.textContent+': '+title);article.append(date,body,link);container.append(article);}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('.publication').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.type!==button.dataset.filter);}));
const toggle=document.querySelector('.menu'),nav=document.querySelector('nav');function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();toggle.focus();}});document.querySelector('#year').textContent=new Date().getFullYear();