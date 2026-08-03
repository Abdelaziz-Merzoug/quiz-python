(function(){
"use strict";
var B = window.BANQUE;
var CH = [
 {n:1,t:"Pourquoi programmer ?",d:"Le prompt, le CPU, la memoire, les erreurs de syntaxe"},
 {n:2,t:"Variables et expressions",d:"input(), int(), float(), le modulo, les mots reserves"},
 {n:3,t:"Les conditions",d:"if / elif / else, l'indentation, les tracebacks, try/except"},
 {n:4,t:"Les fonctions",d:"def, appeler, arguments, return, le principe DRY"},
 {n:5,t:"Les boucles",d:"while, for, break, continue, compter et additionner"},
 {n:6,t:"Les chaines",d:"len(), le decoupage, find(), upper(), strip()"}
];
var TEAMS=[{k:"rouge",n:"Rouge"},{k:"bleu",n:"Bleu"},{k:"vert",n:"Vert"},{k:"jaune",n:"Jaune"}];

var S={mode:null,ch:null,list:[],i:0,ok:0,rep:null,rev:false,scores:[0,0,0,0]};

// ---- persistence (silently optional) ----
function load(){try{return JSON.parse(localStorage.getItem("asmpy")||"{}")}catch(e){return{}}}
function save(o){try{localStorage.setItem("asmpy",JSON.stringify(o))}catch(e){}}
function best(ch,pct){var d=load();if(!d.b)d.b={};if(!d.b[ch]||d.b[ch]<pct){d.b[ch]=pct;save(d)}}
function getBest(ch){var d=load();return (d.b&&d.b[ch])||0}

var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")};
var app=document.getElementById("app");
function go(html){app.innerHTML=html;window.scrollTo(0,0)}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}

// ================= HOME =================
function home(){
  document.body.classList.remove("classe");
  var cards=CH.map(function(c){
    var n=B.filter(function(q){return q.ch===c.n}).length, bp=getBest(c.n);
    return '<button class="card" data-ch="'+c.n+'">'+
      '<div class="n">CHAPITRE '+c.n+' &middot; '+n+' QUESTIONS</div>'+
      '<div class="t">'+c.t+'</div><div class="d">'+c.d+'</div>'+
      '<div class="bar"><i style="width:'+bp+'%"></i></div>'+
      (bp?'<div class="d" style="margin-top:6px">meilleur score : '+bp+'%</div>':'')+
      '</button>';
  }).join("");
  go(
   '<section class="hero">'+
     '<div class="lead"><span class="chev-y">&gt;&gt;&gt;</span> quiz.lancer("python")<span class="cursor"></span></div>'+
     '<p class="sub">Les 64 questions des chapitres 1 a 6 de Python for Everybody. '+
     'Deux facons de jouer : en equipes sur le projecteur, ou tout seul pour reviser. '+
     'Tout fonctionne sans internet.</p>'+
   '</section>'+
   '<h2 class="sec">Choisis une facon de jouer</h2>'+
   '<div class="modes">'+
     '<button class="mode" data-m="solo"><div class="t">Mode solo</div>'+
       '<div class="d">Tu reponds, tu vois tout de suite si c\'est juste, et tu lis pourquoi. Pour reviser chez toi.</div></button>'+
     '<button class="mode" data-m="classe"><div class="t">Mode classe &middot; Card Duel</div>'+
       '<div class="d">Grande taille pour le projecteur. Les comites repondent a voix haute, le mentor revele. Quatre equipes.</div></button>'+
   '</div>'+
   '<h2 class="sec">Ou commence par un chapitre</h2>'+
   '<div class="grid">'+cards+'</div>'
  );
}

// ================= START =================
function start(mode,ch){
  S.mode=mode; S.ch=ch; S.i=0; S.ok=0; S.rep=null; S.rev=false;
  S.list = ch ? B.filter(function(q){return q.ch===ch}) : shuffle(B.slice());
  if(mode==="classe"){S.scores=[0,0,0,0];document.body.classList.add("classe")}
  else document.body.classList.remove("classe");
  render();
}

function chooseChapter(mode){
  document.body.classList.remove("classe");
  var cards=CH.map(function(c){
    var n=B.filter(function(q){return q.ch===c.n}).length;
    return '<button class="card" data-go="'+mode+'|'+c.n+'"><div class="n">CHAPITRE '+c.n+' &middot; '+n+' QUESTIONS</div>'+
      '<div class="t">'+c.t+'</div><div class="d">'+c.d+'</div></button>';
  }).join("");
  go('<h2 class="sec">'+(mode==="classe"?"Mode classe":"Mode solo")+' &middot; quel chapitre ?</h2>'+
     '<div class="grid">'+cards+
     '<button class="card" data-go="'+mode+'|0"><div class="n">TOUT &middot; 64 QUESTIONS</div>'+
     '<div class="t">Les six chapitres</div><div class="d">Melanges au hasard. Le grand jeu.</div></button></div>'+
     (mode==="classe"?
      '<div class="rules"><strong>Les 3 regles, a dire a voix haute avant le premier duel</strong>'+
      '<ol><li>La personne a ta <strong>gauche</strong> te lit la question. Tu ne lis jamais ta propre carte.</li>'+
      '<li>Tu ne trouves pas ? <strong>Aucun probleme</strong> &mdash; la question passe a gauche et la personne suivante essaie.</li>'+
      '<li>Pas de score annonce pendant le jeu. On verifie, on ne classe pas.</li></ol></div>':"")+
     '<div class="nav"><button class="btn alt" data-home="1">Retour</button></div>');
}

// ================= RENDER =================
function render(){
  var q=S.list[S.i], tot=S.list.length, pct=Math.round(S.i/tot*100);
  var letters="ABCDE";
  var opts=q.o.map(function(o,k){
    var cls="opt";
    if(S.rev){ if(k===q.a)cls+=" good"; else if(S.mode==="solo"&&k===S.rep)cls+=" bad"; }
    return '<button class="'+cls+'" data-o="'+k+'"'+(S.rev?" disabled":"")+'>'+
      '<span class="k">'+letters[k]+'</span><span class="x">'+esc(o)+'</span></button>';
  }).join("");

  var out="";
  if(S.rev){
    var right = S.mode==="classe" || S.rep===q.a;
    var lbl = S.mode==="classe" ? "La reponse" : (right?"Juste":"Pas encore");
    out='<div class="out'+(right?"":" wrong")+'"><div class="lbl">'+lbl+'</div><p>'+esc(q.e)+'</p></div>';
  }

  var teams="";
  if(S.mode==="classe"){
    teams='<div class="teams">'+TEAMS.map(function(t,k){
      return '<button class="team" data-t="'+k+'" data-c="'+t.k+'"><div class="nm">'+t.n+'</div><div class="sc">'+S.scores[k]+'</div></button>';
    }).join("")+'</div><div class="hint">Clic sur une equipe = +1 point. Clic long / double-clic = -1.</div>';
  }

  go(
   '<div class="bar-top">'+
     '<span class="pill">'+(S.ch?("ch. "+S.ch):"tous")+'</span>'+
     '<span class="pill">'+(S.i+1)+' / '+tot+'</span>'+
     (S.mode==="solo"?'<span class="pill">'+S.ok+' juste</span>':"")+
     '<div class="prog"><i style="width:'+pct+'%"></i></div>'+
     '<button class="btn-ghost" data-home="1">Quitter</button>'+
   '</div>'+
   '<div class="shell"><div class="q"><span class="chev">&gt;&gt;&gt;</span><span>'+esc(q.q)+'</span></div>'+
     (q.code?'<pre>'+esc(q.code)+'</pre>':"")+'</div>'+
   '<div class="opts">'+opts+'</div>'+ out +
   '<div class="nav">'+
     (S.mode==="classe"&&!S.rev?'<button class="btn" data-rev="1">Reveler la reponse</button>':"")+
     (S.rev?'<button class="btn" data-next="1">'+(S.i+1<tot?"Question suivante":"Voir le resultat")+'</button>':"")+
     (S.i>0?'<button class="btn alt" data-prev="1">Precedente</button>':"")+
   '</div>'+ teams
  );
}

// ================= END =================
function fin(){
  document.body.classList.remove("classe");
  if(S.mode==="solo"){
    var tot=S.list.length, pct=Math.round(S.ok/tot*100);
    if(S.ch)best(S.ch,pct);
    var msg = pct>=90?"Tu peux enseigner ce chapitre a quelqu'un. Vas-y : c'est comme ca qu'on l'ancre."
            : pct>=70?"Solide. Relis les questions ratees, elles valent plus que celles que tu as eues."
            : pct>=40?"Normal. Reprends le chapitre dans le livre PY4E, puis refais ce quiz."
            : "Rien d'inquietant : ce chapitre n'a pas encore ete lu. Ouvre le livre, puis reviens.";
    go('<h2 class="sec">Resultat</h2><div class="score-big">'+pct+'%</div>'+
       '<div class="score-sub">'+S.ok+' bonnes reponses sur '+tot+'</div>'+
       '<div class="rules"><p>'+msg+'</p></div>'+
       '<div class="nav"><button class="btn" data-again="1">Refaire</button>'+
       '<button class="btn alt" data-home="1">Accueil</button></div>');
  } else {
    var mx=Math.max.apply(null,S.scores);
    var rows=TEAMS.map(function(t,k){
      return '<button class="team" data-c="'+t.k+'"><div class="nm">'+t.n+'</div><div class="sc">'+S.scores[k]+'</div></button>';
    }).join("");
    go('<h2 class="sec">Fin du duel</h2><div class="teams">'+rows+'</div>'+
       '<div class="rules"><p>'+(mx===0?"Aucun point compte &mdash; parfait. Le quiz verifie, il ne classe pas.":
       "Ne proclame pas de gagnant. Dis simplement : &laquo; tout le monde a trouve au moins une chose que personne d\'autre n\'avait. &raquo;")+'</p></div>'+
       '<div class="nav"><button class="btn" data-again="1">Rejouer</button>'+
       '<button class="btn alt" data-home="1">Accueil</button></div>');
  }
}

// ================= EVENTS =================
document.addEventListener("click",function(ev){
  var el=ev.target.closest("[data-ch],[data-m],[data-go],[data-o],[data-rev],[data-next],[data-prev],[data-home],[data-again],[data-t]");
  if(!el)return;
  if(el.hasAttribute("data-home")){home();return}
  if(el.hasAttribute("data-again")){start(S.mode,S.ch);return}
  if(el.hasAttribute("data-m")){chooseChapter(el.getAttribute("data-m"));return}
  if(el.hasAttribute("data-ch")){chooseChapter("solo");return}
  if(el.hasAttribute("data-go")){
    var p=el.getAttribute("data-go").split("|");
    start(p[0], parseInt(p[1],10)||null); return;
  }
  if(el.hasAttribute("data-t")){
    var k=+el.getAttribute("data-t");
    S.scores[k]=Math.max(0,S.scores[k]+(ev.detail>1?-1:1));
    el.querySelector(".sc").textContent=S.scores[k];
    return;
  }
  if(el.hasAttribute("data-rev")){S.rev=true;render();return}
  if(el.hasAttribute("data-prev")){if(S.i>0){S.i--;S.rev=false;S.rep=null;render()}return}
  if(el.hasAttribute("data-next")){
    if(S.i+1<S.list.length){S.i++;S.rev=false;S.rep=null;render()} else fin();
    return;
  }
  if(el.hasAttribute("data-o")){
    if(S.rev)return;
    var k2=+el.getAttribute("data-o");
    if(S.mode==="solo"){
      S.rep=k2; S.rev=true;
      if(k2===S.list[S.i].a)S.ok++;
      render();
    }
    return;
  }
});

document.addEventListener("keydown",function(e){
  if(!S.list.length||!document.querySelector(".shell"))return;
  if(e.key===" "||e.key==="Enter"){
    e.preventDefault();
    if(!S.rev&&S.mode==="classe"){S.rev=true;render()}
    else if(S.rev){if(S.i+1<S.list.length){S.i++;S.rev=false;S.rep=null;render()}else fin()}
  }
  if(e.key==="ArrowRight"&&S.rev){if(S.i+1<S.list.length){S.i++;S.rev=false;S.rep=null;render()}else fin()}
  if(e.key==="ArrowLeft"&&S.i>0){S.i--;S.rev=false;S.rep=null;render()}
  var n="12345".indexOf(e.key);
  if(n>-1&&!S.rev&&S.mode==="solo"&&n<S.list[S.i].o.length){
    S.rep=n;S.rev=true;if(n===S.list[S.i].a)S.ok++;render();
  }
});

home();
})();
