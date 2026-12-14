// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.6.0
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function et(o){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let n=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile|scmp|objective|gallery|collection|milestone|season|campaign|album)|players\.json/i,u=(c,h)=>{try{window.postMessage({__fc27sbc:!0,url:String(c),body:h},window.location.origin)}catch{}},t={club:new Set,league:new Set,nation:new Set},y={club:new Set,league:new Set,nation:new Set},g=[2027,2026,2025],s={club:c=>g.flatMap(h=>[`global.teamFull.${h}.team${c}`,`global.teamabbr15.${h}.team${c}`]).concat([`global.teamFull.team${c}`,`global.teamabbr15.team${c}`]),league:c=>g.flatMap(h=>[`global.leagueFull.${h}.league${c}`,`global.leagueabbr15.${h}.league${c}`]).concat([`global.leagueFull.league${c}`]),nation:c=>[`search.nationName.nation${c}`,`global.nationFull.nation${c}`,`global.nationName.nation${c}`]},f={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},r=null;function b(){if(r)return r;let c=window.services&&window.services.Localization;if(!c)return null;let h=new Set,l=(p,k)=>{if(!p||typeof p!="object"||h.has(p)||k>3)return null;h.add(p);let A;try{A=Object.keys(p)}catch{return null}if(A.length>2e3&&A.slice(0,50).filter(R=>R.includes(".")&&typeof p[R]=="string").length>25)return p;for(let R of A.slice(0,200)){let T;try{T=p[R]}catch{continue}let z=l(T,k+1);if(z)return z}return null};return r=l(c,0),r}function d(c){let h=window.services&&window.services.Localization;try{let l=b();if(l&&typeof l[c]=="string")return l[c];if(h&&typeof h.localize=="function"){let p=h.localize(c);if(typeof p=="string"&&p&&p!==c&&!p.includes(c))return p}}catch{}return null}let v=null;function C(){let c={club:{},league:{},nation:{}},h=0,l=b();for(let p of Object.keys(t))for(let k of t[p]){if(y[p].has(k))continue;let A=null;for(let R of s[p](k))if(A=d(R),A)break;if(!A&&l){let R=new RegExp(`\\D${k}$`),T=Object.keys(l).find(z=>f[p].test(z)&&R.test(z));T&&(A=l[T])}A&&(c[p][k]=A,y[p].add(k),h++)}if(h&&window.postMessage({__fc27sbc:!0,labels:c},window.location.origin),l&&!C.aliasesSent){C.aliasesSent=!0;let p={club:{},league:{},nation:{}};for(let k of Object.keys(l)){let A=(k.match(/\D(\d+)$/)||[])[1];if(!(!A||typeof l[k]!="string"))for(let R of Object.keys(f)){if(!f[R].test(k))continue;let T=l[k].trim();if(!T||T.length>60)continue;let z=p[R][A]||(p[R][A]=[]);z.includes(T)||z.push(T)}}window.postMessage({__fc27sbc:!0,aliases:p},window.location.origin)}if(l&&!C.sampled){C.sampled=!0;let p=Object.keys(l).filter(k=>/team|league|nation/i.test(k)).slice(0,60);window.postMessage({__fc27sbc:!0,locSample:p.map(k=>[k,l[k]])},window.location.origin)}}function j(c,h){h==null||h===0||y[c].has(h)||(t[c].add(h),clearTimeout(v),v=setTimeout(C,500))}function B(c){try{let h=[].concat(c.itemData||[]).concat((c.squad&&c.squad.players||[]).map(l=>l.itemData).filter(Boolean));for(let l of h)j("club",l.teamid),j("league",l.leagueId),j("nation",l.nation);for(let l of c.challenges||[])for(let p of l.elgReq||[])p.type==="CLUB_ID"&&j("club",p.eligibilityValue),p.type==="LEAGUE_ID"&&j("league",p.eligibilityValue),p.type==="NATION_ID"&&j("nation",p.eligibilityValue)}catch{}}window.addEventListener("message",c=>{if(!(c.source!==window||!c.data||!c.data.__fc27sbcWant))for(let h of Object.keys(t))for(let l of c.data.__fc27sbcWant[h]||[])j(h,l)});let _=u,G=(c,h)=>{B(h),_(c,h)},F=/\/ut\/game\/[^/?]+\/(sbs\/challenge|item)/i,H=(c,h,l,p)=>{try{let k=null;if(typeof p=="string"&&p.length<2e4)try{k=JSON.parse(p)}catch{}window.postMessage({__fc27sbc:!0,action:{method:String(c||"GET").toUpperCase(),url:String(h),status:l,body:k}},window.location.origin)}catch{}},w=new Set,M=c=>{let h=String(c).replace(/\?.*$/,"");w.has(h)||(w.add(h),window.postMessage({__fc27sbc:!0,seenUrl:h},window.location.origin))},I=window.fetch;window.fetch=async function(...c){let h=await I.apply(this,c);try{let l=c[0],p=typeof l=="string"?l:l&&l.url||String(l),k=c[1]&&c[1].method||l&&typeof l=="object"&&l.method||"GET";n.test(p)&&h.clone().json().then(A=>G(p,A)).catch(()=>{}),/\/ut\/game\//.test(p)&&M(p),String(k).toUpperCase()!=="GET"&&F.test(p)&&H(k,p,h.status,c[1]&&c[1].body)}catch{}return h};let a=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(c,h,...l){return this.__fc27Url=h,this.__fc27Method=c,a.call(this,c,h,...l)};let m=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...c){return this.addEventListener("load",()=>{try{let h=String(this.__fc27Url||""),l=String(this.__fc27Method||"GET").toUpperCase();if(l!=="GET"&&F.test(h)&&H(l,h,this.status,c[0]),/\/ut\/game\//.test(h)&&M(h),!n.test(h))return;let p=null;this.responseType==="json"?p=this.response:(this.responseType===""||this.responseType==="text")&&(p=JSON.parse(this.responseText)),p&&G(h,p)}catch{}}),m.apply(this,c)}})(),(()=>{let n={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},sbcSquads:{},lastSubmit:null,objectives:null,aliases:{club:{},league:{},nation:{}},unknownUrls:[]},u=!1,t=new Set,y=null,g=[];o.storage.local.get(["club","sets","challenges","names","samples","labels","sbcSquads","aliases"]).then(a=>{a.aliases&&(n.aliases={club:{},league:{},nation:{},...a.aliases}),Object.assign(n,{club:a.club||{},sets:a.sets||{},challenges:a.challenges||{},names:a.names||{},samples:a.samples||{},labels:{club:{},league:{},nation:{},...a.labels||{}},sbcSquads:a.sbcSquads||{}});for(let[m,c]of Object.entries(n.club))(!c||!c.id||c.id==="0"||!(c.rating>0))&&(delete n.club[m],t.add("club"));u=!0,g.splice(0).forEach(M),f()}),o.storage.onChanged.addListener((a,m)=>{if(m==="local")for(let c of["club","sets","challenges","names"])a[c]&&!t.has(c)&&(n[c]=a[c].newValue||{})});function s(a){t.add(a),f()}function f(){!u||t.size===0||(clearTimeout(y),y=setTimeout(()=>{let a={};for(let m of t)a[m]=n[m];t=new Set,a.lastUpdate=Date.now(),o.storage.local.set(a)},400))}function r(a,m,c){let h=(l,p=0)=>{if(Array.isArray(l))return l.slice(0,2).map(k=>h(k,p+1));if(l&&typeof l=="object"&&p<5){let k={};for(let[A,R]of Object.entries(l))k[A]=h(R,p+1);return k}return l};n.samples[a]={url:m.replace(/\?.*$/,""),at:Date.now(),body:h(c)},s("samples")}let b=/evol|upgrade|academy|evo(?![a-z])/i;function d(a){if(Array.isArray(a.academyAttributes))return a.academyAttributes.some(m=>Number(m&&m.totalBonus)>0);for(let[m,c]of Object.entries(a))if(m!=="tradableBeforeAcademy"&&!(!b.test(m)||/(able|eligible|eligibility|slots?|count)$/i.test(m))&&!(c==null||c===!1||c===0||c==="")&&!(Array.isArray(c)&&!c.length)&&!(typeof c=="object"&&!Array.isArray(c)&&!Object.keys(c).length))return!0;return!1}let v=new Set;function C(a){let m=!1;for(let c of Object.keys(a))v.has(c)||(v.add(c),m=!0);b.test(Object.keys(a).join(" "))&&d(a)&&!n.samples.evoItem&&(n.samples.evoItem={at:Date.now(),body:a},m=!0),m&&(n.samples.itemKeys=[...v],s("samples"))}function j(a,m){let c=a.replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,""),h=(a.match(/\?(.*)$/)||[])[1]||"",l;try{l=JSON.stringify(m)}catch{return}let p=n.samples.raw||{},k=`${c}?${h.replace(/(^|&)(_|nocache|timestamp)=[^&]*/g,"")}`.slice(0,200);p[k]={at:Date.now(),size:l.length,body:l.length<=25e4?m:JSON.parse(JSON.stringify(m,(R,T)=>Array.isArray(T)&&T.length>40?T.slice(0,40):T))};let A=Object.keys(p).sort((R,T)=>p[T].at-p[R].at);for(let R of A.slice(25))delete p[R];n.samples.raw=p,s("samples")}function B(a){if(!a||typeof a!="object")return null;let m=a.itemType||a.type;if(m&&m!=="player"||!a.id||!(Number(a.rating)>0)||a.itemState==="invalid"||!a.preferredPosition&&!Array.isArray(a.possiblePositions))return null;let c=a.preferredPosition||a.position||null;return C(a),{evo:d(a),id:String(a.id),assetId:a.assetId??null,resourceId:a.resourceId??a.definitionId??null,rating:Number(a.rating),nation:a.nation??a.nationId??null,league:a.leagueId??a.league??null,club:a.teamid??a.teamId??a.clubId??null,rarity:a.rareflag??a.rarityId??0,position:c,positions:Array.isArray(a.possiblePositions)&&a.possiblePositions.length?a.possiblePositions:c?[c]:[],untradeable:!!a.untradeable,stats:Array.isArray(a.attributeArray)?a.attributeArray.slice(0,6):null,skill:a.skillmoves??null,wf:a.weakfootabilitytypecode??null,pp:Array.isArray(a.plusPlusRoles)?a.plusPlusRoles.length:0,owners:a.owners??null,loan:!!a.loans||Number(a.loans)>0,inStorage:!1}}function _(a,m={}){let c=0;for(let h of a||[]){let l=B(h);!l||l.loan||(n.club[l.id]={...n.club[l.id],...l,...m,seen:Date.now()},c++)}c&&s("club")}function G(a,m){if(!m||typeof m!="object")return;if(/players\.json/i.test(a)){for(let h of[m.Players,m.LegendsPlayers])for(let l of h||[])l&&l.id!=null&&(n.names[l.id]=l.c||[l.f,l.l].filter(Boolean).join(" "));s("names");return}if(/\/ut\/game\/[^/?]+\/(scmp|objective|gallery|collection|milestone|season|campaign|album)/i.test(a)){j(a,m),/\/scmp\/objective\/categories\/all/.test(a)&&Array.isArray(m)&&(n.objectives={at:Date.now(),categories:m.map(h=>({categoryId:h.categoryId,name:h.name,groupsList:(h.groupsList||[]).map(l=>({groupId:l.groupId,title:l.title,endTime:l.endTime,objectives:(l.objectives||[]).map(p=>({objectiveId:p.objectiveId,description:p.description,state:p.state,currentProgress:p.currentProgress,multiplier:p.multiplier}))}))}))},s("objectives"));return}if(/\/club(\b|\/|\?|$)/.test(a)&&Array.isArray(m.itemData)){_(m.itemData),r("club",a,m);return}if(/storagepile/i.test(a)&&Array.isArray(m.itemData)){_(m.itemData,{inStorage:!0}),r("storage",a,m);return}if(/\/sbs\/sets/.test(a)&&Array.isArray(m.categories)){for(let h of m.categories)for(let l of h.sets||[])n.sets[l.setId]={setId:l.setId,name:l.name,category:h.name,challengesCount:l.challengesCount};s("sets"),r("sets",a,m);return}let c=a.match(/\/sbs\/setId\/(\d+)\/challenges/);if(c&&Array.isArray(m.challenges)){for(let h of m.challenges)n.challenges[h.challengeId]={challengeId:h.challengeId,setId:Number(c[1]),name:h.name,formation:h.formation||n.challenges[h.challengeId]?.formation||null,status:h.status||null,elgReq:h.elgReq||[],elgOperation:h.elgOperation||"AND"};s("challenges"),r("challenges",a,m);return}if(/\/sbs\/challenge\/\d+\/squad/.test(a)&&m.squad&&Array.isArray(m.squad.players)){_(m.squad.players.map(p=>p.itemData).filter(Boolean));let h=a.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],l=n.challenges[h];l&&!l.formation&&m.squad.formation&&(l.formation=m.squad.formation,s("challenges")),F(h,m.squad.players.map(p=>p.itemData&&p.itemData.id)),r("challengeSquad",a,m)}}function F(a,m){let c=(m||[]).filter(h=>h&&String(h)!=="0").map(String);n.sbcSquads[a]=c,s("sbcSquads")}function H(a,m){let c=0;for(let h of a||[])n.club[String(h)]&&(delete n.club[String(h)],c++);return c&&s("club"),c}function w(a,m){let c=n.samples.actions||[];c.unshift({at:Date.now(),method:a.method,url:a.url.replace(/\?.*$/,""),status:a.status,note:m,bodyKeys:a.body&&typeof a.body=="object"?Object.keys(a.body):null}),n.samples.actions=c.slice(0,30),s("samples")}function M(a){if(!a||!a.url)return;let m=a.status>=200&&a.status<300,c=a.url.replace(/\?.*$/,""),h=a.body,l=c.match(/\/sbs\/challenge\/(\d+)\/squad$/);if(l){m&&h&&Array.isArray(h.players)&&F(l[1],h.players.map(p=>p&&p.itemData&&p.itemData.id)),w(a,"squad");return}if(l=c.match(/\/sbs\/challenge\/(\d+)$/),l&&a.method==="PUT"){if(!m){w(a,"submit-fejl");return}let p=l[1],k=H(n.sbcSquads[p],"sbc");n.challenges[p]&&(n.challenges[p].status="COMPLETED",s("challenges")),delete n.sbcSquads[p],s("sbcSquads"),n.lastSubmit={challengeId:p,removed:k,at:Date.now()},s("lastSubmit"),w(a,`submit: ${k} fjernet`);return}if(!/\/item(\/|$)/.test(c)||!m){w(a,m?"ukendt":"fejl");return}if(a.method==="DELETE"){let p=[],k=c.match(/\/item\/(\d+)$/);k&&p.push(k[1]);let A=a.url.match(/[?&]itemIds=([\d,%C]+)/i);A&&p.push(...decodeURIComponent(A[1]).split(","));let R=H(p,"quicksell");w(a,`quicksell: ${R} fjernet`);return}if(a.method==="PUT"&&h&&Array.isArray(h.itemData)){let p=0;for(let k of h.itemData){if(!k||!k.id||!n.club[String(k.id)])continue;let A=String(k.pile||"").toLowerCase();if(A==="club"){n.club[String(k.id)].inStorage=!1,s("club");continue}if(A==="storage"){n.club[String(k.id)].inStorage=!0,s("club");continue}A&&(delete n.club[String(k.id)],p++,s("club"))}w(a,`flyt: ${p} fjernet`);return}w(a,"ukendt")}window.addEventListener("message",a=>{if(!(a.source!==window||!a.data||a.data.__fc27sbc!==!0))try{if(a.data.labels){for(let m of["club","league","nation"])Object.assign(n.labels[m],a.data.labels[m]||{});s("labels");return}if(a.data.locSample){n.samples.loc={at:Date.now(),body:a.data.locSample},s("samples");return}if(a.data.aliases){for(let m of["club","league","nation"])n.aliases[m]={...n.aliases[m]||{},...a.data.aliases[m]||{}};s("aliases");return}if(a.data.seenUrl){let m=String(a.data.seenUrl).replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,"").replace(/\/\d+(?=\/|$)/g,"/{id}"),c=n.samples.urls||[];c.includes(m)||(c.push(m),n.samples.urls=c.slice(-120),s("samples"));return}if(a.data.action){u?M(a.data.action):g.push(a.data.action);return}G(a.data.url,a.data.body)}catch(m){console.warn("[FC27 SBC]",m)}});function I(){let a={club:new Set,league:new Set,nation:new Set};for(let c of Object.values(n.club))for(let h of["club","league","nation"])c[h]!=null&&!n.labels[h][c[h]]&&a[h].add(c[h]);for(let c of Object.values(n.challenges))for(let h of c.elgReq||[])h.type==="CLUB_ID"&&!n.labels.club[h.eligibilityValue]&&a.club.add(h.eligibilityValue);let m={};for(let c of Object.keys(a))m[c]=[...a[c]];window.postMessage({__fc27sbcWant:m},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(a=>setTimeout(()=>u&&I(),a))})()}var tt="0.6.0";var nt="fc27sbc:",Re=new Set;function Dt(o){try{let n=localStorage.getItem(nt+o);return n==null?void 0:JSON.parse(n)}catch{return}}var Oe={async get(o){let n=Array.isArray(o)?o:[o],u={};for(let t of n){let y=Dt(t);y!==void 0&&(u[t]=y)}return u},async set(o){let n={};for(let[u,t]of Object.entries(o)){try{localStorage.setItem(nt+u,JSON.stringify(t))}catch(y){console.warn("[FC27 SBC] kunne ikke gemme",u,y)}n[u]={newValue:t}}setTimeout(()=>Re.forEach(u=>{try{u(n,"local")}catch(t){console.warn(t)}}),0)}},ot={storage:{local:Oe,onChanged:{addListener:o=>Re.add(o)}}},at={get:o=>Oe.get(o),set:o=>Oe.set(o),watch:o=>Re.add((n,u)=>u==="local"&&o(n))};function it(o){if(!o.length)return 0;let n=o.reduce((y,g)=>y+g,0),u=n/11,t=0;for(let y of o)y>u&&(t+=y-u);return Math.floor(Math.round(n+t)/11)}function ge(o){return o>=75?3:o>=65?2:1}var Ut={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},Ft={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},Ht={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},st={club:["Klub",Ut],league:["Liga",Ft],nation:["Nation",Ht]},Ne={club:{},league:{},nation:{}};function rt(o){for(let n of Object.keys(Ne))Ne[n]={...o?.[n]||{}}}function ke(o,n){return n==null?null:Ne[o]?.[n]||st[o]?.[1][n]||null}function Q(o,n){return n==null?"":ke(o,n)||`${st[o]?.[0]||""} #${n}`}var lt=o=>{let n=String(o||"").toUpperCase();return n==="LOWER"||n==="LESS"||n==="MAX"?"max":n==="EXACT"||n==="EQUAL"?"exact":"min"},ct={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},Wt={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},Vt={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},dt=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),Kt={0:"min",1:"max",2:"exact"},Gt={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},pt={1:"bronze",2:"sølv",3:"guld"},ae={min:"min.",max:"maks.",exact:"præcis"};function _e(o=[]){let n=new Map;for(let t of o){let y=t.eligibilitySlot??Symbol("slot");n.has(y)||n.set(y,[]),n.get(y).push(t)}let u=[];for(let t of n.values()){let y=t.find(v=>v.type==="SCOPE"),g=y?Kt[Number(y.eligibilityValue)]||"min":null,s=t.find(v=>dt.has(v.type)),f=s?Number(s.eligibilityValue):t.find(v=>v.count!=null)?.count,r=g||(s?lt(s.scope):"min"),b=t.filter(v=>!dt.has(v.type)&&v.type!=="SCOPE");if(s&&!b.length)continue;let d=b.find(v=>ct[v.type])?.type;if(d){let v=ct[d],C=b.filter(B=>B.type===d).map(B=>Number(B.eligibilityValue)),j=f??1;u.push({kind:"count",filter:{field:v,values:C},op:r,n:j,desc:`${ae[r]} ${j} spiller(e) fra ${C.map(B=>v==="rarity"?`sjældenhed ${B}`:Q(v,B)).join(" / ")}`});continue}for(let v of b){let C=Number(v.eligibilityValue),j=s?"exact":g||lt(v.scope);switch(v.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":u.push({kind:"rating",op:j,n:C,desc:`Holdrating ${ae[j]} ${C}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":u.push({kind:"chem",op:j,n:C,desc:`Holdkemi ${ae[j]} ${C}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":u.push({kind:"playerChem",n:C,desc:`Kemi pr. spiller min. ${C}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let B={level:C,op:j};f!=null?u.push({kind:"count",filter:B,op:r,n:f,desc:`${ae[r]} ${f} spiller(e) ${ae[j]} ${pt[C]||C}`}):u.push({kind:"perPlayer",filter:B,desc:`Alle spillere ${ae[j]} ${pt[C]||C}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let B=v.type==="PLAYER_MIN_OVR"?"min":v.type==="PLAYER_MAX_OVR"?"max":"exact",_={ovr:C,op:B};f!=null?u.push({kind:"count",filter:_,op:r,n:f,desc:`${ae[r]} ${f} spiller(e) med rating ${ae[B]} ${C}`}):u.push({kind:"perPlayer",filter:_,desc:`Alle spillere rating ${ae[B]} ${C}`});break}case"PLAYER_RARITY_GROUP":{let B=f??1;u.push({kind:"count",filter:{rare:!0},op:r,n:B,desc:`${ae[r]} ${B} sjældne spiller(e) (antaget, gruppe ${C})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let B=Wt[v.type];u.push({kind:"same",field:B,op:j,n:C,desc:`${ae[j]} ${C} spillere fra samme ${Gt[B]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let B=Vt[v.type],_={nation:"nationer",league:"ligaer",club:"klubber"}[B];u.push({kind:"distinct",field:B,op:j,n:C,desc:`Antal forskellige ${_}: ${ae[j]} ${C}`});break}default:u.push({kind:"unknown",raw:v,desc:`Ikke understøttet krav: ${v.type} = ${v.eligibilityValue} (${v.scope||""}) — tjek selv`})}}}return u}var ut=(o,n,u)=>n==="max"?o<=u:n==="exact"?o===u:o>=u,be=(o,n,u)=>n==="max"?Math.max(0,o-u):n==="exact"?Math.abs(o-u):Math.max(0,u-o);function le(o,n){return n.field?n.values.includes(Number(o[n.field])):n.level!=null?ut(ge(o.rating),n.op,n.level):n.ovr!=null?ut(o.rating,n.op,n.ovr):n.rare?Number(o.rarity)!==0:!0}function ft(o,n,u){return o.map(t=>{let y=null,g=0;switch(t.kind){case"rating":y=u.rating,g=be(y,t.op,t.n)*3;break;case"chem":y=u.chem.total,g=be(y,t.op,t.n);break;case"playerChem":y=Math.min(...u.chem.per),g=u.chem.per.reduce((s,f)=>s+Math.max(0,t.n-f),0);break;case"count":y=n.filter(s=>le(s,t.filter)).length,g=be(y,t.op,t.n);break;case"perPlayer":y=n.filter(s=>!le(s,t.filter)).length,g=y;break;case"same":{let s=new Map;for(let f of n)f[t.field]!=null&&s.set(f[t.field],(s.get(f[t.field])||0)+1);y=s.size?Math.max(...s.values()):0,g=be(y,t.op,t.n);break}case"distinct":{let s=new Set(n.map(r=>r[t.field]).filter(r=>r!=null)).size,f=n.filter(r=>r[t.field]==null).length;y=t.op==="min"?s:s+f,g=be(y,t.op,t.n);break}default:return{c:t,ok:null,actual:null,gap:0}}return{c:t,ok:g===0,actual:y,gap:g}})}var ee=["GK","RB","CB","CB","LB"],ue=["GK","CB","CB","CB"],me=["GK","RWB","CB","CB","CB","LWB"],ie={433:[...ee,"CM","CM","CM","RW","ST","LW"],"433a":[...ee,"CDM","CM","CM","RW","ST","LW"],"433b":[...ee,"CDM","CDM","CM","RW","ST","LW"],"433c":[...ee,"CM","CM","CAM","RW","ST","LW"],"433d":[...ee,"CDM","CM","CM","RW","ST","LW"],4231:[...ee,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...ee,"CDM","CDM","RM","CAM","LM","ST"],442:[...ee,"RM","CM","CM","LM","ST","ST"],"442a":[...ee,"RM","CDM","CDM","LM","ST","ST"],4141:[...ee,"CDM","RM","CM","CM","LM","ST"],41212:[...ee,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...ee,"CDM","CM","CM","CAM","ST","ST"],4222:[...ee,"CDM","CDM","CAM","CAM","ST","ST"],424:[...ee,"CM","CM","RW","ST","ST","LW"],4312:[...ee,"CM","CM","CM","CAM","ST","ST"],4321:[...ee,"CM","CM","CM","CAM","CAM","ST"],4411:[...ee,"RM","CM","CM","LM","CAM","ST"],"4411a":[...ee,"RM","CM","CM","LM","CAM","ST"],451:[...ee,"RM","CM","CAM","CAM","LM","ST"],"451a":[...ee,"RM","CM","CM","CM","LM","ST"],4132:[...ee,"CDM","RM","CM","LM","ST","ST"],352:[...ue,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...ue,"RM","CM","CM","LM","RW","ST","LW"],3412:[...ue,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...ue,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...ue,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...ue,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...me,"CM","CM","CM","ST","ST"],5212:[...me,"CM","CM","CAM","ST","ST"],5221:[...me,"CM","CM","RW","ST","LW"],523:[...me,"CM","CM","RW","ST","LW"],541:[...me,"RM","CM","CM","LM","ST"]},he=2118;function qe(o){let n=String(o||"").trim().toLowerCase();if(!n)return null;let u=n.match(/\((\d)\)/),t=n.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!t)return null;let y=u?"abcde"[Number(u[1])-2]||"":(n.match(/\d([a-e])$/)||[])[1]||"";return ie[t+y]?t+y:ie[t]?t:null}function ce(o){if(!o)return"";let n=String(o).match(/^(\d+)([a-e]?)$/);if(!n)return String(o);let u=n[2]?` (${"abcde".indexOf(n[2])+2})`:"";return n[1].split("").join("-")+u}function gt(o){return ie[qe(o)]||ie[433]}var ze=(o,[n,u,t])=>o>=t?3:o>=u?2:o>=n?1:0;function Yt(o,n,u=!1){let t=new Array(n.length).fill(-1),y=(r,b)=>u||(r.positions||[]).includes(n[b]),g=(r,b)=>{for(let d=0;d<n.length;d++)if(!(b[d]||!y(o[r],d))&&(b[d]=!0,t[d]===-1||g(t[d],b)))return t[d]=r,!0;return!1},s=o.map((r,b)=>b).sort((r,b)=>(o[r].positions?.length||0)-(o[b].positions?.length||0));for(let r of s)g(r,new Array(n.length).fill(!1));let f=new Array(o.length).fill(-1);return t.forEach((r,b)=>{r!==-1&&(f[r]=b)}),f}function bt(o,n,u=!1){let t=Yt(o,n,u),y=new Map,g=new Map,s=new Map,f=(b,d,v=1)=>{d!=null&&b.set(d,(b.get(d)||0)+v)};o.forEach((b,d)=>{if(t[d]===-1)return;let v=b.league===he;f(y,b.club),f(g,b.nation,v?2:1),v||f(s,b.league)});let r=o.map((b,d)=>{if(t[d]===-1)return 0;if(b.league===he)return 3;let v=ze(y.get(b.club)||0,[2,5,7])+ze(g.get(b.nation)||0,[2,5,8])+ze(s.get(b.league)||0,[3,5,8]);return Math.min(3,v)});return{total:r.reduce((b,d)=>b+d,0),per:r,slotOf:t}}var Xt={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},Se=["club","league","nation"];function Jt(o,n){let u=o.rating<75?.2+(o.rating-45)/100:Math.pow(1.35,o.rating-75);return Number(o.rarity)>1?u*=2.5:Number(o.rarity)===1&&(u*=1.15),o.untradeable||(u*=n.tradeablePenalty),o.inStorage&&n.preferStorage!==!1&&(u*=.4),u}var Qt=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],Zt=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function en(o){return(o<75?.3+(o-55)*.02:Math.pow(1.35,o-75))*2.2+2}var tn=25,nn=new Set([13,16,19,31,53]),on=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function an(o){if(o.generic)return 0;let n=1;return o.required&&(n+=tn),o.club!=null&&on.has(Number(o.club))&&(n+=10),o.league!=null&&nn.has(Number(o.league))&&(n+=3),o.nation!=null&&(n+=.5),n}var ve=(o,n)=>[...o.entries()].sort((u,t)=>t[1]-u[1]).slice(0,n).map(([u])=>u),de=(o,n)=>o.set(n,(o.get(n)||0)+1);function sn(o,n,u,t){let y=new Map,g=new Map,s=new Map,f=new Map,r=new Map;for(let w of o)w.club!=null&&de(y,w.club),w.nation!=null&&de(g,w.nation),w.club!=null&&w.league!=null&&w.nation!=null&&de(s,`${w.club}|${w.league}|${w.nation}`),w.league!=null&&w.nation!=null&&de(f,`${w.league}|${w.nation}`),w.club!=null&&w.league!=null&&de(r,`${w.club}|${w.league}`);let b=w=>{let M=null,I=0;for(let[a,m]of r){let[c,h]=a.split("|");Number(c)===Number(w)&&m>I&&(I=m,M=Number(h))}return M},d=w=>w==="null"?null:Number(w),v=new Map,C=w=>{let M=`${w.club}|${w.league}|${w.nation}`;v.has(M)||v.set(M,w)},j=new Set,B=new Map;for(let w of n){let M=w.filter;if(w.kind!=="count"||M?.field!=="club"||w.op==="max")continue;let I=M.values.map(Number);I.forEach(c=>j.add(c));let a=new Set(t.filter(c=>I.includes(Number(c.club))).map(xe)).size,m=Math.max(0,w.n-a);if(m)for(let c of I)B.set(c,Math.max(B.get(c)||0,m))}for(let w of n){let M=w.filter;if(!(w.kind!=="count"||!M?.field))for(let I of M.values){if(M.field==="club"&&(B.has(Number(I))?C({club:I,league:b(I),nation:null,required:B.get(Number(I))}):j.has(Number(I))||C({club:I,league:b(I),nation:null})),M.field==="league"){C({club:null,league:I,nation:null});for(let[a]of[...f].filter(([m])=>d(m.split("|")[0])===I).sort((m,c)=>c[1]-m[1]).slice(0,3))C({club:null,league:I,nation:d(a.split("|")[1])})}if(M.field==="nation"){C({club:null,league:null,nation:I});for(let[a]of[...f].filter(([m])=>d(m.split("|")[1])===I).sort((m,c)=>c[1]-m[1]).slice(0,3))C({club:null,league:d(a.split("|")[0]),nation:I})}}}let _=w=>!j.has(Number(w));for(let w of ve(s,40)){let[M,I,a]=w.split("|").map(d);_(M)&&C({club:M,league:I,nation:a})}for(let w of ve(y,14))_(w)&&C({club:w,league:b(w),nation:null});for(let w of ve(f,20)){let[M,I]=w.split("|").map(d);C({club:null,league:M,nation:I})}for(let w of ve(g,8))C({club:null,league:null,nation:w});C({club:null,league:null,nation:null,generic:!0});let G=n.some(w=>w.kind==="count"&&(w.filter?.rare||w.filter?.field==="rarity")),F=[],H=0;for(let w of v.values())for(let M of Zt)for(let I of G&&(w.generic||w.club!=null)?[0,1]:[0]){let a={id:`buy-${H++}`,placeholder:!0,rating:M,rarity:I,untradeable:!1,club:w.club,league:w.league,nation:w.nation,positions:Qt,requiredClub:!!w.required,maxUses:w.required||null,generic:!!w.generic};u.every(m=>le(a,m.filter))&&F.push({p:a,cost:(en(M)+an(w))*(I?1.3:1)})}return F}function rn(o){if(o==null)return Math.random;let n=o>>>0;return()=>(n=n*1664525+1013904223>>>0)/4294967296}var xe=o=>String(o.assetId??o.resourceId??o.id),ln=15;function ht(o,n,u={}){let t={...Xt,...u},y=rn(t.seed),g=gt(t.formation),s=g.length,f=n.filter(M=>M.kind==="perPlayer"),r=n.filter(M=>M.kind!=="perPlayer"&&M.kind!=="unknown"),b=new Set(t.excludeIds.map(String)),d=new Map;for(let M of o){if(M.loan||b.has(String(M.id))||M.rating>t.maxRating||t.excludeSpecial&&Number(M.rarity)>1||t.onlyUntradeable&&!M.untradeable||!f.every(m=>le(M,m.filter)))continue;let I=Jt(M,t),a=xe(M);(!d.has(a)||d.get(a).cost>I)&&d.set(a,{p:M,cost:I})}let v=[...d.values()],C=t.allowBuy&&t.maxBuys>0?sn(o,r,f,v.map(M=>M.p)):[],j=[...v,...C];if(v.length<s&&!C.length)return{feasible:!1,error:`Kun ${v.length} brugbare spillere fundet (skal bruge ${s}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let B={slots:g,soft:r,opt:t,rand:y,size:s},_=Pe(j,B,t.iterations,t.restarts),G=cn(v,C,r);if(G.length){let M=Math.max(3e3,Math.round(t.iterations/3));for(let I of G){let a=j.filter(c=>I.every(([h,l])=>c.p[h]!=null&&l.has(c.p[h])));if(a.length<2||a.filter(c=>!c.p.placeholder).length<s&&!a.some(c=>c.p.placeholder))continue;let m=Pe(a,B,M,1);m&&mt(m,_)&&(_=m)}}for(let M=0;M<3&&_&&_.s.viol>0;M++){let I=Pe(j,B,t.iterations,2);I&&mt(I,_)&&(_=I)}if(!_)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:F,s:H}=_;return{overBuyLimit:F.filter(M=>M.placeholder).length>t.maxBuys,buyLimit:t.maxBuys,feasible:H.viol===0,violation:H.viol,rating:H.rating,chem:H.chem.total,cost:Math.round(H.cost*10)/10,buys:F.filter(M=>M.placeholder).length,slots:g,squad:F.map((M,I)=>({player:M,slotIndex:H.chem.slotOf[I],slot:H.chem.slotOf[I]>=0?g[H.chem.slotOf[I]]:"—",chem:H.chem.per[I]})),checks:[...H.res,...n.filter(M=>M.kind==="perPlayer").map(M=>({c:M,ok:!0,actual:null})),...n.filter(M=>M.kind==="unknown").map(M=>({c:M,ok:null,actual:null}))],candidates:j.length}}var mt=(o,n)=>n?o?o.s.viol===0!=(n.s.viol===0)?o.s.viol===0:o.s.viol===0?o.s.cost<n.s.cost:o.s.total<n.s.total:!1:!0;function cn(o,n,u){let t=u.filter(f=>f.kind==="distinct"&&f.op!=="min"&&f.n<=5&&Se.includes(f.field));if(!t.length)return[];let y=[];for(let f of t){let r=new Map;for(let{p:j}of o)j[f.field]!=null&&de(r,j[f.field]);for(let{p:j}of n)j[f.field]!=null&&!r.has(j[f.field])&&r.set(j[f.field],.5);let b=ve(r,f.n<=2?8:7),d=Math.min(f.n,b.length),v=[],C=(j,B)=>{if(B.length===d){v.push(B.slice());return}for(let _=j;_<b.length;_++)B.push(b[_]),C(_+1,B),B.pop()};C(0,[]),y.push(v.map(j=>[f.field,new Set(j)]))}let g=[[]];for(let f of y){let r=[];for(let b of g)for(let d of f)r.push([...b,d]);g=r}let s=f=>o.filter(({p:r})=>f.every(([b,d])=>d.has(r[b]))).length;return g.map(f=>({combo:f,n:s(f)})).sort((f,r)=>r.n-f.n).slice(0,14).map(f=>f.combo)}function Pe(o,n,u,t){let{slots:y,soft:g,opt:s,rand:f,size:r}=n;if(!o.length)return null;let b=l=>l&&l.length?l[Math.floor(f()*l.length)]:void 0,d=new Map,v=new Map,C={club:new Map,league:new Map,nation:new Map};o.forEach((l,p)=>{d.has(l.p.rating)||d.set(l.p.rating,[]),d.get(l.p.rating).push(p);for(let k of l.p.positions||[])v.has(k)||v.set(k,[]),v.get(k).push(p);for(let k of Se){let A=C[k];A.has(l.p[k])||A.set(l.p[k],[]),A.get(l.p[k]).push(p)}});let j=o.map((l,p)=>p).sort((l,p)=>o[l].cost-o[p].cost),B=j.slice(0,Math.min(j.length,250)),_=new Map;for(let l of g)l.kind==="count"&&l.filter&&_.set(l,o.map((p,k)=>le(p.p,l.filter)?k:-1).filter(p=>p>=0));let G=(l,p=B,k=40)=>{for(let A=0;A<k;A++){let R=p[Math.floor(f()*p.length)];if(R!==void 0&&l(o[R].p))return R}for(let A=0;A<k;A++){let R=j[Math.floor(f()*j.length)];if(l(o[R].p))return R}},F=120,H=l=>{let p=l.map(D=>o[D].p),k=it(p.map(D=>D.rating)),A=bt(p,y,s.ignorePositions),R=ft(g,p,{rating:k,chem:A}),T=0,z=new Map;for(let D of l)o[D].p.placeholder&&(T++,de(z,D));let W=0;for(let[D,Y]of z){let X=o[D].p.maxUses;X&&Y>X&&(W+=(Y-X)*2)}let K=A.slotOf.filter(D=>D<0).length,V=R.reduce((D,Y)=>D+Y.gap,0)+W,P=l.reduce((D,Y)=>D+o[Y].cost,0)+Math.max(0,T-s.maxBuys)*ln;return{total:P+F*V+K*2,viol:V,cost:P,rating:k,chem:A,res:R}},w=(l,p,k)=>{if(o[k].p.placeholder)return!1;let A=xe(o[k].p);return l.some((R,T)=>T!==p&&!o[R].p.placeholder&&xe(o[R].p)===A)},M=(l,p)=>{let k=new Map;return l.forEach((A,R)=>{let T=A[p];k.has(T)||k.set(T,[]),k.get(T).push(R)}),k},I=(l,p,k)=>{let A=p.map(T=>o[T].p),R=l.c;switch(R.kind){case"rating":{if(l.actual>=R.n)return null;let T=A.map((K,V)=>V).sort((K,V)=>A[K].rating-A[V].rating),z=T[Math.floor(f()*Math.min(4,T.length))],W=A[z].rating+1+Math.floor(f()*5);return[z,b(d.get(W))??G(K=>K.rating>=W)]}case"chem":case"playerChem":{let T=k.chem.per,z=T.map((D,Y)=>Y).sort((D,Y)=>T[D]-T[Y]),W=z[Math.floor(f()*Math.min(3,z.length))],K=Se[Math.floor(f()*3)],V=[...M(A,K).entries()].filter(([D])=>D!=null).sort((D,Y)=>Y[1].length-D[1].length);if(!V.length)return null;let P=V[Math.floor(f()*Math.min(2,V.length))][0];return[W,b(C[K].get(P))]}case"count":{let T=_.get(R)||[],z=A.map(K=>le(K,R.filter));if(l.actual<R.n){let K=z.map((V,P)=>V?-1:P).filter(V=>V>=0);return K.length?[b(K),b(T)]:null}let W=z.map((K,V)=>K?V:-1).filter(K=>K>=0);return W.length?[b(W),G(K=>!le(K,R.filter))]:null}case"same":{let T=R.field,z=[...M(A,T).entries()].filter(([P])=>P!=null).sort((P,D)=>D[1].length-P[1].length);if(!z.length)return null;let[W,K]=z[0];if(l.actual<R.n){let P=A.map((D,Y)=>D[T]!==W?Y:-1).filter(D=>D>=0);return P.length?[b(P),b(C[T].get(W))]:null}let V=new Set(z.map(([P])=>P).filter(P=>P!==W));return[b(K),G(P=>P[T]!=null&&P[T]!==W&&(V.size===0||V.has(P[T])||f()<.3))]}case"distinct":{let T=R.field,z=M(A,T),W=[...z.entries()].filter(([P])=>P!=null).sort((P,D)=>P[1].length-D[1].length);if(l.actual>R.n){let P=z.get(null)||z.get(void 0)||[],D=P.length?P:W[0]?.[1];if(!D?.length)return null;let Y=W.filter(([,ne])=>ne!==D).map(([ne])=>ne);if(!Y.length)return null;let X=Y[Y.length-1-Math.floor(f()*Math.min(2,Y.length))];return[b(D),b(C[T].get(X))]}let K=W[W.length-1];if(!K)return null;let V=new Set(W.map(([P])=>P));return[b(K[1]),G(P=>P[T]!=null&&!V.has(P[T]))]}default:return null}},a=l=>{let p=[],k=new Set,A=l===0?j:j.slice(0,80).sort(()=>f()-.5).concat(j);for(let T of A){if(p.length>=r)break;let z=o[T].p;if(!z.placeholder){let W=xe(z);if(k.has(W))continue;k.add(W)}p.push(T)}let R=j.filter(T=>o[T].p.placeholder);for(;p.length<r&&R.length;)p.push(b(R));return p.length===r?p:null},m=null,c=null;for(let l=0;l<t;l++){let p=a(l);if(!p)return null;let k=H(p);k.viol===0&&(!m||k.cost<m.s.cost)&&(m={idx:[...p],s:k});for(let A=0;A<u;A++){let R=6*Math.pow(.0015,A/u),T=Math.floor(f()*r),z,W=f(),K=k.res.filter(X=>X.gap>0),V=k.chem.slotOf.map((X,ne)=>X<0?ne:-1).filter(X=>X>=0);if(K.length&&W<.55){let X=I(b(K),p,k);if(!X||X[1]===void 0)continue;[T,z]=X}else if(V.length&&!s.ignorePositions&&W<.65){let X=new Set(k.chem.slotOf.filter(se=>se>=0)),ne=y.map((se,Ce)=>X.has(Ce)?null:se).filter(Boolean);T=b(V),z=b(v.get(b(ne)))}else if(W<.78){let X=o[p[T]].p.rating+(f()<.5?-1:1)*(1+Math.floor(f()*3));z=b(d.get(X))??b(B)}else if(W<.92){let X=o[p[Math.floor(f()*r)]].p,ne=Se[Math.floor(f()*3)];z=b(C[ne].get(X[ne]))}else z=b(B);if(z===void 0)continue;let P=p[T];if(z===P||w(p,T,z))continue;p[T]=z;let D=H(p),Y=D.total-k.total;Y<=0||f()<Math.exp(-Y/R)?(k=D,D.viol===0&&(!m||D.cost<m.s.cost)&&(m={idx:[...p],s:D})):p[T]=P}(!c||k.total<c.s.total)&&(c={idx:[...p],s:k})}let h=m||c;return{players:h.idx.map(l=>o[l].p),s:h.s}}var dn={club:{11:["Manchester United","Man United","Man Utd"],18:["Spurs","Tottenham Hotspur","Tottenham"],73:["PSG","Paris Saint-Germain","Paris SG"],219:["OM","Olympique de Marseille","Marseille"],21:["FC Bayern München","FC Bayern Munich","Bayern München","FC Bayern"],22:["Borussia Dortmund","Dortmund"],10:["Manchester City","Man City"],13:["Newcastle United","Newcastle"],112172:["RB Leipzig"],45:["Juventus"],44:["Inter"],47:["AC Milan"]},league:{13:["Premier League"],53:["LALIGA","LaLiga","La Liga"],31:["Serie A"],16:["Ligue 1"],19:["Bundesliga"],308:["Liga Portugal"],10:["Eredivisie"],350:["Saudi Pro League","ROSHN Saudi League"],341:["Liga BBVA MX","Liga MX"],39:["MLS","Major League Soccer"]},nation:{95:["USA","United States","the United States"],34:["the Netherlands","Netherlands","Holland"]}},pn=new Set(["match","matches","goal","goals","win","play","score","squad","team","teams","player","players","starting","separate","event","live","free","kick","points","gallery","level","rivals","champions","division","rush","stars","moments","cup","open","pro","any","mode","game","ultimate","football","season","weekly","daily","bonus","tournament","knockout","festive","broadcast","world","fut","pl","min","xi","win","men","women","both"]),De=o=>String(o||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").toLowerCase(),vt=o=>o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function xt(o={},n={}){let u=[],t=new Set,y=(r,b,d)=>{let v=De(d).trim();if(v.length<2||pn.has(v))return;let C=`${r}:${b}:${v}`;t.has(C)||(t.add(C),u.push({field:r,id:String(b),name:v,short:v.length<4,raw:String(d)}))};for(let r of["club","league","nation"])for(let b of[dn[r],o[r],n[r]])for(let[d,v]of Object.entries(b||{}))for(let C of[].concat(v))if(y(r,d,C),r==="league"){let j=String(C).split(/\s+/);j.length>=3&&y(r,d,j.slice(0,2).join(" "))}let g=new Set(u.filter(r=>r.field==="nation").map(r=>r.name)),s=u.filter(r=>!(r.field==="club"&&g.has(r.name))),f={nation:0,club:1,league:2};return s.sort((r,b)=>b.name.length-r.name.length||f[r.field]-f[b.field]),s}function un(o,n){let u=De(o),t=new Array(u.length).fill(!1),y=[];for(let g of n){let s=new RegExp(`(^|[^a-z0-9])(${vt(g.name)})(?=$|[^a-z0-9])`,"g"),f;for(;f=s.exec(u);){let r=f.index+f[1].length,b=r+g.name.length;if(!t.slice(r,b).some(Boolean)&&!(g.short&&!new RegExp(`(^|[^A-Za-z])${vt(g.raw)}(?=$|[^A-Za-z])`).test(String(o)))){for(let d=r;d<b;d++)t[d]=!0;y.push({field:g.field,id:g.id,at:r,text:String(o).substr(r,g.name.length)})}}}return y.sort((g,s)=>g.at-s.at)}function fn(o,n){let u=De(o);if(/\breach [\d,.]+ points\b/.test(u))return{reqs:[],firstOwned:!1,inStartingXI:!1};let t=un(o,n);t.some(d=>d.field==="club")&&(t=t.filter(d=>d.field!=="league"));let y=[];for(let d of t)y.some(v=>v.field===d.field&&v.id===d.id)||y.push(d);let g=u.match(/(?:at least|min\.?|minimum)\s*(\d+)/),f=/\bboth\b/.test(u)?1:g?Number(g[1]):1,r=/first owned/.test(u);return{reqs:y.map(d=>({field:d.field,id:d.id,min:f,text:d.text})),firstOwned:r,inStartingXI:/starting (11|eleven|squad)/.test(u)}}function Ue(o,n,u=Date.now()/1e3){let t=[];for(let y of o||[])for(let g of y.groupsList||[])if(!(g.endTime&&g.endTime<u))for(let s of g.objectives||[]){if(["REDEEMED","COMPLETED"].includes(s.state))continue;let f=fn(s.description,n);!f.reqs.length&&!f.firstOwned||t.push({id:s.objectiveId,category:y.name,group:g.title,endTime:g.endTime||null,description:s.description,progress:Number(s.currentProgress)||0,target:Number(s.multiplier)||1,...f})}return t}var yt={CB:[.3,0,.1,0,.35,.25],FB:[.35,0,.15,.1,.25,.15],CDM:[.2,0,.25,0,.3,.25],CM:[.2,0,.3,.25,.1,.15],CAM:[.25,.2,.25,.3,0,0],W:[.4,.15,.15,.3,0,0],ST:[.35,.35,0,.2,0,.1]},gn={CB:"CB",RB:"FB",LB:"FB",RWB:"FB",LWB:"FB",CDM:"CDM",CM:"CM",CAM:"CAM",RM:"W",LM:"W",RW:"W",LW:"W",RF:"W",LF:"W",CF:"ST",ST:"ST"};function Me(o){let n=Number(o.rating)||0,u=o.position||(o.positions||[])[0];if(u==="GK")return n;let t=Array.isArray(o.stats)&&o.stats.length>=6?o.stats.map(Number):null,y=yt[gn[u]]||yt.CM,g=t?t.reduce((f,r,b)=>f+r*y[b],0):n,s=0;return o.skill>=4&&(s+=1),o.skill>=5&&(s+=1),o.wf>=4&&(s+=1),o.wf>=5&&(s+=1),s+=Math.min(Number(o.pp)||0,2)*.5,Math.round((.45*n+.55*g+s)*10)/10}var bn=100,mn=25,hn=1.2,vn=40,Fe=(o,[n,u,t])=>o>=t?3:o>=u?2:o>=n?1:0;function xn(o){let n=o>>>0||1;return()=>(n=n*1664525+1013904223>>>0)/4294967296}function yn(o){let n=new Map;for(let u of o){let t=u.firstOwned?[...u.reqs,{field:"owners",id:"1",min:11}]:u.reqs;if(!t.length)continue;let y=t.map(g=>`${g.field}:${g.id}:${g.min}`).sort().join("|");n.has(y)||n.set(y,{key:y,reqs:t,objectives:[]}),n.get(y).objectives.push(u)}return[...n.values()]}var kt=(o,n)=>String(o[n.field])===String(n.id);function wn(o,n){let u=new Map,t=new Map,y=new Map,g=(r,b,d=1)=>{b!=null&&r.set(b,(r.get(b)||0)+d)},s=o.map((r,b)=>r&&(r.positions||[]).includes(n[b]));o.forEach((r,b)=>{if(!s[b])return;let d=r.league===he;g(u,r.club),g(t,r.nation,d?2:1),d||g(y,r.league)});let f=o.map((r,b)=>s[b]?r.league===he?3:Math.min(3,Fe(u.get(r.club)||0,[2,5,7])+Fe(t.get(r.nation)||0,[2,5,8])+Fe(y.get(r.league)||0,[3,5,8])):0);return{total:f.reduce((r,b)=>r+b,0),per:f}}function wt(o,n,u,t){let y=0,g=[];for(let f of u){let r=!0,b=0;for(let d of f.reqs){let v=o.filter(C=>C&&kt(C,d)).length;v<d.min&&(r=!1),b+=Math.min(v,d.min)/d.min}r?(y+=bn*f.objectives.length,g.push(f)):y+=mn*(b/f.reqs.length)*f.objectives.length}o.forEach((f,r)=>{if(!f)return;let b=t.get(f.id);y+=(f.positions||[]).includes(n[r])?b:b-vn});let s=wn(o,n);return y+=hn*s.total,{score:y,done:g,chem:s}}function kn(o,n,u,t,y){let g=xn(y.seed),s=_=>u.some(G=>G.reqs.some(F=>kt(_,F))),f=o,r=n.map(_=>{let G=f.filter(w=>(w.positions||[]).includes(_)).sort((w,M)=>t.get(M.id)-t.get(w.id)),F=G.slice(0,25),H=G.filter(s).slice(0,60);return[...new Set([...F,...H])]}),b=f.filter(s).sort((_,G)=>t.get(G.id)-t.get(_.id)).slice(0,80),d=new Array(n.length).fill(null),v=new Set;n.forEach((_,G)=>{let F=r[G].find(H=>!v.has(H.id))||f.find(H=>!v.has(H.id));F&&(d[G]=F,v.add(F.id))});let C=wt(d,n,u,t),j={squad:[...d],...C},B=y.iterations;for(let _=0;_<B;_++){let G=30*(1-_/B)+.5,F=Math.floor(g()*n.length),H=d[F],w=-1,M=g();if(M<.2){if(w=Math.floor(g()*n.length),w===F)continue;[d[F],d[w]]=[d[w],d[F]]}else{let a=M<.75?r[F]:b;if(!a.length)continue;let m=a[Math.floor(g()*a.length)];if(v.has(m.id))continue;d[F]=m,H&&v.delete(H.id),v.add(m.id)}let I=wt(d,n,u,t);I.score>=C.score||g()<Math.exp((I.score-C.score)/G)?(C=I,C.score>j.score&&(j={squad:[...d],...C})):w>=0?[d[F],d[w]]=[d[w],d[F]]:(v.delete(d[F].id),d[F]=H,H&&v.add(H.id))}return j}var Sn=["433","4231","442","4321","41212","352","343","4141","532"];function St(o,n,{formation:u="auto",seed:t=7,iterations:y=9e3}={}){let g=yn(n),s=new Map(o.map(d=>[d.id,Me(d)])),f=u==="auto"?Sn:[u],r=null;for(let d of f){let v=ie[d];if(!v)continue;let C=kn(o,v,g,s,{seed:t,iterations:u==="auto"?Math.round(y*.6):y});(!r||C.score>r.score)&&(r={...C,formation:d,slots:v})}if(!r)return null;let b=new Set(r.done.map(d=>d.key));return{formation:r.formation,slots:r.slots,squad:r.squad.map((d,v)=>({player:d,slot:r.slots[v],chem:r.chem.per[v],inPos:!!d&&(d.positions||[]).includes(r.slots[v]),meta:d?s.get(d.id):0})),chem:r.chem.total,groups:g.map(d=>({...d,done:b.has(d.key)})),completed:r.done.reduce((d,v)=>d+v.objectives.length,0),total:g.reduce((d,v)=>d+v.objectives.length,0)}}var U=o=>String(o??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]);async function Mt(o,n,u={}){let t=e=>o.getElementById(e);if(u.version){let e=o.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${U(u.version)}</small>`)}let y={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0,protectEvo:!0,locked:[]},g={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},s={...y},f=null,r=new Set,b=new Set;async function d(){let e=await n.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels","lastSubmit","objectives","aliases"]);g={...g,...e},rt(g.labels),s={...y,...e.settings||{}},delete s.formation,s.formOverride=s.formOverride||{},s.locked=Array.isArray(s.locked)?s.locked.map(String):[]}let v=e=>s.locked.includes(String(e.id));function C(e){let i=String(e.id),x=!v(e);s.locked=x?[...s.locked,i]:s.locked.filter($=>$!==i),M(),j(),l(x?`${a(e)} er låst – foreslås ikke`:`${a(e)} er låst op`);let S=f?.squad?.some($=>String($.player.id)===i);x&&S&&(b.delete(i),P()),t("view-club").classList.contains("active")&&fe()}function j(){let e=s.locked.length;t("lockInfo").textContent=e?`${e} låst${e>1?"e":""} spiller${e>1?"e":""} foreslås aldrig.`:"Ingen låste spillere. Lås en spiller med 🔒 under Liste eller Klub.",t("unlockAll").hidden=!e}t("unlockAll").onclick=()=>{s.locked=[],M(),j(),l("Alle spillere låst op"),t("view-club").classList.contains("active")&&fe()};async function B(){let e=(f?.squad||[]).filter(S=>!S.player.placeholder).map(S=>String(S.player.id));if(!e.length)return;let i={...g.club||{}},x=0;for(let S of e)i[S]&&(delete i[S],x++);g.club=i,await n.set({club:i}),_(x)}function _(e){f=null,b.clear(),r.clear(),t("result").hidden=!0,t("solve").querySelector(".lbl").textContent="Løs SBC",re(),V(),p(),l(`SBC indsendt – ${e} spiller${e===1?"":"e"} fjernet fra klubben`)}t("markSubmitted").onclick=B;let G=null,F=()=>s.mode==="sbc"?String(s.challengeId||""):"manual";function H(){let i=(s.mode==="sbc"?g.challenges?.[s.challengeId]:null)?.formation||null,x=qe(i),S=s.formOverride[F()]||"";return{key:(S&&ie[S]?S:x)||"433",fromSbc:x,raw:i,override:S}}function w(){let e=H(),i=t("formation"),x=e.fromSbc?`Fra SBC: ${ce(e.fromSbc)}`:s.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",S=Object.keys(ie).sort((N,E)=>ce(N).localeCompare(ce(E)));i.innerHTML=`<option value="">${U(x)}</option>`+S.map(N=>`<option value="${N}">${U(ce(N))}</option>`).join(""),i.value=e.override&&ie[e.override]?e.override:"";let $=t("formWarn"),q=s.mode==="sbc"&&g.challenges?.[s.challengeId];q&&e.raw&&!e.fromSbc?($.hidden=!1,$.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):q&&!e.raw&&!e.override?($.hidden=!1,$.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):$.hidden=!0}let M=()=>n.set({settings:s}),I=()=>Object.values(g.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),a=e=>g.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,m=e=>{let i=g.names?.[e.assetId];if(!i)return`#${e.assetId??e.id}`;let x=i.split(" ");return x.length>1?x[x.length-1]:i},c=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][ge(e.rating)],h;function l(e){let i=t("toast");i.textContent=e,i.hidden=!1,clearTimeout(h),h=setTimeout(()=>{i.hidden=!0},2200)}function p(){let e=I(),i=e.filter($=>$.untradeable).length,x=e.filter($=>$.inStorage).length,S=Object.keys(g.challenges||{}).length;t("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${i}</b>UT</span>`,`<span class="stat"><b>${x}</b>opbevaring</span>`,`<span class="stat"><b>${S}</b>SBC'er</span>`].join(""),k(),t("onboarding").hidden=e.length>0}function k(){let e=t("liveState"),i=g.lastUpdate?Math.round((Date.now()-g.lastUpdate)/1e3):null,x=i!=null&&i<120;e.classList.toggle("live",x),e.innerHTML=`<span class="dot"></span>${i==null?"Venter på web-appen":x?`Forbundet · opdateret for ${i<5?"lige":i+" s"} siden`:`Sidst opdateret ${new Date(g.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(k,1e4),o.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{o.querySelectorAll(".tab").forEach(i=>i.classList.toggle("active",i===e)),o.querySelectorAll(".view").forEach(i=>i.classList.toggle("active",i.id===`view-${e.dataset.tab}`)),t("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&fe(),e.dataset.tab==="obj"&&we()}});function A(e){s.mode=e,o.querySelectorAll("#modeSeg button").forEach(i=>i.classList.toggle("on",i.dataset.mode===e)),t("sbcPicker").hidden=e!=="sbc",t("manualForm").hidden=e!=="manual",V(),w()}o.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{A(e.dataset.mode),M()}});function R(){w();let e=g.challenges?.[s.challengeId],i=e&&g.sets?.[e.setId];t("pickerLabel").className=e?"":"muted",t("pickerLabel").innerHTML=e?`<span class="name">${U(e.name)}</span><span class="set">${U(i?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(g.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function T(){let e=t("sbcSearch").value.trim().toLowerCase(),i=new Map;for(let S of Object.values(g.challenges||{})){let $=g.sets?.[S.setId]?.name||`Sæt ${S.setId}`;e&&!`${$} ${S.name}`.toLowerCase().includes(e)||(i.has($)||i.set($,[]),i.get($).push(S))}let x=t("sbcList");if(!i.size){x.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}x.innerHTML="";for(let[S,$]of i){let q=document.createElement("div");q.className="group-title",q.textContent=S,x.appendChild(q);for(let N of $.sort((E,L)=>E.challengeId-L.challengeId)){let E=N.status==="COMPLETED",L=_e(N.elgReq).length,O=document.createElement("button");O.className=`item${String(N.challengeId)===String(s.challengeId)?" sel":""}`,O.innerHTML=`<span>${U(N.name)}</span><span class="badge${E?" done":""}">${E?"Fuldført":`${L} krav`}</span>`,O.onclick=()=>{s.challengeId=String(N.challengeId),r.clear(),b.clear(),f=null,t("result").hidden=!0,M(),W(),R(),V(),re()},x.appendChild(O)}}}function z(){t("dropdown").hidden=!1,t("sbcSearch").value="",T(),u.touch||t("sbcSearch").focus()}function W(){t("dropdown").hidden=!0}t("pickerBtn").onclick=e=>{e.stopPropagation(),t("dropdown").hidden?z():W()},t("sbcSearch").oninput=T,t("dropdown").onclick=e=>e.stopPropagation(),o.addEventListener("click",W),o.addEventListener("keydown",e=>{e.key==="Escape"&&W()});function K(){if(s.mode==="sbc"){let S=g.challenges?.[s.challengeId];return S?{constraints:_e(S.elgReq),formation:S.formation}:{constraints:[],formation:null}}let e=[],i=Number(t("mRating").value),x=Number(t("mChem").value);return i>0&&e.push({kind:"rating",op:"min",n:i,desc:`Holdrating min. ${i}`}),x>0&&e.push({kind:"chem",op:"min",n:x,desc:`Holdkemi min. ${x}`}),{constraints:e,formation:null}}function V(e){let i=t("reqChips"),x=e||K().constraints.map(S=>({c:S,ok:S.kind==="unknown"?null:void 0}));if(!x.length){i.innerHTML=`<span class="muted small">${s.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}i.innerHTML=x.map(({c:S,ok:$,actual:q})=>{let N=$===!0?"ok":$===!1?"bad":$===null?"warn":"",E=$===!0?"✓":$===!1?"✗":$===null?"!":"•",L=q!=null&&$!==void 0?`<span class="act">${U(q)}</span>`:"";return`<span class="chip ${N}" title="${U(S.desc)}"><i>${E}</i>${U(S.desc)}${L}</span>`}).join("")}t("mRating").oninput=()=>V(),t("mChem").oninput=()=>V();async function P(){let{constraints:e}=K();if(!e.length){l(s.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!I().length){l("Ingen spillere fanget endnu");return}let i=t("solve");i.disabled=!0,i.querySelector(".spinner").hidden=!1,i.querySelector(".lbl").textContent="Løser…",await new Promise(x=>setTimeout(x,30));try{let x=I().filter(S=>!(s.protectEvo&&S.evo));f=ht(x,e,{formation:H().key,maxRating:s.maxRating,excludeSpecial:s.excludeSpecial,onlyUntradeable:s.onlyUntradeable,preferStorage:s.preferStorage,ignorePositions:s.ignorePositions,allowBuy:s.allowBuy,maxBuys:Number(s.maxBuys)||0,excludeIds:[...r,...s.locked]}),Et()}finally{i.disabled=!1,i.querySelector(".spinner").hidden=!0,i.querySelector(".lbl").textContent=f?"Løs igen":"Løs SBC"}}t("solve").onclick=P;let D={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},Y=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function X(e){let i=[...new Set(e.map(q=>D[q]??50))].sort((q,N)=>q-N),x=q=>{let N=i.indexOf(D[q]??50);return i.length===1?50:11+78*N/(i.length-1)},S=new Array(e.length),$=new Map;e.forEach((q,N)=>{let E=x(q);if(Y(q)!==0){S[N]={x:Y(q)<0?11:89,y:E};return}$.has(E)||$.set(E,[]),$.get(E).push(N)});for(let[q,N]of $){let E=N.length,L=Math.min(24,12*(E-1));N.forEach((O,Z)=>{S[O]={x:E===1?50:50-L+2*L*Z/(E-1),y:q}})}return S}function ne(e){let i=ke("club",e);if(i)return i;let x=I().filter(S=>String(S.club)===String(e)&&g.names?.[S.assetId]).sort((S,$)=>$.rating-S.rating).slice(0,2).map(a);return x.length?`Samme klub som ${x.join(" og ")}`:Q("club",e)}function se(e){return e.generic?"Valgfri klub":e.club!=null?ne(e.club):e.league!=null?Q("league",e.league):e.nation!=null?Q("nation",e.nation):"Valgfri"}function Ce(e){if(e.club!=null&&!e.generic&&!ke("club",e.club)){let i=I().filter(x=>String(x.club)===String(e.club)&&g.names?.[x.assetId]).sort((x,S)=>S.rating-x.rating)[0];if(i)return`som ${m(i)}`}return se(e)}let Lt=(e,i=11)=>e.length>i?`${e.slice(0,i-1)}…`:e;function $e(e){let i=e.player;if(i.placeholder){let $=[0,1,2].map(q=>`<s class="${q<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${i.rating}+</span><span class="pos">${U(e.slot)}</span><span class="nm">${U(Lt(Ce(i)))}</span><span class="chem">${$}</span>`}let x=[0,1,2].map($=>`<s class="${$<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[i.untradeable?'<span class="tag ut">UT</span>':"",i.inStorage?'<span class="tag st">OPB</span>':"",i.evo?'<span class="tag evo">EVO</span>':""].join("")}</span><span class="ovr">${i.rating}</span><span class="pos">${U(e.slot)}</span><span class="nm">${U(m(i))}</span><span class="chem">${x}</span>`}function jt(e){r.add(String(e.id)),b.delete(String(e.id)),l(`${a(e)} udelukket – løser igen`),P()}function He(e){let i=!1;try{let x=document.createElement("textarea");x.value=e,x.setAttribute("readonly",""),x.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(o.body||o).appendChild(x),x.focus(),x.select(),x.setSelectionRange(0,e.length),i=document.execCommand("copy"),x.remove()}catch{}return!i&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),i=!0),i}let We=()=>(f?.squad||[]).filter(e=>!e.player.placeholder),At=()=>[...We()].sort((e,i)=>i.player.rating-e.player.rating),Ve=()=>At().find(e=>!b.has(String(e.player.id)));function ye(e){let i=g.names?.[e.assetId];if(b.add(String(e.id)),!i){l(`Navn ukendt – søg på rating ${e.rating} og ${Q("club",e.club)}`),re();return}let x=He(i);l(x?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),re(),x&&u.onMinimize&&s.autoMinimize&&setTimeout(()=>u.onMinimize(),450)}function Tt(e){let i=String(e.id);b.has(i)?b.delete(i):b.add(i),re()}function re(){let e=We(),i=new Set(e.map(N=>String(N.player.id))),x=[...b].filter(N=>i.has(N)).length,S=!!f&&!f.error&&e.length>0;t("findbar").hidden=!S,S&&(t("findCount").textContent=x===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${x} af ${e.length} fra klubben`,t("findFill").style.width=`${Math.round(100*x/e.length)}%`),o.querySelectorAll("[data-pid]").forEach(N=>N.classList.toggle("found",b.has(N.dataset.pid))),o.querySelectorAll(".act-btn.chk").forEach(N=>N.classList.toggle("on",b.has(N.dataset.pid)));let $=S?Ve():null,q=t("view-solve")?.classList.contains("active")!==!1;t("nextBtn").hidden=!$||!q,$&&(t("nextName").textContent=`${m($.player)} · ${$.player.rating}`),u.onProgress?.(S?{found:x,total:e.length}:null)}t("nextBtn").onclick=()=>{let e=Ve();e&&ye(e.player)},t("findReset").onclick=()=>{b.clear(),re()},u.onMinimize&&(t("minimize").hidden=!1,t("minimize").onclick=()=>u.onMinimize());function Et(){let e=f;t("result").hidden=!1,t("resetExcl").hidden=r.size===0,t("exclCount").textContent=r.size;let i=t("verdict");if(e.error){t("rRating").textContent="–",t("rChem").textContent="–",t("rCost").textContent="–",i.className="verdict bad",i.textContent=e.error,t("pitch").innerHTML="",t("plist").innerHTML="",t("bench").hidden=!0,V(),re();return}t("rRating").textContent=e.rating,t("rChem").textContent=e.chem,t("rCost").textContent=Math.round(e.cost),i.className=`verdict ${e.feasible?"ok":"bad"}`,i.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",V(e.checks),Bt(e);let x=t("pitch");x.innerHTML='<div class="circle"></div>';let S=X(e.slots),$=[];for(let E of e.squad){if(E.slotIndex<0){$.push(E);continue}let L=document.createElement("button");L.className=`pcard ${c(E.player)}`,L.style.left=`${S[E.slotIndex].x}%`,L.style.top=`${S[E.slotIndex].y}%`,E.player.placeholder?(L.className="pcard buy",L.title=`Køb: ${se(E.player)}, rating ${E.player.rating}+, position ${E.slot}`):(L.title=`Kopiér navn: ${a(E.player)} · ${E.player.rating} · ${Q("club",E.player.club)} · ${Q("league",E.player.league)} · ${Q("nation",E.player.nation)}`,L.dataset.pid=String(E.player.id),L.onclick=()=>ye(E.player)),L.innerHTML=$e(E),x.appendChild(L)}let q=t("bench");q.innerHTML=$.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let E of $){let L=document.createElement("button");L.className=`pcard ${c(E.player)}`,L.innerHTML=$e(E),E.player.placeholder||(L.dataset.pid=String(E.player.id),L.onclick=()=>ye(E.player)),q.appendChild(L)}let N=t("plist");N.innerHTML="";for(let E of[...e.squad].sort((L,O)=>!!L.player.placeholder-!!O.player.placeholder||O.player.rating-L.player.rating)){if(E.player.placeholder){let Z=document.createElement("div");Z.className="prow",Z.innerHTML=`<span class="ov buyov">${E.player.rating}+</span><span class="meta"><b>Køb: ${U(se(E.player))}</b><span>${U(E.slot)} · se indkøbslisten</span></span><span class="pp">${U(E.slot)}</span><span class="chemtxt">${E.chem}/3</span>`,N.appendChild(Z);continue}let L=String(E.player.id),O=document.createElement("div");O.className="prow pick",O.dataset.pid=L,O.setAttribute("role","button"),O.title="Kopiér navn",O.innerHTML=Le(E.player,`<span class="pp">${U(E.slot)}</span><button class="act-btn chk" data-pid="${U(L)}" aria-label="Markér som fundet">✓</button><button class="act-btn lock" aria-label="Lås spilleren">🔒</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),O.onclick=()=>ye(E.player),O.querySelector(".chk").onclick=Z=>{Z.stopPropagation(),Tt(E.player)},O.querySelector(".lock").onclick=Z=>{Z.stopPropagation(),C(E.player)},O.querySelector(".x").onclick=Z=>{Z.stopPropagation(),jt(E.player)},N.appendChild(O)}Ke(),re()}function Bt(e){let i=(e.squad||[]).filter(S=>S.player.placeholder);if(t("shop").hidden=!i.length,!i.length)return;t("shopCount").textContent=`${i.length} spiller${i.length>1?"e":""}`;let x=[];for(let S of K().constraints){if(S.kind!=="same"||S.op!=="max")continue;let $=new Map;for(let q of e.squad){let N=q.player[S.field];N!=null&&$.set(N,($.get(N)||0)+1)}for(let[q,N]of $)N>=S.n&&x.push(Q(S.field,q))}t("shopList").innerHTML=i.sort((S,$)=>$.player.rating-S.player.rating).map(S=>{let $=S.player,q=$.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':$.club!=null?`${U(ne($.club))}${$.league!=null?` <span class="sub2">· ${U(Q("league",$.league))}</span>`:""}`:U(se($)),N=$.nation!=null?`Nation: <b>${U(Q("nation",$.nation))}</b>`:x.length?`Ikke fra: ${U(x.join(", "))}`:"Valgfri nation",E=$.requiredClub?`Krævet af SBC'en – du ejer ingen · ${N}`:$.generic?`Kun rating tæller · ${N}`:N;return`<div class="shoprow"><span class="pp">${U(S.slot)}</span><span><b>${q}</b><span class="sub2">${E}</span></span><span class="rt">${$.rating}+</span></div>`}).join("")}function Le(e,i){let x=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"")+(e.evo?'<span class="flag evo">EVO</span>':"");return`<span class="ov ${c(e)}">${e.rating}</span>
      <span class="meta"><b>${U(a(e))}${x}</b><span>${U((e.positions||[]).join(" · "))} · ${U(Q("club",e.club))} · ${U(Q("league",e.league))} · ${U(Q("nation",e.nation))}</span></span>
      ${i}`}function Ke(){o.querySelectorAll("#viewSeg button").forEach(i=>i.classList.toggle("on",i.dataset.view===s.view));let e=s.view==="pitch";t("pitch").hidden=!e,t("bench").hidden=!e||!t("bench").children.length,t("plist").hidden=e}o.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{s.view=e.dataset.view,M(),Ke()}}),t("resetExcl").onclick=()=>{r.clear(),P()};let je=null,Ge="";function Ye(){let e=`${Object.keys(g.aliases?.club||{}).length}:${Object.keys(g.labels?.club||{}).length}`;return(!je||e!==Ge)&&(je=xt(g.aliases||{},g.labels||{}),Ge=e),je}let Ae=new Map,Te=e=>{let i=`${e.id}:${e.rating}:${(e.stats||[]).join(",")}`;return Ae.has(i)||Ae.set(i,Me(e)),Ae.get(i)},Ee=(e,i)=>Te(i)-Te(e)||i.rating-e.rating;function Xe(e){let i=g.names?.[e.assetId];if(!i){l(`Navn ukendt – søg på rating ${e.rating} og ${Q("club",e.club)}`);return}let x=He(i);l(x?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),x&&u.onMinimize&&s.autoMinimize&&setTimeout(()=>u.onMinimize(),450)}function Je(e){return`<div class="prow" data-copy="${U(e.id)}" role="button" title="Kopiér navn">${Le(e,`<span class="meta-badge">Meta ${Te(e).toFixed(0)}</span>`)}</div>`}function Qe(e){let i=t("objCat").value,x=t("objSearch").value.trim().toLowerCase();return e.filter(S=>(!i||S.category===i)&&(!x||`${S.group} ${S.description} ${S.reqs.map($=>Q($.field,$.id)).join(" ")}`.toLowerCase().includes(x)))}{let e=t("objForm");e.innerHTML='<option value="auto">Automatisk (bedste)</option>'+Object.keys(ie).map(i=>`<option value="${i}">${U(ce(i))}</option>`).join(""),e.addEventListener("input",()=>{s.objFormation=e.value,M()})}function It(){let e=g.objectives;if(!e?.categories?.length){l("Åbn Objectives i web-appen først");return}let i=Qe(Ue(e.categories,Ye()));if(!i.length){l("Ingen objectives med spillerkrav at bygge til");return}let x=t("objBuild");x.disabled=!0,x.textContent="Bygger…",setTimeout(()=>{try{let S=St(I(),i,{formation:t("objForm").value||"auto"});Ot(S)}finally{x.disabled=!1,x.textContent="Byg trup igen"}},30)}t("objBuild").addEventListener("click",It);function Ot(e){let i=t("objSquad");if(!e){i.hidden=!0;return}i.hidden=!1;let x=Math.round(e.squad.reduce((O,Z)=>O+(Z.player?.rating||0),0)/e.squad.length);t("objSquadMeta").textContent=`${ce(e.formation)} · ${e.completed}/${e.total} objectives · kemi ${e.chem} · snit ${x}`;let S=t("objPitch");S.innerHTML='<div class="circle"></div>';let $=X(e.slots);e.squad.forEach((O,Z)=>{if(!O.player)return;let oe=document.createElement("button");oe.className=`pcard ${c(O.player)}${O.inPos?"":" offpos"}`,oe.style.left=`${$[Z].x}%`,oe.style.top=`${$[Z].y}%`,oe.title=`Kopiér navn: ${a(O.player)}${O.inPos?"":" (uden for position)"}`,oe.onclick=()=>Xe(O.player),oe.innerHTML=$e(O),S.appendChild(oe)});let q=O=>{let Z=O.reqs.map(J=>J.field==="owners"?"Første ejer ×11":`${Q(J.field,J.id)}${J.min>1?` ×${J.min}`:""}`).join(" + "),oe=O.objectives.length;return`<div class="${O.done?"ok":"no"}">${U(Z)}${oe>1?` (${oe} objectives)`:""}</div>`},N=e.groups.filter(O=>O.done),E=e.groups.filter(O=>!O.done);t("objDone").innerHTML=N.map(q).join("")+(E.length?`<div class="muted small" style="margin-top:6px">Ikke med i denne trup:</div>${E.map(q).join("")}`:"");let L=e.squad.filter(O=>O.player&&!O.inPos).length;L&&t("objDone").insertAdjacentHTML("beforeend",`<p class="hint">${L} spiller(e) står uden for position (orange) for at klare flere objectives – skift dem evt. i web-appen.</p>`),i.scrollIntoView({behavior:"smooth",block:"start"})}function we(){let e=g.objectives,i=s.objFormation;t("objForm").value=i&&(i==="auto"||ie[i])?i:"auto";let x=t("objList");if(!e?.categories?.length){x.innerHTML="",t("objMeta").textContent="",t("objHint").hidden=!1;return}let S=Ue(e.categories,Ye());t("objMeta").textContent=`${S.length} med spillerkrav · hentet ${new Date(e.at).toLocaleString("da-DK",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}`,t("objHint").hidden=S.length>0;let $=[...new Set(S.map(J=>J.category))],q=t("objCat"),N=q.value;q.innerHTML='<option value="">Alle kategorier</option>'+$.map(J=>`<option>${U(J)}</option>`).join(""),q.value=$.includes(N)?N:"";let E=Qe(S),L=I(),Z=L.length&&L.filter(J=>J.stats).length<L.length/2?'<p class="hint">Meta-score bruger spillernes stats. Bladr klubben igennem i web-appen én gang, så de bliver hentet – indtil da sorteres efter rating.</p>':"",oe=null;for(let J of E){J.category!==oe&&(Z+=`<div class="objcat-title">${U(J.category)}</div>`,oe=J.category);let _t=Math.min(100,Math.round(100*J.progress/J.target)),Ie="";if(J.firstOwned){let te=L.filter(pe=>Number(pe.owners)===1).sort(Ee);Ie+=`<div class="objreq"><div class="rh${te.length>=11?"":" miss"}">Første ejer (startelleveren) · du har ${te.length}</div>`+(te.length?te.slice(0,11).map(Je).join(""):'<p class="hint">Ingen kendte "første ejer"-spillere endnu. Bladr klubben igennem i web-appen.</p>')+"</div>"}for(let te of J.reqs){let pe=L.filter(Pt=>String(Pt[te.field])===String(te.id)).sort(Ee),zt=Math.min(Math.max(te.min+2,3),6),qt=`${te.min>1?`Min. ${te.min} fra `:""}${Q(te.field,te.id)}`,Ze=pe.length>=te.min;Ie+=`<div class="objreq"><div class="rh${Ze?"":" miss"}">${U(qt)} · du har ${pe.length}${Ze?"":` – mangler ${te.min-pe.length}`}</div>`+pe.slice(0,zt).map(Je).join("")+"</div>"}Z+=`<div class="objcard"><div class="og">${U(J.group||"")}</div><div class="od">${U(J.description)}</div><div class="oprog"><div class="findtrack"><i style="width:${_t}%"></i></div><span>${J.progress}/${J.target}</span></div>${Ie}</div>`}x.innerHTML=Z||'<div class="empty center muted">Ingen objectives matcher.</div>'}t("objSearch").addEventListener("input",we),t("objCat").addEventListener("input",we),t("objList").addEventListener("click",e=>{let i=e.target.closest("[data-copy]"),x=i&&g.club?.[i.dataset.copy];x&&Xe(x)});function fe(){let e=I(),i={gold:0,silver:0,bronze:0,special:0};for(let L of e)Number(L.rarity)>1?i.special++:i[["","bronze","silver","gold"][ge(L.rating)]]++;t("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([L,O])=>`<div class="lvl lv-${L}"><b>${i[L]}</b><small>${O}</small></div>`).join("");let x=t("clubSearch").value.trim().toLowerCase(),S=e.filter(L=>t("fUT").checked&&!L.untradeable||t("fStorage").checked&&!L.inStorage||t("fSpecial").checked&&!(Number(L.rarity)>1)||t("fEvo").checked&&!L.evo||t("fLocked").checked&&!v(L)?!1:x?`${a(L)} ${L.rating} ${Q("league",L.league)} ${Q("nation",L.nation)} ${Q("club",L.club)} ${(L.positions||[]).join(" ")}`.toLowerCase().includes(x):!0),$=t("clubSort").value,q={"rating-desc":(L,O)=>O.rating-L.rating,meta:Ee,"rating-asc":(L,O)=>L.rating-O.rating,league:(L,O)=>L.league-O.league||O.rating-L.rating,nation:(L,O)=>L.nation-O.nation||O.rating-L.rating}[$];S.sort(q);let N=150,E=t("clubList");E.innerHTML=S.length?S.slice(0,N).map(L=>{let O=v(L);return`<div class="prow club${O?" locked":""}">${Le(L,`<button class="act-btn lock${O?" on":""}" data-lock="${U(L.id)}" aria-label="${O?"Lås op":"Lås"}">🔒</button>`)}</div>`}).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',t("clubMore").textContent=S.length>N?`Viser ${N} af ${S.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial","fEvo","fLocked"].forEach(e=>{t(e).addEventListener("input",fe)}),t("clubList").addEventListener("click",e=>{let i=e.target.closest("[data-lock]");if(!i)return;let x=g.club?.[i.dataset.lock];x&&C(x)});function Rt(){t("maxRating").value=s.maxRating,t("maxRatingVal").textContent=s.maxRating,t("autoMinWrap").hidden=!u.onMinimize,j();for(let e of["excludeSpecial","protectEvo","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])t(e).checked=s[e],t(e).onchange=()=>{s[e]=t(e).checked,M()};t("formation").onchange=()=>{let e=t("formation").value;e?s.formOverride[F()]=e:delete s.formOverride[F()],M(),w(),f&&P()},t("allowBuy").checked=s.allowBuy,t("maxBuys").value=String(s.maxBuys),t("maxBuysWrap").hidden=!s.allowBuy,t("allowBuy").onchange=()=>{s.allowBuy=t("allowBuy").checked,t("maxBuysWrap").hidden=!s.allowBuy,M()},t("maxBuys").onchange=()=>{s.maxBuys=Number(t("maxBuys").value),M()},t("maxRating").oninput=()=>{s.maxRating=Number(t("maxRating").value),t("maxRatingVal").textContent=s.maxRating},t("maxRating").onchange=M}function Nt(){let e=I().length,i=Object.keys(g.names||{}).length;t("dataInfo").textContent=`${e} spillere og ${Object.keys(g.challenges||{}).length} SBC-udfordringer gemt lokalt. ${i?`${i} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."} ${Object.keys(g.samples?.raw||{}).length} Objectives/Gallery-skærme fanget.${u.version?` Version ${u.version}.`:""}`}t("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await n.set({club:{}}),g.club={},r.clear(),b.clear(),Be(),l("Klubdata ryddet"))},t("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:g.samples,challenges:g.challenges,labels:g.labels},null,2)],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="fc27-sbc-debug.json",i.click()};function Be(){p(),R(),t("dropdown").hidden||T(),Nt(),f||V(),t("view-club").classList.contains("active")&&fe(),t("view-obj").classList.contains("active")&&we()}n.watch(async()=>{await d();let e=g.lastSubmit;e&&e.at!==G&&(G=e.at,Date.now()-e.at<6e4&&(f&&String(e.challengeId)===String(s.challengeId)?_(e.removed):l(`SBC indsendt – ${e.removed} spiller${e.removed===1?"":"e"} fjernet fra klubben`))),Be()}),await d(),G=g.lastSubmit?.at??null,Rt(),A(s.mode),Be()}var Ct=`<!doctype html>
<html lang="da">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FC27 SBC Solver</title>
  <link rel="stylesheet" href="panel.css">
</head>
<body>
  <header class="top">
    <div class="brand">
      <div class="logo">S</div>
      <div>
        <div class="title">SBC Solver</div>
        <div class="sub" id="liveState"><span class="dot"></span>Venter på web-appen</div>
      </div>
    </div>
    <div class="stats" id="stats"></div>
  </header>

  <nav class="tabs" role="tablist">
    <button class="tab active" data-tab="solve" role="tab">Løs</button>
    <button class="tab" data-tab="obj" role="tab">Objectives</button>
    <button class="tab" data-tab="club" role="tab">Klub</button>
    <button class="tab" data-tab="settings" role="tab">Indstillinger</button>
  </nav>

  <main>
    <!-- LØS -->
    <section class="view active" id="view-solve">
      <div id="onboarding" class="empty" hidden>
        <h3>Kom i gang</h3>
        <ol class="steps">
          <li><b>Åbn FC Web App</b> og log ind.</li>
          <li>Gå til <b>Klub → Spillere</b> og bladr gennem siderne. Tjek også <b>SBC-opbevaring</b>.</li>
          <li>Åbn <b>SBC</b> og klik ind på det sæt, du vil løse.</li>
          <li>Vælg udfordringen her og tryk <b>Løs</b>.</li>
        </ol>
      </div>

      <div class="card">
        <div class="card-head">
          <h2>Udfordring</h2>
          <div class="seg" id="modeSeg">
            <button class="on" data-mode="sbc">SBC</button>
            <button data-mode="manual">Manuel</button>
          </div>
        </div>

        <div id="sbcPicker">
          <button class="picker" id="pickerBtn">
            <span id="pickerLabel" class="muted">Vælg en SBC…</span>
            <span class="chev">▾</span>
          </button>
          <div class="dropdown" id="dropdown" hidden>
            <input id="sbcSearch" type="search" placeholder="Søg i SBC'er…" autocomplete="off">
            <div class="list" id="sbcList"></div>
          </div>
        </div>

        <div id="manualForm" class="grid2" hidden>
          <label class="field">Min. holdrating
            <input id="mRating" type="number" min="0" max="99" placeholder="f.eks. 84">
          </label>
          <label class="field">Min. kemi
            <input id="mChem" type="number" min="0" max="33" placeholder="0–33">
          </label>
        </div>

        <div class="chips" id="reqChips"></div>

        <label class="formrow">Formation
          <select id="formation"></select>
        </label>
        <p class="formwarn" id="formWarn" hidden></p>

        <div class="buyrow">
          <label class="switch inline"><input type="checkbox" id="allowBuy"><span></span>Foreslå spillere at købe</label>
          <label class="maxbuys" id="maxBuysWrap">maks.
            <select id="maxBuys">
              <option>1</option><option>2</option><option>3</option><option>4</option>
              <option>5</option><option>6</option><option>8</option><option>11</option>
            </select>
          </label>
        </div>
      </div>

      <div id="result" hidden>
        <div class="scoreboard">
          <div class="score"><span id="rRating">–</span><small>Rating</small></div>
          <div class="score"><span id="rChem">–</span><small>Kemi</small></div>
          <div class="score"><span id="rCost">–</span><small>Pris-score</small></div>
          <div class="verdict" id="verdict"></div>
        </div>

        <div class="card shop" id="shop" hidden>
          <div class="card-head"><h2>Indkøbsliste</h2><span class="badge-buy" id="shopCount"></span></div>
          <div id="shopList"></div>
          <p class="hint">Søg på transfermarkedet med klub/liga og min. rating. Positionen kan du ændre med et positionskort, hvis spilleren ikke kan spille den.</p>
        </div>

        <div class="card-head slim">
          <h2>Hold</h2>
          <div class="seg" id="viewSeg">
            <button class="on" data-view="pitch">Bane</button>
            <button data-view="list">Liste</button>
          </div>
        </div>

        <div class="findbar" id="findbar" hidden>
          <div class="findtxt"><b id="findCount"></b><button class="link" id="findReset">Nulstil</button></div>
          <div class="findtrack"><i id="findFill"></i></div>
          <button class="btn ghost submitted" id="markSubmitted">SBC indsendt – fjern spillerne fra klubben</button>
        </div>

        <div class="pitch" id="pitch"></div>
        <div class="bench" id="bench" hidden></div>
        <div class="plist" id="plist" hidden></div>

        <p class="hint">Tryk på en spiller for at kopiere navnet og markere den som fundet. Indsæt navnet i søgefeltet i web-appen. Under <b>Liste</b> kan du låse en spiller (🔒), så den aldrig foreslås igen, eller udelukke den i denne SBC (✕).
          <button class="link" id="resetExcl" hidden>Nulstil udelukkede (<span id="exclCount">0</span>)</button></p>
      </div>
    </section>

    <!-- KLUB -->
    <!-- OBJECTIVES -->
    <section class="view" id="view-obj">
      <div class="card">
        <div class="card-head"><h2>Objectives</h2><span class="muted small" id="objMeta"></span></div>
        <div class="toolbar">
          <input id="objSearch" type="search" placeholder="Søg objective, klub, nation…">
          <select id="objCat"><option value="">Alle kategorier</option></select>
        </div>
        <div class="objbuild">
          <label class="formrow">Formation <select id="objForm"></select></label>
          <button class="btn primary" id="objBuild">Byg trup til flest objectives</button>
        </div>
        <p class="hint" id="objHint">Åbn <b>Objectives</b> i web-appen, så vises de åbne objectives her med de bedste spillere fra din klub. Tryk på en spiller for at kopiere navnet.</p>
      </div>
      <div class="card" id="objSquad" hidden>
        <div class="card-head"><h2>Objectives-trup</h2><span class="muted small" id="objSquadMeta"></span></div>
        <div class="pitch" id="objPitch"></div>
        <div id="objDone"></div>
      </div>
      <div id="objList"></div>
    </section>

    <section class="view" id="view-club">
      <div class="card">
        <div class="levels" id="levels"></div>
        <div class="toolbar">
          <input id="clubSearch" type="search" placeholder="Søg navn, rating, liga-ID…">
          <select id="clubSort">
            <option value="rating-desc">Rating ↓</option>
            <option value="meta">Meta ↓</option>
            <option value="rating-asc">Rating ↑</option>
            <option value="league">Liga</option>
            <option value="nation">Nation</option>
          </select>
        </div>
        <div class="toggles">
          <label class="pill-check"><input type="checkbox" id="fUT"> Kun UT</label>
          <label class="pill-check"><input type="checkbox" id="fStorage"> Opbevaring</label>
          <label class="pill-check"><input type="checkbox" id="fSpecial"> Specialkort</label>
          <label class="pill-check"><input type="checkbox" id="fEvo"> Evo</label>
          <label class="pill-check"><input type="checkbox" id="fLocked"> Låste</label>
        </div>
      </div>
      <div class="clubgrid" id="clubList"></div>
      <p class="hint center" id="clubMore"></p>
    </section>

    <!-- INDSTILLINGER -->
    <section class="view" id="view-settings">
      <div class="card">
        <h2>Spillervalg</h2>
        <label class="field">Brug ikke spillere over <b id="maxRatingVal">88</b>
          <input id="maxRating" type="range" min="60" max="99" value="88">
        </label>
        <label class="switch"><input type="checkbox" id="excludeSpecial" checked><span></span>Beskyt specialkort</label>
        <label class="switch"><input type="checkbox" id="protectEvo" checked><span></span>Beskyt evo-spillere</label>
        <p class="muted small lockinfo"><span id="lockInfo">Ingen låste spillere.</span> <button class="link" id="unlockAll" hidden>Lås alle op</button></p>
        <label class="switch"><input type="checkbox" id="onlyUntradeable"><span></span>Kun utradeables</label>
        <label class="switch"><input type="checkbox" id="preferStorage" checked><span></span>Brug SBC-opbevaring først</label>
        <label class="switch"><input type="checkbox" id="ignorePositions"><span></span>Ignorér positioner</label>
        <label class="switch" id="autoMinWrap" hidden><input type="checkbox" id="autoMinimize"><span></span>Minimér efter kopiering af navn</label>
      </div>
      <div class="card">
        <h2>Data</h2>
        <p class="muted small" id="dataInfo"></p>
        <div class="row">
          <button class="btn ghost" id="clearClub">Ryd klubdata</button>
          <button class="btn ghost" id="exportDebug">Eksportér fejlfindingsdata</button>
        </div>
      </div>
    </section>
  </main>

  <footer class="dock" id="dock">
    <div class="dock-row">
      <button class="btn ghost dock-min" id="minimize" hidden aria-label="Minimér"><span class="chev"></span><small>Minimér</small></button>
      <button class="btn next" id="nextBtn" hidden><small>Kopiér næste</small><b id="nextName"></b></button>
      <button class="btn primary big" id="solve"><span class="spinner" hidden></span><span class="lbl">Løs SBC</span></button>
    </div>
  </footer>

  <div class="toast" id="toast" hidden></div>

  <script type="module" src="panel.js"><\/script>
</body>
</html>
`;var $t=`:root {
  --bg: #0d0f14;
  --bg2: #141821;
  --card: #181d28;
  --card2: #1f2533;
  --line: #2a3142;
  --fg: #eef1f7;
  --muted: #8b93a7;
  --accent: #19e6a0;
  --accent-ink: #04241a;
  --accent-soft: rgba(25, 230, 160, .12);
  --ok: #19e6a0;
  --bad: #ff5d6c;
  --warn: #ffc24b;
  --gold1: #f7e08a; --gold2: #c9a227; --gold-ink: #2b2006;
  --silver1: #e9edf2; --silver2: #9aa4b1; --silver-ink: #1c222b;
  --bronze1: #e7b38a; --bronze2: #9b5f36; --bronze-ink: #2a1609;
  --special1: #b48cff; --special2: #5b2fd6; --special-ink: #fff;
  --pitch1: #12442f; --pitch2: #0f3a28;
  --radius: 14px;
  color-scheme: dark;
}
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    --bg: #eef1f6; --bg2: #e4e8f0; --card: #ffffff; --card2: #f4f6fa; --line: #dde2eb;
    --fg: #121722; --muted: #636b7e; --accent: #0aa877; --accent-ink: #fff; --accent-soft: rgba(10,168,119,.1);
    --ok: #0a9a6d; --bad: #d93848; --warn: #b07a00;
    --pitch1: #2f8a5c; --pitch2: #2a7d53;
    color-scheme: light;
  }
}
:root[data-theme="dark"] { color-scheme: dark; }

* { box-sizing: border-box; }
[hidden] { display: none !important; }
html, body { margin: 0; }
body {
  background: var(--bg);
  color: var(--fg);
  font: 13px/1.45 "Segoe UI", system-ui, -apple-system, sans-serif;
  padding-bottom: 84px;
  min-width: 300px;
}
button { font: inherit; color: inherit; cursor: pointer; }
input, select {
  font: inherit; color: var(--fg); background: var(--bg2);
  border: 1px solid var(--line); border-radius: 10px; padding: 8px 10px; width: 100%;
  outline: none; transition: border-color .15s;
}
input:focus, select:focus { border-color: var(--accent); }
h2 { font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); margin: 0 0 10px; }
h3 { margin: 0 0 8px; font-size: 15px; }
.muted { color: var(--muted); }
.small { font-size: 12px; }
.center { text-align: center; }

/* Header */
.top {
  display: flex; flex-direction: column; gap: 10px;
  padding: 14px 14px 10px;
}
.brand { display: flex; align-items: center; gap: 10px; }
.logo {
  width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center;
  background: linear-gradient(135deg, var(--accent), #0b8cff); color: var(--accent-ink);
  font-weight: 900; font-size: 18px;
}
.title { font-weight: 800; font-size: 16px; letter-spacing: -.01em; }
.title .ver { font-size: 10px; font-weight: 700; color: var(--muted); margin-left: 4px; letter-spacing: 0; }
.sub { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 6px; }
.dot { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); }
.sub.live .dot { background: var(--ok); box-shadow: 0 0 0 3px var(--accent-soft); }
.stats { display: flex; gap: 6px; flex-wrap: wrap; }
.stat {
  background: var(--card); border: 1px solid var(--line); border-radius: 999px;
  padding: 4px 10px; font-size: 11px; color: var(--muted);
}
.stat b { color: var(--fg); font-weight: 700; margin-right: 3px; }

/* Tabs */
.tabs {
  display: flex; gap: 4px; margin: 0 14px 12px; padding: 4px;
  background: var(--card); border: 1px solid var(--line); border-radius: 12px;
}
.tab {
  flex: 1; border: 0; background: transparent; padding: 7px 0; border-radius: 9px;
  color: var(--muted); font-weight: 600;
}
.tab.active { background: var(--card2); color: var(--fg); box-shadow: 0 1px 0 rgba(255,255,255,.04) inset, 0 2px 8px rgba(0,0,0,.25); }

main { padding: 0 14px; }
.view { display: none; }
.view.active { display: block; animation: fade .18s ease; }
@keyframes fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }

.card {
  background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
  padding: 12px; margin-bottom: 12px;
}
.card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.card-head h2 { margin: 0; }
.card-head.slim { margin: 14px 0 8px; }

/* Segmented control */
.seg { display: inline-flex; background: var(--bg2); border: 1px solid var(--line); border-radius: 9px; padding: 2px; }
.seg button { border: 0; background: transparent; padding: 4px 10px; border-radius: 7px; font-size: 12px; color: var(--muted); font-weight: 600; }
.seg button.on { background: var(--card2); color: var(--fg); }

/* SBC picker */
#sbcPicker { position: relative; }
.picker {
  width: 100%; display: flex; justify-content: space-between; align-items: center; text-align: left;
  background: var(--bg2); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px;
}
.picker:hover { border-color: var(--accent); }
.picker .name { font-weight: 700; }
.picker .set { display: block; font-size: 11px; color: var(--muted); }
.chev { color: var(--muted); }
.dropdown {
  position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 30;
  background: var(--card2); border: 1px solid var(--line); border-radius: 12px;
  box-shadow: 0 18px 40px rgba(0,0,0,.45); padding: 8px;
}
.list { max-height: 320px; overflow: auto; margin-top: 6px; }
.group-title { font-size: 10px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); padding: 8px 8px 4px; }
.item {
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
  border: 0; background: transparent; text-align: left; padding: 8px; border-radius: 8px;
}
.item:hover, .item.sel { background: var(--accent-soft); }
.item .badge { font-size: 10px; padding: 2px 7px; border-radius: 999px; background: var(--bg2); color: var(--muted); white-space: nowrap; }
.item .badge.done { background: var(--accent-soft); color: var(--ok); }
.list .none { padding: 14px; color: var(--muted); text-align: center; }

.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 12px; color: var(--muted); margin-bottom: 12px; }
.field b { color: var(--fg); }
input[type=range] { padding: 0; accent-color: var(--accent); background: transparent; border: 0; }

/* Requirement chips */
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.chip {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--bg2); border: 1px solid var(--line); border-radius: 999px;
  padding: 5px 10px; font-size: 12px;
}
.chip i { font-style: normal; font-weight: 800; }
.chip.ok { border-color: color-mix(in srgb, var(--ok) 45%, transparent); }
.chip.ok i { color: var(--ok); }
.chip.bad { border-color: color-mix(in srgb, var(--bad) 55%, transparent); }
.chip.bad i { color: var(--bad); }
.chip.warn { border-color: color-mix(in srgb, var(--warn) 55%, transparent); }
.chip.warn i { color: var(--warn); }
.chip .act { color: var(--muted); font-size: 11px; }

/* Køb */
.buyrow { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; padding-top: 4px; }
.switch.inline { border-top: 0; padding: 4px 0; }
.maxbuys { display: flex; flex-direction: row; align-items: center; gap: 6px; font-size: 12px; color: var(--muted); }
.maxbuys select { width: 58px; padding: 4px 6px; }
.shop { margin-top: 12px; border-color: color-mix(in srgb, var(--warn) 45%, var(--line)); }
.badge-buy { font-size: 11px; font-weight: 800; color: var(--warn); }
.shoprow { display: grid; grid-template-columns: 40px 1fr auto; gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid var(--line); }
.shoprow:first-child { border-top: 0; }
.shoprow .pp { font-weight: 900; font-size: 12px; text-align: center; padding: 6px 0; border-radius: 8px; border: 1.5px dashed var(--warn); color: var(--warn); }
.shoprow b { display: block; }
.shoprow .sub2 { font-size: 11px; color: var(--muted); }
.shoprow .rt { font-weight: 900; font-size: 15px; }

.pcard.buy {
  background: color-mix(in srgb, var(--card) 70%, transparent);
  border: 2px dashed var(--warn); color: var(--fg); box-shadow: none;
}
.pcard.buy .ovr { color: var(--warn); }
.pcard.buy:hover::after { content: none; }
.pcard.buy:hover { transform: translate(-50%, -50%); cursor: default; }
.pcard .tag.buy { color: var(--warn); }
.prow .ov.buyov { border: 2px dashed var(--warn); color: var(--warn); font-size: 12px; }

/* Scoreboard */
.scoreboard {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 12px;
}
.score { text-align: center; }
.score span { display: block; font-size: 24px; font-weight: 900; letter-spacing: -.02em; }
.score small { font-size: 10px; color: var(--muted); text-transform: uppercase; letter-spacing: .08em; font-weight: 700; }
.verdict { grid-column: 1 / -1; text-align: center; font-weight: 700; font-size: 12px; padding: 6px; border-radius: 9px; }
.verdict.ok { background: var(--accent-soft); color: var(--ok); }
.verdict.bad { background: color-mix(in srgb, var(--bad) 14%, transparent); color: var(--bad); }

/* Pitch */
.pitch {
  position: relative; aspect-ratio: 3 / 4.4; border-radius: var(--radius); overflow: hidden;
  background:
    repeating-linear-gradient(180deg, var(--pitch1) 0 10%, var(--pitch2) 10% 20%);
  border: 1px solid var(--line);
}
.pitch::before, .pitch::after { content: ""; position: absolute; border: 2px solid rgba(255,255,255,.16); pointer-events: none; }
.pitch::before { left: 26%; right: 26%; bottom: -2px; height: 15%; border-bottom: 0; }
.pitch::after { left: -2px; right: -2px; top: -2px; height: 0; border-width: 2px 0 0; }
.pitch .halfway { position: absolute; left: 0; right: 0; top: 0; height: 0; }
.pitch .circle { position: absolute; left: 50%; top: 0; width: 28%; aspect-ratio: 1; transform: translate(-50%, -50%); border: 2px solid rgba(255,255,255,.16); border-radius: 50%; }

.pcard {
  position: absolute; transform: translate(-50%, -50%);
  width: 17%; min-width: 52px; height: 14%;
  border: 0; border-radius: 10px 10px 14px 14px;
  display: flex; flex-direction: column; align-items: center; justify-content: space-evenly;
  padding: 3px 4px; overflow: visible; line-height: 1.1;
  box-shadow: 0 6px 14px rgba(0,0,0,.4);
  transition: transform .15s, box-shadow .15s;
}
@media (hover: hover) {
  .pcard:hover { transform: translate(-50%, -50%) scale(1.06); z-index: 5; }
  .pcard:hover::after {
    content: "Kopiér navn"; position: absolute; inset: 0; border-radius: inherit;
    background: rgba(10, 12, 18, .72); color: #fff; font-weight: 800; font-size: 11px;
    display: grid; place-items: center;
  }
}
.pcard:active { transform: translate(-50%, -50%) scale(.95); }
.pcard .ovr { font-weight: 900; font-size: clamp(13px, 4.2vw, 20px); line-height: 1; }
.pcard .pos { font-size: 9px; font-weight: 800; opacity: .8; letter-spacing: .04em; }
.pcard .nm { font-size: 10px; font-weight: 700; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pcard .chem { display: flex; gap: 2px; }
.pcard .chem s { width: 6px; height: 6px; transform: rotate(45deg); background: rgba(0,0,0,.25); border-radius: 1px; }
.pcard .chem s.on { background: currentColor; }
.pcard .tags { position: absolute; top: -6px; right: -6px; display: flex; gap: 2px; }
.pcard .tag { font-size: 8px; font-weight: 900; padding: 1px 4px; border-radius: 5px; background: var(--card2); color: var(--fg); border: 1px solid var(--line); }
.pcard .tag.ut { color: var(--ok); }
.pcard .tag.st { color: var(--warn); }

.lv-gold { background: linear-gradient(160deg, var(--gold1), var(--gold2)); color: var(--gold-ink); }
.lv-silver { background: linear-gradient(160deg, var(--silver1), var(--silver2)); color: var(--silver-ink); }
.lv-bronze { background: linear-gradient(160deg, var(--bronze1), var(--bronze2)); color: var(--bronze-ink); }
.lv-special { background: linear-gradient(160deg, var(--special1), var(--special2)); color: var(--special-ink); }

.bench { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
.bench .pcard { position: relative; transform: none; width: 64px; height: 80px; }
.bench .pcard:hover { transform: scale(1.05); }
.bench-title { width: 100%; font-size: 11px; color: var(--warn); }

/* List view & club grid */
.plist, .clubgrid { display: flex; flex-direction: column; gap: 6px; }
.prow {
  display: grid; grid-template-columns: 38px 1fr auto auto; align-items: center; gap: 10px;
  background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 7px 10px; text-align: left; width: 100%;
}
button.prow:hover { border-color: var(--bad); }
.prow .ov { width: 38px; height: 38px; border-radius: 9px; display: grid; place-items: center; font-weight: 900; font-size: 15px; }
.prow .meta { min-width: 0; }
.prow .meta b { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.prow .meta span { font-size: 11px; color: var(--muted); }
.prow .pp { font-size: 11px; font-weight: 800; color: var(--muted); }
.prow .chemtxt { font-size: 11px; font-weight: 800; color: var(--ok); }
.flag { font-size: 9px; font-weight: 800; padding: 1px 5px; border-radius: 5px; margin-left: 4px; background: var(--bg2); }
.flag.ut { color: var(--ok); } .flag.st { color: var(--warn); }

.levels { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
.lvl { border-radius: 10px; padding: 8px; text-align: center; }
.lvl b { display: block; font-size: 17px; font-weight: 900; }
.lvl small { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; opacity: .8; }
.toolbar { display: grid; grid-template-columns: 1fr 110px; gap: 6px; }
.toggles { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.pill-check { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; background: var(--bg2); border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px; cursor: pointer; }
.pill-check input { width: auto; accent-color: var(--accent); margin: 0; }

/* Switches */
.switch { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-top: 1px solid var(--line); cursor: pointer; }
.switch input { display: none; }
.switch span { width: 34px; height: 20px; border-radius: 999px; background: var(--line); position: relative; flex: none; transition: background .15s; }
.switch span::after { content: ""; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; transition: transform .15s; }
.switch input:checked + span { background: var(--accent); }
.switch input:checked + span::after { transform: translateX(14px); }

/* Buttons */
.btn { border: 0; border-radius: 11px; padding: 9px 14px; font-weight: 700; }
.btn.primary { background: var(--accent); color: var(--accent-ink); box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 35%, transparent); }
.btn.primary:disabled { opacity: .6; cursor: progress; }
.btn.ghost { background: var(--bg2); border: 1px solid var(--line); }
.btn.big { width: 100%; padding: 13px; font-size: 15px; display: flex; justify-content: center; align-items: center; gap: 8px; }
.row { display: flex; gap: 8px; flex-wrap: wrap; }
.link { background: none; border: 0; color: var(--accent); padding: 0; font-weight: 700; }
.hint { font-size: 11px; color: var(--muted); margin: 10px 2px; }

.dock {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 25; padding: 12px 14px 14px;
  background: linear-gradient(0deg, var(--bg) 65%, transparent);
}
.formrow { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 10px 0 2px; font-size: 12px; font-weight: 700; color: var(--muted); }
.formrow select { flex: 0 1 auto; min-width: 0; max-width: 70%; }
.formwarn { font-size: 11px; color: var(--warn); margin: 4px 0 0; }
.dock-row { display: flex; gap: 8px; align-items: stretch; }
.dock-row .btn.big { flex: 1 1 0; min-width: 0; }
.dock-min {
  flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
  padding: 6px 10px; color: var(--fg);
}
.dock-min small { font-size: 10px; font-weight: 700; color: var(--muted); }
.dock-min .chev { width: 10px; height: 10px; border-right: 2.5px solid currentColor; border-bottom: 2.5px solid currentColor; transform: rotate(45deg) translate(-2px, -2px); }
.btn.next {
  flex: 1.3 1 0; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 1px;
  background: var(--card2); border: 1px solid var(--accent); color: var(--fg); text-align: left; padding: 7px 12px;
}
.btn.next small { font-size: 10px; font-weight: 700; color: var(--accent); }
.btn.next b { font-size: 14px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Fundet-status */
.findbar { margin: 4px 2px 10px; }
.findtxt { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; margin-bottom: 5px; }
.findtrack { height: 6px; border-radius: 99px; background: var(--bg2); overflow: hidden; }
.findtrack i { display: block; height: 100%; width: 0; background: var(--accent); transition: width .2s; }
.pcard.found { opacity: .42; }
.pcard.found::before {
  content: "✓"; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 2;
  width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: var(--accent-ink);
  display: grid; place-items: center; font-weight: 900; font-size: 15px;
}
/* Objectives */
.objbuild { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
.objbuild .btn { width: 100%; }
#objDone { margin-top: 10px; display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
#objDone .ok { color: var(--accent); }
#objDone .no { color: var(--muted); }
#objDone .ok::before { content: "✓ "; font-weight: 800; }
#objDone .no::before { content: "✕ "; }
.pcard.offpos .pos { color: var(--warn); }
.objcard { background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 12px; margin-bottom: 10px; }
.objcard .og { font-size: 10px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); }
.objcard .od { font-size: 13px; font-weight: 600; margin: 4px 0 8px; line-height: 1.35; }
.objcard .oprog { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--muted); margin-bottom: 8px; }
.objcard .oprog .findtrack { flex: 1; }
.objreq { margin-top: 8px; }
.objreq .rh { font-size: 11px; font-weight: 800; color: var(--accent); margin-bottom: 5px; }
.objreq .rh.miss { color: var(--warn); }
.objreq .prow { margin-bottom: 5px; grid-template-columns: 38px 1fr auto; cursor: pointer; }
.objreq .prow:hover { border-color: var(--accent); }
.meta-badge { font-size: 11px; font-weight: 800; color: var(--accent); white-space: nowrap; }
.objcat-title { font-size: 11px; font-weight: 800; color: var(--muted); text-transform: uppercase; letter-spacing: .06em; margin: 14px 2px 6px; }
.btn.submitted { width: 100%; margin-top: 8px; font-size: 12px; }
.lockinfo { margin: 8px 2px 0; }
.prow .act-btn.lock.on { background: var(--warn); color: #111; border-color: var(--warn); }
.prow.locked .meta b::after { content: " 🔒"; }
.prow.club { grid-template-columns: 38px 1fr auto; }
.flag.evo { color: #b48cff; }
.pcard .tag.evo { color: #b48cff; }
.prow.pick:hover { border-color: var(--accent); }
.prow.pick { grid-template-columns: 38px 1fr auto auto auto auto; gap: 6px; cursor: pointer; }
.prow.found { opacity: .5; }
.prow.found .meta b { text-decoration: line-through; }
.prow .act-btn {
  width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--line); background: var(--bg2); color: var(--muted);
  font-weight: 900; font-size: 13px; display: grid; place-items: center; padding: 0;
}
.prow .act-btn.chk.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
.prow .act-btn.x:hover { color: var(--bad); border-color: var(--bad); }
.prow .copyhint { font-size: 10px; color: var(--accent); font-weight: 700; }
.spinner { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* Empty / onboarding */
.empty { background: var(--card); border: 1px dashed var(--line); border-radius: var(--radius); padding: 14px; margin-bottom: 12px; }
.steps { margin: 0; padding-left: 20px; display: grid; gap: 6px; color: var(--muted); }
.steps b { color: var(--fg); }

.toast {
  position: fixed; left: 50%; bottom: 84px; transform: translateX(-50%); z-index: 40;
  background: var(--card2); border: 1px solid var(--line); color: var(--fg);
  padding: 8px 14px; border-radius: 999px; font-size: 12px; font-weight: 600;
  box-shadow: 0 10px 30px rgba(0,0,0,.4);
}
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}et(ot);let o,n,u=!1,t=!1;function y(){return`${$t.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
:host { all: initial; }
.app {
  position: fixed; inset: 0; z-index: 2147483000; overflow-y: auto; -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain; min-width: 0;
  padding-top: env(safe-area-inset-top); padding-bottom: 0;
  transition: transform .22s ease; transform: translateY(0);
}
.app.closed { transform: translateY(105%); pointer-events: none; }
.app .dock { position: sticky; bottom: 0; padding-bottom: calc(14px + env(safe-area-inset-bottom)); margin-top: 12px; }
.app .top { padding-right: 56px; }
.close {
  position: absolute; top: calc(10px + env(safe-area-inset-top)); right: 10px; z-index: 30;
  width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--line);
  background: var(--card2); color: var(--fg); font-size: 18px; line-height: 1;
}
/* iOS zoomer ind på felter med under 16px tekst */
input, select { font-size: 16px; }
.fab {
  position: fixed; right: 10px; bottom: calc(88px + env(safe-area-inset-bottom)); z-index: 2147483001;
  width: 52px; height: 52px; border-radius: 50%; border: 0;
  background: var(--accent); color: var(--accent-ink); font: 800 13px/1 system-ui, -apple-system, sans-serif;
  box-shadow: 0 8px 24px rgba(0,0,0,.45); touch-action: none;
}
.fab.hide { display: none; }
.app .dock { z-index: 30; }
.app .toast { bottom: calc(90px + env(safe-area-inset-bottom)); }
.app .dock { padding-top: 18px; }
`}function g(){let d=new DOMParser().parseFromString(Ct,"text/html");return d.querySelectorAll("script").forEach(v=>v.remove()),d.body.innerHTML}async function s(){u||(u=!0,o=document.createElement("div"),o.id="fc27-sbc-host",n=o.attachShadow({mode:"open"}),n.innerHTML=`<style>${y()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${g()}</div>`,document.documentElement.appendChild(o),n.getElementById("fc27Fab").onclick=()=>r(!0),n.getElementById("fc27Close").onclick=()=>r(!1),f(n.getElementById("fc27Fab")),await Mt(n,at,{touch:!0,version:tt,onMinimize:()=>r(!1),onProgress:d=>{let v=n.getElementById("fc27Fab");v.textContent=d&&d.found<d.total?`${d.found}/${d.total}`:"SBC",v.classList.toggle("done",!!d&&d.found>=d.total)}}))}function f(d){let v=0,C=0,j=!1;try{let B=Number(localStorage.getItem("fc27sbc:fabBottom"));B>0&&(d.style.bottom=`${B}px`)}catch{}d.addEventListener("pointerdown",B=>{v=B.clientY,C=parseFloat(getComputedStyle(d).bottom),j=!1,d.setPointerCapture(B.pointerId)}),d.addEventListener("pointermove",B=>{if(!d.hasPointerCapture(B.pointerId))return;let _=v-B.clientY;Math.abs(_)>6&&(j=!0),j&&(d.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,C+_))}px`)}),d.addEventListener("pointerup",()=>{if(j){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(d.style.bottom)))}catch{}d.addEventListener("click",B=>B.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function r(d){await s(),t=d,n.getElementById("fc27App").classList.toggle("closed",!t),n.getElementById("fc27Fab").classList.toggle("hide",t)}window.__fc27sbc={open:()=>r(!0),close:()=>r(!1),toggle:()=>r(!t)};let b=()=>window.__fc27sbcOpen?r(!0):s();document.body?b():document.addEventListener("DOMContentLoaded",b,{once:!0})})();})();
