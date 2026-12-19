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
lessons.push(...[[11, "Module 8 — Rythme et phrasé", "Le rythme et les silences", "Compter, jouer des croches et utiliser le silence.", "<h3>1. Noires et croches</h3><p>La noire dure un temps, la croche un demi-temps : deux croches égalent une noire. En comptant « 1 et 2 et 3 et 4 et », chaque « et » est une croche.</p><h3>2. Le silence</h3><p>Un silence est un temps où l’on ne joue pas, mais où l’on continue de compter. Il rend une phrase vivante.</p><h3>3. Le motif rythmique</h3><p>Choisis une note et un rythme de quatre temps, par exemple : noire, noire, silence, noire. Répète-le huit fois avant de le varier.</p><div class=\"tip\">Un silence bien placé sonne plus musical qu’une note de plus.</div>"], [12, "Module 9 — Autres tonalités", "Transposer dans une autre tonalité", "Appliquer les mêmes formules à partir d’une autre note.", "<h3>1. Même formule, autre départ</h3><p>La formule T–T–D–T–T–T–D fonctionne à partir de n’importe quelle note. En SOL majeur : SOL, LA, SI, DO, RÉ, MI, FA♯, SOL.</p><h3>2. Les altérations</h3><p>Pour respecter la formule, certaines notes sont altérées : un FA♯ en SOL majeur, un FA♯ et un DO♯ en RÉ majeur.</p><h3>3. Les accords I–IV–V</h3><p>En SOL : SOL – DO – RÉ. En RÉ : RÉ – SOL – LA. En FA : FA – SI♭ – DO. Dans l’onglet Clavier, change la tonalité de la bibliothèque d’accords pour les entendre.</p><div class=\"tip\">Transposer, c’est déplacer toute la musique du même nombre de demi-tons.</div>"], [13, "Module 10 — Grille d’accords", "Improviser sur une grille I–vi–IV–V", "Improviser avec la pentatonique sur quatre accords.", "<h3>1. La grille</h3><p>En DO majeur : DO – LA mineur – FA – SOL, un accord par mesure. Elle accompagne un très grand nombre de chansons.</p><h3>2. Improviser dessus</h3><p>La main gauche joue la basse ou l’accord, la main droite invente avec la pentatonique de DO : DO RÉ MI SOL LA. Ces notes fonctionnent sur les quatre accords.</p><h3>3. Les trois étapes</h3><p>Deux notes seulement pendant quatre tours, puis trois notes, puis une phrase complète avec des silences.</p><div class=\"tip\">Commence petit : une idée simple répétée sonne mieux qu’une avalanche de notes.</div>"], [14, "Module 11 — Composition", "Composer un petit morceau", "Assembler accords, rythme et mélodie.", "<h3>1. Les ingrédients</h3><p>Un petit morceau, c’est une grille de quatre accords, un rythme et une mélodie d’environ huit notes.</p><h3>2. Construire</h3><p>Choisis quatre accords (par exemple DO, LA mineur, FA, SOL), joue-les en boucle, puis invente une mélodie avec la pentatonique.</p><h3>3. Finir</h3><p>Termine sur l’accord de DO : ce retour à la maison donne une vraie fin.</p><h3>4. S’écouter</h3><p>Enregistre-toi puis réécoute : tu entendras ce qui peut être amélioré.</p><div class=\"tip\">Joue ton morceau trois fois de suite sans erreur avant de le montrer.</div>"]]);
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
Object.assign(tests,{"11": [["Combien de croches dans une noire ?", ["2", "1", "3", "4"], 0], ["Que fait-on pendant un silence ?", ["On arrête de compter", "On continue de compter", "On accélère", "On change d’accord"], 1], ["Dans « 1 et 2 et », que représente le « et » ?", ["Une croche (demi-temps)", "Une octave", "Un accord", "Un silence obligatoire"], 0], ["Pourquoi répéter un motif rythmique ?", ["Pour supprimer la pulsation", "Pour changer de tonalité", "Pour l’ancrer avant de le varier", "Pour jouer plus vite"], 2], ["Un motif « noire, noire, silence, noire » occupe…", ["2 temps", "8 temps", "4 temps", "3 temps"], 2], ["Que permet un silence bien placé ?", ["De jouer moins juste", "De faire disparaître le tempo", "D’éviter la mélodie", "De rendre la phrase plus musicale"], 3]], "12": [["Quelle altération contient la gamme de SOL majeur ?", ["SI♭", "FA♯", "DO♯", "MI♭"], 1], ["Quels sont les accords I–IV–V en SOL majeur ?", ["SOL – FA – LA", "SOL – LA – SI", "SOL – SI – RÉ", "SOL – DO – RÉ"], 3], ["Quels sont les accords I–IV–V en RÉ majeur ?", ["RÉ – FA – SOL", "RÉ – MI – LA", "RÉ – LA – SI", "RÉ – SOL – LA"], 3], ["Transposer, c’est…", ["Supprimer les altérations", "Déplacer la musique d’un même nombre de demi-tons", "Changer le rythme", "Jouer plus fort"], 1], ["La formule de la gamme majeure s’applique…", ["Dans toutes les tonalités", "Seulement avec des touches noires", "Uniquement en DO", "Seulement à l’orgue"], 0], ["Combien d’altérations compte la gamme de RÉ majeur ?", ["3", "2", "1", "0"], 1]], "13": [["Quels accords forment la grille I–vi–IV–V en DO ?", ["DO – FA – RÉ mineur – MI", "DO – LA mineur – FA – SOL", "DO – RÉ – MI – FA", "DO – SOL – LA – SI"], 1], ["Quelle gamme sert à improviser sur cette grille ?", ["La gamme de FA♯", "Aucune", "La gamme chromatique entière", "La pentatonique de DO"], 3], ["Combien de mesures dure la grille ?", ["2", "4", "8", "12"], 1], ["Que peut jouer la main gauche ?", ["Le métronome", "La basse ou l’accord", "Rien", "La mélodie aiguë"], 1], ["Par quoi commencer pour improviser ?", ["Toutes les notes très vite", "Sans pulsation", "Peu de notes et une idée simple", "Un morceau entier"], 2], ["Pourquoi la pentatonique est-elle pratique ?", ["Elle supprime le rythme", "Elle ne contient que des touches noires", "Elle est plus rapide", "Elle sonne bien sur les quatre accords"], 3]], "14": [["Quels éléments forment un petit morceau ?", ["Uniquement le métronome", "Accords, rythme et mélodie", "Uniquement une gamme", "Seulement des silences"], 1], ["Sur quel accord finir un morceau en DO ?", ["SOL 7", "Un accord au hasard", "Aucun", "DO"], 3], ["Pourquoi s’enregistrer ?", ["Pour supprimer les erreurs", "Pour économiser le stockage", "Pour s’entendre comme un auditeur", "Pour jouer plus fort"], 2], ["Combien d’accords proposer pour une première grille ?", ["4", "12", "1", "Aucun"], 0], ["Quelle gamme est idéale pour la mélodie ?", ["La chromatique rapide", "Aucune", "La pentatonique", "Une seule note"], 2], ["Que faire avant de montrer son morceau ?", ["Le jouer sans tempo", "Le jouer trois fois sans erreur", "Le jouer très vite", "Le changer à chaque fois"], 1]]});
let testIndex=0,testScore=0,testChosen=false;
function renderCourses(){
 const levels=[
  {name:'DÉBUTANT',range:[1,4],desc:'Repérer les notes, comprendre le clavier et jouer les premières gammes.',icon:'🌱'},
  {name:'INTERMÉDIAIRE',range:[5,7],desc:'Construire les accords, les renversements et les enchaînements harmoniques.',icon:'🎼'},
  {name:'AVANCÉ',range:[8,14],desc:'Développer l’oreille, accompagner, improviser et composer.',icon:'🎹'}
 ];
 $('#courseList').innerHTML=levels.map((lv,idx)=>{
  const ids=lessons.filter(l=>l[0]>=lv.range[0]&&l[0]<=lv.range[1]);
  const unlocked=idx===0||!!passed[lv.range[0]-1];
  const count=ids.filter(l=>passed[l[0]]).length;
  const pct=Math.round(count/ids.length*100);
  return `<section class="level-card ${unlocked?'':'level-locked'}"><div class="level-top"><div><small>PARCOURS ${idx+1}</small><h2>${lv.icon} ${lv.name}</h2><p>${lv.desc}</p></div><span class="level-count">${count}/${ids.length}</span></div><div class="bar"><i style="width:${pct}%"></i></div>${!unlocked?'<p class="level-lock">🔒 Termine le niveau précédent pour accéder à ce parcours.</p>':''}${ids.map(l=>{let can=unlocked&&isUnlocked(l[0]),ok=!!passed[l[0]];return `<div class="lessonrow"><div><b>${l[0]}. ${l[2]}</b><small>${l[3]} • ${lessonStatus(l[0])}${attempts[l[0]]?' • '+attempts[l[0]]+' tentative(s)':''}${(l[0]>=5&&l[0]<=7)||(PR[l[0]]&&PR[l[0]].e)?' • épreuve pratique obligatoire':''}</small></div><button data-open="${l[0]}" ${can?'':'disabled'}>${ok?'Revoir':can?'Étudier':'🔒'}</button></div>`}).join('')}</section>`;
 }).join('');
 $$('[data-open]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.open));
}

const PR={
1:{x:'<h3>Pour aller plus loin</h3><p>Décoche « Afficher les notes » sur le clavier et retrouve DO, MI et SOL de mémoire, en t’aidant seulement des groupes de touches noires.</p>',p:['Trouve tous les DO du clavier, du plus grave au plus aigu.','Joue DO RÉ MI FA SOL LA SI DO à une main, lentement.','Décoche « Afficher les notes » et refais l’exercice de mémoire.'],e:'doigts'},
2:{x:'<h3>Pour aller plus loin</h3><p>Pour entendre un demi-ton, joue MI puis FA, puis DO puis RÉ : le premier écart est plus serré que le second.</p>',p:['Joue MI–FA puis SI–DO : deux demi-tons naturels.','Joue DO–RÉ puis RÉ–MI : deux tons.','Monte de DO à DO♯ puis RÉ en comptant les demi-tons.'],e:'gamme'},
3:{x:'<h3>Pour aller plus loin</h3><p>Joue la même courte mélodie dans trois octaves différentes : les noms ne changent pas, seul le registre change.</p>',p:['Joue DO RÉ MI dans les trois octaves.','Joue un DO grave puis un DO aigu et écoute la même note à deux hauteurs.','Main gauche dans le grave, main droite dans l’aigu : un DO chacune.'],e:'gdesc'},
4:{x:'<h3>Exemple complet</h3><p>DO RÉ MI FA SOL LA SI DO : le demi-ton est entre MI–FA et SI–DO, tous les autres écarts sont des tons. Cette formule marche à partir de n’importe quelle note.</p><h3>Doigtés</h3><p>Main droite : 1 2 3 1 2 3 4 5 (le pouce passe sous le 3). Main gauche : 5 4 3 2 1 3 2 1.</p>',p:['Joue la gamme de DO majeur montante puis descendante, lentement.','Dis « ton, ton, demi, ton, ton, ton, demi » à voix haute en jouant.','Joue-la à 60 BPM avec le métronome, une note par temps.'],e:'ode'},
5:{x:'<h3>Pour aller plus loin</h3><p>LA mineur (LA–DO–MI) est le cousin triste de DO majeur : il utilise exactement les mêmes touches blanches.</p>',p:['Joue DO majeur puis DO mineur en ne bougeant que le doigt du milieu.','Fais pareil avec FA majeur et FA mineur (FA–LA♭–DO).','Compare le son des deux accords les yeux fermés.'],e:'arpege'},
6:{x:'<h3>Choisir le bon renversement</h3><p>Pour passer de DO à FA, joue DO–MI–SOL puis DO–FA–LA (deuxième renversement de FA) : seules deux notes bougent, d’un petit pas.</p>',p:['Joue les trois positions de DO : DO–MI–SOL, MI–SOL–DO, SOL–DO–MI.','Fais pareil avec SOL majeur.','Enchaîne DO puis FA en bougeant le moins possible.'],e:'renv'},
7:{x:'<h3>Dans d’autres tonalités</h3><p>I–IV–V–I fonctionne dans toutes les tonalités : en SOL majeur, c’est SOL – DO – RÉ – SOL. Utilise le sélecteur de tonalité de l’onglet Clavier pour entendre les accords.</p>',p:['Joue DO – FA – SOL – DO lentement, un accord par temps.','Dis le nom de l’accord avant de le jouer.','Refais la progression en SOL majeur : SOL – DO – RÉ – SOL.'],e:'basses'},
8:{x:'<h3>Pour aller plus loin</h3><p>Compte « 1 – 2 – 3 – 4 » à voix haute et joue la même note sur chaque temps, puis seulement sur les temps 1 et 3, puis en laissant un silence sur le temps 4.</p>',p:['Joue une note par temps à 60 BPM pendant 2 minutes.','Accentue le temps 1 en le jouant un peu plus fort.','Monte à 80 BPM seulement si tu restes régulier.'],e:'pulse'},
9:{x:'<h3>Modèle d’accompagnement</h3><p>Mesure à 4 temps : temps 1 = basse (main gauche), temps 2 = accord, temps 3 = basse, temps 4 = accord. Sur DO : DO grave, accord DO–MI–SOL, DO grave, accord.</p>',p:['Main gauche seule : basse sur le temps 1, 5 fois.','Ajoute l’accord sur le temps 2.','Joue DO – FA – SOL – DO, une mesure par accord, à 60 BPM.'],e:'clair'},
10:{x:'<h3>Pour aller plus loin</h3><p>Une improvisation ressemble à une conversation : une phrase pose une question, la suivante répond. Laisse des silences entre les deux.</p>',p:['Joue 4 notes de la pentatonique, puis répète-les en changeant la dernière.','Improvise 8 mesures sur un seul accord de DO.','Enregistre-toi avec ton téléphone et réécoute.'],e:'penta'},
11:{p:['Joue une même note : noire, noire, silence, noire, 8 fois.','Remplace deux noires par quatre croches.','Invente un motif de 4 temps et répète-le avec le métronome à 70 BPM.'],e:'rythme'},
12:{p:['Joue la gamme de SOL majeur lentement, avec le FA♯.','Choisis RÉ ou SOL dans le sélecteur de tonalité et écoute I–IV–V.','Joue I–IV–V–I dans une tonalité nouvelle.'],e:'basses'},
13:{p:['Lance le métronome à 70 BPM et joue DO – LA mineur – FA – SOL, un accord par mesure.','Improvise avec 2 notes de la pentatonique pendant 4 tours.','Passe à 3 notes, puis à une phrase avec des silences.'],e:'penta'},
14:{p:['Choisis 4 accords et note-les sur papier.','Invente une mélodie de 8 notes avec la pentatonique.','Joue le morceau 3 fois sans erreur, puis enregistre-toi.'],e:'morceau'}};
let lessonPrac=JSON.parse(localStorage.mpLessonPrac||'{}');
function pOK(id){const q=PR[id];return(!(id>=5&&id<=7)||!!micPassed[id])&&(!(q&&q.e)||!!lessonPrac[id])}
function refreshBegin(id){const b=$('#beginTest');if(b){b.disabled=!pOK(id);if(!b.disabled)b.textContent='Passer le test de la leçon →'}}
function practiceHTML(id){const q=PR[id];if(!q)return '';return (q.x||'')+(q.e?'':'<h3>À pratiquer</h3><ol>'+q.p.map(t=>'<li>'+t+'</li>').join('')+'</ol>')}
function openLesson(id){
 if(!isUnlocked(id))return;
 let l=lessons.find(x=>x[0]===id);
 $('#lesson').hidden=false;
 $('#lesson').innerHTML=`<div class="lessonbody"><button class="secondary" id="back">← Retour aux modules</button><p class="eyebrow">LEÇON ${id}</p><h2>${l[2]}</h2><p class="muted">${l[3]}</p>${l[4]}${practiceHTML(id)}${(id>=5&&id<=7)||(PR[id]&&PR[id].e)?micPracticeHTML(id):''}<div class="tip"><b>Validation obligatoire</b><br>Obtiens au moins ${PASS_MARK}% au test. Si la leçon comporte une épreuve pratique (accord au micro et/ou exercice guidé), elle est obligatoire et se valide automatiquement pendant que tu joues.</div><button class="gold" id="beginTest" ${!pOK(id)?'disabled':''}>Passer le test de la leçon →</button>${passed[id]?'<p class="good">Cette leçon est déjà validée. La leçon suivante est débloquée.</p>':''}</div>`;
 $('#back').onclick=()=>{stopMicPractice();$('#lesson').hidden=true;renderCourses()};
 $('#beginTest').onclick=()=>startLessonTest(id);
 $$('[data-gex]').forEach(b=>b.onclick=()=>{nav('keyboard');$('#gSel').value=b.dataset.gex;gStart(id);gMicStart()});
 $('#lesson').scrollIntoView({behavior:'smooth'});markPractice();if(id>=5&&id<=7)setupMicPractice(id);else if(PR[id]&&PR[id].e)setupExam(id);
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
 let practicalOK=pOK(id);if(percent>=PASS_MARK&&practicalOK){passed[id]=true;if(!done.includes(id))done.push(id)}
 save();home();renderProgress();
 let next=lessons.find(l=>l[0]===id+1);
 $('#lesson').innerHTML=`<div class="lessonbody"><p class="eyebrow">RÉSULTAT DE L’ÉVALUATION</p><h2>${percent>=PASS_MARK&&pOK(id)?'Félicitations ! Leçon validée.':percent>=PASS_MARK&&!pOK(id)?'Test théorique réussi, pratique à valider.':'Tu y es presque !'}</h2><p class="muted">Leçon ${id} • ${testScore}/${tests[id].length} bonnes réponses</p><div class="stats"><div><b>${percent}%</b><small>Ton résultat</small></div><div><b>${PASS_MARK}%</b><small>Note minimale</small></div><div><b>${attempts[id]}</b><small>Tentative(s)</small></div></div><p class="${percent>=PASS_MARK?'good':'bad'}">${percent>=PASS_MARK&&pOK(id)?'La leçon suivante est maintenant débloquée.':percent>=PASS_MARK&&!pOK(id)?'Le test est réussi, mais la pratique au microphone reste obligatoire.':'La leçon suivante reste verrouillée. Révise le cours et retente le test.'}</p><button class="gold" id="retry">${percent>=PASS_MARK?'Revoir la leçon':'Recommencer le test'}</button> <button class="secondary" id="toCourses">Voir les modules</button></div>`;
 $('#retry').onclick=()=>percent>=PASS_MARK&&pOK(id)?openLesson(id):percent>=PASS_MARK?openLesson(id):startLessonTest(id);
 $('#toCourses').onclick=()=>{$('#lesson').hidden=true;renderCourses()};
 renderCourses();
}

function micPracticeHTML(id){const q=PR[id]||{},ch=id>=5&&id<=7;return `<div class="panel mic-panel"><p class="eyebrow">ÉPREUVE PRATIQUE OBLIGATOIRE</p><h3>Joue sur ton piano physique</h3>${q.p?'<ol>'+q.p.map(t=>'<li>'+t+'</li>').join('')+'</ol>':''}<p class="muted">Autorise le microphone puis joue sur ton piano physique : la validation est automatique, sans bouton à presser. L’application vérifie aussi le rythme : garde un tempo régulier, environ une note par seconde (60 BPM). Les touches et le son du clavier de l’écran ne comptent pas. Aucun son n’est enregistré ni envoyé.</p>${ch?`<label>Accord à jouer<select id="micChord"><option value="C">DO majeur — DO MI SOL</option><option value="Cm">DO mineur — DO MI♭ SOL</option><option value="F">FA majeur — FA LA DO</option><option value="G">SOL majeur — SOL SI RÉ</option><option value="Am">LA mineur — LA DO MI</option><option value="Dm">RÉ mineur — RÉ FA LA</option></select></label><p id="micExpected" class="mic-expected">Notes attendues : DO, MI, SOL</p>`:''}<button class="gold" id="micStart">🎙 Autoriser le microphone</button><p id="micStatus" aria-live="polite">En attente de ton autorisation.</p>${ch?'<div class="mic-meter"><i id="micMeter"></i></div><p id="micDetected" class="muted">Notes détectées : —</p><p id="micStability" class="muted">Joue les notes ensemble et maintiens-les.</p>':''}${q.e?`<div class="mic-meter"><i id="exBar"></i></div><p id="exStep" class="mic-expected">${ch?'Étape 2 : après l’accord, joue l’exercice note par note.':'Autorise le microphone pour commencer l’exercice.'}</p>`:''}<p id="micResult" aria-live="polite">${pOK(id)?'✓ Épreuve pratique déjà validée.':''}</p></div>`}
function exAttach(){gCtx=micCtx;gAn=micCtx.createAnalyser();gAn.fftSize=16384;gAn.smoothingTimeConstant=.2;micCtx.createMediaStreamSource(micStream).connect(gAn);gF=new Float32Array(gAn.frequencyBinCount);gT=new Float32Array(gAn.fftSize)}
function exBegin(id){const v=EX[PR[id].e];G={id:PR[id].e,lesson:id,s:v[1].slice(),B:v[2]||Array(v[1].length-1).fill(1),T:[],i:0,err:0,h:true,mic:true,panel:true};gOk=0;gLast=-1;gMin=1;exMsg();if(!gTimer)gTimer=setInterval(gTick,70)}
function exMsg(){const e=$('#exStep');if(e&&G.s.length)e.textContent=`Exercice : note ${G.i+1} sur ${G.s.length}. Joue ${N[G.s[G.i]%12]} sur ton piano physique, à tempo régulier (environ 60 BPM, une note par seconde).`;const b=$('#exBar');if(b)b.style.width=Math.round(G.i/Math.max(1,G.s.length)*100)+'%'}
function exDone(){const id=G.lesson;lessonPrac[id]=true;localStorage.mpLessonPrac=JSON.stringify(lessonPrac);guided[G.id]=Math.min(guided[G.id]??99,0);localStorage.mpGuided=JSON.stringify(guided);G.s=[];if($('#exBar'))$('#exBar').style.width='100%';if($('#exStep'))$('#exStep').textContent='✓ Exercice réussi, validé automatiquement.';if($('#micResult')){$('#micResult').textContent='Épreuve pratique validée. Tu peux passer le test de la leçon.';$('#micResult').className='good'}markPractice();renderProgress();refreshBegin(id)}
function setupExam(id){$('#micStart').onclick=async()=>{try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Microphone indisponible. Utilise Chrome avec HTTPS.');micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});micCtx=new(window.AudioContext||window.webkitAudioContext)();await micCtx.resume();exAttach();exBegin(id);$('#micStart').disabled=true;$('#micStart').textContent='Microphone actif';$('#micStatus').textContent='Je t’écoute : joue l’exercice sur ton piano physique.'}catch(e){$('#micStatus').textContent='Impossible d’activer le microphone : '+(e.message||e.name)+'. Vérifie l’autorisation dans Chrome.'}}}
const chordNotes={C:[0,4,7],Cm:[0,3,7],F:[5,9,0],G:[7,11,2],Am:[9,0,4],Dm:[2,5,9]};
let micLesson=0,micStream=null,micCtx=null,micAnalyser=null,micBuffer=null,micActive=false,micCurrent=new Set(),micStable={};
function noteName(pc){return ['DO','DO♯','RÉ','MI♭','MI','FA','FA♯','SOL','LA♭','LA','SI♭','SI'][pc]}
function setupMicPractice(id){micLesson=id;
 const select=$('#micChord'),start=$('#micStart');if(!select||!start)return;
 const expected=()=>chordNotes[select.value];
 const updateExpected=()=>{$('#micExpected').textContent='Notes attendues : '+expected().map(noteName).join(' – ');$('#micResult').textContent='';};
 select.onchange=()=>{micCurrent=new Set();micStable={};$('#micMeter').style.width='0%';$('#micDetected').textContent='Notes détectées : —';updateExpected()};updateExpected();
 start.onclick=async()=>{try{
  if(!navigator.mediaDevices?.getUserMedia)throw new Error('Microphone indisponible. Utilise Chrome avec HTTPS.');
  micStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false});
  micCtx=new(window.AudioContext||window.webkitAudioContext)();await micCtx.resume();
  const source=micCtx.createMediaStreamSource(micStream);micAnalyser=micCtx.createAnalyser();micAnalyser.fftSize=32768;micAnalyser.smoothingTimeConstant=.55;source.connect(micAnalyser);
  micBuffer=new Float32Array(micAnalyser.frequencyBinCount);micCurrent=new Set();micStable={};micActive=true;start.disabled=true;start.textContent='Microphone actif';$('#micStatus').textContent='Je t’écoute. Joue '+expected().map(noteName).join(' – ')+' ensemble.';micListenLoop();exAttach();if(PR[id]&&PR[id].e){if(micPassed[id])exBegin(id);else $('#exStep').textContent='Étape 1 : joue l’accord. L’exercice démarrera ensuite.'}
 }catch(e){$('#micStatus').textContent='Impossible d’activer le microphone : '+(e.message||e.name)+'. Vérifie l’autorisation dans Chrome.';}};
}
function micListenLoop(){
 if(!micActive||!micAnalyser)return;
 if(voices.size||Date.now()-appSoundAt<1500){requestAnimationFrame(micListenLoop);return}
 micAnalyser.getFloatFrequencyData(micBuffer);const binHz=micCtx.sampleRate/micAnalyser.fftSize;let peaks=[];
 for(let i=3;i<micBuffer.length-3;i++){let db=micBuffer[i];if(db>-68&&db>micBuffer[i-1]&&db>=micBuffer[i+1]){let hz=i*binHz;if(hz>100&&hz<1000){let midi=69+12*Math.log2(hz/440),near=Math.round(midi),cents=Math.abs(midi-near)*100;if(cents<38)peaks.push({pc:((near%12)+12)%12,db});}}}
 let frame=new Set();peaks.sort((a,b)=>b.db-a.db).forEach(p=>frame.add(p.pc));let wanted=chordNotes[$('#micChord').value];
 wanted.forEach(pc=>{micStable[pc]=frame.has(pc)?Math.min(20,(micStable[pc]||0)+1):Math.max(0,(micStable[pc]||0)-1)});
 if(micLesson&&!micPassed[micLesson]&&wanted.every(pc=>(micStable[pc]||0)>=8)){micPassed[micLesson]=true;save();$('#micResult').textContent='Excellent ! Accord reconnu automatiquement. Épreuve pratique validée.';$('#micResult').className='good';refreshBegin(micLesson);if(PR[micLesson]&&PR[micLesson].e)exBegin(micLesson)}
 micCurrent=frame;let count=wanted.filter(pc=>(micStable[pc]||0)>=3).length;$('#micMeter').style.width=Math.round(count/3*100)+'%';$('#micDetected').textContent='Notes entendues : '+(frame.size?[...frame].map(noteName).join(', '):'aucune note stable');$('#micStability').textContent='Stabilité : '+count+'/3 notes';requestAnimationFrame(micListenLoop);
}
function stopMicPractice(){gMicStop();micLesson=0;micActive=false;if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}if(micCtx){micCtx.close().catch(()=>{});micCtx=null}}
let appSoundAt=0,ctx,master,voices=new Map(),inst='piano',sustained=new Set();
function audio(){if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume();return ctx}
function hz(m){return 440*2**((m-69)/12)}
function play(m){if(voices.has(m))return;appSoundAt=Date.now();let c=audio(),g=c.createGain(),a=c.createOscillator(),b=c.createOscillator();let vol=+$('#volume').value/100;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol*.16),c.currentTime+.02);if(inst==='piano'){a.type='triangle';b.type='sine';b.frequency.value=hz(m)*2.01}else if(inst==='organ'){a.type='sine';b.type='sine';b.frequency.value=hz(m)*2}else{a.type='sawtooth';b.type='triangle';b.frequency.value=hz(m)*1.005}a.frequency.value=hz(m);a.connect(g);b.connect(g);g.connect(master);a.start();b.start();voices.set(m,{g,a,b})}
function stop(m){let v=voices.get(m);if(!v)return;if($('#sustain').checked){sustained.add(m);return}releaseVoice(m)}
function releaseVoice(m){let v=voices.get(m);if(!v)return;v.g.gain.cancelScheduledValues(audio().currentTime);v.g.gain.setTargetAtTime(.0001,audio().currentTime,.04);setTimeout(()=>{try{v.a.stop();v.b.stop()}catch(e){}voices.delete(m);sustained.delete(m)},220)}
$('#sustain').onchange=e=>{if(!e.target.checked)[...sustained].forEach(releaseVoice)}

const EX={doigts:['Cinq doigts : DO à SOL',[60,62,64,65,67,65,64,62,60]],gamme:['Gamme de DO majeur',[60,62,64,65,67,69,71,72]],gdesc:['Gamme de DO descendante',[72,71,69,67,65,64,62,60]],arpege:['Arpège de DO majeur',[60,64,67,72,67,64,60]],renv:['Renversements de DO',[60,64,67,64,67,72,67,72,76]],basses:['Basses I–IV–V–I',[60,65,67,60]],ode:['Ode à la joie',[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62]],clair:['Au clair de la lune',[60,60,60,62,64,62,60,64,62,62,60]],jacques:['Frère Jacques',[60,62,64,60,60,62,64,60,64,65,67,64,65,67]],penta:['Phrase pentatonique',[60,64,62,67,64,69,67,64,62,60]],pulse:['Pulsation : 8 fois DO',[60,60,60,60,60,60,60,60]],rythme:['Noire, noire, silence, noire',[60,60,60,60,60,60,60,60,60],[1,2,1,1,2,1,1,2]],morceau:['Mini-morceau pentatonique',[60,62,64,67,69,67,64,62,60]],notes:['Trouver 10 notes sans aide',null]};
let guided=JSON.parse(localStorage.mpGuided||'{}'),G={s:[],i:0,err:0,h:true,id:'',lesson:0,mic:false};
Object.entries(EX).forEach(([k,v])=>$('#gSel').add(new Option(v[0],k)));
function gStart(lesson=0){gMicStop();const id=$('#gSel').value,v=EX[id];G={id,lesson,s:v[1]?v[1].slice():Array.from({length:10},()=>60+[0,2,4,5,7,9,11][Math.floor(Math.random()*7)]),B:v[2]||null,T:[],i:0,err:0,h:!!v[1],mic:false};$('#gBack').hidden=!lesson;guideMark();gMsg();$('#keys').scrollIntoView({block:'center',behavior:'smooth'})}
function gMsg(){$('#gMsg').textContent=(G.lesson?'Épreuve pratique : joue sur ton piano physique. ':'')+(G.h?`Note ${G.i+1} sur ${G.s.length} : joue la touche allumée.`:`Trouve la note ${N[G.s[G.i]%12]} (${G.i+1} sur ${G.s.length}).`)+(G.mic?' Micro actif.':G.lesson?' Appuie sur le bouton micro pour être écouté.':'')}
function guideMark(){$$('#keys .key').forEach(k=>k.classList.remove('next'));if(!G.s.length||!G.h||G.i>=G.s.length)return;const ks=$$('#keys .key'),st=(+$('#octave').value+1)*12,t=G.s[G.i],k=ks[t-st]||ks.find((_,i)=>(st+i)%12===t%12);if(k)k.classList.add('next')}
function gFinish(e,mic){const ok=mic||(!G.lesson&&e<=2);guided[G.id]=Math.min(guided[G.id]??99,e);localStorage.mpGuided=JSON.stringify(guided);if(ok&&G.lesson){lessonPrac[G.lesson]=true;localStorage.mpLessonPrac=JSON.stringify(lessonPrac)}G.s=[];guideMark();markPractice();renderProgress();$('#gMsg').textContent=ok?(mic?'Exercice réussi : validé automatiquement par le micro !':`Réussi avec ${e} erreur${e>1?'s':''}.`)+(G.lesson?' Épreuve pratique validée : retourne à la leçon pour passer le test.':''):`${e} erreurs : il en faut 2 au maximum pour valider. Recommence.`}
function guideHit(m){if(!G.s.length||G.lesson)return;if(m%12===G.s[G.i]%12){G.i++;if(G.i>=G.s.length){gMicStop();gFinish(G.err,false);return}guideMark();gMsg()}else{G.err++;$('#gMsg').textContent='Raté, réessaie.'}}
const RTOL=.35,RMIN=35,RMAX=110;let gRun=0,gMuteUntil=0,gStream=null,gCtx=null,gAn=null,gF=null,gT=null,gTimer=null,gOk=0,gLast=-1,gMin=1;
async function gMicStart(){
 if(!G.s.length)gStart(G.lesson);gMicStop();
 try{gStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false},video:false})}catch(e){$('#gMsg').textContent='Micro indisponible : '+(e.message||e.name)+'. Autorise-le dans le navigateur ou joue sur les touches de l’écran.';return}
 gCtx=new(window.AudioContext||window.webkitAudioContext)();await gCtx.resume();gAn=gCtx.createAnalyser();gAn.fftSize=16384;gAn.smoothingTimeConstant=.2;gCtx.createMediaStreamSource(gStream).connect(gAn);
 gF=new Float32Array(gAn.frequencyBinCount);gT=new Float32Array(gAn.fftSize);G.mic=true;gOk=0;gLast=-1;gMin=1;gMsg();gTimer=setInterval(gTick,70)}
function gMicStop(){if(G.panel)G={s:[],i:0,err:0,h:true,id:'',lesson:0,mic:false};if(gTimer){clearInterval(gTimer);gTimer=null}if(gStream){gStream.getTracks().forEach(t=>t.stop());gStream=null}if(gCtx){gCtx.close().catch(()=>{});gCtx=null}gAn=null;G.mic=false}
function rhythmCheck(t,b){const n=t.length-1;if(n<3)return{ok:true};const u=[];for(let i=0;i<n;i++)u.push((t[i+1]-t[i])/(b[i]||1));const m=[...u].sort((x,y)=>x-y)[n>>1],bpm=60000/m;
 if(bpm<RMIN)return{ok:false,msg:'Trop lent : joue environ une note par seconde (60 BPM).'};
 if(bpm>RMAX)return{ok:false,msg:'Trop vite : ralentis, environ une note par seconde (60 BPM).'};
 for(let i=0;i<n;i++)if(Math.abs(u[i]-m)>RTOL*m)return{ok:false,msg:'Rythme irrégulier à la note '+(i+2)+' : garde un tempo constant.'};
 return{ok:true,bpm}}
function gTick(){
 if(!G.s.length||!gAn||Date.now()<gMuteUntil||voices.size||Date.now()-appSoundAt<1500)return;
 gAn.getFloatTimeDomainData(gT);let r=0;for(let i=0;i<gT.length;i++)r+=gT[i]*gT[i];r=Math.sqrt(r/gT.length);
 gAn.getFloatFrequencyData(gF);const bh=gCtx.sampleRate/gAn.fftSize,c=Array(12).fill(0);let tot=0;
 for(let i=Math.ceil(90/bh),n=Math.min(gF.length,1800/bh);i<n;i++){const p=10**(gF[i]/10),pc=((Math.round(12*Math.log2(i*bh/440))+9)%12+12)%12;c[pc]+=p;tot+=p}
 gMin=Math.min(gMin,r);const t=G.s[G.i]%12,hit=r>.008&&c.indexOf(Math.max(...c))===t&&c[t]/tot>.4;if(hit){if(!gOk)gRun=performance.now();gOk++}else gOk=0;
 if(gOk>=3&&(t!==gLast||r>gMin*1.5+.004)){const ts=t!==gLast?gRun:performance.now();gLast=t;gOk=0;gMin=r;(G.T=G.T||[]).push(ts);const rc=rhythmCheck(G.T,G.B||[]);if(!rc.ok){G.i=0;G.T=[];gLast=-1;const m='✗ '+rc.msg+' Reprends depuis la première note.';if(G.panel){exMsg();$('#exStep').textContent=m}else{guideMark();gMsg();$('#gMsg').textContent=m}return}G.i++;if(G.i>=G.s.length){if(G.panel)exDone();else{gMicStop();gFinish(G.err,true)}return}if(G.panel)exMsg();else{guideMark();gMsg()}}
}
$('#gStart').onclick=()=>gStart(G.lesson&&G.id===$('#gSel').value?G.lesson:0);$('#gMic').onclick=gMicStart;$('#gBack').onclick=()=>{gMicStop();nav('courses');openLesson(G.lesson)};
$('#gHear').onclick=async()=>{const v=EX[$('#gSel').value];if(!v[1])return;gMuteUntil=Date.now()+v[1].length*420+900;for(const n of v[1]){play(n);await new Promise(r=>setTimeout(r,420));stop(n)}};
$('#gSel').onchange=()=>{gMicStop();G.s=[];G.lesson=0;$('#gBack').hidden=true;guideMark();$('#gMsg').textContent='Appuie sur Démarrer.'};
function makeKeys(){let start=(+$('#octave').value+1)*12,el=$('#keys');el.innerHTML='';for(let m=start;m<start+36;m++){let name=N[m%12],black=name.includes('♯'),k=document.createElement('button');k.className='key '+(black?'black':'white');k.innerHTML=$('#names').checked?name:'';k.setAttribute('aria-label',name);let down=e=>{e.preventDefault();if(k.classList.contains('active'))return;k.classList.add('active');if(!(G.lesson&&G.s.length))play(m);guideHit(m);$('#playing').textContent='Note jouée : '+name};let up=e=>{e.preventDefault();k.classList.remove('active');stop(m)};k.onpointerdown=down;k.onpointerup=up;k.onpointerleave=e=>{if(e.buttons)up(e)};k.onpointercancel=up;el.append(k)}guideMark()}
$('#instrument').onchange=e=>inst=e.target.value;$('#octave').onchange=makeKeys;$('#names').onchange=makeKeys;$('#volume').oninput=e=>{if(master)master.gain.value=e.target.value/100};makeKeys();
$('#scale').onclick=async()=>{let s=(+$('#octave').value+1)*12;for(let n of [0,2,4,5,7,9,11,12]){play(s+n);await new Promise(r=>setTimeout(r,330));stop(s+n)}};
const chordCatalog=[['DO majeur','C',[60,64,67]],['DO mineur','Cm',[60,63,67]],['FA majeur','F',[65,69,72]],['SOL majeur','G',[67,71,74]],['LA mineur','Am',[69,72,76]],['RÉ mineur','Dm',[62,65,69]]];
function playChord(notes){notes.forEach(n=>play(n));setTimeout(()=>notes.forEach(stop),900)}
function renderChordButtons(target,sh=0){let el=$(target);if(!el)return;el.innerHTML=chordCatalog.map(([name,key,notes])=>{let ns=notes.map(n=>n+sh);return `<button class="chord-card" data-chord="${key}"><b>${noteName(ns[0]%12)} ${name.split(' ')[1]}</b><small>${ns.map(n=>noteName(n%12)).join(' – ')}</small><span>▶ Écouter</span></button>`}).join('');el.querySelectorAll('[data-chord]').forEach(b=>b.onclick=()=>{audio();markPractice();playChord(chordCatalog.find(x=>x[1]===b.dataset.chord)[2].map(n=>n+sh))})}
renderChordButtons('#chordLibrary');renderChordButtons('#trainingChords');$('#key').onchange=()=>renderChordButtons('#chordLibrary',+$('#key').value);
let metroTimer=null,metroCount=0,metroOsc=null;
function metroTick(){let c=audio(),beat=metroCount%(+$('#meter').value);let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=beat===0?1200:800;g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(beat===0?.22:.12,c.currentTime+.004);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.07);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.08);$('#metroBeat').textContent='Temps '+(beat+1)+' / '+$('#meter').value;metroCount++}
$('#bpm').oninput=e=>$('#bpmValue').textContent=e.target.value+' BPM';
$('#metroToggle').onclick=()=>{if(metroTimer){clearInterval(metroTimer);metroTimer=null;$('#metroToggle').textContent='▶ Démarrer le métronome';$('#metroBeat').textContent='Métronome arrêté.'}else{metroCount=0;metroTick();metroTimer=setInterval(metroTick,60000/+$('#bpm').value);$('#metroToggle').textContent='■ Arrêter le métronome';markPractice()}};
$('#bpm').onchange=()=>{if(metroTimer){clearInterval(metroTimer);metroTimer=setInterval(metroTick,60000/+$('#bpm').value)}};

let qs=[],qi=0,chosen=false,score=0;
const QM=()=>$('#qMode').value,pick=l=>l[Math.floor(Math.random()*l.length)],NAT=[0,2,4,5,7,9,11];
const ans=()=>{const q=qs[qi],m=QM();return m==='note'?N[q]:m==='dir'?(q[1]>q[0]?'Monte':'Descend'):q[1]};
function startQuiz(){const m=QM();qs=Array.from({length:5},()=>{if(m==='note')return pick(NAT);if(m==='dir'){const x=pick(NAT);return [x,x+pick([-7,-5,-4,-2,-1,1,2,4,5,7])]}return [pick([0,2,4,5,7,9]),pick(['Majeur','Mineur'])]});qi=0;chosen=false;score=0;$('#next').onclick=nextQ;quiz()}
function quiz(){chosen=false;const m=QM();$('#qcount').textContent=`Question ${qi+1} / 5`;$('#qtitle').textContent=m==='note'?'Reconnaissance des notes':m==='dir'?'Monte ou descend ?':'Accord majeur ou mineur ?';$('#qtext').textContent=m==='note'?'Écoute la note jouée et retrouve son nom.':m==='dir'?'Écoute deux notes : la deuxième est-elle plus aiguë ou plus grave ?':'Écoute l’accord : sonne-t-il joyeux (majeur) ou triste (mineur) ?';$('#feedback').textContent='';$('#feedback').className='';$('#next').disabled=true;$('#next').textContent=qi===4?'Terminer':'Question suivante →';$('#answers').innerHTML=(m==='note'?['DO','RÉ','MI','FA','SOL','LA','SI']:m==='dir'?['Monte','Descend']:['Majeur','Mineur']).map(n=>`<button data-a="${n}">${n}</button>`).join('');$$('[data-a]').forEach(b=>b.onclick=()=>answer(b.dataset.a))}
function hear(){markPractice();const m=QM(),q=qs[qi];if(m==='note')play(60+q);else if(m==='dir'){play(60+q[0]);setTimeout(()=>{stop(60+q[0]);play(60+q[1])},650);setTimeout(()=>stop(60+q[1]),1300)}else playChord([60+q[0],60+q[0]+(q[1]==='Majeur'?4:3),60+q[0]+7])}$('#listen').onclick=hear;
function answer(n){if(chosen)return;markPractice();chosen=true;let good=n===ans();if(good)score++;$$('[data-a]').forEach(b=>{b.disabled=true;if(b.dataset.a===n)b.classList.add('selected')});$('#feedback').textContent=good?'Bonne réponse !':'La bonne réponse était '+ans()+'. Réécoute et mémorise le son.';$('#feedback').className=good?'good':'bad';$('#next').disabled=false}
const nextQ=()=>{if(qi<4){qi++;quiz()}else{let s=score*20;scores.push(s);save();$('#qtitle').textContent='Exercice terminé';$('#qtext').textContent=`Résultat : ${score}/5 (${s} %).`;$('#answers').innerHTML='';$('#feedback').textContent=s>=70?'Bravo ! Continue à entraîner ton oreille.':'Continue à pratiquer. Tu peux recommencer autant de fois que nécessaire.';$('#feedback').className=s>=70?'good':'bad';$('#next').textContent='Recommencer';$('#next').onclick=startQuiz;renderProgress();home()}};
$('#qMode').onchange=startQuiz;
function renderProgress(){$('#bGuided').style.width=Math.round(Object.keys(guided).length/(Object.keys(EX).length-0)*100)+'%';let best=scores.length?Math.max(...scores):null;$('#pLessons').textContent=done.length;$('#pEx').textContent=scores.length;$('#pBest').textContent=best===null?'—':best+'%';$('#bKeys').style.width=Math.min(100,done.filter(x=>x<=3).length/3*100)+'%';$('#bEar').style.width=best===null?'0%':best+'%';$('#bHarmony').style.width=Math.round(done.filter(x=>x>=5&&x<=7).length/3*100)+'%';$('#bMic').style.width=Object.values(micPassed).filter(Boolean).length?'100%':'0%'}
$('#reset').onclick=()=>{if(confirm('Effacer les leçons validées et les résultats ?')){done=[];scores=[];passed={};attempts={};micPassed={};practiceDates=[];guided={};localStorage.mpGuided='{}';lessonPrac={};localStorage.mpLessonPrac='{}';save();home();renderProgress();renderCourses()}}
startQuiz();home();renderProgress();
let deferred=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#install').hidden=false});$('#install').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null}else alert('Dans le menu du navigateur, choisis « Ajouter à l’écran d’accueil ».')};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));