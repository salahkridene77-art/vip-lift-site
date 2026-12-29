/* Pages sans toutes les sections (ex. /devis) : observer un élément absent ne doit rien casser */
for(const O of [window.IntersectionObserver,window.ResizeObserver])if(O){const o=O.prototype.observe;O.prototype.observe=function(el,...a){if(el instanceof Element)return o.call(this,el,...a)}}
{
/* ---------- Réglages de liaison avec demande.vip-lift.com ---------- */
const ONSITE=/(^|\.)vip-lift\.com$/.test(location.hostname);
const EP=n=>ONSITE?'devis-api.php?r='+n:'https://demande.vip-lift.com/api/'+n;
const SEND_CONFIG=false; // passer à true quand /api/submit-lead accepte le champ "configuration"
const WA='213541850090';

/* ---------- Solutions (accordéon) ---------- */
{const rows=[...document.querySelectorAll('#svc .row')],DW=2400,still=matchMedia('(prefers-reduced-motion: reduce)').matches;let k=0,t=null,vis=false,pause=0;
const act=i=>{k=i;rows.forEach((r,j)=>{r.setAttribute('aria-pressed',j===i);r.classList.remove('run')});if(!still&&vis&&Date.now()>pause){void rows[i].offsetWidth;rows[i].classList.add('run')}};
const tick=()=>{if(vis&&!still&&Date.now()>pause)act((k+1)%rows.length)};
rows.forEach((r,i)=>r.addEventListener('click',()=>{pause=Date.now()+8000;act(i)}));
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!t){act(0);t=setInterval(tick,DW)}else if(!vis&&t){clearInterval(t);t=null}}),{threshold:.35}).observe(document.getElementById('svc'));
act(0);}

/* ---------- Parcours ---------- */
if(document.getElementById('deck')){const steps=[['Découvrir','Comprendre le Home Lift, ses avantages et ce qu\'il change au quotidien.'],['Étudier','Visite et étude de faisabilité technique de votre maison.'],['Choisir','Sélection du produit, des dimensions et de la solution technique.'],['Personnaliser','Couleurs, cabine, portes, sols, éclairage et options.'],['Budgétiser','Simulation de votre configuration et devis détaillé avant commande.'],['Préparer','Fabrication du matériel et éventuels travaux préparatoires sur site.'],['Installer','Pose par nos techniciens et raccordements.'],['Accompagner','Mise en service, suivi client et maintenance connectée.']];
const deck=document.getElementById('deck'),dots=document.getElementById('dots'),pP=document.getElementById('pPrev'),pN=document.getElementById('pNext');let pi=0;
deck.innerHTML=steps.map((s,i)=>`<div class="st" data-i="${i}"><div class="bar"></div><small>Étape ${i+1} sur 8</small><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
dots.innerHTML=steps.map((s,i)=>`<button type="button" aria-label="Étape ${i+1}"></button>`).join('');
const cards=[...deck.children],stepW=()=>cards[1].offsetLeft-cards[0].offsetLeft;
const mark=()=>{cards.forEach((c,i)=>c.classList.toggle('on',i===pi));[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===pi));pP.disabled=pi===0;pN.disabled=pi===cards.length-1};
const go=i=>{pi=Math.max(0,Math.min(cards.length-1,i));deck.scrollTo({left:cards[pi].offsetLeft-cards[0].offsetLeft,behavior:'smooth'});mark()};
let sT;deck.addEventListener('scroll',()=>{clearTimeout(sT);sT=setTimeout(()=>{const i=Math.round(deck.scrollLeft/stepW());if(i!==pi){pi=Math.max(0,Math.min(cards.length-1,i));mark()}},60)},{passive:true});
pN.onclick=()=>go(pi+1);pP.onclick=()=>go(pi-1);[...dots.children].forEach((d,i)=>d.onclick=()=>go(i));
deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(pi+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(pi-1);e.preventDefault()}});deck.tabIndex=0;
mark();}

/* ---------- Finitions ---------- */
if(document.getElementById('tabs')){const fins=[['Panneaux lumineux','panels','Plus de 20 motifs rétroéclairés pour habiller la gaine : marbres, abstraits, végétaux.'],['Cabine','f-cabine','Parois inox miroir ou brossé en rose gold, gold, couleur naturelle ou titane noir, avec motifs décoratifs.'],['Vitrage panoramique','f-panoramique','Structures vitrées et cabines panoramiques, éclairage LED de la gaine pour un effet lumineux le soir.'],['Plafonds','f-plafond','Une douzaine de plafonds lumineux, des lignes sobres aux motifs ajourés.'],['Sols','f-sol','Marbres, rosaces et marqueteries pour le sol de la cabine.'],['Portes','f-porte','Portes manuelles en blanc, champagne, rose gold, bois rouge, chêne blanc ou noir, et portes automatiques en option.'],['Boutons','f-boutons','Boîtes à boutons et panneaux de commande : écran tactile, finitions inox, cuivre ou noir.'],['Couleurs de structure','f-structure','Blanc, noir, champagne, rose gold, grain bois rouge, gris et couleurs vives pour la charpente.'],['Contrôle d\'accès','f-acces','Accès par badge ou par code PIN (options payantes).']];
const tabs=document.getElementById('tabs');tabs.innerHTML=fins.map((f,i)=>`<button role="tab" id="t${i}" aria-selected="${i?'false':'true'}">${f[0]}</button>`).join('');
const showF=i=>{const f=fins[i],im=document.getElementById('finImg');im.src='img/'+f[1]+'.webp';im.alt='Planche de finitions : '+f[0];document.getElementById('finT').textContent=f[0];document.getElementById('finP').textContent=f[2];tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i))};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showF(+b.id.slice(1))});showF(0);}

/* ---------- Réalisations (carrousel) ---------- */
const reals=[['r1','Homelift en cage d\'escalier','Une gaine vitrée noire posée contre l\'escalier, éclairée par les marches.'],['r6','Homelift sur mezzanine','L\'ascenseur relie le séjour à la mezzanine, sans casser la lumière.'],['r8','Homelift extérieur','Accolé à la maison, il dessert la terrasse et l\'étage.'],['r4','Homelift et escalier bois','Une cabine vitrée bleu nuit qui accompagne l\'escalier suspendu.'],['r2','Homelift dans un hall','Discret dans le hall, il s\'intègre aux lignes blanches de la maison.'],['r9','Homelift extérieur, entrée','Une entrée de plain-pied pour toute la famille.'],['r3','Homelift intérieur','Des finitions crème et dorées, assorties au salon.'],['r10','Homelift en façade','Une tour vitrée posée contre la façade, sans gros travaux.'],['r5','Homelift panoramique','Une cabine lumineuse au pied d\'un escalier en marbre.']];
if(document.getElementById('car')){const car=document.getElementById('car'),dots=document.getElementById('cdots');
car.innerHTML=reals.map((r,i)=>`<figure class="slide" data-i="${i}"><img src="img/${r[0]}.webp" alt="${r[1]}" loading="lazy" decoding="async"><figcaption><b>${r[1]}</b><span>${r[2]}</span></figcaption></figure>`).join('');
dots.innerHTML=reals.map((r,i)=>`<button type="button" aria-label="Réalisation ${i+1}"></button>`).join('');
const sl=[...car.children];let cur=-1;
const pad=()=>{const p=Math.max(0,(car.clientWidth-sl[0].offsetWidth)/2);car.style.paddingLeft=car.style.paddingRight=p+'px';if(cur>=0){const x=sl[cur];car.scrollLeft=x.offsetLeft-(car.clientWidth-x.offsetWidth)/2}};new ResizeObserver(pad).observe(car);
const mark=i=>{if(i===cur)return;cur=i;sl.forEach((x,j)=>x.classList.toggle('on',j===i));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i))};
const go=i=>{i=Math.max(0,Math.min(sl.length-1,i));const x=sl[i];car.scrollTo({left:x.offsetLeft-(car.clientWidth-x.offsetWidth)/2,behavior:'smooth'});mark(i)};
const near=()=>{const c=car.scrollLeft+car.clientWidth/2;let b=0,d=1e9;sl.forEach((x,i)=>{const m=Math.abs(x.offsetLeft+x.offsetWidth/2-c);if(m<d){d=m;b=i}});return b};
let t;car.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>mark(near()),50)},{passive:true});
sl.forEach((x,i)=>x.addEventListener('click',()=>{if(i!==cur)go(i)}));[...dots.children].forEach((d,i)=>d.onclick=()=>go(i));
document.getElementById('rNext').onclick=()=>go(cur+1);document.getElementById('rPrev').onclick=()=>go(cur-1);
car.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(cur+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault()}});
mark(0);}

/* ---------- Simulateur ---------- */
const WIL=["Adrar","Aïn Defla","Aïn Témouchent","Alger","Annaba","Batna","Bechar","Béjaïa","Béni Abbès","Biskra","Blida","Bordj Badj Mokhtar","Bordj Bou Arréridj","Bouira","Boumerdès","Chlef","Constantine","Djanet","Djelfa","El Bayadh","El Meniaa","El Mghaier","El Oued","El Tarf","Ghardaïa","Guelma","HASSI MESSAOUD","Illizi","In Guezzam","In Salah","Jijel","Khenchela","Laghouat","Mascara","Médéa","Mila","M'Sila","Mostaganem","Naâma","Oran","Ouargla","Ouled Djellal","Oum El Bouaghi","Relizane","Saïda","Sétif","Sidi Bel Abbès","Skikda","Souk Ahras","Tamanrasset","Tébessa","Tiaret","Timimoun","Tindouf","Tipaza","Tissemsilt","Tizi Ouzou","Tlemcen","Touggourt"].sort((a,b)=>a.localeCompare(b,'fr'));
const PROD={HOME_LIFT_HYDRAULIQUE:{t:'Homelift',s:'Sans charpente — ascenseur de maison, de 2 à 5 niveaux.',img:'p-homelift',n:'Une solution fiable et économique, sans compromis sur la sécurité.'},HOME_LIFT_AVEC_CHARPENTE:{t:'Homelift avec charpente',s:'Charpente acier et verre comprise, de 2 à 5 niveaux.',img:'p-charpente',n:'Charpente en acier et en verre comprise : aucune gaine à construire.'},ASCENSEUR_STANDARD:{t:'Ascenseur standard',s:'Pour immeuble, jusqu\'à 13 niveaux. Notre équipe étudie votre projet.',img:'p-standard',n:''}};
const EMP={INTERIEUR:['Intérieur','À l\'intérieur du bâtiment.','Excellent choix : discret et parfaitement intégré à votre cage d\'escalier.'],EXTERIEUR:['Extérieur','En façade ou en annexe.','Bon choix : idéal si l\'espace intérieur est limité.']};
const STRUC={'Blanc':'#f3f4f6','Noir':'#1d2128','Champagne':'#cdb58a','Anthracite':'#4a5160'};
const VIT={'Transparent':['#dff1ff',.28],'Fumé':['#3a4352',.55],'Opale':['#ffffff',.7]};
const CAB={'Inox brossé':'#c3c9d2','Inox miroir':'#e9edf2','Doré':'#d2ad62'};
/* Visite technique : tarif par wilaya, déplacement compris (grille VIP Lift, décembre 2026) */
const VISITE={"Adrar":55000,"Aïn Defla":25000,"Aïn Témouchent":45000,"Alger":10000,"Annaba":45000,"Batna":45000,"Bechar":55000,"Béjaïa":25000,"Béni Abbès":75000,"Biskra":55000,"Blida":20000,"Bordj Badj Mokhtar":70000,"Bordj Bou Arréridj":25000,"Bouira":25000,"Boumerdès":20000,"Chlef":25000,"Constantine":45000,"Djanet":70000,"Djelfa":25000,"El Bayadh":45000,"El Meniaa":55000,"El Mghaier":55000,"El Oued":55000,"El Tarf":45000,"Ghardaïa":55000,"Guelma":45000,"HASSI MESSAOUD":55000,"Illizi":70000,"In Guezzam":105000,"In Salah":70000,"Jijel":45000,"Khenchela":45000,"Laghouat":55000,"Mascara":45000,"Médéa":25000,"Mila":45000,"M'Sila":25000,"Mostaganem":45000,"Naâma":45000,"Oran":45000,"Ouargla":55000,"Ouled Djellal":55000,"Oum El Bouaghi":45000,"Relizane":25000,"Saïda":45000,"Sétif":25000,"Sidi Bel Abbès":45000,"Skikda":45000,"Souk Ahras":45000,"Tamanrasset":70000,"Tébessa":45000,"Tiaret":25000,"Timimoun":55000,"Tindouf":70000,"Tipaza":20000,"Tissemsilt":25000,"Tizi Ouzou":25000,"Tlemcen":45000,"Touggourt":55000};
const VISITE_AVION=["Djanet", "Tamanrasset", "Illizi", "Tindouf", "Bordj Badj Mokhtar", "In Salah", "In Guezzam"];
const prixVisite=()=>S.pc==='DZ'&&VISITE[S.wil]?VISITE[S.wil]:null;
const CHOIX={DEVIS:['Recevoir mon devis','Estimation personnalisée, sans engagement.','La meilleure option pour explorer votre projet sans engagement.'],SHOWROOM:['Visite du showroom','Voir et toucher nos finitions avec un conseiller.','Touchez et testez nos finitions avant de vous décider.'],VISITE_SITE:['Visite technique sur site','Un ingénieur évalue votre projet chez vous (payant, déduit du devis si vous signez).','Relevé de gaine complet et simulation 3D sur photo de votre maison. Déplacement compris ; le montant est entièrement déduit du devis si vous signez.']};
const ST=['produit','emp','niv','fin','wil','coord','budget','done'];
const LBL=['Produit','Implantation','Niveaux','Finitions','Localisation','Coordonnées','Budget','Confirmation'];
const S={produit:null,emp:null,niv:null,struc:'Blanc',vit:'Transparent',cab:'Inox brossé',wil:'',c:{nom:'',prenom:'',paysAutre:'',ville:'',villeAutre:false,telephone:'',email:''},pc:'DZ',pcOpen:false,choix:null,pay:null,plan:null,est:null,estState:'idle',err:'',sending:false,doneMsg:'',hp:''};
let step=0;
const src=(()=>{const q=new URLSearchParams(location.search);if(q.get('src')==='whatsapp')return'WHATSAPP';const u=(q.get('utm_source')||'').toLowerCase();if(u.includes('instagram')||q.has('igshid'))return'INSTAGRAM';if(u.includes('facebook')||u==='fb'||q.has('fbclid'))return'FACEBOOK';if(u.includes('tiktok')||q.has('ttclid'))return'TIKTOK';if(u.includes('google')||q.has('gclid'))return'GOOGLE';try{const h=new URL(document.referrer).hostname;if(h.includes('instagram.com'))return'INSTAGRAM';if(h.includes('facebook.com')||h.includes('fb.com'))return'FACEBOOK';if(h.includes('tiktok.com'))return'TIKTOK';if(h.includes('google.'))return'GOOGLE'}catch(e){}return'FORMULAIRE_PUBLIC'})();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isHL=()=>S.produit&&S.produit!=='ASCENSEUR_STANDARD';
const maxN=()=>isHL()?5:13;
const NIV_ESTIM=10;   // au-delà, le CRM ne calcule pas d'estimation : budget « sur étude »
const da=n=>String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0DA';
const ADJ={'Blanc':'blanche','Noir':'noire','Champagne':'champagne','Anthracite':'anthracite'};
const finTxt=()=>!S.produit?'':isHL()?`Structure ${ADJ[S.struc]}, vitrage ${S.vit.toLowerCase()}`:`Cabine ${{'Inox brossé':'inox brossé','Inox miroir':'inox miroir','Doré':'dorée'}[S.cab]}`;
const okStep=i=>{const k=ST[i];if(k==='produit')return!!S.produit;if(k==='emp')return!!S.emp;if(k==='niv')return!!S.niv;if(k==='fin')return true;if(k==='wil')return locOk();if(k==='coord')return!vC(false);if(k==='budget')return!!S.choix&&(S.choix!=='VISITE_SITE'||!!S.pay);return true};
const vC=(show,only)=>{const c=S.c,e={};if(!c.nom.trim())e.nom='Le nom est obligatoire';if(!c.prenom.trim())e.prenom='Le prénom est obligatoire';if(c.telephone.trim().length<6)e.telephone='Numéro de téléphone invalide';if(!c.email.trim())e.email="L'adresse e-mail est obligatoire";else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim()))e.email='Adresse e-mail invalide';if(show)for(const k of(only?[only]:['nom','prenom','telephone','email'])){const el=document.getElementById('e_'+k);if(el)el.textContent=e[k]||''}return Object.keys(e).length?e:null};
const COM={"Adrar":["Adrar","Akabli","Aoulef","Bouda","Fenoughil","In Zghmir","Ouled Ahmed Timmi","Reggane","Sali","Sebaa","Tamantit","Tamest","Timekten","Tit","Tsabit","Zaouiet Kounta"],"Aïn Defla":["Ain-Benian","Ain-Bouyahia","Ain-Defla","Ain-Lechiakh","Ain-Soltane","Ain-Torki","Arib","Bathia","Belaas","Ben Allal","Birbouche","Bir-Ould-Khelifa","Bordj-Emir-Khaled","Boumedfaa","Bourached","Djelida","Djemaa Ouled Cheikh","Djendel","El-Abadia","El-Amra","El-Attaf","El-Maine","Hammam-Righa","Hassania","Hoceinia","Khemis-Miliana","Mekhatria","Miliana","Oued Chorfa","Oued Djemaa","Rouina","Sidi-Lakhdar","Tacheta Zegagha","Tarik-Ibn-Ziad","Tiberkanine","Zeddine"],"Aïn Témouchent":["Aghlal","Ain El Arbaa","Ain Kihal","Ain Temouchent","Ain Tolba","Aoubellil","Beni Saf","Bouzedjar","Chaabat El Ham","Chentouf","El Amria","El Maleh","El Messaid","Emir Abdelkader","Hammam Bou Hadjar","Hassasna","Hassi El Ghella","Oued Berkeche","Oued Sebbah","Ouled Boudjemaa","Ouled Kihal","Oulhaca El Gheraba","Sidi Ben Adda","Sidi Boumediene","Sidi Ouriache","Sidi Safi","Tamzoura","Terga"],"Alger":["Ain Benian","Ain Taya","Alger Centre","Baba Hassen","Bab El Oued","Bab Ezzouar","Bachedjerah","Baraki","Ben Aknoun","Beni Messous","Birkhadem","Bir Mourad Rais","Bir Touta","Bologhine Ibnou Ziri","Bordj El Bahri","Bordj El Kiffan","Bourouba","Bouzareah","Casbah","Cheraga","Dar El Beida","Dely Ibrahim","Djasr Kasentina","Douira","Draria","El Achour","El Biar","El Harrach","El Madania","El Magharia","El Marsa","El Mouradia","Hammamet","Herraoua","Hussein Dey","Hydra","Khraissia","Kouba","Les Eucalyptus","Maalma","Mohamed Belouzdad","Mohammadia","Oued Koriche","Oued Smar","Ouled Chebel","Ouled Fayet","Rahmania","Rais Hamidou","Reghaia","Rouiba","Sehaoula","Sidi M'hamed","Sidi Moussa","Souidania","Staoueli","Tessala El Merdja","Zeralda"],"Annaba":["Ain El Berda","Annaba","Berrahal","Chetaibi","Cheurfa","El Bouni","El Eulma","El Hadjar","Oued El Aneb","Seraidi","Sidi Amar","Treat"],"Batna":["Ain Djasser","Ain Touta","Ain Yagout","Arris","Azil Abedelkader","Barika","Batna","Beni Foudhala El Hakania","Bitam","Boulhilat","Boumagueur","Boumia","Bouzina","Chemora","Chir","Djerma","Djezzar","El Hassi","El Madher","Fesdis","Foum Toub","Ghassira","Gosbat","Guigba","Hidoussa","Ichemoul","Inoughissen","Kimmel","Ksar Bellezma","Larbaa","Lazrou","Lemcene","Maafa","M Doukal","Menaa","Merouana","N Gaous","Oued Chaaba","Oued El Ma","Oued Taga","Ouled Ammar","Ouled Aouf","Ouled Fadel","Ouled Sellem","Ouled Si Slimane","Ouyoun El Assafir","Rahbat","Ras El Aioun","Sefiane","Seggana","Seriana","Talkhamt","Taxlent","Tazoult","Teniet El Abed","Tighanimine","Tigharghar","Tilatou","Timgad","T Kout","Zanet El Beida"],"Bechar":["Abadla","Bechar","Beni-Ounif","Boukais","Erg-Ferradj","Kenadsa","Lahmar","Machraa-Houari-Boumediene","Meridja","Mogheul","Tabelbala","Taghit"],"Béjaïa":["Adekar","Ait R'zine","Ait-Smail","Akbou","Akfadou","Amalou","Amizour","Aokas","Barbacha","Bejaia","Beni Djellil","Beni K'sila","Beni-Mallikeche","Benimaouche","Boudjellil","Bouhamza","Boukhelifa","Chellata","Chemini","Darguina","Dra El Caid","El Kseur","Fenaia Il Maten","Feraoun","Ighil-Ali","Ighram","Kendira","Kherrata","Leflaye","M'cisna","Melbou","Oued Ghir","Ouzellaguen","Seddouk","Sidi-Aich","Sidi Ayad","Smaoun","Souk El Tenine","Souk Oufella","Tala Hamza","Tamokra","Tamridjet","Taourit Ighil","Taskriout","Tazmalt","Tibane","Tichy","Tifra","Timezrit","Tinebdar","Tizi-N'berber","Toudja"],"Béni Abbès":["Beni-Abbes","Beni-Ikhlef","El Ouata","Igli","Kerzaz","Ksabi","Ouled-Khodeir","Tamtert","Timoudi"],"Biskra":["Ain Naga","Ain Zaatout","Biskra","Bordj Ben Azzouz","Bouchakroun","Branis","Chetma","Djemorah","El Feidh","El Ghrous","El Hadjab","El Haouch","El Kantara","El Outaya","Foughala","Khenguet Sidi Nadji","Lichana","Lioua","M'chouneche","Mekhadma","Meziraa","M'lili","Oumache","Ourlal","Sidi Okba","Tolga","Zeribet El Oued"],"Blida":["Ain Romana","Beni Mered","Beni-Tamou","Benkhelil","Blida","Bouarfa","Boufarik","Bougara","Bouinan","Chebli","Chiffa","Chrea","Djebabra","El-Affroun","Guerrouaou","Hammam Elouane","Larbaa","Meftah","Mouzaia","Oued  Djer","Oued El Alleug","Ouled Slama","Ouled Yaich","Souhane","Soumaa"],"Bordj Badj Mokhtar":["Bordj Badji Mokhtar","Timiaouine"],"Bordj Bou Arréridj":["Ain Taghrout","Ain Tesra","B. B. Arreridj","Belimour","Ben Daoud","Bir Kasdali","Bordj Ghedir","Bordj Zemmoura","Colla","Djaafra","El Achir","El Annasseur","El Euch","Elhammadia","El Main","El M'hir","Ghailasa","Haraza","Hasnaoua","Khelil","Ksour","Mansoura","Medjana","Ouled Brahem","Ouled Dahmane","Ouled Sidi-Brahim","Rabta","Ras El Oued","Sidi-Embarek","Taglait","Tassamert","Tefreg","Teniet En Nasr","Tixter"],"Bouira":["Aghbalou","Ahl El Ksar","Ain-Bessem","Ain El Hadjar","Ain Laloui","Ain Turk","Ait Laaziz","Aomar","Ath Mansour","Bechloul","Bir Ghbalou","Bordj Okhriss","Bouderbala","Bouira","Boukram","Chorfa","Dechmia","Dirah","Djebahia","El Adjiba","El Asnam","El Hachimia","El-Hakimia","El Khabouzia","El-Mokrani","Guerrouma","Hadjera Zerga","Haizer","Hanif","Kadiria","Lakhdaria","Maala","Maamora","M Chedallah","Mezdour","Oued El Berdi","Ouled Rached","Raouraoua","Ridane","Saharidj","Souk El Khemis","Sour El Ghozlane","Taghzout","Taguedite","Z'barbar (El Isseri )"],"Boumerdès":["Afir","Ammal","Baghlia","Ben Choud","Beni Amrane","Bordj Menaiel","Boudouaou","Boudouaou El Bahri","Boumerdes","Bouzegza Keddara","Chabet El Ameur","Corso","Dellys","Djinet","El Kharrouba","Hammedi","Isser","Khemis El Khechna","Larbatache","Leghata","Naciria","Ouled Aissa","Ouled Hedadj","Ouled Moussa","Sidi Daoud","Si Mustapha","Souk El Had","Taourga","Thenia","Tidjelabine","Timezrit","Zemmouri"],"Chlef":["Abou El Hassane","Ain Merane","Benairia","Beni  Bouattab","Beni Haoua","Beni Rached","Boukadir","Bouzeghaia","Breira","Chettia","Chlef","Dahra","El Hadjadj","El Karimia","El Marsa","Harchoun","Herenfa","Labiod Medjadja","Moussadek","Oued Fodda","Oued Goussine","Oued Sly","Ouled Abbes","Ouled Ben Abdelkader","Ouled Fares","Oum Drou","Sendjas","Sidi Abderrahmane","Sidi Akkacha","Sobha","Tadjena","Talassa","Taougrit","Tenes","Zeboudja"],"Constantine":["Ain Abid","Ain Smara","Ben Badis","Beni Hamidane","Constantine","Didouche Mourad","El Khroub","Hamma Bouziane","Ibn Ziad","Messaoud Boudjeriou","Ouled Rahmoun","Zighoud Youcef"],"Djanet":["Bordj El Haouass","Djanet"],"Djelfa":["Ain Chouhada","Ain El Ibel","Ain Fekka","Ain Maabed","Ain Oussera","Amourah","Benhar","Benyagoub","Birine","Bouira Lahdab","Charef","Dar Chioukh","Deldoul","Djelfa","Douis","El Guedid","El Idrissia","El Khemis","Faidh El Botma","Guernini","Guettara","Had Sahary","Hassi Bahbah","Hassi El Euch","Hassi Fedoul","Messaad","M'liliha","Moudjebara","Oum Laadham","Sed Rahal","Selmana","Sidi Baizid","Sidi Laadjel","Taadmit","Zaafrane","Zaccar"],"El Bayadh":["Ain El Orak","Arbaouat","Boualem","Bougtoub","Boussemghoun","Brezina","Cheguig","Chellala","El Bayadh","El Bnoud","El Kheiter","El Mehara","Ghassoul","Kef El Ahmar","Krakda","Labiodh Sidi Cheikh","Rogassa","Sidi Ameur","Sidi Slimane","Sidi Tiffour","Stitten","Tousmouline"],"El Meniaa":["El Meniaa","Hassi Fehal","Hassi Gara"],"El Mghaier":["Djamaa","El-M'ghaier","M'rara","Oum Touyour","Sidi Amrane","Sidi Khelil","Still","Tenedla"],"El Oued":["Bayadha","Ben Guecha","Debila","Douar El Maa","El Ogla","El-Oued","Guemar","Hamraia","Hassani Abdelkrim","Hassi Khalifa","Kouinine","Magrane","Mih Ouansa","Nakhla","Oued El Alenda","Ourmes","Reguiba","Robbah","Sidi Aoun","Taghzout","Taleb Larbi","Trifaoui"],"El Tarf":["Ain El Assel","Ain Kerma","Asfour","Ben M Hidi","Berrihane","Besbes","Bougous","Bouhadjar","Bouteldja","Chebaita Mokhtar","Chefia","Chihani","Drean","Echatt","El Aioun","El Kala","El Tarf","Hammam Beni Salah","Lac Des Oiseaux","Oued Zitoun","Raml Souk","Souarekh","Zerizer","Zitouna"],"Ghardaïa":["Berriane","Bounoura","Dhayet Bendhahoua","El Atteuf","El Guerrara","Ghardaia","Mansoura","Metlili","Sebseb","Zelfana"],"Guelma":["Ain Ben Beida","Ain Larbi","Ain Makhlouf","Ain Regada","Ain Sandel","Belkheir","Bendjarah","Beni Mezline","Bordj Sabath","Bouati Mahmoud","Bouchegouf","Bou Hachana","Bou Hamdane","Boumahra Ahmed","Dahouara","Djeballah Khemissi","El Fedjoudj","Guelaat Bou Sbaa","Guelma","Hammam Debagh","Hammam N'bail","Heliopolis","Houari Boumedienne","Khezaras","Medjez Amar","Medjez Sfa","Nechmaya","Oued Cheham","Oued Ferragha","Oued Zenati","Ras El Agba","Roknia","Sellaoua Announa","Tamlouka"],"Illizi":["Bordj Omar Driss","Debdeb","Illizi","In Amenas"],"In Guezzam":["Ain Guezzam","Tin Zouatine"],"In Salah":["Ain Salah","Foggaret Ezzoua","Inghar"],"Jijel":["Bordj T'har","Boudria Beniyadjis","Bouraoui Belhadef","Boussif Ouled Askeur","Chahna","Chekfa","Djemaa Beni Habibi","Djimla","El Ancer","El Aouana","El Kennar Nouchfi","El Milia","Emir Abdelkader","Erraguene Souissi","Ghebala","Jijel","Kaous","Khiri Oued Adjoul","Oudjana","Ouled Rabah","Ouled Yahia Khadrouch","Selma Benziada","Settara","Sidi Abdelaziz","Sidi Marouf","Taher","Texenna","Ziama Mansouriah"],"Khenchela":["Ain Touila","Babar","Baghai","Bouhmama","Chechar","Chelia","Djellal","El Hamma","El Mahmal","El Oueldja","Ensigha","Kais","Khenchela","Khirane","M'sara","M'toussa","Ouled Rechache","Remila","Tamza","Taouzianat","Yabous"],"Laghouat":["Aflou","Ain Madhi","Ain Sidi Ali","Benacer Benchohra","Brida","El Assafia","El Beidha","El Ghicha","El Haouaita","Gueltat Sidi Saad","Hadj Mechri","Hassi Delaa","Hassi R'mel","Kheneg","Ksar El Hirane","Laghouat","Oued Morra","Oued M'zi","Sebgag","Sidi Bouzid","Sidi Makhlouf","Tadjemout","Tadjrouna","Taouiala"],"Mascara":["Ain Fares","Ain Fekan","Ain Ferah","Ain Frass","Alaimia","Aouf","Benian","Bouhanifia","Bou Henni","Chorfa","El Bordj","El Gaada","El Ghomri","El Gueitena","El Hachem","El Keurt","El Mamounia","El Menaouer","Ferraguig","Froha","Gharrous","Ghriss","Guerdjoum","Hacine","Khalouia","Makhda","Maoussa","Mascara","Matemore","Mocta-Douz","Mohammadia","Nesmot","Oggaz","Oued El Abtal","Oued Taria","Ras El Ain Amirouche","Sedjerara","Sehailia","Sidi Abdeldjebar","Sidi Abdelmoumene","Sidi Boussaid","Sidi Kada","Sig","Tighennif","Tizi","Zahana","Zelamta"],"Médéa":["Ain Boucif","Ain Ouksir","Aissaouia","Aziz","Baata","Ben Chicao","Beni Slimane","Berrouaghia","Bir Ben Laabed","Boghar","Bouaiche","Bouaichoune","Bouchrahil","Boughzoul","Bouskene","Chabounia","Chelalet El Adhaoura","Cheniguel","Derrag","Djouab","Draa Esmar","El Azizia","El Guelbelkebir","El Hamdania","El Haoudane","El Omaria","El Ouinet","Hannacha","Kef Lakhdar","Khams Djouamaa","Ksar El Boukhari","Maghraoua","Medea","Medjebar","Mezerana","M'fatha","Mihoub","Ouamri","Oued Harbil","Ouled Antar","Ouled Bouachra","Ouled Brahim","Ouled Deid","Ouled Emaaraf","Ouled Hellal","Oum El Djellil","Ouzera","Rebaia","Saneg","Sedraya","Seghouane","Sidi Demed","Sidi Naamane","Sidi Rabie","Sidi Zahar","Sidi Ziane","Si Mahdjoub","Souagui","Tablat","Tafraout","Tamesguida","Tizi Mahdi","Tletat Ed Douair","Zoubiria"],"Mila":["Ahmed Rachedi","Ain Beida Harriche","Ain Mellouk","Ain Tine","Amira Arres","Benyahia Abderrahmane","Bouhatem","Chelghoum Laid","Chigara","Derrahi Bousselah","El Ayadi Barbes","El Mechira","Ferdjioua","Grarem Gouga","Hamala","Mila","Minar Zarza","Oued Athmenia","Oued Endja","Oued Seguen","Ouled Khalouf","Rouached","Sidi Khelifa","Sidi Merouane","Tadjenanet","Tassadane Haddada","Tassala Lematai","Teleghma","Terrai Bainen","Tiberguent","Yahia Beniguecha","Zeghaia"],"M'Sila":["Ain El Hadjel","Ain El Melh","Ain Fares","Ain Khadra","Ain Rich","Belaiba","Beni Ilmane","Ben Srour","Benzouh","Berhoum","Bir Foda","Bou Saada","Bouti Sayeh","Chellal","Dehahna","Djebel Messaad","El Hamel","El Houamed","Hammam Dalaa","Khettouti Sed-El-Jir","Khoubana","Maadid","Maarif","Magra","M'cif","Medjedel","Menaa","Mohamed Boudiaf","M'sila","M'tarfa","Ouanougha","Ouled Addi Guebala","Ouled Derradj","Ouled Madhi","Ouled Mansour","Ouled Sidi Brahim","Ouled Slimane","Oulteme","Sidi Aissa","Sidi Ameur","Sidi Hadjeres","Sidi M'hamed","Slim","Souamaa","Tamsa","Tarmount","Zarzour"],"Mostaganem":["Achaacha","Ain-Boudinar","Ain-Nouissy","Ain-Sidi Cherif","Ain-Tedles","Benabdelmalek Ramdane","Bouguirat","Fornaka","Hadjadj","Hassiane","Hassi Mameche","Khadra","Kheir-Eddine","Mansourah","Mazagran","Mesra","Mostaganem","Nekmaria","Oued El Kheir","Ouled Boughalem","Ouled-Maalah","Safsaf","Sayada","Sidi Ali","Sidi Belaattar","Sidi-Lakhdar","Sirat","Souaflia","Sour","Stidia","Tazgait","Touahria"],"Naâma":["Ain Ben Khelil","Ain Sefra","Asla","Djenienne Bourezg","El Biodh","Kasdir","Makmen Ben Amar","Mecheria","Moghrar","Naama","Sfissifa","Tiout"],"Oran":["Ain Biya","Ain Kerma","Ain Turk","Arzew","Ben Freha","Bethioua","Bir El Djir","Boufatis","Bousfer","Boutlelis","El Ancor","El Braya","El Kerma","Es Senia","Gdyel","Hassi Ben Okba","Hassi Bounif","Hassi Mefsoukh","Marsat El Hadjadj","Mers El Kebir","Messerghin","Oran","Oued Tlelat","Sidi Ben Yebka","Sidi Chami","Tafraoui"],"Ouargla":["Ain Beida","El Borma","Hassi Ben Abdellah","Hassi Messaoud","N'goussa","Ouargla","Rouissat","Sidi Khouiled"],"Ouled Djellal":["Besbes","Chaiba","Doucen","Ouled Djellal","Ras El Miad","Sidi Khaled"],"Oum El Bouaghi":["Ain Babouche","Ain Beida","Ain Diss","Ain Fekroun","Ain Kercha","Ain M'lila","Ain Zitoun","Behir Chergui","Berriche","Bir Chouhada","Dhalaa","El Amiria","El Belala","El Djazia","El Fedjoudj Boughrara Sa","El Harmilia","Fkirina","Hanchir Toumghani","Ksar Sbahi","Meskiana","Oued Nini","Ouled Gacem","Ouled Hamla","Ouled Zouai","Oum El Bouaghi","Rahia","Sigus","Souk Naamane","Zorg"],"Relizane":["Ain Rahma","Ain-Tarek","Ammi Moussa","Belaassel Bouzagza","Bendaoud","Beni Dergoun","Beni Zentis","Dar Ben Abdelah","Djidiouia","El-Guettar","El Hassi","El H'madna","El-Matmar","El Ouldja","Had Echkalla","Hamri","Kalaa","Lahlef","Mazouna","Mediouna","Mendes","Merdja Sidi Abed","Ouarizane","Oued El Djemaa","Oued Essalem","Oued-Rhiou","Ouled Aiche","Ouled Sidi Mihoub","Ramka","Relizane","Sidi Khettab","Sidi Lazreg","Sidi M'hamed Benali","Sidi M'hamed Benaouda","Sidi Saada","Souk El Had","Yellel","Zemmoura"],"Saïda":["Ain El Hadjar","Ain Sekhouna","Ain Soltane","Doui Thabet","El Hassasna","Hounet","Maamora","Moulay Larbi","Ouled Brahim","Ouled Khaled","Saida","Sidi Ahmed","Sidi Amar","Sidi Boubekeur","Tircine","Youb"],"Sétif":["Ain Abessa","Ain Arnat","Ain Azel","Ain El Kebira","Ain Lahdjar","Ain-Legradj","Ain Oulmene","Ain-Roua","Ain-Sebt","Ait Naoual Mezada","Ait-Tizi","Amoucha","Babor","Bazer-Sakra","Beidha Bordj","Bellaa","Beni-Aziz","Beni Chebana","Beni Fouda","Beni-Mouhli","Beni Ourtilane","Beni Oussine","Bir-El-Arch","Bir Haddada","Bouandas","Bougaa","Bousselam","Boutaleb","Dehamcha","Djemila","Draa-Kebila","El Eulma","El-Ouldja","El Ouricia","Guellal","Guelta Zerka","Guenzet","Guidjel","Hamam Soukhna","Hamma","Hammam Guergour","Harbil","Kasr El Abtal","Maaouia","Maouaklane","Mezloug","Oued El Bared","Ouled Addouane","Ouled Sabor","Ouled Si Ahmed","Ouled Tebben","Rosfa","Salah Bey","Serdj-El-Ghoul","Setif","Tachouda","Tala-Ifacene","Taya","Tella","Tizi N'bechar"],"Sidi Bel Abbès":["Ain- Adden","Ain El Berd","Ain Kada","Ain Thrid","Ain Tindamine","Amarnas","Bedrabine El Mokrani","Belarbi","Benachiba Chelia","Ben Badis","Bir El Hammam","Boudjebaa El Bordj","Boukhanefis","Chetouane Belaila","Dhaya","El Hacaiba","Hassi Dahou","Hassi Zahana","Lamtar","Makedra","Marhoum","M'cid","Merine","Mezaourou","Mostefa  Ben Brahim","Moulay Slissen","Oued Sebaa","Oued Sefioun","Oued Taourira","Ras El Ma","Redjem Demouche","Sehala Thaoura","Sfisef","Sidi Ali Benyoub","Sidi Ali Boussidi","Sidi Bel-Abbes","Sidi Brahim","Sidi Chaib","Sidi Dahou Zairs","Sidi Hamadouche","Sidi Khaled","Sidi Lahcene","Sidi Yacoub","Tabia","Taoudmout","Tefessour","Teghalimet","Telagh","Tenira","Tessala","Tilmouni","Zerouala"],"Skikda":["Ain Bouziane","Ain Charchar","Ain Kechra","Ain Zouit","Azzaba","Bekkouche Lakhdar","Ben Azzouz","Beni Bechir","Beni Oulbane","Beni Zid","Bin El Ouiden","Bouchetata","Cheraia","Collo","Djendel Saadi Mohamed","El Arrouch","El Ghedir","El Hadaiek","El Marsa","Emjez Edchich","Es Sebt","Filfila","Hammadi Krouma","Kanoua","Kerkara","Khenag Maoune","Oued Zhour","Ouldja Boulbalout","Ouled Attia","Ouled Habbaba","Oum Toub","Ramdane Djamel","Salah Bouchaour","Sidi Mezghiche","Skikda","Tamalous","Zerdezas","Zitouna"],"Souk Ahras":["Ain Soltane","Ain Zana","Bir Bouhouche","Drea","Haddada","Hanencha","Khedara","Khemissa","Machroha","M'daourouche","Merahna","Oued Kebrit","Ouillen","Ouled Driss","Ouled Moumen","Oum El Adhaim","Ragouba","Safel El Ouiden","Sedrata","Sidi Fredj","Souk Ahras","Taoura","Terraguelt","Tiffech","Zaarouria","Zouabi"],"Tamanrasset":["Abelsa","Ain Amguel","Idles","Tamanrasset","Tazrouk"],"Tébessa":["Ain Zerga","Bedjene","Bekkaria","Bir Dheheb","Bir-El-Ater","Bir Mokkadem","Boukhadra","Boulhaf Dyr","Cheria","El-Aouinet","El-Houidjbet","El Kouif","El Malabiod","El Meridj","El Mezeraa","El Ogla","El Ogla El Malha","Ferkane","Guorriguer","Hammamet","Morsott","Negrine","Ouenza","Oum Ali","Saf Saf El Ouesra","Stah Guentis","Tebessa","Telidjen"],"Tiaret":["Ain Bouchekif","Ain Deheb","Ain Dzarit","Ain El Hadid","Ain Kermes","Bougara","Chehaima","Dahmouni","Djebilet Rosfa","Djillali Ben Amar","Faidja","Frenda","Guertoufa","Hamadia","Ksar Chellala","Madna","Mahdia","Mechraa Safa","Medrissa","Medroussa","Meghila","Mellakou","Nadorah","Naima","Oued Lilli","Rahouia","Rechaiga","Sebaine","Sebt","Serghine","Si Abdelghani","Sidi Abderrahmane","Sidi Ali Mellal","Sidi Bakhti","Sidi Hosni","Sougueur","Tagdempt","Takhemaret","Tiaret","Tidda","Tousnina","Zmalet El Emir Abdelkade"],"Timimoun":["Aougrout","Charouine","Deldoul","Ksar Kaddour","Metarfa","Ouled Aissa","Ouled Said","Talmine","Timimoun","Tinerkouk"],"Tindouf":["Oum El Assel","Tindouf"],"Tipaza":["Aghbal","Ahmer El Ain","Ain Tagourait","Attatba","Beni Mileuk","Bou Haroun","Bou Ismail","Bourkika","Chaiba","Cherchell","Damous","Douaouda","Fouka","Gouraya","Hadjout","Hadjret Ennous","Khemisti","Kolea","Larhat","Menaceur","Merad","Messelmoun","Nador","Sidi-Amar","Sidi Ghiles","Sidi Rached","Sidi Semiane","Tipaza"],"Tissemsilt":["Ammari","Beni Chaib","Beni Lahcene","Bordj Bounaama","Bordj El Emir Abdelkader","Boucaid","Khemisti","Larbaa","Lardjem","Layoune","Lazharia","Maacem","Melaab","Ouled Bessam","Sidi Abed","Sidi Boutouchent","Sidi Lantri","Sidi Slimane","Tamellahet","Theniet El Had","Tissemsilt","Youssoufia"],"Tizi Ouzou":["Abi-Youcef","Aghribs","Agouni-Gueghrane","Ain-El-Hammam","Ain-Zaouia","Ait Aggouacha","Ait-Aissa-Mimoun","Ait Bouaddou","Ait Boumahdi","Ait-Chafaa","Ait Khellili","Ait-Mahmoud","Ait-Oumalou","Ait-Toudert","Ait-Yahia","Ait Yahia Moussa","Akbil","Akerrou","Assi-Youcef","Azazga","Azeffoun","Beni-Aissi","Beni-Douala","Beni-Yenni","Beni-Zikki","Beni Zmenzer","Boghni","Boudjima","Bounouh","Bouzeguene","Draa-Ben-Khedda","Draa-El-Mizan","Freha","Frikat","Iboudrarene","Idjeur","Iferhounene","Ifigha","Iflissen","Illilten","Illoula Oumalou","Imsouhal","Irdjen","Larbaa Nath Irathen","Maatkas","Makouda","Mechtras","Mekla","Mizrana","M'kira","Ouacif","Ouadhias","Ouaguenoun","Sidi Namane","Souama","Souk-El-Tenine","Tadmait","Tigzirt","Timizart","Tirmitine","Tizi-Gheniff","Tizi N'tleta","Tizi-Ouzou","Tizi-Rached","Yakourene","Yatafene","Zekri"],"Tlemcen":["Ain Fetah","Ain Fezza","Ain Ghoraba","Ain Kebira","Ain Nehala","Ain Tellout","Ain Youcef","Amieur","Azail","Bab El Assa","Beni Bahdel","Beni Boussaid","Beni Khellad","Beni Mester","Beni Ouarsous","Beni Smiel","Beni Snous","Bensekrane","Bouhlou","Bouihi","Chetouane","Dar Yaghmoracen","Djebala","El Aricha","El Fehoul","El Gor","Fellaoucene","Ghazaouet","Hammam Boughrara","Hennaya","Honnaine","Maghnia","Mansourah","Marsa Ben M'hidi","M'sirda Fouaga","Nedroma","Oued Lakhdar","Ouled Mimoun","Ouled Riyah","Remchi","Sabra","Sebbaa Chioukh","Sebdou","Sidi Abdelli","Sidi Djillali","Sidi Medjahed","Souahlia","Souani","Souk Tleta","Terny Beni Hediel","Tianet","Tlemcen","Zenata"],"Touggourt":["Benaceur","Blidet Amor","El Alia","El-Hadjira","Megarine","M'naguer","Nezla","Sidi Slimane","Taibet","Tebesbest","Temacine","Touggourt","Zaouia El Abidia"],"HASSI MESSAOUD":["Hassi Messaoud"]};
const CTRY={
 DZ:{n:'Algérie',en:'en Algérie',lbl:'Wilaya',list:WIL,city:'Commune',tel:'05 50 00 00 00'},
 FR:{n:'France',en:'en France',lbl:'Région',list:["Auvergne-Rhône-Alpes","Bourgogne-Franche-Comté","Bretagne","Centre-Val de Loire","Corse","Grand Est","Hauts-de-France","Île-de-France","Normandie","Nouvelle-Aquitaine","Occitanie","Pays de la Loire","Provence-Alpes-Côte d'Azur","Guadeloupe","Martinique","Guyane","La Réunion","Mayotte"],city:'Ville',tel:'06 12 34 56 78'},
 TN:{n:'Tunisie',en:'en Tunisie',lbl:'Gouvernorat',list:["Ariana","Béja","Ben Arous","Bizerte","Gabès","Gafsa","Jendouba","Kairouan","Kasserine","Kébili","Le Kef","Mahdia","La Manouba","Médenine","Monastir","Nabeul","Sfax","Sidi Bouzid","Siliana","Sousse","Tataouine","Tozeur","Tunis","Zaghouan"],city:'Ville',tel:'20 123 456'},
 MA:{n:'Maroc',en:'au Maroc',lbl:'Région',list:["Tanger-Tétouan-Al Hoceïma","L'Oriental","Fès-Meknès","Rabat-Salé-Kénitra","Béni Mellal-Khénifra","Casablanca-Settat","Marrakech-Safi","Drâa-Tafilalet","Souss-Massa","Guelmim-Oued Noun","Laâyoune-Sakia El Hamra","Dakhla-Oued Ed-Dahab"],city:'Ville',tel:'06 12 34 56 78'},
 OT:{n:'Autre pays',en:'dans un autre pays',lbl:null,list:null,city:'Ville',tel:''}};
const detectPays=()=>{const q=(new URLSearchParams(location.search).get('pays')||'').toUpperCase();if(CTRY[q])return q;
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  const T={'Africa/Algiers':'DZ','Africa/Tunis':'TN','Africa/Casablanca':'MA','Africa/El_Aaiun':'MA','Europe/Paris':'FR','Indian/Reunion':'FR','Indian/Mayotte':'FR','America/Guadeloupe':'FR','America/Martinique':'FR','America/Cayenne':'FR'};
  if(T[tz])return T[tz];const l=(navigator.language||'').split('-')[1];if(l&&CTRY[l.toUpperCase()])return l.toUpperCase();return tz?'OT':'DZ'};
const cfg=()=>CTRY[S.pc];
const communes=()=>S.pc==='DZ'&&S.wil&&COM[S.wil]?COM[S.wil]:null;
const paysNom=()=>S.pc==='OT'?(S.c.paysAutre.trim()||'Autre pays'):cfg().n;
const locOk=()=>{if(S.pc==='OT')return!!S.c.paysAutre.trim()&&!!S.c.ville.trim();return!!S.wil&&!!S.c.ville.trim()};
const locTxt=()=>{const v=S.c.ville.trim();if(S.pc==='DZ')return[v,S.wil?'wilaya '+S.wil:''].filter(Boolean).join(', ');return[v,S.wil,paysNom()].filter(Boolean).join(', ')};
const villeFull=()=>S.pc==='DZ'?S.c.ville.trim():locTxt();
const opt=(key,val,inner,cls='')=>`<button type="button" class="opt ${cls}" data-k="${key}" data-v="${esc(val)}" aria-pressed="${S[key]==val}">${inner}</button>`;
const recapRows=()=>{const r=[['Produit',S.produit?PROD[S.produit].t:'—'],['Emplacement',S.emp?EMP[S.emp][0]:'—'],['Niveaux',S.niv||'—'],['Finitions',finTxt()],['Localisation',locTxt()||'—']];if(S.c.nom)r.push(['Contact',`${S.c.prenom} ${S.c.nom}`.trim()],['Téléphone',S.c.telephone]);if(S.choix)r.push(['Demande',CHOIX[S.choix][0]]);if(S.choix==='VISITE_SITE'&&S.pay)r.push(['Paiement',S.pay==='AVANCE'?'À l\'avance':'Sur place']);return r};
const recapHTML=()=>`<div class="recap">${recapRows().map(r=>`<div><span>${r[0]}</span><b>${esc(r[1])}</b></div>`).join('')}</div>`;
const waText=()=>'Bonjour VIP Lift, voici ma configuration :\n'+recapRows().map(r=>r[0]+' : '+r[1]).join('\n')+(S.est?`\nBudget approximatif : ${da(S.est.budgetEstime)}`:'');
const waHref=()=>`https://wa.me/${WA}?text=`+encodeURIComponent(waText());

function render(){const _w=document.querySelector('.wiz'),_t=_w?_w.getBoundingClientRect().top:0,_on=document.body.classList.contains('insim');renderIn();if(_w&&_on){const d=_w.getBoundingClientRect().top-_t;if(Math.abs(d)>1)window.scrollBy({top:d,behavior:'instant'})}}
function renderIn(){
  if(!S.pcSet){S.pc=detectPays();S.pcSet=true}
  const sp=document.getElementById('stepper');
  sp.innerHTML=LBL.map((l,i)=>`<span class="${i===step?'on':i<step?'ok':''}">${i<step?'✓ ':''}${l}</span>`).join('');
  const on=sp.querySelector('.on');if(on)sp.scrollTo({left:Math.max(0,on.offsetLeft-sp.offsetLeft-24),behavior:'smooth'});
  const k=ST[step];let h='';
  if(k==='produit')h=`<h3>Quel produit souhaitez-vous ?</h3><p class="hint">Vous pourrez affiner avec nos experts.</p><div class="opts">${Object.entries(PROD).map(([v,p])=>opt('produit',v,`<img src="img/${p.img}.webp" alt="${esc(p.t)} VIP Lift" loading="lazy"><span><b>${p.t}</b>${p.s}</span>`)).join('')}</div><p class="note">${S.produit?PROD[S.produit].n:''}</p>`;
  if(k==='emp')h=`<h3>Où sera installé l'ascenseur ?</h3><div class="opts g2">${Object.entries(EMP).map(([v,e])=>opt('emp',v,`<span><b>${e[0]}</b>${e[1]}</span>`)).join('')}</div><p class="note">${S.emp?EMP[S.emp][2]:''}</p>`;
  if(k==='niv'){const a=[];for(let n=2;n<=maxN();n++)a.push(n);h=`<h3>Combien de niveaux desservis ?</h3><p class="hint">Rez-de-chaussée compris. ${isHL()?'De 2 à 5 niveaux pour un Homelift.':'Jusqu\'à 13 niveaux pour un ascenseur standard.'}</p><div class="opts g4">${a.map(n=>opt('niv',n,n,'n')).join('')}</div>`}
  if(k==='fin')h=isHL()?`<h3>Choisissez vos finitions</h3><p class="hint">L'aperçu se met à jour. Sols, plafonds et boutons se choisissent ensuite avec votre conseiller.</p><p style="font-weight:600;margin-top:18px">Couleur de structure</p><div class="opts g2">${Object.entries(STRUC).map(([v,c])=>opt('struc',v,`<i class="sw" style="background:${c}"></i><b>${v}</b>`)).join('')}</div><p style="font-weight:600;margin-top:18px">Vitrage</p><div class="opts g2">${Object.keys(VIT).map(v=>opt('vit',v,`<i class="sw" style="background:${VIT[v][0]}"></i><b>${v}</b>`)).join('')}</div>`:`<h3>Choisissez la finition de cabine</h3><p class="hint">Portes et boutonnières se choisissent ensuite avec votre conseiller.</p><div class="opts g2">${Object.entries(CAB).map(([v,c])=>opt('cab',v,`<i class="sw" style="background:${c}"></i><b>${v}</b>`)).join('')}</div>`;
  if(k==='wil'){const C=cfg(),cl=communes();
    const pays=S.pcOpen?`<div class="fld" style="margin-top:14px"><label for="l_pays">Pays du projet</label><select id="l_pays">${Object.entries(CTRY).map(([k2,v])=>`<option value="${k2}" ${S.pc===k2?'selected':''}>${v.n}</option>`).join('')}</select></div>`:`<p class="hint" style="margin-top:4px">Projet situé ${C.en} · <button type="button" class="lnk" id="l_chg">changer</button></p>`;
    let reg='',city='';
    if(S.pc==='OT')reg=`<div class="fld"><label for="l_pa">Pays</label><input id="l_pa" data-c="paysAutre" autocomplete="country-name" value="${esc(S.c.paysAutre)}"></div>`;
    else reg=`<div class="fld"><label for="wil">${C.lbl}</label><select id="wil"><option value="">Sélectionner…</option>${C.list.map(w=>`<option ${S.wil===w?'selected':''}>${esc(w)}</option>`).join('')}</select></div>`;
    if(cl){const sel=S.c.villeAutre?'__autre':S.c.ville;city=`<div class="fld"><label for="c_vsel">Commune</label><select id="c_vsel"><option value="">Sélectionner…</option>${cl.map(v=>`<option ${sel===v?'selected':''}>${esc(v)}</option>`).join('')}<option value="__autre" ${sel==='__autre'?'selected':''}>Autre commune…</option></select></div>${S.c.villeAutre?`<div class="fld"><label for="c_ville">Votre commune</label><input id="c_ville" data-c="ville" autocomplete="address-level2" value="${esc(S.c.ville)}"></div>`:''}`}
    else if(S.pc!=='DZ'||S.wil)city=`<div class="fld"><label for="c_ville">${C.city}</label><input id="c_ville" data-c="ville" autocomplete="address-level2" value="${esc(S.c.ville)}"></div>`;
    h=`<h3>Où se situe votre projet ?</h3>${pays}<div class="f2" style="margin-top:14px">${reg}${city}</div><p class="hint" style="margin-top:12px">${S.pc==='DZ'?'Le budget tient compte de la livraison et de l\'installation.':'Pour un projet hors d\'Algérie, notre équipe étudie la faisabilité et vous communique le budget.'}</p>`}
  if(k==='coord'){const inp=(f,l,ac,t,full)=>`<div class="fld" ${full?'style="grid-column:1/-1"':''}><label for="c_${f}">${l}</label><input id="c_${f}" data-c="${f}" type="${t}" autocomplete="${ac}" ${t==='tel'?`inputmode="tel" placeholder="${cfg().tel}"`:''} value="${esc(S.c[f])}"><span class="er" id="e_${f}"></span></div>`;
    h=`<h3>Vos coordonnées</h3><p class="hint">Un expert VIP LiFT vous recontacte personnellement pour étudier votre projet.</p><div class="f2">${inp('nom','Nom','family-name','text')}${inp('prenom','Prénom','given-name','text')}${inp('telephone','Téléphone','tel','tel')}${inp('email','Adresse e-mail','email','email')}</div><input type="text" id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px" value="">`}
  if(k==='budget'){const b=S.estState==='load'?`<small>Calcul en cours...</small>`:S.est?`<small>Budget approximatif</small><b>${da(S.est.budgetEstime)}</b><small>${S.produit==='ASCENSEUR_STANDARD'?'Estimation indicative hors charpente, confirmée par notre équipe.':'Estimation indicative, confirmée par notre équipe.'}</small>`:`<small>Budget approximatif</small><p style="margin-top:6px">${S.estState==='etude'?'Au-delà de 10 niveaux, le budget est établi sur étude : notre équipe vous envoie un chiffrage précis.':S.pc!=='DZ'?'Projet hors d\'Algérie : notre équipe étudie la faisabilité et vous communique votre budget.':ONSITE?'Le calcul n\'est pas disponible pour le moment. Poursuivez votre demande : un conseiller vous communique votre budget.':'Aperçu : le budget s\'affichera une fois la page en ligne sur vip-lift.com.'}</p>`;
    h=`<h3>Votre budget</h3><div class="budget">${b}</div><h3 style="font-size:20px;margin-top:20px">Quelle est la suite ?</h3><div class="opts stack">${Object.entries(CHOIX).map(([v,c])=>opt('choix',v,`<span><b>${c[0]}</b>${c[1]}</span>`)).join('')}</div><p class="note">${S.choix?CHOIX[S.choix][2]:''}</p>${S.choix==='VISITE_SITE'?`<div class="budget" style="margin-top:14px"><small>Montant de la visite${S.wil?' ('+esc(S.wil)+')':''}</small><b>${prixVisite()?da(prixVisite()):'Communiqué par téléphone'}</b><small>Déplacement compris · entièrement déduit du devis si vous signez${VISITE_AVION.includes(S.wil)?' · billet d\'avion à confirmer par notre équipe':''}</small></div><p style="font-weight:600;margin-top:18px">Mode de paiement</p><div class="opts g2">${opt('pay','AVANCE','<span><b>Payer à l\'avance</b>Règlement en ligne avant la visite.</span>')}${opt('pay','SUR_PLACE','<span><b>Payer sur place</b>Règlement directement à l\'ingénieur.</span>')}</div>`:''}${S.err?`<p class="err">${esc(S.err)}</p><div class="alt"><a class="btn or" href="${waHref()}" target="_blank" rel="noopener">Envoyer par WhatsApp</a></div>`:''}`}
  if(k==='done')h=`<div class="okband"><span class="okic">✓</span><div><b>Votre demande a bien été envoyée</b><span>${esc(S.doneMsg)}</span></div></div><p style="font-weight:600;margin-top:18px">Récapitulatif de votre demande</p>${recapHTML()}<div class="okcta"><p>Suivez-nous pour ne rien manquer</p>${socialHTML()}<a class="btn" href="./#realisations">Découvrir nos réalisations</a></div>`;
  const last=k==='budget',nav=k==='done'?'':`<div class="navb"><button type="button" class="btn ghost" id="back" ${step?'':'style="visibility:hidden"'}>Retour</button><button type="button" class="btn ${last?'or':''}" id="next" ${okStep(step)&&!S.sending?'':'disabled'}>${last?(S.sending?'Envoi en cours...':'Envoyer ma demande'):k==='wil'?'Continuer':k==='coord'?'Voir mon budget':'Continuer'}</button></div>`;
  document.getElementById('wbody').innerHTML=h+nav;
  bind();draw();
}
/* zone d'intervention adaptée au pays du visiteur */
(()=>{const Z={FR:['Partout en France, outre-mer compris','Paris, Lyon, Marseille, Toulouse, Nice, Bordeaux, Lille, Nantes, Strasbourg, Montpellier… Et aussi en Algérie, aux Émirats arabes unis et en Asie : nous n\'avons pas de limite géographique.'],TN:['Partout en Tunisie','Tunis, Sfax, Sousse, Nabeul, Monastir, Bizerte, Djerba… Et aussi en Algérie, en France, aux Émirats arabes unis et en Asie : nous n\'avons pas de limite géographique.'],MA:['Partout au Maroc','Casablanca, Rabat, Marrakech, Tanger, Agadir, Fès… Et aussi en Algérie, en France, aux Émirats arabes unis et en Asie : nous n\'avons pas de limite géographique.']};
try{const z=Z[detectPays()];if(z){document.getElementById('zoneT').textContent=z[0];document.getElementById('zoneP').textContent=z[1]}}catch(e){}})();
function bind(){
  const wb=document.getElementById('wbody');
  wb.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const key=b.dataset.k;let v=b.dataset.v;if(key==='niv')v=+v;S[key]=v;if(key==='produit'&&S.niv>maxN())S.niv=maxN();S.err='';render()});
  const w=document.getElementById('wil');if(w)w.onchange=()=>{S.wil=w.value;const cl=communes();if(cl&&!S.c.villeAutre&&!cl.includes(S.c.ville))S.c.ville='';render()};
  const lc=document.getElementById('l_chg');if(lc)lc.onclick=()=>{S.pcOpen=true;render();const x=document.getElementById('l_pays');if(x)x.focus()};
  const lp=document.getElementById('l_pays');if(lp)lp.onchange=()=>{S.pc=lp.value;S.wil='';S.c.ville='';S.c.villeAutre=false;render()};
  wb.querySelectorAll('[data-c]').forEach(i=>i.oninput=()=>{const k=i.dataset.c;S.c[k]=i.value;const er=document.getElementById('e_'+k);if(er&&er.textContent)vC(true,k);const n=document.getElementById('next');if(n)n.disabled=!okStep(step)});
  wb.querySelectorAll('[data-c]').forEach(i=>i.onblur=()=>vC(true,i.dataset.c));
  const vs=document.getElementById('c_vsel');if(vs)vs.onchange=()=>{if(vs.value==='__autre'){S.c.villeAutre=true;S.c.ville='';render();const vi=document.getElementById('c_ville');if(vi)vi.focus()}else{const was=S.c.villeAutre;S.c.villeAutre=false;S.c.ville=vs.value;if(was)render();const n=document.getElementById('next');if(n)n.disabled=!okStep(step)}};
  const hp=document.getElementById('hp');if(hp)hp.oninput=()=>S.hp=hp.value;
  const bk=document.getElementById('back');if(bk)bk.onclick=()=>{S.err='';step--;render();lockWiz()};
  const nx=document.getElementById('next');if(nx)nx.onclick=()=>{if(ST[step]==='coord'){if(vC(true))return;const hp=document.getElementById('hp');if(hp)S.hp=hp.value}if(ST[step]==='budget')return submit();step++;if(ST[step]==='budget')estimate();render();lockWiz()};
}
function lockWiz(){const w=document.querySelector('.wiz'),n=document.querySelector('.nav');if(!w)return;if(document.documentElement.classList.contains('tk')){const b=w.closest('.tk-b'),hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hd'))||0,wb=document.getElementById('wbody');if(wb)wb.scrollTop=0;if(b)window.scrollTo({top:b.getBoundingClientRect().top+scrollY-hd,behavior:'instant'});return}const off=(n?n.getBoundingClientRect().bottom:0)+10;window.scrollTo({top:w.getBoundingClientRect().top+scrollY-off,behavior:'instant'})}
new IntersectionObserver(es=>es.forEach(e=>document.body.classList.toggle('insim',e.isIntersecting)),{rootMargin:'-20% 0px -20% 0px'}).observe(document.querySelector('.wiz'));
async function estimate(){if(S.pc!=='DZ'){S.est=null;S.estState='idle';return}if(+S.niv>NIV_ESTIM){S.est=null;S.estState='etude';return}S.estState='load';S.est=null;for(let essai=0;essai<3&&!S.est;essai++){if(essai)await new Promise(r=>setTimeout(r,1200*essai));try{const r=await fetch(EP('estimate'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({levels:+S.niv,emplacement:S.emp,produit:S.produit,wilaya:S.wil})});const j=await r.json();S.est=r.ok&&j.success?{budgetEstime:j.budgetEstime,deliveryFee:j.deliveryFee,visitePrice:j.visitePrice}:null}catch(e){S.est=null}}S.estState='idle';if(ST[step]==='budget')render()}
async function submit(){
  S.sending=true;S.err='';render();
  const client={nom:S.c.nom.trim(),prenom:S.c.prenom.trim(),ville:villeFull()||null,telephone:S.c.telephone.trim(),email:S.c.email.trim()};
  const body={requestType:S.choix,client,project:{levels:S.niv,emplacement:S.emp,produit:S.produit,wilaya:S.pc==='DZ'?S.wil:(S.wil?S.wil+' ('+paysNom()+')':paysNom())},honeypot:S.hp||'',source:src};
  if(S.choix==='VISITE_SITE')body.visite={modePaiement:S.pay};
  if(SEND_CONFIG)body.configuration=finTxt()+' — simulateur vip-lift.com';
  const res=await envoyerDemande(body);
  if(!res.ok){
    if(ONSITE)garderDemande(body);
    S.err=ONSITE?'La connexion a échoué. Votre demande est gardée sur cet appareil et sera renvoyée automatiquement à votre prochaine visite. Pour aller plus vite, envoyez-la aussi par WhatsApp :':'Aperçu : l\'envoi au CRM fonctionnera une fois la page en ligne sur vip-lift.com. Vous pouvez tester l\'envoi par WhatsApp :';
    S.sending=false;return render()}
  {
    try{window.fbq&&window.fbq('track','Lead')}catch(e){}
    S.doneMsg=S.choix==='DEVIS'?'Votre demande de devis a été transmise à notre équipe commerciale. Vous serez recontacté sous 24h.':S.choix==='SHOWROOM'?'Un commercial va vous contacter pour organiser votre venue au showroom.':`Votre visite technique (${S.wil}, ${prixVisite()?da(prixVisite()):'—'}, ${S.pay==='AVANCE'?'paiement à l\'avance':'paiement sur place'}) a été enregistrée.`;
    try{(window.dataLayer=window.dataLayer||[]).push({event:'generate_lead',lead_type:S.choix,produit:S.produit,niveaux:S.niv,localisation:S.pc==='DZ'?S.wil:paysNom()});window.gtag&&window.gtag('event','generate_lead',{lead_type:S.choix});history.replaceState(null,'','#merci')}catch(e){}
    S.sending=false;step=ST.indexOf('done');render();lockWiz();
  }
}
/* Envoi d'une demande : 3 essais ; keepalive pour que l'envoi aboutisse même si la page est fermée */
async function envoyerDemande(body){
  for(let essai=0;essai<3;essai++){
    if(essai)await new Promise(r=>setTimeout(r,1500*essai));
    try{const r=await fetch(EP('submit-lead'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true});
      const j=await r.json().catch(()=>null);
      if(r.ok&&j&&j.success)return{ok:true,j}}catch(e){}
  }
  return{ok:false};
}
/* Demande qui n'a pas pu partir : gardée sur l'appareil et renvoyée à la visite suivante */
const ATT='vl_demandes_en_attente';
function garderDemande(body){try{const l=JSON.parse(localStorage.getItem(ATT)||'[]');l.push({t:Date.now(),body});localStorage.setItem(ATT,JSON.stringify(l.slice(-5)))}catch(e){}}
async function renvoyerDemandes(){if(!ONSITE)return;let l;try{l=JSON.parse(localStorage.getItem(ATT)||'[]')}catch(e){return}if(!l.length)return;
  const reste=[];for(const d of l){const r=await envoyerDemande(d.body);if(!r.ok&&Date.now()-d.t<30*864e5)reste.push(d)}
  try{reste.length?localStorage.setItem(ATT,JSON.stringify(reste)):localStorage.removeItem(ATT)}catch(e){}}
setTimeout(renvoyerDemandes,2500);
/* aperçu : coupe de maison */
function draw(){
  const sv=document.getElementById('pv'),N=S.niv||3,ext=S.emp==='EXTERIEUR',prod=S.produit||'HOME_LIFT_HYDRAULIQUE',hl=prod!=='ASCENSEUR_STANDARD';
  const G=320,fh=Math.min(64,250/N),top=G-N*fh,hx=ext?40:60,hw=ext?250:300,sx=ext?hx+hw+4:hx+hw-96,sw=60;
  const sc=STRUC[S.struc],vt=VIT[S.vit],cabc=hl?(S.struc==='Noir'||S.struc==='Anthracite'?'#2b3038':'#eef0f3'):CAB[S.cab];
  const shTop=hl?G-(N-1)*fh-Math.min(46,fh*.78)-Math.max(6,fh*.1):top-fh*.9;let o='';
  o+=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity=".04"/></linearGradient></defs>`;
  o+=`<rect x="0" y="${G}" width="420" height="60" fill="#0a1a44" opacity=".55"/><line x1="0" y1="${G}" x2="420" y2="${G}" stroke="#fff" stroke-opacity=".5"/>`;
  o+=`<rect x="${hx}" y="${top}" width="${hw}" height="${N*fh}" fill="url(#sky)" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>`;
  o+=hl?`<path d="M${hx-12} ${top} L${hx+hw/2} ${top-46} L${hx+hw+12} ${top} Z" fill="#ffffff" fill-opacity=".14" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/>`:`<rect x="${hx-6}" y="${top-6}" width="${hw+12}" height="6" fill="#fff" fill-opacity=".7"/>`;
  for(let i=0;i<N;i++){const y=G-i*fh;if(i)o+=`<line x1="${hx}" y1="${y}" x2="${ext?hx+hw:sx}" y2="${y}" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`;o+=`<text x="${hx+10}" y="${y-fh/2+5}" fill="#fff" fill-opacity=".85" font-size="12" font-family="Plus Jakarta Sans,sans-serif">${i?'Niveau '+i:'RDC'}</text>`;
    if(!ext&&i)o+=`<line x1="${sx+sw}" y1="${y}" x2="${hx+hw}" y2="${y}" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>`}
  // fosse
  const pit=hl?5:30;o+=`<rect x="${sx}" y="${G}" width="${sw}" height="${pit}" fill="#000" fill-opacity=".35" stroke="#fff" stroke-opacity=".5"/>`;
  o+=`<text x="${sx+sw/2}" y="${G+pit+16}" text-anchor="middle" fill="#fff" font-size="11" font-family="Plus Jakarta Sans,sans-serif">${hl?'Fosse 0,10–0,15 m':'Fosse 1,2 m'}</text>`;
  if(prod==='ASCENSEUR_STANDARD'){o+=`<rect x="${sx}" y="${shTop}" width="${sw}" height="${G-shTop}" fill="#b9c0cc" fill-opacity=".9" stroke="#fff" stroke-opacity=".6"/>`;o+=`<rect x="${sx-16}" y="${shTop-26}" width="${sw+32}" height="26" fill="#8f98a8" stroke="#fff" stroke-opacity=".6"/><text x="${sx+sw/2}" y="${shTop-9}" text-anchor="middle" fill="#0b1630" font-size="8" font-weight="600" font-family="Plus Jakarta Sans,sans-serif">Salle des machines</text>`}
  else{o+=`<rect x="${sx}" y="${shTop}" width="${sw}" height="${G-shTop}" fill="${vt[0]}" fill-opacity="${vt[1]}" stroke="${sc}" stroke-width="${prod==='HOME_LIFT_AVEC_CHARPENTE'?5:3}"/>`;
    if(prod==='HOME_LIFT_AVEC_CHARPENTE')for(let i=1;i<=N;i++){const y=G-i*fh+fh;if(y-fh<shTop-1){o+=`<line x1="${sx}" y1="${shTop}" x2="${sx+sw}" y2="${shTop}" stroke="${sc}" stroke-width="3"/><line x1="${sx}" y1="${y}" x2="${sx+sw}" y2="${shTop}" stroke="${sc}" stroke-width="1.5" stroke-opacity=".8"/>`;continue}o+=`<line x1="${sx}" y1="${y-fh}" x2="${sx+sw}" y2="${y-fh}" stroke="${sc}" stroke-width="3"/><line x1="${sx}" y1="${y}" x2="${sx+sw}" y2="${y-fh}" stroke="${sc}" stroke-width="1.5" stroke-opacity=".8"/>`}
    o+=`<rect x="${sx+6}" y="${G-14}" width="${sw-12}" height="10" rx="2" fill="${sc}" fill-opacity=".9"/>`}
  if(prod==='ASCENSEUR_STANDARD')for(let i=0;i<N;i++){const y=G-i*fh;o+=`<rect x="${sx+sw/2-11}" y="${y-Math.min(40,fh*.72)}" width="22" height="${Math.min(40,fh*.72)}" fill="#e7ebf1" stroke="#6b7484" stroke-width="1"/>`}
  const ch=Math.min(46,fh*.78),cy=G-(N-1)*fh-ch-2;

  if(hl)o+=`<text x="${sx+sw/2}" y="${shTop-8}" text-anchor="middle" fill="#fff" font-size="11" font-weight="600" font-family="Plus Jakarta Sans,sans-serif">2,5 m</text>`;
  if(!sv.querySelector('#scene'))sv.innerHTML='<g id="scene"></g><g id="cabg" class="cab"><rect id="cabr" rx="3" stroke="#0b1630" stroke-opacity=".35"/><rect id="cabl" y="5" height="3" rx="1.5" fill="#fff" fill-opacity=".9"/></g><g id="lbl"></g>';
  sv.querySelector('#scene').innerHTML=o;
  const cr=sv.querySelector('#cabr'),cl=sv.querySelector('#cabl');
  cr.setAttribute('x',sx+7);cr.setAttribute('width',sw-14);cr.setAttribute('height',ch);cr.setAttribute('fill',cabc);
  cl.setAttribute('x',sx+12);cl.setAttribute('width',sw-24);
  sv.querySelector('#cabg').style.transform=`translateY(${cy}px)`;
  document.getElementById('plab').innerHTML=[PROD[prod].t,S.emp?EMP[S.emp][0]:'Intérieur',`${N} niveaux`,finTxt(),S.wil].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('');
}
document.querySelectorAll('[data-pre]').forEach(a=>a.addEventListener('click',()=>{S.produit=a.dataset.pre;if(S.niv>maxN())S.niv=maxN();step=1;render()}));
render();

/* ---------- Avant / après ---------- */
if(document.getElementById('ba')){const ba=document.getElementById('ba'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let p=8,auto=!still,raf=null,t0=null,vis=false,drag=false,resume=null;
const set=v=>{p=Math.max(0,Math.min(100,v));ba.style.setProperty('--p',p+'%');ba.setAttribute('aria-valuenow',Math.round(p));ba.querySelector('.l').style.opacity=p<14?0:1;ba.querySelector('.r').style.opacity=p>86?0:1};
const loop=ts=>{if(!auto||!vis){raf=null;return}if(t0===null)t0=ts-((p-8)/84)*4200;const c=((ts-t0)%9000);let v;if(c<4200)v=8+84*(.5-.5*Math.cos(Math.PI*c/4200));else if(c<6000)v=92;else if(c<8400)v=92-84*(.5-.5*Math.cos(Math.PI*(c-6000)/2400));else v=8;set(v);raf=requestAnimationFrame(loop)};
const go=()=>{if(auto&&vis&&!raf){t0=null;raf=requestAnimationFrame(loop)}};
const stop=()=>{auto=false;clearTimeout(resume);if(!still)resume=setTimeout(()=>{auto=true;go()},6000)};
const at=x=>{const r=ba.getBoundingClientRect();set((x-r.left)/r.width*100)};
ba.addEventListener('pointerdown',e=>{drag=true;stop();at(e.clientX);ba.setPointerCapture(e.pointerId)});
ba.addEventListener('pointermove',e=>{if(drag){at(e.clientX);stop()}});
ba.addEventListener('pointerup',()=>drag=false);ba.addEventListener('pointercancel',()=>drag=false);
ba.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){stop();set(p+(e.key==='ArrowRight'?5:-5));e.preventDefault()}});
new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;go()}),{threshold:.3}).observe(ba);
set(still?50:8);}
/* ---------- Phrases ligne par ligne + mot qui change ---------- */
if(document.getElementById('lines')){const ul=document.getElementById('lines'),lis=[...ul.children],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fit=()=>{ul.style.setProperty('--fs','');let fs=parseFloat(getComputedStyle(lis[0]).fontSize);const over=()=>lis.some(li=>li.firstElementChild.scrollWidth>li.clientWidth+1);while(over()&&fs>14){fs-=.5;ul.style.setProperty('--fs',fs+'px')}};
new ResizeObserver(fit).observe(ul);(document.fonts&&document.fonts.ready||Promise.resolve()).then(fit);
const rin=document.getElementById('rotin');let ri=0,rt=null;
const rot=()=>{ri++;rin.style.transition='';rin.style.transform=`translateY(-${ri*1.15}em)`;if(ri===3)setTimeout(()=>{ri=0;rin.style.transition='none';rin.style.transform='translateY(0)'},750)};
const startRot=()=>{if(!rt&&!still)rt=setInterval(rot,2200)};
if(still){lis.forEach(l=>l.classList.add('in'))}else{
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();lis.forEach((l,i)=>setTimeout(()=>l.classList.add('in'),i*420));setTimeout(startRot,lis.length*420+600)}),{threshold:.25}).observe(ul);
}}

/* ---------- Réseaux sociaux et écran de confirmation ---------- */
const SOC=[['facebook','Facebook','M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21z'],['instagram','Instagram','M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM12 4.6c2.4 0 2.7 0 3.6.1 2.4.1 3.5 1.2 3.6 3.6.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.2 3.5-3.6 3.6-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.5-1.2-3.6-3.6-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6C4.8 5.9 5.9 4.8 8.4 4.7c.9-.1 1.2-.1 3.6-.1z'],['tiktok','TikTok','M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-1.8-2.5V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z'],['youtube','YouTube','M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z']];
function socialHTML(){return '<div class="oksoc">'+SOC.map(([k,n,d])=>{const a=document.getElementById('lk-'+k),u=a&&a.getAttribute('href');return u?`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><span>${n}</span></a>`:''}).join('')+'</div>'}
function showSuccess(title,text){let o=document.getElementById('okov');if(!o){o=document.createElement('div');o.id='okov';o.className='okov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.append(o)}
  o.innerHTML=`<div class="okbox"><div class="okbig">✓</div><h3>${title}</h3><p>${text}</p><div class="okcta"><p>Suivez-nous pour ne rien manquer</p>${socialHTML()}</div><div class="okbtns"><a class="btn" href="#realisations" data-ok-close>Découvrir nos réalisations</a><button type="button" class="btn ghost" data-ok-close>Fermer</button></div></div>`;
  o.classList.add('on');document.body.classList.add('mopen');o.querySelectorAll('[data-ok-close]').forEach(b=>b.onclick=()=>{o.classList.remove('on');document.body.classList.remove('mopen')});o.querySelector('.btn').focus({preventScroll:true})}
/* ---------- Effet karaoké + lecture vocale ---------- */
{const MS=380;document.querySelectorAll('[data-kara]').forEach(box=>{
  const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const sp=document.createElement('span');sp.className='kw';sp.textContent=t;f.append(sp)}});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};
  walk(box);const ws=[...box.querySelectorAll('.kw')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)ws.forEach(w=>w.classList.add('on'));
  let i=0,t=null,vis=false,voice=false;
  const mark=k=>{ws.forEach((w,j)=>{w.classList.toggle('on',j<=k);w.classList.toggle('cur',j===k)})};
  const run=()=>{if(voice||reduce)return;if(!vis||i>=ws.length){t=null;if(i>=ws.length)ws.forEach(w=>w.classList.remove('cur'));return}if(i)ws[i-1].classList.remove('cur');ws[i].classList.add('on','cur');const end=/[.?!:,]$/.test(ws[i].textContent);i++;t=setTimeout(run,end?MS*2.2:MS)};
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!t)run()}),{threshold:.5}).observe(box);
  /* bouton « Écouter » : voix du navigateur, lancée uniquement par le visiteur */
  const btn=document.getElementById('ecouter'),sy=window.speechSynthesis;
  if(!btn||!sy||!window.SpeechSynthesisUtterance)return;
  btn.hidden=false;const lbl={set textContent(t){const l=t==='Arrêter'?'Arrêter la lecture':'Écouter le texte';btn.setAttribute('aria-label',l);btn.title=l}};
  const pickVoice=()=>{const v=sy.getVoices().filter(v=>/^fr/i.test(v.lang));return v.find(v=>/natural|premium|enhanced|google/i.test(v.name)&&/fr.FR/i.test(v.lang))||v.find(v=>/fr.FR/i.test(v.lang))||v[0]||null};
  sy.onvoiceschanged=()=>{};sy.getVoices();
  const paras=[...box.querySelectorAll('p')].map(p=>{const w=[...p.querySelectorAll('.kw')];let txt='',offs=[];w.forEach(x=>{offs.push(txt.length);txt+=x.textContent+' '});return{w,txt:txt.trim(),offs}});
  let gen=0;
  const stop=()=>{gen++;sy.cancel();if(voice){ws.forEach(w=>{w.classList.add('on');w.classList.remove('cur')});i=ws.length}voice=false;btn.classList.remove('on');lbl.textContent='Écouter';};
  addEventListener('tts-start',e=>{if(e.detail!==btn&&voice)stop()});
  btn.onclick=()=>{
    if(voice){stop();return}
    stop();dispatchEvent(new CustomEvent('tts-start',{detail:btn}));const g=gen;voice=true;clearTimeout(t);t=null;btn.classList.add('on');lbl.textContent='Arrêter';
    if(!reduce)mark(-1);const v=pickVoice();
    const say=n=>{if(g!==gen)return;if(n>=paras.length){voice=false;btn.classList.remove('on');lbl.textContent='Réécouter';ws.forEach(w=>{w.classList.add('on');w.classList.remove('cur')});i=ws.length;return}
      const P=paras[n],base=ws.indexOf(P.w[0]),u=new SpeechSynthesisUtterance(P.txt);u.lang='fr-FR';if(v)u.voice=v;u.rate=.95;
      let got=false,ft=null,k=0;
      const step=()=>{if(g!==gen||got)return;if(k<P.w.length){if(!reduce)mark(base+k);const e=/[.?!:,]$/.test(P.w[k].textContent);k++;ft=setTimeout(step,e?MS*1.6:MS)}};
      u.onstart=()=>{ft=setTimeout(step,250)};
      u.onboundary=e=>{if(g!==gen||e.name&&e.name!=='word')return;got=true;clearTimeout(ft);let j=0;while(j+1<P.offs.length&&P.offs[j+1]<=e.charIndex)j++;if(!reduce)mark(base+j)};
      u.onend=()=>{clearTimeout(ft);if(!reduce)mark(base+P.w.length-1);say(n+1)};
      u.onerror=e=>{clearTimeout(ft);if(g===gen&&!(e&&e.error==='interrupted'))stop()};
      sy.speak(u)};
    say(0)};
  addEventListener('pagehide',()=>sy.cancel());
});}
/* ---------- Afficheur d'étage ---------- */
const secs=[...document.querySelectorAll('[data-floor]')],fn=document.getElementById('flN'),fl=document.getElementById('flL'),up=document.getElementById('up'),dn=document.getElementById('dn');let cur=0,ft;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=secs.indexOf(e.target);if(i===cur)return;up.classList.toggle('on',i>cur);dn.classList.toggle('on',i<cur);cur=i;fn.textContent=i;fl.textContent=e.target.dataset.floor;clearTimeout(ft);ft=setTimeout(()=>{up.classList.remove('on');dn.classList.remove('on')},900)}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));
}


/* ---------- Menu « étages » ---------- */
{const sh=document.getElementById('msheet'),bt=document.getElementById('menuBtn');
if(sh&&bt){
  const open=o=>{sh.classList.toggle('open',o);document.body.classList.toggle('mopen',o);sh.setAttribute('aria-hidden',!o);bt.setAttribute('aria-expanded',o);
    if(o){let cur='accueil';document.querySelectorAll('.msh-l a').forEach(a=>{const el=document.getElementById(a.dataset.go);if(el&&el.getBoundingClientRect().top<innerHeight*.4)cur=a.dataset.go});
      document.querySelectorAll('.msh-l a').forEach(a=>a.classList.toggle('on',a.dataset.go===cur));(sh.querySelector('.msh-l a.on')||sh.querySelector('a')).focus({preventScroll:true})}else bt.focus({preventScroll:true})};
  bt.onclick=()=>open(true);
  sh.addEventListener('click',e=>{if(e.target.closest('[data-close]'))open(false);else if(e.target.closest('a[data-go]'))open(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.classList.contains('open'))open(false)});
}}
/* ---------- Carrousel automatique si un bloc dépasse la hauteur de l'écran ---------- */
const CZG=[...document.querySelectorAll('.plans,.ggrid,.rgrid,.posts')];{const G=CZG;
const ar=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
G.forEach(g=>{const n=document.createElement('div');n.className='czn';n.innerHTML=`<button type="button" class="pv" aria-label="Précédent">${ar('M15 6l-6 6 6 6')}</button><div class="d"></div><button type="button" class="nx" aria-label="Suivant">${ar('M9 6l6 6-6 6')}</button>`;g.after(n);
  const items=()=>[...g.children],idx=()=>{const x=g.scrollLeft;let b=0,bd=1e9;items().forEach((c,i)=>{const d=Math.abs(c.offsetLeft-g.offsetLeft-x);if(d<bd){bd=d;b=i}});return b};
  const go=i=>{const c=items()[Math.max(0,Math.min(items().length-1,i))];if(c)g.scrollTo({left:c.offsetLeft-g.offsetLeft,behavior:'smooth'})};
  const upd=()=>{const i=idx(),max=g.scrollWidth-g.clientWidth;n.querySelectorAll('.d i').forEach((d,k)=>d.classList.toggle('on',k===i));n.querySelector('.pv').disabled=g.scrollLeft<4;n.querySelector('.nx').disabled=g.scrollLeft>max-4};
  g._dots=()=>{n.querySelector('.d').innerHTML=items().map((_,k)=>`<i data-k="${k}"></i>`).join('');upd()};
  n.addEventListener('click',e=>{const d=e.target.closest('i[data-k]');if(d)return go(+d.dataset.k);if(e.target.closest('.pv'))go(idx()-1);if(e.target.closest('.nx'))go(idx()+1)});
  let t;g.addEventListener('scroll',()=>{cancelAnimationFrame(t);t=requestAnimationFrame(upd)},{passive:true})});
}

/* ---------- Défilement plein écran bloc par bloc (façon TikTok) ---------- */
{const root=document.documentElement,nav=document.querySelector('.nav'),main=document.querySelector('main');
const NOSPLIT='.impl,form,.wiz,.ba,.deck,.car,.cz,.czn,figure,img,svg,picture,.trust,.seg,.who,.tool,details,.planhd,.rhead,.zone,.navb,.opts,.tabs,.board';
let moves=[],made=[],lastW=0;
const mv=(n,to)=>{moves.push([n,n.parentNode,n.nextSibling]);to.append(n)};
const restore=()=>{for(let i=moves.length-1;i>=0;i--){const[n,p,nx]=moves[i];p.insertBefore(n,nx&&nx.parentNode===p?nx:null)}moves=[];made.forEach(e=>e.remove());made=[];
  document.querySelectorAll('.tk-b').forEach(b=>{b.classList.remove('tk-b','tk-fit','tk-fitg','tk-paged','tk-free');b.style.removeProperty('--pp')});CZG.forEach(g=>{g.classList.remove('cz');g.scrollLeft=0})};
const outerH=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.height+parseFloat(c.marginTop)+parseFloat(c.marginBottom)};
const atoms=(el,avail,path,out)=>{[...el.children].forEach(c=>{if(getComputedStyle(c).display==='none')return;const h=outerH(c);
  if(h>avail&&c.children.length>1&&!c.matches(NOSPLIT)&&!/^(TABLE|THEAD|TR|P|H[1-6]|A|BUTTON|UL|OL)$/.test(c.tagName)||(c.tagName==='TABLE'||c.tagName==='TBODY')&&h>avail)atoms(c,avail,path.concat(c),out);else out.push({n:c,path,h})})};
const shell=a=>{const s=a.cloneNode(false);s.removeAttribute('id');s.removeAttribute('data-floor');if(!/^(TABLE|TBODY|THEAD|TR|UL|OL)$/.test(a.tagName)){const d=getComputedStyle(a).display;if(d==='grid'||d==='inline-grid')s.style.gridTemplateColumns='minmax(0,1fr)'}return s};
const layout=()=>{if(!nav)return;if(innerWidth===lastW)return;lastW=innerWidth;restore();
  if(innerWidth>1100){root.classList.remove('tk');const lim=innerHeight-90;CZG.forEach(g=>{const p=g.closest('.panel');if(p&&g.children.length>3&&p.getBoundingClientRect().height>lim){g.classList.add('cz');g._dots()}});return}
  const hd=Math.round(nav.getBoundingClientRect().height+18),gap=innerWidth<=600?8:12,H=innerHeight-hd-gap;
  root.style.setProperty('--hd',hd+'px');root.style.setProperty('--H',H+'px');root.classList.add('tk');
  const vsplit=(sel,cls)=>{const n=document.querySelector(sel);if(!n)return;const host=n.closest('.panel');const nb=document.createElement('section');nb.className='panel tk-made '+cls;made.push(nb);host.after(nb);const nx=n.nextElementSibling;mv(n,nb);if(nx&&nx.classList.contains('czn'))mv(nx,nb)};
  vsplit('#possible .possba','center tk-ba');vsplit('#simulateur .wiz','tk-simw');vsplit('#offres .plans','tk-plansw');
  [...main.querySelectorAll(':scope>.duo,:scope>.pair')].forEach(d=>{if(d.getBoundingClientRect().height<=H+1)return;let after=d;[...d.children].slice(1).forEach(k=>{const nb=document.createElement('div');nb.className=d.classList[0]+' tk-made tk-solo';made.push(nb);after.after(nb);after=nb;mv(k,nb)})});
  const blocks=[...main.children,document.querySelector('footer')].filter(b=>b&&!b.classList.contains('marq'));
  blocks.forEach(b=>{b.classList.add('tk-b');if(b.classList.contains('tk-simw')){b.classList.add('tk-fitg');return}
    const c=getComputedStyle(b),pt=parseFloat(c.paddingTop)+parseFloat(c.paddingBottom),fits=()=>b.getBoundingClientRect().height<=H+1;
    if(!fits())CZG.forEach(g=>{if(b.contains(g)){const per=innerWidth>=1101?3:innerWidth>=700?2:1;if(g.children.length>per){g.classList.add('cz');g._dots()}}});
    if(fits()){if(c.display==='block'&&!b.classList.contains('bigph')&&!b.classList.contains('tk-solo')){const w=document.createElement('div');w.className='tk-w';made.push(w);[...b.childNodes].forEach(n=>mv(n,w));b.append(w);b.classList.add('tk-fit')}else b.classList.add('tk-fitg');return}
    /* trop grand : pages horizontales (les cartes deviennent des pages, pas de carrousel dans le carrousel) */
    CZG.forEach(g=>{if(b.contains(g)){g.classList.remove('cz');g.scrollLeft=0}});
    const isPanel=b.classList.contains('panel'),pad=isPanel?c.padding:'0px',avail=H-(isPanel?parseFloat(c.paddingTop):0)-64,list=[];
    atoms(b,avail,[],list);
    const pages=[];let cur=null,acc=0;list.forEach(a=>{const g=acc>0?14:0;if(!cur||acc+g+a.h>avail&&acc>0){cur=[];pages.push(cur);acc=0}cur.push(a);acc+=(acc>0?14:0)+a.h});
    if(pages.length<2){b.classList.add('tk-fitg');return}
    const wrap=document.createElement('div');wrap.className='tk-pgs';made.push(wrap);
    pages.forEach((pa,i)=>{const pg=document.createElement('div');pg.className='tk-pg';pg.style.padding=pad;const sh=new Map();
      pa.forEach(a=>{let tgt=pg;a.path.forEach(p=>{if(!sh.has(p)){const s=shell(p);tgt.append(s);sh.set(p,s)}tgt=sh.get(p)});mv(a.n,tgt)});
      const inner=document.createElement('div');inner.className='tk-pin';const pl=b.querySelector('.pill');if(i>0&&pl){const ct=document.createElement('div');ct.className='tk-cont'+(c.textAlign==='center'?' center':'');ct.append(pl.cloneNode(true));inner.append(ct)}while(pg.firstChild)inner.append(pg.firstChild);pg.append(inner);wrap.append(pg)});
    const nv=document.createElement('div');nv.className='tk-nav';nv.innerHTML=`<button type="button" class="pv" aria-label="Page précédente"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div class="d">${pages.map((_,i)=>`<i data-k="${i}"></i>`).join('')}</div><button type="button" class="nx" aria-label="Page suivante"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>`;
    const hint=document.createElement('div');hint.className='tk-hint';hint.innerHTML='Glissez <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    made.push(nv,hint);b.append(wrap,nv,hint);b.classList.add('tk-paged');
    const upd=()=>{const i=Math.round(wrap.scrollLeft/wrap.clientWidth);nv.querySelectorAll('i').forEach((d,k)=>d.classList.toggle('on',k===i));nv.querySelector('.pv').disabled=i<=0;nv.querySelector('.nx').disabled=i>=pages.length-1;if(i>0)hint.classList.add('gone')};
    const go=i=>wrap.scrollTo({left:i*wrap.clientWidth,behavior:'smooth'});
    nv.addEventListener('click',e=>{const d=e.target.closest('i[data-k]'),i=Math.round(wrap.scrollLeft/wrap.clientWidth);if(d)go(+d.dataset.k);else if(e.target.closest('.pv'))go(i-1);else if(e.target.closest('.nx'))go(i+1)});
    hint.onclick=()=>go(1);let t;wrap.addEventListener('scroll',()=>{cancelAnimationFrame(t);t=requestAnimationFrame(upd)},{passive:true});upd()})};
const run=()=>{lastW=0;layout()};
/* Contenu ajouté après coup (articles NextUp, voir conseils.js) : remettre la page en place, insérer, puis redécouper. */
window.vlRelayout=fn=>{restore();if(fn)fn();run()};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);addEventListener('load',run);
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(layout,250)});layout();
}

/* ---------- Écouter la présentation ---------- */
{const btn=document.getElementById('ecouter2'),sy=window.speechSynthesis,ul=document.getElementById('lines');
if(btn&&ul&&sy&&window.SpeechSynthesisUtterance){btn.hidden=false;
  const pick=()=>{const v=sy.getVoices().filter(v=>/^fr/i.test(v.lang));return v.find(v=>/natural|premium|enhanced|google/i.test(v.name)&&/fr.FR/i.test(v.lang))||v.find(v=>/fr.FR/i.test(v.lang))||v[0]||null};
  const lis=[...ul.querySelectorAll('li')],parts=lis.map(li=>({el:li,t:li.textContent.trim()})).concat([{el:document.querySelector('.rotl'),t:'Votre confort. Notre vision. Votre projet.'}]);
  let on=false,gen=0;
  const lab=t=>{btn.setAttribute('aria-label',t);btn.title=t};
  const stop=()=>{gen++;sy.cancel();on=false;btn.classList.remove('on');parts.forEach(p=>p.el&&p.el.classList.remove('spk-cur'));lab('Écouter la présentation')};
  addEventListener('tts-start',e=>{if(e.detail!==btn&&on)stop()});
  btn.onclick=()=>{if(on){stop();return}stop();dispatchEvent(new CustomEvent('tts-start',{detail:btn}));const g=gen;on=true;btn.classList.add('on');lab('Arrêter la lecture');lis.forEach(li=>li.classList.add('in'));const v=pick();
    const say=n=>{if(g!==gen)return;parts.forEach(p=>p.el&&p.el.classList.remove('spk-cur'));if(n>=parts.length){on=false;btn.classList.remove('on');lab('Écouter la présentation');return}
      const P=parts[n];if(P.el)P.el.classList.add('spk-cur');const u=new SpeechSynthesisUtterance(P.t);u.lang='fr-FR';if(v)u.voice=v;u.rate=.95;
      u.onend=()=>say(n+1);u.onerror=e=>{if(g===gen&&!(e&&e.error==='interrupted'))stop()};sy.speak(u)};
    say(0)};
  addEventListener('pagehide',()=>sy.cancel());
}}

/* ---------- Boutons latéraux : visibles 2,5 s après un défilement ou un toucher ---------- */
{const r=document.querySelector('.rail');if(r){let t;const B=document.body;
const show=()=>{B.classList.remove('rail-hide');clearTimeout(t);t=setTimeout(()=>{if(!r.matches(':hover'))B.classList.add('rail-hide')},2500)};
['scroll','touchstart','pointerdown','keydown'].forEach(ev=>addEventListener(ev,show,{passive:true,capture:true}));
r.addEventListener('pointerenter',()=>clearTimeout(t));r.addEventListener('pointerleave',show);
show();}}

/* ---------- Formulaire de contact (envoi SMTP via contact-api.php) ---------- */
{const f=document.getElementById('cform');if(f){
  const ON=/(^|\.)vip-lift\.com$/.test(location.hostname),API='contact-api.php',st=document.getElementById('cf_st'),q=document.getElementById('cf_q'),btn=document.getElementById('cf_send');
  let tok='',loaded=false;
  const msg=(t,ok)=>{st.textContent=t;st.className='cf-st '+(ok===true?'ok':ok===false?'ko':'')};
  const err=(k,t)=>{const e=f.querySelector('[data-e="'+k+'"]');if(e)e.textContent=t||''};
  const cap=async()=>{if(!ON){q.textContent='Vérification anti-robot (active une fois le site en ligne)';return}
    try{const r=await fetch(API+'?captcha=1',{cache:'no-store'});const j=await r.json();if(j.q){q.textContent=j.q;tok=j.t;f.cf_cap.value=''}}catch(e){q.textContent='Vérification indisponible, rechargez la page.'}};
  new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)&&!loaded){loaded=true;cap();o.disconnect()}},{rootMargin:'300px'}).observe(f);
  f.addEventListener('input',e=>{const n=e.target.name;if(n)err(n==='captcha'?'captcha':n,'')});
  f.addEventListener('submit',async e=>{e.preventDefault();['nom','email','message','captcha'].forEach(k=>err(k,''));
    const v={nom:f.nom.value.trim(),email:f.email.value.trim(),telephone:f.telephone.value.trim(),message:f.message.value.trim(),captcha_r:f.captcha.value.trim(),captcha_t:tok,site_web:f.site_web.value};
    let bad=false;if(v.nom.length<2){err('nom','Indiquez votre nom.');bad=true}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)){err('email','Adresse e-mail invalide.');bad=true}
    if(v.message.length<10){err('message','Votre message est trop court.');bad=true}if(!/^\d+$/.test(v.captcha_r)){err('captcha','Répondez à la question.');bad=true}if(bad)return;
    if(!ON){msg("Aperçu : l'envoi fonctionnera une fois la page en ligne sur vip-lift.com.",false);return}
    btn.disabled=true;msg('Envoi en cours…');
    try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)});const j=await r.json().catch(()=>({}));
      if(r.ok&&j.success){f.reset();msg('Votre message a bien été envoyé.',true);showSuccess('Votre message a bien été envoyé','Merci ! Notre équipe vous répond par e-mail, en général dans la journée.');try{(window.dataLayer=window.dataLayer||[]).push({event:'contact_form'})}catch(_){}}
      else if(j.errors){Object.entries(j.errors).forEach(([k,t])=>err(k,t));msg('Vérifiez les champs indiqués.',false);if(j.errors.captcha)cap()}
      else{msg(j.error||"Le message n'a pas pu partir. Appelez-nous ou écrivez-nous sur WhatsApp.",false)}
    }catch(_){msg("Le message n'a pas pu partir. Appelez-nous ou écrivez-nous sur WhatsApp.",false)}
    btn.disabled=false;cap()});
}}

/* ---------- « Demande de devis » mène directement aux questions du simulateur ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#simulateur"],a[data-go="simulateur"]');if(!a||!document.documentElement.classList.contains('tk'))return;
  const w=document.querySelector('.tk-simw');if(!w)return;e.preventDefault();
  const hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hd'))||0;
  setTimeout(()=>window.scrollTo({top:w.getBoundingClientRect().top+scrollY-hd,behavior:'instant'}),a.closest('.msheet')?360:0)},true);

/* Clavier mobile : pas d'aimantation pendant la saisie (sinon iOS saute au bloc suivant) */
(function(){let t;const champ=e=>e&&e.matches&&e.matches('input:not([type=checkbox]):not([type=radio]),textarea,select');
document.addEventListener('focusin',e=>{if(!champ(e.target))return;clearTimeout(t);document.documentElement.classList.add('typing')});
document.addEventListener('focusout',()=>{clearTimeout(t);t=setTimeout(()=>{if(champ(document.activeElement))return;const h=document.documentElement;if(!h.classList.contains('typing'))return;
const b=[...document.querySelectorAll('.tk-b')].find(x=>{const r=x.getBoundingClientRect();return r.top<innerHeight/2&&r.bottom>innerHeight/2});
h.classList.remove('typing');if(b&&h.classList.contains('tk'))window.scrollTo({top:b.getBoundingClientRect().top+scrollY,behavior:'instant'})},450)});})();

/* ---------- Comparatif : le Home Lift et sa caractéristique apparaissent en gras ---------- */
{const rows=[...document.querySelectorAll('#comparatif tbody tr')];
rows.forEach(r=>{const c=r.cells[1];if(c&&!c.querySelector('.hl'))c.innerHTML='<span class="hlw"><span class="hl">'+c.innerHTML+'</span></span>'});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('cmp-anim');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const r=e.target;setTimeout(()=>r.classList.add('lit'),450+(rows.indexOf(r)%3)*220);io.unobserve(r)}}),{threshold:.6});
rows.forEach(r=>io.observe(r))}}

/* ---------- Lettre pro : inscription → contact / lead dans le CRM ---------- */
{const dlg=document.getElementById('prodlg'),f=document.getElementById('proform');
if(dlg&&f){let t0=0;const er=f.querySelector('.proerr');
const open=()=>{t0=Date.now();er.textContent='';f.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));dlg.showModal?dlg.showModal():dlg.setAttribute('open','')};
const close=()=>{dlg.close?dlg.close():dlg.removeAttribute('open');if(location.hash==='#lettre-pro')history.replaceState(null,'',location.pathname+location.search)};
document.addEventListener('click',e=>{if(e.target.closest('[data-pro]')){e.preventDefault();open()}if(e.target.closest('[data-proclose]'))close()});
dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
if(location.hash==='#lettre-pro')setTimeout(open,600);
f.addEventListener('submit',async e=>{e.preventDefault();const v=n=>(f.elements[n].value||'').trim();
  const data={nom:v('nom'),prenom:v('prenom'),societe:v('societe'),profil:v('profil'),ville:v('ville'),email:v('email'),telephone:v('telephone'),site_web:v('site_web'),consentement:f.elements.consentement.checked,page:location.pathname,t:Date.now()-t0};
  const bad=[];if(data.nom.length<2)bad.push('nom');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email))bad.push('email');if(!data.profil)bad.push('profil');if(!data.consentement)bad.push('consentement');
  f.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));bad.forEach(n=>f.elements[n].closest('label').classList.add('bad'));
  if(bad.length){er.textContent='Merci de compléter les champs en rouge.';return}
  const b=f.querySelector('[type=submit]');b.disabled=true;b.textContent='Envoi…';er.textContent='';
  try{const r=await fetch('pro-api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));
    if(r.ok&&j.success){close();f.reset();try{window.fbq&&window.fbq('track','CompleteRegistration');(window.dataLayer=window.dataLayer||[]).push({event:'inscription_lettre_pro',profil:data.profil})}catch(_){}
      const h=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');showSuccess('Inscription confirmée','Merci '+h(data.prenom||data.nom)+' ! Vous recevrez la prochaine lettre pro, et un commercial vous contactera pour vos projets.')}
    else if(j.errors){Object.keys(j.errors).forEach(n=>f.elements[n]&&f.elements[n].closest('label').classList.add('bad'));er.textContent=Object.values(j.errors)[0]}
    else er.textContent=j.error||'Une erreur est survenue. Merci de réessayer.'}
  catch(_){er.textContent='Envoi impossible pour le moment. Écrivez-nous sur WhatsApp au +213 541 85 00 90.'}
  b.disabled=false;b.textContent="S'inscrire"})}}
