'use strict';
const $ = s => document.querySelector(s);
const pick = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => [...a].sort(()=>Math.random()-.5);
const objects = ['uma chaleira metafisicamente contrariada','o espírito administrativo de um guarda-chuva','uma azeitona de convicções geométricas','a diplomacia entre um ornitorrinco e um carimbo','uma gaveta que desconhece a própria finalidade','o estatuto ontológico de uma vírgula','um abacaxi investido de prerrogativas diplomáticas','uma escada com pretensões filosóficas','o paradoxo existencial de uma meia sem par','uma geladeira que reivindica autonomia intelectual','um biscoito submetido a uma reforma epistemológica','o testemunho oral de uma couve-flor','um pinguim responsável pela ata de uma reunião','o protocolo de reconsideração de uma colher'];
const qualifiers = ['inexoravelmente','circunstancialmente','epistemologicamente','inadvertidamente','paradigmaticamente','inexplicavelmente','irrefutavelmente','transversalmente','hermeneuticamente','tacitamente'];
const actions = ['reivindicar a prerrogativa de permanecer inconclusivo','reformular a própria premissa sem consultar o universo','solicitar parecer à comissão de entidades imaginárias','instituir uma subcomissão para deliberar sobre a deliberação','proceder à reavaliação de sua existência meramente decorativa','deslocar o eixo do raciocínio para uma direção que não consta na bússola','protocolar a renúncia à obrigação de fazer sentido','promover a dissolução burocrática da lógica cartesiana','ressignificar retrospectivamente uma hipótese que jamais foi formulada','elaborar uma ata absolutamente incapaz de registrar o ocorrido','estabelecer a primazia da dúvida sobre a inexistência de certezas'];
const conclusions = ['a cor do argumento não corresponde necessariamente à temperatura da conclusão','a ausência de uma resposta não deve ser confundida com a presença de sua utilidade','toda explicação suficientemente extensa pode converter-se em seu próprio obstáculo','a realidade, quando examinada de costas, apresenta uma frente surpreendentemente posterior','a pertinência do assunto é inversamente proporcional à quantidade de envelopes disponíveis','a conclusão só será definitiva enquanto não for definitivamente revista','o que não se explica por si mesmo certamente pode ser explicado por algo que tampouco se explica','o princípio da circularidade recomenda retornar à origem sem jamais ter saído dela','nenhum entendimento será completo enquanto não houver uma comissão especializada em incompletude'];
const frames = [
(o,a,q,c)=>'Sob uma perspectiva rigorosamente '+q+' enviesada, convém considerar '+o+'. Não porque haja qualquer relação demonstrável entre essa entidade e a questão em apreço, mas precisamente porque a inexistência dessa conexão nos faculta uma liberdade interpretativa de magnitude quase imprudente. Dessa forma, ao '+a+', seríamos conduzidos à constatação de que '+c+'.',
(o,a,q,c)=>'Cumpre-nos, de igual maneira, introduzir nesta já voluptuosa tessitura argumentativa '+o+', cuja relevância, embora ainda não devidamente inventada, é '+q+' inquestionável. Imaginemos, a título meramente especulativo, que essa entidade venha a '+a+'. Estaríamos, então, diante de um fenômeno de tamanha complexidade que a única apreciação intelectualmente irresponsável, e portanto apropriada, consistiria em admitir que '+c+'.',
(o,a,q,c)=>'Não obstante as ponderações até aqui expendidas, seria sobremaneira temerário negligenciar '+o+'. A razão dessa imperiosa necessidade reside no fato de que, por um encadeamento '+q+' incompreensível de circunstâncias, o ato de '+a+' adquire contornos quase cerimoniais. É precisamente nesta inflexão que se cristaliza a formidável conclusão segundo a qual '+c+'. Aparentemente. Ou talvez não.',
(o,a,q,c)=>'Permita-me uma digressão de natureza absolutamente dispensável. Se a arquitetura do nosso raciocínio comportasse uma antessala, nela encontraríamos '+o+', envergando a solenidade de quem foi '+q+' convocado para '+a+'. Não há, a rigor, motivo algum para sustentar tal imagem. Justamente por esse motivo, defendê-la-ei com toda a veemência que a falta de fundamento me proporciona, uma vez que '+c+'.',
(o,a,q,c)=>'A problemática torna-se exponencialmente mais interessante quando arbitrariamente introduzimos '+o+' no epicentro da controvérsia. Tal gesto, '+q+' desprovido de pertinência temática, permitiria a qualquer observador medianamente desorientado '+a+'. Não se trata, veja bem, de elucidar o assunto, mas de conferir ao seu obscurecimento um verniz de respeitabilidade retórica. Prova disso é que '+c+'.',
(o,a,q,c)=>'É indispensável, neste exato instante da nossa jornada por territórios mentais não cartografados, tecer algumas considerações sobre '+o+'. A elevação dessa figura à condição de argumento central, '+q+' arbitrária, implica '+a+'. E se alguém objetar que semelhante procedimento não nos aproxima da resposta pretendida, tal objeção deverá ser acolhida com entusiasmo, posto que '+c+'.',
(o,a,q,c)=>'Por oportuno, e também por absoluta falta de oportunidade melhor, devemos abordar a eventual interferência de '+o+'. De acordo com uma teoria que acabo de conceber e à qual não concedo qualquer garantia de coerência, seria '+q+' pertinente '+a+'. Daí decorre, por um itinerário lógico cuja lógica foi extraviada pelos correios, a assertiva de que '+c+'.',
(o,a,q,c)=>'Há, todavia, outro elemento cuja presença se faz desnecessariamente imprescindível: '+o+'. A simples possibilidade de que o seu comportamento venha a propiciar a tentativa de '+a+' põe em evidência a maneira pela qual estamos '+q+' distanciados do objeto original desta consulta. Paradoxalmente, isso nos autoriza a insistir na tese de que '+c+'.'
];
const intros = [
'Excelentíssimo interlocutor, antes de me aventurar pela pantanosa e multifacetada senda de uma resposta que, sob circunstâncias ordinárias e na ausência de um incontornável apreço pela prolixidade, poderia ser reduzida a um número vergonhosamente diminuto de palavras, permito-me registrar que a indagação “{p}” suscita uma multiplicidade de desdobramentos cuja pertinência é, no mínimo, contestável. Seria de uma imprudência intelectualmente irreparável responder-lhe de imediato. É necessário, por conseguinte, instaurar um vastíssimo preâmbulo.',
'Diante da monumental tarefa de dissertar acerca de “{p}”, não posso furtar-me ao imperativo de esclarecer, preliminarmente, que esclarecer não constitui, necessariamente, o propósito fundamental deste esclarecimento. Ao contrário: trata-se de um exercício de dilatação semântica no qual cada palavra adicional, ainda que inteiramente supérflua, desempenha o papel indispensável de prolongar uma reflexão que a rigor nem deveria ter começado.',
'Prezado ser dotado da audácia interrogativa, recebo sua indagação — “{p}” — com a mais circunspecta solenidade. À guisa de prolegômenos, cumpre sublinhar que uma resposta direta seria redutiva, uma resposta indireta seria insuficientemente sinuosa e uma ausência de resposta seria, francamente, breve demais. Optarei, assim, por uma quarta via: uma excursão retórica de duração incompatível com a simplicidade da circunstância.',
'Inestimável consulente, a formulação “{p}” demanda uma abordagem de incomensurável envergadura, não porque o seu conteúdo a justifique, senão porque a minha inclinação para a verborragia não tolera a desoladora economia de uma resposta concisa. Antes mesmo de adentrarmos o cerne da questão, proponho uma análise de tudo aquilo que não constitui o seu cerne, para que, ao fim e ao cabo, possamos estar magnificamente distantes dele.'
];
const endings = [
'Em síntese — expressão cuja adoção, a esta altura, beira o mais descarado contrassenso —, devo asseverar que todas as considerações precedentes convergem para uma conclusão de notável amplitude e escassíssima serventia: a sua pergunta permanece uma pergunta. Não seria apropriado encerrá-la com uma resposta, pois isso representaria o fim prematuro da própria possibilidade de continuar discorrendo. Reitero, pois, ressalvadas as ressalvas relativas às ressalvas, que depende. De quê, exatamente, é uma questão cuja análise exigiria outro tratado.',
'Em conclusão, se é que semelhante denominação se aplica a um texto ostensivamente refratário à obrigação de concluir, podemos afirmar, com a cautela de quem sustenta uma escada horizontal, que aquilo que foi dito não foi necessariamente aquilo que se pretendia dizer. A utilidade das presentes elucubrações deverá ser apurada em ocasião oportuna por um grupo de trabalho ainda não constituído. Por ora, fico-lhe devendo uma resposta. Mas não palavras. Jamais palavras.',
'À luz de tudo quanto foi aqui desproporcionalmente expendido, é lícito concluir que a conclusão deve permanecer em regime de suspensão conclusiva. A questão inicial, enriquecida por uma quantidade formidável de considerações alheias a ela, retorna agora à sua condição primitiva, salvo pelo fato de que perdemos alguns minutos de nossas respectivas existências. Logo, a resposta é enfaticamente, solenemente e circunstancialmente: talvez. Com as devidas ressalvas.'
];
function generate(prompt){
 const cleaned=prompt.replace(/\s+/g,' ').trim(); const topic=cleaned.length>200?cleaned.slice(0,197)+'…':cleaned;
 const p=[pick(intros).replace('{p}',()=>topic)];
 const chosen=shuffle(objects);const order=shuffle(frames);
 for(let i=0;i<12;i++){
   p.push(order[i%order.length](chosen[i], pick(actions),pick(qualifiers),pick(conclusions)));
   if(i===5) p.push('Façamos, não obstante, uma pausa supostamente elucidativa para revisitar a indagação original: “'+topic+'”. A essa altura, seria natural supor que nos aproximamos de uma resposta. Tal suposição, embora compreensível, carece de amparo na documentação que nós mesmos ainda não confeccionamos. Retomemos, portanto, a marcha em direção ao lado oposto da clareza.');
 }
 p.push(pick(endings));return p;
}
const app=$('.app'),scroll=$('#scroll'),messages=$('#messages'),welcome=$('#welcome'),prompt=$('#prompt'),send=$('#send');
let chats=[],active=null,busy=false,run=0;
try{const saved=JSON.parse(localStorage.getItem('chatogpt-chats-v1')||'[]');if(Array.isArray(saved))chats=saved.filter(x=>x&&Array.isArray(x.messages)&&typeof x.id==='string').slice(0,20)}catch(e){}
function persist(){try{localStorage.setItem('chatogpt-chats-v1',JSON.stringify(chats.slice(0,20)))}catch(e){}}
function current(){return chats.find(c=>c.id===active)}
function makeId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function renderHistory(){
 const list=$('#history-list');list.replaceChildren();
 if(!chats.length){let p=document.createElement('p');p.className='history-empty';p.textContent='Nenhum devaneio por aqui.';list.append(p)}
 for(const chat of chats){const b=document.createElement('button');b.className='history-item'+(chat.id===active?' active':'');b.textContent=chat.title;b.title=chat.title;b.addEventListener('click',()=>{run++;busy=false;active=chat.id;render();closeMenu()});list.append(b)}
}
function copy(text,button){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>{button.textContent='✓ Copiado';setTimeout(()=>button.textContent='Copiar resposta',2000)}).catch(()=>fallback())}else fallback();
 function fallback(){let t=document.createElement('textarea');t.value=text;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();button.textContent=ok?'✓ Copiado':'Não foi possível copiar';setTimeout(()=>button.textContent='Copiar resposta',2000)}
}
function addMessage(m){
 const el=document.createElement('article');el.className='message '+m.role;
 if(m.role==='user'){el.textContent=m.text;messages.append(el);return el}
 const a=document.createElement('div');a.className='avatar';a.textContent='c.';a.setAttribute('aria-hidden','true');
 const content=document.createElement('div');content.className='answer';let h=document.createElement('h2');h.textContent='chatoGPT';content.append(h);
 if(m.pending){let p=document.createElement('p');p.className='typing';p.textContent=pick(['Deliberando sobre aspectos irrelevantes','Redigindo um preâmbulo desnecessário','Consultando a comissão imaginária','Alongando a resposta além do razoável']);content.append(p)}
 else {for(const para of m.paragraphs){let p=document.createElement('p');p.textContent=para;content.append(p)}
 let actions=document.createElement('div');actions.className='reply-actions';let cp=document.createElement('button');cp.textContent='Copiar resposta';cp.onclick=()=>copy(m.paragraphs.join('\n\n'),cp);let again=document.createElement('button');again.textContent='Outra divagação';again.onclick=()=>{if(!busy)submit(m.question)};actions.append(cp,again);content.append(actions)}
 el.append(a,content);messages.append(el);return el;
}
function updateSend(){send.disabled=busy||!prompt.value.trim()}
function render(){const chat=current();welcome.hidden=!!chat?.messages.length;welcome.style.display=chat?.messages.length?'none':'';messages.replaceChildren();if(chat)for(const m of chat.messages)addMessage(m);renderHistory();updateSend();scroll.scrollTop=chat?scroll.scrollHeight:0}
function resize(){prompt.style.height='auto';prompt.style.height=Math.min(prompt.scrollHeight,150)+'px';updateSend()}
function submit(value){
 const text=value.trim();if(!text||busy)return;
 if(!current()){active=makeId();chats.unshift({id:active,title:text.replace(/\s+/g,' ').slice(0,70),messages:[]})}
 const chat=current();chat.messages.push({role:'user',text});const pending={role:'assistant',pending:true};chat.messages.push(pending);busy=true;const token=++run;
 prompt.value='';resize();render();persist();
 setTimeout(()=>{
  if(token!==run){const i=chat.messages.indexOf(pending);if(i>=0){chat.messages[i]={role:'assistant',question:text,paragraphs:generate(text)};persist()}return}
  const reply={role:'assistant',question:text,paragraphs:generate(text)};const i=chat.messages.indexOf(pending);chat.messages[i]=reply;const previous=messages.lastElementChild;previous?.remove();const el=addMessage(reply);busy=false;updateSend();persist();scroll.scrollTo({top:el.offsetTop-scroll.offsetTop-18,behavior:'smooth'});
 },850+Math.random()*600);
}
$('#form').addEventListener('submit',e=>{e.preventDefault();submit(prompt.value)});
prompt.addEventListener('input',resize);prompt.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!send.disabled)submit(prompt.value)}});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>submit(b.dataset.prompt)));
$('#new').addEventListener('click',()=>{active=null;run++;busy=false;prompt.value='';resize();render();closeMenu();prompt.focus()});
function closeMenu(){app.classList.remove('open');$('#overlay').classList.remove('show');$('#menu').setAttribute('aria-expanded','false')}
$('#menu').addEventListener('click',()=>{const open=app.classList.toggle('open');$('#overlay').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',String(open))});
$('#overlay').addEventListener('click',closeMenu);
for(const chat of chats)chat.messages=chat.messages.filter(m=>m&&!m.pending);
render();resize();
