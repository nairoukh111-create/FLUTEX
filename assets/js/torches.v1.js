(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cards=$$('.tq-row'),n=$('#tq-n'),bar=$('.tq-bar'),sel=new Set();let type='all';
function apply(){const q=$('#tq-s').value.trim().toLowerCase(),c=$('#tq-c').value,a=+$('#tq-a').value;let k=0;
for(const el of cards){const ok=(type==='all'||el.dataset.type===type)&&(!c||(el.dataset.cool===c&&el.dataset.type!=='stud'))&&+el.dataset.amp>=a&&el.dataset.q.includes(q);el.hidden=!ok;if(ok)k++}
$$('.tq-group,.tq-family').forEach(g=>g.hidden=!g.querySelector('.tq-row:not([hidden])'));n.textContent=k+' '+n.dataset.unit;$('#tq-none').hidden=k>0}
$$('.tq-tabs button').forEach(b=>b.onclick=()=>{type=b.dataset.f;$$('.tq-tabs button').forEach(x=>x.classList.toggle('on',x===b));apply()});
['#tq-s','#tq-c','#tq-a'].forEach(s=>$(s).addEventListener('input',apply));
$$('.tq-row button,.tq-prow button').forEach(b=>b.onclick=()=>{const c=b.dataset.code;sel.has(c)?sel.delete(c):sel.add(c);const on=sel.has(c);b.classList.toggle('on',on);b.textContent=on?bar.dataset.added:bar.dataset.add;
bar.hidden=!sel.size;bar.querySelector('b').textContent=sel.size;
bar.querySelector('a').href='mailto:sales@flutexindustrial.com?subject='+encodeURIComponent('Torch RFQ')+'&body='+encodeURIComponent([...sel].map(x=>x+' | Qty: ').join('\n')+'\n\nDestination: ')});
})();
