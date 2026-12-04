'use strict';
const cards=Array.from(document.querySelectorAll('.design-card'));
let active='all';const search=document.getElementById('design-search');
function filterCards(){const q=search.value.trim().toLowerCase();let n=0;cards.forEach(card=>{const show=(active==='all'||card.dataset.category===active)&&card.textContent.toLowerCase().includes(q);card.hidden=!show;if(show)n++;});document.getElementById('result-count').textContent=n+' design'+(n===1?'':'s');document.getElementById('no-results').hidden=n>0;}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{const chosen=b===button;b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',String(chosen));});filterCards();}));search.addEventListener('input',filterCards);
const dialog=document.getElementById('image-dialog');let previousFocus;
const generationDetails=document.createElement('details');
generationDetails.id='card-generation-details';
const generationSummary=document.createElement('summary');generationSummary.textContent='Card generation details';
const generationContent=document.createElement('div');generationContent.className='generation-content';
generationDetails.append(generationSummary,generationContent);dialog.appendChild(generationDetails);
function imageKey(src){return new URL(src,document.baseURI).pathname.split('/').pop();}
const cardByImage=new Map(cards.map(card=>[imageKey(card.querySelector('.image-open').dataset.image),card]));
document.querySelectorAll('.cover-art img,.intro-triptych img').forEach(image=>{const card=cardByImage.get(imageKey(image.getAttribute('src')));if(!card)return;const source=card.querySelector('.image-open');const button=document.createElement('button');button.type='button';button.className='image-open inline-card-open';button.dataset.image=source.dataset.image;button.dataset.title=source.dataset.title;button.setAttribute('aria-label','Enlarge '+source.dataset.title);image.replaceWith(button);button.appendChild(image);});
document.querySelectorAll('.image-open').forEach(button=>button.addEventListener('click',()=>{
previousFocus=button;document.getElementById('large-image').src=button.dataset.image;document.getElementById('large-image').alt=button.dataset.title;document.getElementById('image-title').textContent=button.dataset.title;document.getElementById('full-image').href=button.dataset.image;
generationDetails.open=false;generationContent.replaceChildren();const card=cardByImage.get(imageKey(button.dataset.image));generationDetails.hidden=!card;
if(card){const record=card.querySelector('.record').cloneNode(true);record.textContent=record.textContent.replace(/\s*·\s*$/,'');const canvas=document.createElement('p');canvas.textContent='Output: 9:16 portrait · 720 × 1280 · 1 image';const heading=document.createElement('h3');heading.textContent='Exact generation prompt';const prompt=card.querySelector('.prompt-text').cloneNode(true);generationContent.append(record,canvas,heading,prompt);}
dialog.showModal();dialog.scrollTop=0;}));
document.getElementById('close-image').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{if(previousFocus)previousFocus.focus();});
document.querySelectorAll('.copy').forEach(button=>button.addEventListener('click',async()=>{const details=button.closest('details');const text=details.querySelector('.prompt-text').textContent;const state=details.querySelector('.copy-state');try{if(!navigator.clipboard||!navigator.clipboard.writeText)throw new Error('fallback');await navigator.clipboard.writeText(text);state.textContent='Copied';}catch(error){const field=document.createElement('textarea');field.value=text;field.className='copy-fallback';field.setAttribute('aria-label','Prompt ready to copy');details.appendChild(field);field.focus();field.select();try{if(document.execCommand('copy')){state.textContent='Copied';field.remove();button.focus();}else{state.textContent='Text selected — copy it manually';}}catch(e){state.textContent='Text selected — copy it manually';}}}));

// Private project destinations are plain text unless this is an explicitly marked members-only Midom edition.
const pageHost=window.location.hostname.toLowerCase();
const isGithubPages=pageHost==='github.io'||pageHost.endsWith('.github.io');
const isMidomHost=pageHost==='midombot.com'||pageHost.endsWith('.midombot.com');
const publicationAudience=document.querySelector('meta[name="midom-publication-audience"]')?.content;
const isProjectMemberEdition=isMidomHost&&!isGithubPages&&publicationAudience==='project-members';
document.documentElement.dataset.hostEdition=isGithubPages?'github-pages':(isProjectMemberEdition?'midom-project-members':'public');
if(isProjectMemberEdition){document.querySelectorAll('[data-midom-project-href]').forEach(label=>{const link=document.createElement('a');link.href=label.dataset.midomProjectHref;link.className=label.className;link.replaceChildren(...label.childNodes);label.replaceWith(link);});}
