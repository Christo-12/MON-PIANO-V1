const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const N=['DO','DO♯','RÉ','RÉ♯','MI','FA','FA♯','SOL','SOL♯','LA','LA♯','SI'];
const lessons=[
[1,'Module 1 — Maîtrise du clavier','Découvrir l’organisation du clavier','Repérer les groupes de touches et retrouver les notes.',`<h3>1. Les deux familles de touches</h3><p>Le clavier comporte des touches blanches et noires. Les blanches portent les sept noms : DO, RÉ, MI, FA, SOL, LA et SI. Les noires servent notamment à jouer les dièses et les bémols.</p><h3>2. Le repère des deux touches noires</h3><p>Repère un groupe de deux touches noires. La touche blanche immédiatement à sa gauche est toujours un DO. À partir de ce DO, avance de touche blanche en touche blanche pour retrouver les autres notes.</p><h3>3. Le repère des trois touches noires</h3><p>La touche blanche immédiatement à gauche d’un groupe de trois touches noires est un FA.</p><div class="tip">Conseil : utilise les groupes de deux et trois touches noires comme repères visuels, plutôt que de compter depuis le bord du clavier.</div><h3>Pratique au synthétiseur</h3><ol><li>Retrouve chaque DO.</li><li>Joue DO, RÉ, MI, FA, SOL, LA, SI, DO.</li><li>Retrouve tous les FA.</li></ol>`],
[2,'Module 1 — Maîtrise du clavier','Tons et demi-tons','Comprendre la distance entre deux notes.',`<h3>1. Le demi-ton</h3><p>Sur le clavier, un demi-ton est le plus petit déplacement possible : vers la touche immédiatement voisine, blanche ou noire.</p><h3>2. Le ton</h3><p>Un ton équivaut à deux demi-tons. DO vers RÉ est un ton : DO–DO♯ puis DO♯–RÉ.</p><h3>3. Deux demi-tons naturels</h3><p>MI–FA et SI–DO sont des demi-tons : aucune touche noire ne se trouve entre ces notes.</p><div class="tip">Joue MI puis FA. Tu n'as avancé que d'une touche. Fais la même chose entre SI et DO.</div>`],
[3,'Module 1 — Maîtrise du clavier','Les octaves et les registres','Se repérer dans les zones graves et aiguës.',`<h3>1. Qu’est-ce qu’une octave ?</h3><p>Une octave est la distance entre une note et la prochaine note portant le même nom. Entre deux DO successifs, il y a 12 demi-tons.</p><h3>2. Grave et aigu</h3><p>Les notes situées à gauche du clavier sont plus graves. Celles situées à droite sont plus aiguës.</p><h3>3. Application musicale</h3><p>La main gauche joue souvent les notes graves ou l’accompagnement, tandis que la main droite joue la mélodie dans un registre plus aigu.</p><div class="tip">Joue un DO grave, puis le DO suivant. Écoute leur ressemblance et leur différence de hauteur.</div>`],
[4,'Module 2 — Gammes et tonalités','Construire la gamme de DO majeur','Découvrir la structure d’une gamme majeure.',`<h3>La formule de la gamme majeure</h3><p>Ton – Ton – Demi-ton – Ton – Ton – Ton – Demi-ton.</p><p>En DO majeur : DO, RÉ, MI, FA, SOL, LA, SI, DO.</p><div class="tip">Comprends les distances entre les notes : c’est ce qui permet de transposer une gamme.</div>`],
[5,'Module 3 — Construction des accords','Accords majeurs et mineurs','Construire un accord de trois notes.',`<h3>Accord majeur</h3><p>Fondamentale, tierce majeure et quinte juste. Exemple : DO–MI–SOL.</p><h3>Accord mineur</h3><p>Fondamentale, tierce mineure et quinte juste. Exemple : DO–MI♭–SOL.</p><div class="tip">Écoute successivement DO majeur et DO mineur. La tierce change, ce qui modifie la couleur de l’accord.</div>`],
[6,'Module 3 — Construction des accords','Les renversements','Jouer un même accord avec différentes notes à la basse.',`<h3>1. Position fondamentale</h3><p>Dans DO majeur, la fondamentale est à la basse : DO–MI–SOL.</p><h3>2. Premier renversement</h3><p>La tierce passe à la basse : MI–SOL–DO. Les notes restent celles du même accord.</p><h3>3. Deuxième renversement</h3><p>La quinte passe à la basse : SOL–DO–MI.</p><div class="tip">Sur ton piano, joue DO–MI–SOL, puis MI–SOL–DO, puis SOL–DO–MI. Écoute comment la couleur reste proche tout en changeant de position.</div>`],
[7,'Module 4 — Enchaînements harmoniques','La progression I–IV–V–I','Relier les accords pour accompagner une tonalité.',`<h3>1. Les degrés</h3><p>Dans la tonalité de DO majeur : I = DO majeur, IV = FA majeur et V = SOL majeur.</p><h3>2. La progression</h3><p>Joue DO – FA – SOL – DO. Cette progression crée une sensation de départ, de mouvement, de tension puis de retour.</p><h3>3. Travail pratique</h3><p>Joue chaque accord pendant quatre temps, lentement, avec le métronome réglé à 60 BPM.</p><div class="tip">Ne cherche pas la vitesse. Cherche des changements d’accords réguliers et propres.</div>`],
[8,'Module 5 — Rythme et coordination','Le rythme et la mesure','Stabiliser le tempo et compter en jouant.',`<h3>1. Le tempo</h3><p>Le tempo indique la vitesse de la pulsation, généralement exprimée en battements par minute (BPM).</p><h3>2. La mesure à quatre temps</h3><p>Compte régulièrement : 1 – 2 – 3 – 4. Le premier temps marque le début de chaque mesure.</p><h3>3. Exercice</h3><p>Règle le métronome à 60 BPM. Joue un DO sur chaque temps, puis un accord sur le premier temps seulement.</p><div class="tip">Augmente progressivement le tempo seulement lorsque tu peux jouer sans accélérer ni ralentir.</div>`],
[9,'Module 6 — Accompagnement','Accompagner avec la main gauche','Construire une base simple pour soutenir une mélodie.',`<h3>1. La basse fondamentale</h3><p>Commence par jouer la fondamentale de l’accord avec la main gauche, dans un registre grave.</p><h3>2. Basse puis accord</h3><p>Joue la fondamentale sur le premier temps, puis l’accord avec la main droite sur le temps suivant.</p><h3>3. Coordination</h3><p>Travaille lentement DO grave puis DO–MI–SOL. Répète le même principe avec FA et SOL.</p><div class="tip">Garde les épaules détendues et évite de regarder constamment tes mains : mémorise les formes.</div>`],
[10,'Module 7 — Improvisation','Premiers pas en improvisation','Créer une phrase musicale sans partition.',`<h3>1. La gamme pentatonique de DO</h3><p>Utilise DO, RÉ, MI, SOL et LA. Ces cinq notes constituent une base simple pour explorer des mélodies.</p><h3>2. Construire un motif</h3><p>Choisis trois ou quatre notes, crée une courte phrase, puis répète-la en changeant sa fin.</p><h3>3. Dialogue musical</h3><p>Joue une phrase avec la main droite, laisse un espace, puis réponds avec une autre phrase. Garde une pulsation régulière.</p><div class="tip">L’improvisation commence par l’écoute : chante une idée avant de la chercher sur le clavier.</div>`]
];
let scores=JSON.parse(localStorage.mpScores||'[]');
let passed=JSON.parse(localStorage.mpPassed||'{}'), attempts=JSON.parse(localStorage.mpAttempts||'{}');
let micPassed=JSON.parse(localStorage.mpMicPassed||'{}');
let practiceDates=JSON.parse(localStorage.mpPracticeDates||'[]');
let done=Object.keys(passed).filter(k=>passed[k]).map(Number);
const PASS_MARK=70;
function save(){localStorage.mpDone=JSON.stringify(done);localStorage.mpScores=JSON.stringify(scores);localStorage.mpPassed=JSON.stringify(passed);localStorage.mpAttempts=JSON.stringify(attempts);localStorage.mpMicPassed=JSON.stringify(micPassed);localStorage.mpPracticeDates=JSON.stringify(practiceDates)}
function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function markPractice(){const d=localDay();if(!practiceDates.includes(d)){practiceDates.push(d);practiceDates=practiceDates.slice(-90);save()}home()}
function streak(){let n=0,d=new Date();for(let i=0;i<365;i++){let key=localDay(new Date(d.getFullYear(),d.getMonth(),d.getDate()-i));if(practiceDates.includes(key))n++;else if(i>0)break}return n}
function isUnlocked(id){return id===1 || !!passed[id-1]}
function lessonStatus(id){return passed[id]?'Réussie ✓':isUnlocked(id)?'À étudier':'Verrouillée 🔒'}
function nav(id){stopMicPractice();if(metroTimer){clearInterval(metroTimer);metroTimer=null;$('#metroToggle').textContent='▶ Démarrer le métronome'};$$('.page').forEach(x=>x.classList.toggle('on',x.id===id));$$('.tab').forEach(x=>x.classList.toggle('on',x.dataset.page===id));if(id==='courses')renderCourses();if(id==='progress')renderProgress();scrollTo(0,0)}
$$('.tab').forEach(b=>b.onclick=()=>nav(b.dataset.page));$$('[data-go]').forEach(b=>b.onclick=()=>nav(b.dataset.go));
function home(){ $('#hLessons').textContent=done.length;$('#hScore').textContent=scores.length?Math.round(scores.at(-1))+'%':'—';$('#hDays').textContent=streak()}
const tests={
1:[
["Combien de noms de notes naturelles existe-t-il ?",["5","6","7","8"],2],
["Quelle touche blanche se trouve juste à gauche d’un groupe de deux touches noires ?",["DO","FA","SOL","SI"],0],
["Quelle touche blanche se trouve juste à gauche d’un groupe de trois touches noires ?",["DO","RÉ","FA","LA"],2],
["Quel est l’ordre des notes naturelles ?",["DO RÉ MI FA SOL LA SI","DO MI RÉ FA LA SOL SI","RÉ MI FA SOL LA SI DO","DO RÉ FA MI SOL SI LA"],0],
["Comment retrouver rapidement les DO sur le clavier ?",["À droite des groupes de trois noires","À gauche des groupes de deux noires","Entre deux groupes de trois noires","À droite de chaque touche noire"],1],
["Les touches noires sont notamment utilisées pour jouer…",["Les notes altérées","Uniquement les DO","Uniquement les notes graves","Les silences"],0],
["Combien de touches noires trouve-t-on dans un groupe complet ?",["2","3","4","5"],1],
["Après SI, quelle note recommence le cycle des notes naturelles ?",["FA","SOL","DO","MI"],2],
["Quelle touche blanche se trouve entre DO et MI ?",["FA","RÉ","SOL","SI"],1],
["Le clavier est organisé en…",["Groupes répétitifs de touches","Une suite sans répétition","Groupes de quatre touches blanches","Groupes de cinq touches noires uniquement"],0]],
2:[
["Un demi-ton correspond à…",["Deux touches","La distance entre deux touches voisines","Deux tons","Une octave"],1],
["Un ton équivaut à…",["Un demi-ton","Deux demi-tons","Trois demi-tons","Une octave"],1],
["Entre MI et FA, il y a…",["Un ton","Un ton et demi","Un demi-ton","Deux tons"],2],
["Entre SI et DO, il y a…",["Un demi-ton","Un ton","Deux tons","Trois demi-tons"],0],
["Combien de demi-tons séparent DO et RÉ ?",["1","2","3","4"],1],
["Combien de demi-tons séparent FA et SOL ?",["1","2","3","4"],1],
["Combien de demi-tons séparent DO et DO♯ ?",["1","2","3","4"],0],
["Quelle paire de notes naturelles est séparée par un demi-ton ?",["DO-RÉ","RÉ-MI","MI-FA","FA-SOL"],2],
["Quelle paire de notes naturelles est aussi séparée par un demi-ton ?",["LA-SI","SI-DO","DO-RÉ","SOL-LA"],1],
["Un déplacement de deux touches voisines sur le clavier correspond généralement à…",["Un ton","Une octave","Un demi-ton","Une quinte"],0]],
3:[
["Une octave contient…",["7 demi-tons","10 demi-tons","12 demi-tons","14 demi-tons"],2],
["Deux notes séparées d’une octave portent…",["Toujours des noms différents","Le même nom","Toujours la même fréquence","Aucune relation"],1],
["Les notes les plus graves se trouvent généralement…",["À gauche","À droite","Au centre seulement","Au-dessus du clavier"],0],
["Les notes les plus aiguës se trouvent généralement…",["À gauche","À droite","En dessous","Sur les touches noires uniquement"],1],
["Quel rôle est souvent confié à la main gauche ?",["La mélodie uniquement","L’accompagnement ou les basses","Les notes les plus aiguës","Aucun rôle"],1],
["Quel rôle est souvent confié à la main droite ?",["La mélodie","Les basses uniquement","Les pédales","Les silences"],0],
["Deux DO séparés d’une octave ont-ils le même nom ?",["Oui","Non","Seulement sur un orgue","Seulement sur un piano"],0],
["Quand on se déplace vers la droite du clavier, les sons deviennent généralement…",["Plus graves","Plus aigus","Plus faibles obligatoirement","Identiques"],1],
["Combien de notes chromatiques séparent un DO d’un DO à l’octave supérieure ?",["7","8","10","12"],3],
["Une octave est un intervalle entre…",["Deux notes de même nom à des hauteurs différentes","Deux notes voisines","Deux accords mineurs","Deux touches noires voisines"],0]],
4:[
["Quelle est la formule de la gamme majeure ?",["T-T-D-T-T-T-D","T-D-T-T-D-T-T","D-T-T-T-T-D-T","T-T-T-D-T-T-D"],0],
["Quelle note vient après MI dans DO majeur ?",["RÉ","FA","SOL","LA"],1],
["Quelle note vient après SI dans la gamme de DO majeur ?",["LA","DO","RÉ","MI"],1],
["Entre MI et FA, la distance est…",["Un ton","Un demi-ton","Deux tons","Trois demi-tons"],1],
["Combien de notes différentes compte la gamme de DO majeur avant de revenir au DO ?",["5","6","7","8"],2],
["Quel intervalle sépare les degrés III et IV de la gamme majeure ?",["Un ton","Un demi-ton","Deux tons","Une octave"],1],
["Quel est le premier degré de la gamme de DO majeur ?",["DO","RÉ","MI","SOL"],0],
["Quelle note est le cinquième degré de DO majeur ?",["FA","SOL","LA","SI"],1],
["Combien de tons successifs y a-t-il au début de la formule majeure ?",["1","2","3","4"],1],
["Quelle note vient juste avant SI dans la gamme de DO majeur ?",["SOL","LA","DO","MI"],1]],
5:[
["Quelles notes forment l’accord de DO majeur ?",["DO-MI-SOL","DO-MI♭-SOL","DO-FA-LA","DO-RÉ-SOL"],0],
["Quelles notes forment l’accord de DO mineur ?",["DO-MI-SOL","DO-MI♭-SOL","DO-FA-SOL","DO-RÉ-LA"],1],
["La note qui définit la qualité majeure ou mineure est principalement…",["La fondamentale","La tierce","La quinte","L’octave"],1],
["Un accord de trois sons est appelé…",["Une gamme","Une triade","Un intervalle","Une octave"],1],
["Dans DO-MI-SOL, DO est…",["La tierce","La quinte","La fondamentale","La sensible"],2],
["Dans DO-MI-SOL, MI est…",["La fondamentale","La tierce","La quinte","L’octave"],1],
["Dans DO-MI-SOL, SOL est…",["La fondamentale","La tierce","La quinte","La septième"],2],
["Quel élément change entre DO majeur et DO mineur ?",["La fondamentale","La tierce","La quinte","Le nom de l’accord"],1],
["Un accord mineur possède une tierce…",["Majeure","Mineure","Juste augmentée","Diminuée de deux octaves"],1],
["Quelle note transforme DO-MI-SOL en DO mineur ?",["MI♭","FA","SOL♯","RÉ"],0]],
6:[
["Dans DO majeur, quelles notes forment la position fondamentale ?",["DO-MI-SOL","MI-SOL-DO","SOL-DO-MI","DO-FA-SOL"],0],
["Dans le premier renversement de DO majeur, quelle note est à la basse ?",["DO","MI","SOL","SI"],1],
["Dans le deuxième renversement de DO majeur, quelle note est à la basse ?",["DO","MI","SOL","LA"],2],
["Un renversement change principalement…",["Les notes de l’accord","L’ordre des notes et la basse","La tonalité","Le tempo"],1],
["MI-SOL-DO est…",["DO majeur au premier renversement","DO mineur","SOL majeur","FA majeur"],0],
["Combien de notes différentes contient une triade ?",["2","3","4","5"],1],
["Quel est l’intérêt pratique des renversements ?",["Éviter tous les accords","Faciliter les transitions entre accords","Changer le tempo","Remplacer la mélodie"],1],
["SOL-DO-MI correspond à…",["La position fondamentale de DO","Le deuxième renversement de DO","DO mineur","SOL mineur"],1],
["La note la plus grave d’un accord est appelée…",["La basse","La sensible","La mesure","La cadence"],0],
["Un accord renversé conserve-t-il ses notes constitutives ?",["Oui","Non","Seulement en mineur","Seulement à l’orgue"],0]],
7:[
["Dans DO majeur, le degré I correspond à…",["DO majeur","FA majeur","SOL majeur","LA mineur"],0],
["Dans DO majeur, le degré IV correspond à…",["RÉ mineur","FA majeur","SOL majeur","DO majeur"],1],
["Dans DO majeur, le degré V correspond à…",["MI mineur","FA majeur","SOL majeur","LA mineur"],2],
["Quelle est la progression I–IV–V–I en DO majeur ?",["DO-FA-SOL-DO","DO-SOL-FA-DO","FA-DO-SOL-FA","SOL-FA-DO-SOL"],0],
["Quel accord donne souvent une sensation de tension avant le retour au I ?",["I","IV","V","I mineur"],2],
["Pourquoi travailler les changements d’accords lentement ?",["Pour stabiliser la coordination","Pour jouer moins de notes","Pour changer de tonalité à chaque mesure","Pour éviter le rythme"],0],
["Quel accord vient après FA dans la progression I–IV–V–I ?",["DO","SOL","LA mineur","RÉ mineur"],1],
["Le chiffre romain V désigne…",["Le cinquième degré","Le cinquième temps","La cinquième octave","Le cinquième renversement"],0],
["Une progression harmonique est…",["Une succession d’accords","Une seule note tenue","Une gamme chromatique","Un type de pédale"],0],
["Dans I–IV–V–I, le dernier I représente…",["Le retour à l’accord de tonique","Un changement de mesure","Une nouvelle octave obligatoire","Un silence"],0]],
8:[
["BPM signifie…",["Battements par minute","Basses par mesure","Blanches par mélodie","Notes par octave"],0],
["À 60 BPM, combien de pulsations y a-t-il en une minute ?",["30","60","90","120"],1],
["Dans une mesure à 4 temps, on compte…",["1-2","1-2-3","1-2-3-4","1-2-3-4-5"],2],
["Le métronome sert principalement à…",["Garder une pulsation régulière","Accorder automatiquement le piano","Choisir les accords","Lire les partitions"],0],
["Quand tu augmentes le BPM, le tempo devient…",["Plus lent","Plus rapide","Identique","Silencieux"],1],
["Que faut-il privilégier au début ?",["La vitesse","La régularité","Le volume maximal","Les grands sauts"],1],
["Le premier temps d’une mesure est souvent appelé…",["Le temps fort","La sensible","La tierce","Le silence final"],0],
["Un tempo de 120 BPM est…",["Plus lent que 60 BPM","Deux fois plus rapide que 60 BPM","Identique à 60 BPM","Sans pulsation"],1],
["Pour travailler la coordination, il est utile de…",["Commencer lentement","Jouer toujours au hasard","Accélérer dès la première erreur","Ignorer la pulsation"],0],
["Le rythme organise…",["La durée et l’accentuation des sons","Uniquement la hauteur","Uniquement les noms de notes","La taille du clavier"],0]],
9:[
["Quel rôle peut jouer la main gauche dans un accompagnement simple ?",["Jouer les basses","Jouer uniquement la mélodie aiguë","Régler le volume","Changer les sons du téléphone"],0],
["La fondamentale d’un accord DO majeur est…",["MI","SOL","DO","SI"],2],
["Dans un accompagnement basse puis accord, on peut jouer…",["La basse puis l’accord","Deux mélodies sans pulsation","Uniquement des silences","La gamme chromatique entière"],0],
["Pourquoi travailler lentement les deux mains ?",["Pour coordonner les gestes","Pour éviter d’écouter","Pour supprimer les accords","Pour accélérer les erreurs"],0],
["Quel accord correspond à FA-LA-DO ?",["FA majeur","FA mineur","DO majeur","SOL majeur"],0],
["Dans SOL-SI-RÉ, quelle est la fondamentale ?",["SI","RÉ","SOL","LA"],2],
["Un accompagnement sert à…",["Soutenir la mélodie","Remplacer toute pulsation","Jouer toujours plus fort","Supprimer l’harmonie"],0],
["Quel geste favorise une bonne pratique ?",["Garder les épaules détendues","Crisper les poignets","Appuyer au maximum","Bloquer la respiration"],0],
["Une basse fondamentale joue souvent…",["La fondamentale de l’accord","La tierce uniquement","Une note aléatoire","Un accord différent à chaque temps"],0],
["La coordination des mains se développe avec…",["La répétition progressive","La précipitation","L’absence de tempo","Le hasard uniquement"],0]],
10:[
["Quelles notes forment la pentatonique majeure de DO ?",["DO-RÉ-MI-SOL-LA","DO-RÉ-MI-FA-SOL","DO-MI-FA-SOL-SI","RÉ-MI-FA-SOL-LA"],0],
["Improviser signifie…",["Créer une musique spontanément","Lire une partition obligatoire","Jouer toujours la même gamme","Ne pas écouter"],0],
["Un motif musical est…",["Une courte idée reconnaissable","Une pédale","Un accord de quatre notes obligatoirement","Une mesure sans son"],0],
["Pourquoi répéter un motif en changeant sa fin ?",["Créer une variation","Supprimer la mélodie","Changer le diapason","Arrêter le tempo"],0],
["Quelles notes de la gamme pentatonique de DO sont absentes ?",["FA et SI","DO et SOL","RÉ et LA","MI et DO"],0],
["Une bonne première étape pour improviser est de…",["Chanter une idée puis la jouer","Jouer le plus vite possible","Utiliser toutes les touches","Éviter toute répétition"],0],
["Le dialogue musical consiste à…",["Jouer une phrase puis y répondre","Jouer toutes les notes ensemble","Supprimer les silences","Changer d’instrument à chaque note"],0],
["Laisser un espace entre deux phrases permet…",["De respirer musicalement","De perdre le tempo obligatoirement","D’effacer l’accord","De changer de clavier"],0],
["Pour improviser sur un accompagnement, il est utile de connaître…",["La tonalité et les accords","Uniquement le nom du piano","La marque du téléphone","La couleur des touches"],0],
["Le but de l’improvisation guidée est d’abord…",["Construire des idées cohérentes","Jouer sans écouter","Éviter toute structure","Mémoriser une partition entière"],0]]
};
let testIndex=0,testScore=0,testChosen=false;
function renderCourses(){
 const levels=[
  {name:'DÉBUTANT',range:[1,4],desc:'Repérer les notes, comprendre le clavier et jouer les premières gammes.',icon:'🌱'},
  {name:'INTERMÉDIAIRE',range:[5,7],desc:'Construire les accords, les renversements et les enchaînements harmoniques.',icon:'🎼'},
  {name:'AVANCÉ',range:[8,10],desc:'Développer l’oreille, accompagner et commencer à improviser.',icon:'🎹'}
 ];
 $('#courseList').innerHTML=levels.map((lv,idx)=>{
  const ids=lessons.filter(l=>l[0]>=lv.range[0]&&l[0]<=lv.range[1]);
  const unlocked=idx===0||!!passed[lv.range[0]-1];
  const count=ids.filter(l=>passed[l[0]]).length;
  const pct=Math.round(count/ids.length*100);
  return `<section class="level-card ${unlocked?'':'level-locked'}"><div class="level-top"><div><small>PARCOURS ${idx+1}</small><h2>${lv.icon} ${lv.name}</h2><p>${lv.desc}</p></div><span class="level-count">${count}/${ids.length}</span></div><div class="bar"><i style="width:${pct}%"></i></div>${!unlocked?'<p class="level-lock">🔒 Termine le niveau précédent pour accéder à ce parcours.</p>':''}${ids.map(l=>{let can=unlocked&&isUnlocked(l[0]),ok=!!passed[l[0]];return `<div class="lessonrow"><div><b>${l[0]}. ${l[2]}</b><small>${l[3]} • ${lessonStatus(l[0])}${attempts[l[0]]?' • '+attempts[l[0]]+' tentative(s)':''}${l[0]>=5&&l[0]<=7?' • pratique micro obligatoire':''}</small></div><button data-open="${l[0]}" ${can?'':'disabled'}>${ok?'Revoir':can?'Étudier':'🔒'}</button></div>`}).join('')}</section>`;
 }).join('');
 $$('[data-open]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.open));
}
function openLesson(id){
 if(!isUnlocked(id))return;
 let l=lessons.find(x=>x[0]===id);
 $('#lesson').hidden=false;
 $('#lesson').innerHTML=`<div class="lessonbody"><button class="secondary" id="back">← Retour aux modules</button><p class="eyebrow">LEÇON ${id}</p><h2>${l[2]}</h2><p class="muted">${l[3]}</p>${l[4]}${id>=5&&id<=7?micPracticeHTML(id):''}<div class="tip"><b>Validation obligatoire</b><br>Obtiens au moins ${PASS_MARK}% au test. Pour les leçons 5 à 7, tu dois également réussir l’exercice pratique au microphone pour débloquer la suite.</div><button class="gold" id="beginTest" ${id>=5&&id<=7&&!micPassed[id]?'disabled':''}>Passer le test de la leçon →</button>${passed[id]?'<p class="good">Cette leçon est déjà validée. La leçon suivante est débloquée.</p>':''}</div>`;
 $('#back').onclick=()=>{stopMicPractice();$('#lesson').hidden=true;renderCourses()};
 $('#beginTest').onclick=()=>startLessonTest(id);
 $('#lesson').scrollIntoView({behavior:'smooth'});markPractice();if(id>=5&&id<=7)setupMicPractice(id);
}
function startLessonTest(id){
 stopMicPractice();testIndex=0;testScore=0;testChosen=false;
 renderLessonQuestion(id);
}
function renderLessonQuestion(id){
 testChosen=false;
 let questions=tests[id],q=questions[testIndex];
 $('#lesson').innerHTML=`<div class="lessonbody"><button class="secondary" id="quitTest">← Retour à la leçon</button><p class="eyebrow">ÉVALUATION • LEÇON ${id}</p><div class="between"><h2>Question ${testIndex+1} / ${questions.length}</h2><span class="pill">Minimum ${PASS_MARK}%</span></div><p>${q[0]}</p><div class="answers">${q[1].map((a,i)=>`<button data-test-answer="${i}">${a}</button>`).join('')}</div><p id="testFeedback" aria-live="polite"></p><button class="gold" id="testNext" disabled>${testIndex===questions.length-1?'Terminer le test':'Question suivante →'}</button></div>`;
 $('#quitTest').onclick=()=>openLesson(id);
 $$('[data-test-answer]').forEach(b=>b.onclick=()=>chooseLessonAnswer(id,+b.dataset.testAnswer));
 $('#testNext').onclick=()=>{if(testIndex<questions.length-1){testIndex++;renderLessonQuestion(id)}else finishLessonTest(id)};
}
function chooseLessonAnswer(id,answer){
 if(testChosen)return;testChosen=true;
 let q=tests[id][testIndex],correct=answer===q[2];if(correct)testScore++;
 $$('[data-test-answer]').forEach(b=>{b.disabled=true;if(+b.dataset.testAnswer===q[2])b.classList.add('selected')});
 $('#testFeedback').textContent=correct?'Bonne réponse !':'Réponse incorrecte. La bonne réponse est : '+q[1][q[2]]+'.';
 $('#testFeedback').className=correct?'good':'bad';$('#testNext').disabled=false;
}
function finishLessonTest(id){
 let percent=Math.round(testScore/tests[id].length*100);
 attempts[id]=(attempts[id]||0)+1;
 scores.push(percent);
 let practicalRequired=id>=5&&id<=7;let practicalOK=!practicalRequired||!!micPassed[id];if(percent>=PASS_MARK&&practicalOK){passed[id]=true;if(!done.includes(id))done.push(id)}
 save();home();renderProgress();
 let next=lessons.find(l=>l[0]===id+1);
 $('#lesson').innerHTML=`<div class="lessonbody"><p class="eyebrow">RÉSULTAT DE L’ÉVALUATION</p><h2>${percent>=PASS_MARK&&(!(id>=5&&id<=7)||micPassed[id])?'Félicitations ! Leçon validée.':percent>=PASS_MARK&&id>=5&&id<=7?'Test théorique réussi, pratique à valider.':'Tu y es presque !'}</h2><p class="muted">Leçon ${id} • ${testScore}/${tests[id].length} bonnes réponses</p><div class="stats"><div><b>${percent}%</b><small>Ton résultat</small></div><div><b>${PASS_MARK}%</b><small>Note minimale</small></div><div><b>${attempts[id]}</b><small>Tentative(s)</small></div></div><p class="${percent>=PASS_MARK?'good':'bad'}">${percent>=PASS_MARK&&(!(id>=5&&id<=7)||micPassed[id])?'La leçon suivante est maintenant débloquée.':percent>=PASS_MARK&&id>=5&&id<=7?'Le test est réussi, mais la pratique au microphone reste obligatoire.':'La leçon suivante reste verrouillée. Révise le cours et retente le test.'}</p><button class="gold" id="retry">${percent>=PASS_MARK?'Revoir la leçon':'Recommencer le test'}</button> <button class="secondary" id="toCourses">Voir les modules</button></div>`;
 $('#retry').onclick=()=>percent>=PASS_MARK&&(!(id>=5&&id<=7)||micPassed[id])?openLesson(id):percent>=PASS_MARK?openLesson(id):startLessonTest(id);
 $('#toCourses').onclick=()=>{$('#lesson').hidden=true;renderCourses()};
 renderCourses();
}

function micPracticeHTML(id){return `<div class="panel mic-panel"><p class="eyebrow">ÉPREUVE PRATIQUE OBLIGATOIRE</p><h3>Joue sur ton piano physique</h3><p class="muted">Choisis l’accord demandé, autorise le microphone et joue les trois notes ensemble. Le système analyse plusieurs fenêtres audio avant de valider les classes de notes de l’accord. Il ne vérifie pas encore le doigté, l’octave, l’inversion ni le rythme. Aucun son n’est enregistré ni envoyé.</p><label>Accord à jouer<select id="micChord"><option value="C">DO majeur — DO MI SOL</option><option value="Cm">DO mineur — DO MI♭ SOL</option><option value="F">FA majeur — FA LA DO</option><option value="G">SOL majeur — SOL SI RÉ</option><option value="Am">LA mineur — LA DO MI</option><option value="Dm">RÉ mineur — RÉ FA LA</option></select></label><p id="micExpected" class="mic-expected">Notes attendues : DO, MI, SOL</p><button class="gold" id="micStart">🎙 Autoriser le microphone</button><p id="micStatus" aria-live="polite">En attente de ton autorisation.</p><div class="mic-meter"><i id="micMeter"></i></div><p id="micDetected" class="muted">Notes détectées : —</p><p id="micStability" class="muted">Joue les notes ensemble et maintiens-les.</p><button class="secondary" id="micCheck" disabled>Vérifier l’accord</button><p id="micResult" aria-live="polite">${micPassed[id]?'✓ Épreuve pratique déjà validée.':''}</p><small class="muted">Pour de meilleurs résultats : joue les notes ensemble, maintiens-les 2 à 3 secondes, place le téléphone près du piano et évite les bruits ambiants. La détection reste dépendante du micro et du timbre de l’instrument.</small></div>`}
const chordNotes={C:[0,4,7],Cm:[0,3,7],F:[5,9,0],G:[7,11,2],Am:[9,0,4],Dm:[2,5,9]};
let micStream=null,micCtx=null,micAnalyser=null,micBuffer=null,micActive=false,micCurrent=new Set(),micStable={};
function noteName(pc){return ['DO','DO♯','RÉ','MI♭','MI','FA','FA♯','SOL','LA♭','LA','SI♭','SI'][pc]}
function setupMicPractice(id){
 const select=$('#micChord'),start=$('#micStart'),check=$('#micCheck');if(!select||!start||!check)return;
 const expected=()=>chordNotes[select.value];
 const updateExpected=()=>{$('#micExpected').textContent='Notes attendues : '+expected().map(noteName).join(' – ');$('#micResult').textContent='';};
 select.onchange=()=>{micCurrent=new Set();micStable={};$('#micMeter').style.width='0%';$('#micDetected').textContent='Notes détectées : —';updateExpected()};updateExpected();
 start.onclick=async()=>{try{
  if(!navigator.mediaDevices?.getUserMedia)throw new Error('Microphone indisponible. Utilise Chrome avec HTTPS.');
  micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});
  micCtx=new(window.AudioContext||window.webkitAudioContext)();await micCtx.resume();
  const source=micCtx.createMediaStreamSource(micStream);micAnalyser=micCtx.createAnalyser();micAnalyser.fftSize=32768;micAnalyser.smoothingTimeConstant=.55;source.connect(micAnalyser);
  micBuffer=new Float32Array(micAnalyser.frequencyBinCount);micCurrent=new Set();micStable={};micActive=true;start.disabled=true;start.textContent='Microphone actif';$('#micStatus').textContent='Je t’écoute. Joue '+expected().map(noteName).join(' – ')+' ensemble.';check.disabled=false;micListenLoop();
 }catch(e){$('#micStatus').textContent='Impossible d’activer le microphone : '+(e.message||e.name)+'. Vérifie l’autorisation dans Chrome.';}};
 check.onclick=()=>{let wanted=expected(),ok=wanted.every(n=>(micStable[n]||0)>=8);if(ok){micPassed[id]=true;save();$('#micResult').textContent='Excellent ! Les trois notes ont été reconnues de façon stable. Épreuve pratique validée.';$('#micResult').className='good';$('#beginTest').disabled=false;$('#beginTest').textContent='Passer le test de la leçon →';}else{let missing=wanted.filter(n=>(micStable[n]||0)<8);$('#micResult').textContent='Pas encore validé. Notes à stabiliser : '+missing.map(noteName).join(', ')+'. Maintiens l’accord et réessaie.';$('#micResult').className='bad';}};
}
function micListenLoop(){
 if(!micActive||!micAnalyser)return;
 micAnalyser.getFloatFrequencyData(micBuffer);const binHz=micCtx.sampleRate/micAnalyser.fftSize;let peaks=[];
 for(let i=3;i<micBuffer.length-3;i++){let db=micBuffer[i];if(db>-68&&db>micBuffer[i-1]&&db>=micBuffer[i+1]){let hz=i*binHz;if(hz>100&&hz<1000){let midi=69+12*Math.log2(hz/440),near=Math.round(midi),cents=Math.abs(midi-near)*100;if(cents<38)peaks.push({pc:((near%12)+12)%12,db});}}}
 let frame=new Set();peaks.sort((a,b)=>b.db-a.db).forEach(p=>frame.add(p.pc));let wanted=chordNotes[$('#micChord').value];
 wanted.forEach(pc=>{micStable[pc]=frame.has(pc)?Math.min(20,(micStable[pc]||0)+1):Math.max(0,(micStable[pc]||0)-1)});
 micCurrent=frame;let count=wanted.filter(pc=>(micStable[pc]||0)>=3).length;$('#micMeter').style.width=Math.round(count/3*100)+'%';$('#micDetected').textContent='Notes entendues : '+(frame.size?[...frame].map(noteName).join(', '):'aucune note stable');$('#micStability').textContent='Stabilité : '+count+'/3 notes';requestAnimationFrame(micListenLoop);
}
function stopMicPractice(){micActive=false;if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}if(micCtx){micCtx.close().catch(()=>{});micCtx=null}}
let ctx,master,voices=new Map(),inst='piano',sustained=new Set();
function audio(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume();return ctx}
function hz(m){return 440*2**((m-69)/12)}
function play(m){if(voices.has(m))return;let c=audio(),g=c.createGain(),a=c.createOscillator(),b=c.createOscillator();let vol=+$('#volume').value/100;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol*.16),c.currentTime+.02);if(inst==='piano'){a.type='triangle';b.type='sine';b.frequency.value=hz(m)*2.01}else if(inst==='organ'){a.type='sine';b.type='sine';b.frequency.value=hz(m)*2}else{a.type='sawtooth';b.type='triangle';b.frequency.value=hz(m)*1.005}a.frequency.value=hz(m);a.connect(g);b.connect(g);g.connect(master);a.start();b.start();voices.set(m,{g,a,b})}
function stop(m){let v=voices.get(m);if(!v)return;if($('#sustain').checked){sustained.add(m);return}releaseVoice(m)}
function releaseVoice(m){let v=voices.get(m);if(!v)return;v.g.gain.cancelScheduledValues(audio().currentTime);v.g.gain.setTargetAtTime(.0001,audio().currentTime,.04);setTimeout(()=>{try{v.a.stop();v.b.stop()}catch(e){}voices.delete(m);sustained.delete(m)},220)}
$('#sustain').onchange=e=>{if(!e.target.checked)[...sustained].forEach(releaseVoice)}
function makeKeys(){let start=(+$('#octave').value+1)*12,el=$('#keys');el.innerHTML='';for(let m=start;m<start+36;m++){let name=N[m%12],black=name.includes('♯'),k=document.createElement('button');k.className='key '+(black?'black':'white');k.innerHTML=$('#names').checked?name:'';k.setAttribute('aria-label',name);let down=e=>{e.preventDefault();if(k.classList.contains('active'))return;k.classList.add('active');play(m);$('#playing').textContent='Note jouée : '+name};let up=e=>{e.preventDefault();k.classList.remove('active');stop(m)};k.onpointerdown=down;k.onpointerup=up;k.onpointerleave=e=>{if(e.buttons)up(e)};k.onpointercancel=up;el.append(k)}}
$('#instrument').onchange=e=>inst=e.target.value;$('#octave').onchange=makeKeys;$('#names').onchange=makeKeys;$('#volume').oninput=e=>{if(master)master.gain.value=e.target.value/100};makeKeys();
$('#scale').onclick=async()=>{let s=(+$('#octave').value+1)*12;for(let n of [0,2,4,5,7,9,11,12]){play(s+n);await new Promise(r=>setTimeout(r,330));stop(s+n)}};
const chordCatalog=[['DO majeur','C',[60,64,67]],['DO mineur','Cm',[60,63,67]],['FA majeur','F',[65,69,72]],['SOL majeur','G',[67,71,74]],['LA mineur','Am',[69,72,76]],['RÉ mineur','Dm',[62,65,69]]];
function playChord(notes){notes.forEach(n=>play(n));setTimeout(()=>notes.forEach(stop),900)}
function renderChordButtons(target){let el=$(target);if(!el)return;el.innerHTML=chordCatalog.map(([name,key,notes])=>`<button class="chord-card" data-chord="${key}"><b>${name}</b><small>${notes.map(n=>N[n%12]).join(' – ')}</small><span>▶ Écouter</span></button>`).join('');el.querySelectorAll('[data-chord]').forEach(b=>b.onclick=()=>{audio();let item=chordCatalog.find(x=>x[1]===b.dataset.chord);playChord(item[2]);markPractice()})}
renderChordButtons('#chordLibrary');renderChordButtons('#trainingChords');
let metroTimer=null,metroCount=0,metroOsc=null;
function metroTick(){let c=audio(),beat=metroCount%(+$('#meter').value);let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=beat===0?1200:800;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(beat===0?.22:.12,c.currentTime+.004);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.07);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.08);$('#metroBeat').textContent='Temps '+(beat+1)+' / '+$('#meter').value;metroCount++}
$('#bpm').oninput=e=>$('#bpmValue').textContent=e.target.value+' BPM';
$('#metroToggle').onclick=()=>{if(metroTimer){clearInterval(metroTimer);metroTimer=null;$('#metroToggle').textContent='▶ Démarrer le métronome';$('#metroBeat').textContent='Métronome arrêté.'}else{metroCount=0;metroTick();metroTimer=setInterval(metroTick,60000/+$('#bpm').value);$('#metroToggle').textContent='■ Arrêter le métronome';markPractice()}};
$('#bpm').onchange=()=>{if(metroTimer){clearInterval(metroTimer);metroTimer=setInterval(metroTick,60000/+$('#bpm').value)}};

let qs=[],qi=0,chosen=false,score=0;
function startQuiz(){qs=Array.from({length:5},()=>[0,2,4,5,7,9,11][Math.floor(Math.random()*7)]);qi=0;chosen=false;score=0;quiz()}
function quiz(){chosen=false;$('#qcount').textContent=`Question ${qi+1} / 5` ;$('#qtitle').textContent='Reconnaissance des notes';$('#qtext').textContent='Écoute la note jouée et retrouve son nom.';$('#feedback').textContent='';$('#feedback').className='';$('#next').disabled=true;$('#next').textContent=qi===4?'Terminer':'Question suivante →';$('#answers').innerHTML=['DO','RÉ','MI','FA','SOL','LA','SI'].map(n=>`<button data-a="${n}">${n}</button>`).join('');$$('[data-a]').forEach(b=>b.onclick=()=>answer(b.dataset.a))}
function hear(){markPractice();play(60+qs[qi])}$('#listen').onclick=hear;
function answer(n){if(chosen)return;markPractice();chosen=true;let good=n===N[qs[qi]];if(good)score++;$$('[data-a]').forEach(b=>{b.disabled=true;if(b.dataset.a===n)b.classList.add('selected')});$('#feedback').textContent=good?'Bonne réponse !':'La bonne réponse était '+N[qs[qi]]+'. Réécoute-la et mémorise sa hauteur.';$('#feedback').className=good?'good':'bad';$('#next').disabled=false}
$('#next').onclick=()=>{if(qi<4){qi++;quiz()}else{let s=score*20;scores.push(s);save();$('#qtitle').textContent='Exercice terminé';$('#qtext').textContent=`Résultat : ${score}/5 (${s} %).`;$('#answers').innerHTML='';$('#feedback').textContent=s>=70?'Bravo ! Continue à entraîner ton oreille.':'Continue à pratiquer. Tu peux recommencer autant de fois que nécessaire.';$('#feedback').className=s>=70?'good':'bad';$('#next').textContent='Recommencer';$('#next').onclick=startQuiz;renderProgress();home()}};
function renderProgress(){let best=scores.length?Math.max(...scores):null;$('#pLessons').textContent=done.length;$('#pEx').textContent=scores.length;$('#pBest').textContent=best===null?'—':best+'%';$('#bKeys').style.width=Math.min(100,done.filter(x=>x<=3).length/3*100)+'%';$('#bEar').style.width=best===null?'0%':best+'%';$('#bHarmony').style.width=Math.round(done.filter(x=>x>=5&&x<=7).length/3*100)+'%';$('#bMic').style.width=Object.values(micPassed).filter(Boolean).length?'100%':'0%'}
$('#reset').onclick=()=>{if(confirm('Effacer les leçons validées et les résultats ?')){done=[];scores=[];passed={};attempts={};micPassed={};practiceDates=[];save();home();renderProgress();renderCourses()}}
startQuiz();home();renderProgress();
let deferred=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#install').hidden=false});$('#install').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null}else alert('Dans le menu du navigateur, choisis « Ajouter à l’écran d’accueil ».')};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));