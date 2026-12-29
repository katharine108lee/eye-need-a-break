const calendar=document.getElementById('calendar');
for (const letter of ['S','M','T','W','T','F','S']) { const e=document.createElement('div');e.className='day-label';e.textContent=letter;calendar.append(e); }
const eye=[90,100,75,90,100,65,80,100,90,70,40,90,80,100,100,75,80,40,20,90,100,90,90,70,100,100,80,90];
const stand=[70,80,100,60,50,80,100,90,40,80,100,80,90,50,100,80,90,60,40,70,100,90,80,90,80,100,70,80];
for(let i=0;i<2;i++){calendar.append(document.createElement('div'));}
for(let d=1;d<=31;d++){const c=document.createElement('div');c.className='day'; if(d<=28){const outer=document.createElement('div');outer.className='outer';outer.style.setProperty('--p',eye[d-1]);outer.style.setProperty('--q',stand[d-1]);const inner=document.createElement('div');inner.className='inner';const ring=document.createElement('span');const b=document.createElement('b');b.textContent=d;ring.append(b);inner.append(ring);outer.append(inner);c.append(outer);c.title='Dec '+d+': eye '+eye[d-1]+'%, standing '+stand[d-1]+'%';}else{const b=document.createElement('span');b.className='empty';b.textContent=d;c.append(b);}calendar.append(c);}

document.querySelectorAll('.preview-tab').forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.preview;
  document.querySelectorAll('.preview-tab').forEach(tab => {
    const active = tab.dataset.preview === selected;
    tab.setAttribute('aria-pressed', String(active));
    document.getElementById(tab.dataset.preview).hidden = !active;
  });
}));
