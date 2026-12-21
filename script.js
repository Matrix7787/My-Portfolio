const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(f => {const active = f === button; f.classList.toggle('active', active);f.setAttribute('aria-pressed',String(active));});
  projects.forEach(p => p.hidden = button.dataset.filter !== 'all' && p.dataset.category !== button.dataset.filter);
}));
const menu = document.getElementById('menu'), nav = document.getElementById('navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const projectData = {
 square:{type:'Cryptography · Academic group project',title:'Square-and-Multiply',description:'A group project using Python to explore how modular exponentiation can be performed efficiently rather than computing a huge power directly.',items:['Binary exponent representation and repeated squaring','Left-to-right and right-to-left exponentiation methods','Modular reduction and connections to public-key cryptography']},
 systems:{type:'Infrastructure · LaGuardia Community College',title:'System Administration Labs',description:'Completed practical Windows and Linux administration labs during my associate degree at LaGuardia Community College. These exercises introduced me to identity management, access control, and system security.',items:['Windows / Active Directory: managed users and access permissions; reviewed system login activity.','Linux administration: managed user accounts and security access permissions.','Linux-based restaurant point-of-sale (POS) project completed as part of coursework.']},
 data:{type:'Computer science · Coursework',title:'C++ & OOP Coursework',description:'Course-based practice with programming fundamentals and data structure concepts. This coursework was completed inside DevAcademia; source code is not shared publicly due to course restrictions.',items:['Object-oriented programming concepts','Linked lists and priority queue concepts','Dictionary ADTs, iterators and ranges']}
};
const dialog=document.getElementById('project-dialog');let previous=null;
document.querySelectorAll('.details').forEach(button=>button.addEventListener('click',()=>{
 const p=projectData[button.dataset.project];previous=button;
 document.getElementById('dialog-type').textContent=p.type;
 document.getElementById('dialog-title').textContent=p.title;
 document.getElementById('dialog-description').textContent=p.description;
 const list=document.getElementById('dialog-list');list.replaceChildren(...p.items.map(item=>{const li=document.createElement('li');li.textContent=item;return li;}));
 const repo=document.getElementById('dialog-repo');
 repo.hidden=button.dataset.project!=='square';
 document.getElementById('dialog-note').textContent=button.dataset.project==='square'?'Academic group project. The linked repository contains the shared project work.':button.dataset.project==='data'?'Course material and source code are not available publicly.':'Completed academic labs. Original project files are no longer accessible after leaving LaGuardia Community College.';
 dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>previous?.focus());
