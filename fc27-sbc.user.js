// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.5.0
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function Ge(n){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let a=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile|scmp|objective|gallery|collection|milestone|season|campaign|album)|players\.json/i,g=(i,p)=>{try{window.postMessage({__fc27sbc:!0,url:String(i),body:p},window.location.origin)}catch{}},t={club:new Set,league:new Set,nation:new Set},M={club:new Set,league:new Set,nation:new Set},b=[2027,2026,2025],s={club:i=>b.flatMap(p=>[`global.teamFull.${p}.team${i}`,`global.teamabbr15.${p}.team${i}`]).concat([`global.teamFull.team${i}`,`global.teamabbr15.team${i}`]),league:i=>b.flatMap(p=>[`global.leagueFull.${p}.league${i}`,`global.leagueabbr15.${p}.league${i}`]).concat([`global.leagueFull.league${i}`]),nation:i=>[`search.nationName.nation${i}`,`global.nationFull.nation${i}`,`global.nationName.nation${i}`]},u={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},f=null;function m(){if(f)return f;let i=window.services&&window.services.Localization;if(!i)return null;let p=new Set,r=(c,x)=>{if(!c||typeof c!="object"||p.has(c)||x>3)return null;p.add(c);let A;try{A=Object.keys(c)}catch{return null}if(A.length>2e3&&A.slice(0,50).filter(j=>j.includes(".")&&typeof c[j]=="string").length>25)return c;for(let j of A.slice(0,200)){let T;try{T=c[j]}catch{continue}let N=r(T,x+1);if(N)return N}return null};return f=r(i,0),f}function h(i){let p=window.services&&window.services.Localization;try{let r=m();if(r&&typeof r[i]=="string")return r[i];if(p&&typeof p.localize=="function"){let c=p.localize(i);if(typeof c=="string"&&c&&c!==i&&!c.includes(i))return c}}catch{}return null}let y=null;function L(){let i={club:{},league:{},nation:{}},p=0,r=m();for(let c of Object.keys(t))for(let x of t[c]){if(M[c].has(x))continue;let A=null;for(let j of s[c](x))if(A=h(j),A)break;if(!A&&r){let j=new RegExp(`\\D${x}$`),T=Object.keys(r).find(N=>u[c].test(N)&&j.test(N));T&&(A=r[T])}A&&(i[c][x]=A,M[c].add(x),p++)}if(p&&window.postMessage({__fc27sbc:!0,labels:i},window.location.origin),r&&!L.aliasesSent){L.aliasesSent=!0;let c={club:{},league:{},nation:{}};for(let x of Object.keys(r)){let A=(x.match(/\D(\d+)$/)||[])[1];if(!(!A||typeof r[x]!="string"))for(let j of Object.keys(u)){if(!u[j].test(x))continue;let T=r[x].trim();if(!T||T.length>60)continue;let N=c[j][A]||(c[j][A]=[]);N.includes(T)||N.push(T)}}window.postMessage({__fc27sbc:!0,aliases:c},window.location.origin)}if(r&&!L.sampled){L.sampled=!0;let c=Object.keys(r).filter(x=>/team|league|nation/i.test(x)).slice(0,60);window.postMessage({__fc27sbc:!0,locSample:c.map(x=>[x,r[x]])},window.location.origin)}}function E(i,p){p==null||p===0||M[i].has(p)||(t[i].add(p),clearTimeout(y),y=setTimeout(L,500))}function I(i){try{let p=[].concat(i.itemData||[]).concat((i.squad&&i.squad.players||[]).map(r=>r.itemData).filter(Boolean));for(let r of p)E("club",r.teamid),E("league",r.leagueId),E("nation",r.nation);for(let r of i.challenges||[])for(let c of r.elgReq||[])c.type==="CLUB_ID"&&E("club",c.eligibilityValue),c.type==="LEAGUE_ID"&&E("league",c.eligibilityValue),c.type==="NATION_ID"&&E("nation",c.eligibilityValue)}catch{}}window.addEventListener("message",i=>{if(!(i.source!==window||!i.data||!i.data.__fc27sbcWant))for(let p of Object.keys(t))for(let r of i.data.__fc27sbcWant[p]||[])E(p,r)});let D=g,Q=(i,p)=>{I(p),D(i,p)},Z=/\/ut\/game\/[^/?]+\/(sbs\/challenge|item)/i,K=(i,p,r,c)=>{try{let x=null;if(typeof c=="string"&&c.length<2e4)try{x=JSON.parse(c)}catch{}window.postMessage({__fc27sbc:!0,action:{method:String(i||"GET").toUpperCase(),url:String(p),status:r,body:x}},window.location.origin)}catch{}},w=new Set,k=i=>{let p=String(i).replace(/\?.*$/,"");w.has(p)||(w.add(p),window.postMessage({__fc27sbc:!0,seenUrl:p},window.location.origin))},R=window.fetch;window.fetch=async function(...i){let p=await R.apply(this,i);try{let r=i[0],c=typeof r=="string"?r:r&&r.url||String(r),x=i[1]&&i[1].method||r&&typeof r=="object"&&r.method||"GET";a.test(c)&&p.clone().json().then(A=>Q(c,A)).catch(()=>{}),/\/ut\/game\//.test(c)&&k(c),String(x).toUpperCase()!=="GET"&&Z.test(c)&&K(x,c,p.status,i[1]&&i[1].body)}catch{}return p};let o=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(i,p,...r){return this.__fc27Url=p,this.__fc27Method=i,o.call(this,i,p,...r)};let d=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...i){return this.addEventListener("load",()=>{try{let p=String(this.__fc27Url||""),r=String(this.__fc27Method||"GET").toUpperCase();if(r!=="GET"&&Z.test(p)&&K(r,p,this.status,i[0]),/\/ut\/game\//.test(p)&&k(p),!a.test(p))return;let c=null;this.responseType==="json"?c=this.response:(this.responseType===""||this.responseType==="text")&&(c=JSON.parse(this.responseText)),c&&Q(p,c)}catch{}}),d.apply(this,i)}})(),(()=>{let a={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},sbcSquads:{},lastSubmit:null,objectives:null,aliases:{club:{},league:{},nation:{}},unknownUrls:[]},g=!1,t=new Set,M=null,b=[];n.storage.local.get(["club","sets","challenges","names","samples","labels","sbcSquads","aliases"]).then(o=>{o.aliases&&(a.aliases={club:{},league:{},nation:{},...o.aliases}),Object.assign(a,{club:o.club||{},sets:o.sets||{},challenges:o.challenges||{},names:o.names||{},samples:o.samples||{},labels:{club:{},league:{},nation:{},...o.labels||{}},sbcSquads:o.sbcSquads||{}});for(let[d,i]of Object.entries(a.club))(!i||!i.id||i.id==="0"||!(i.rating>0))&&(delete a.club[d],t.add("club"));g=!0,b.splice(0).forEach(k),u()}),n.storage.onChanged.addListener((o,d)=>{if(d==="local")for(let i of["club","sets","challenges","names"])o[i]&&!t.has(i)&&(a[i]=o[i].newValue||{})});function s(o){t.add(o),u()}function u(){!g||t.size===0||(clearTimeout(M),M=setTimeout(()=>{let o={};for(let d of t)o[d]=a[d];t=new Set,o.lastUpdate=Date.now(),n.storage.local.set(o)},400))}function f(o,d,i){let p=(r,c=0)=>{if(Array.isArray(r))return r.slice(0,2).map(x=>p(x,c+1));if(r&&typeof r=="object"&&c<5){let x={};for(let[A,j]of Object.entries(r))x[A]=p(j,c+1);return x}return r};a.samples[o]={url:d.replace(/\?.*$/,""),at:Date.now(),body:p(i)},s("samples")}let m=/evol|upgrade|academy|evo(?![a-z])/i;function h(o){if(Array.isArray(o.academyAttributes))return o.academyAttributes.some(d=>Number(d&&d.totalBonus)>0);for(let[d,i]of Object.entries(o))if(d!=="tradableBeforeAcademy"&&!(!m.test(d)||/(able|eligible|eligibility|slots?|count)$/i.test(d))&&!(i==null||i===!1||i===0||i==="")&&!(Array.isArray(i)&&!i.length)&&!(typeof i=="object"&&!Array.isArray(i)&&!Object.keys(i).length))return!0;return!1}let y=new Set;function L(o){let d=!1;for(let i of Object.keys(o))y.has(i)||(y.add(i),d=!0);m.test(Object.keys(o).join(" "))&&h(o)&&!a.samples.evoItem&&(a.samples.evoItem={at:Date.now(),body:o},d=!0),d&&(a.samples.itemKeys=[...y],s("samples"))}function E(o,d){let i=o.replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,""),p=(o.match(/\?(.*)$/)||[])[1]||"",r;try{r=JSON.stringify(d)}catch{return}let c=a.samples.raw||{},x=`${i}?${p.replace(/(^|&)(_|nocache|timestamp)=[^&]*/g,"")}`.slice(0,200);c[x]={at:Date.now(),size:r.length,body:r.length<=25e4?d:JSON.parse(JSON.stringify(d,(j,T)=>Array.isArray(T)&&T.length>40?T.slice(0,40):T))};let A=Object.keys(c).sort((j,T)=>c[T].at-c[j].at);for(let j of A.slice(25))delete c[j];a.samples.raw=c,s("samples")}function I(o){if(!o||typeof o!="object")return null;let d=o.itemType||o.type;if(d&&d!=="player"||!o.id||!(Number(o.rating)>0)||o.itemState==="invalid"||!o.preferredPosition&&!Array.isArray(o.possiblePositions))return null;let i=o.preferredPosition||o.position||null;return L(o),{evo:h(o),id:String(o.id),assetId:o.assetId??null,resourceId:o.resourceId??o.definitionId??null,rating:Number(o.rating),nation:o.nation??o.nationId??null,league:o.leagueId??o.league??null,club:o.teamid??o.teamId??o.clubId??null,rarity:o.rareflag??o.rarityId??0,position:i,positions:Array.isArray(o.possiblePositions)&&o.possiblePositions.length?o.possiblePositions:i?[i]:[],untradeable:!!o.untradeable,stats:Array.isArray(o.attributeArray)?o.attributeArray.slice(0,6):null,skill:o.skillmoves??null,wf:o.weakfootabilitytypecode??null,pp:Array.isArray(o.plusPlusRoles)?o.plusPlusRoles.length:0,owners:o.owners??null,loan:!!o.loans||Number(o.loans)>0,inStorage:!1}}function D(o,d={}){let i=0;for(let p of o||[]){let r=I(p);!r||r.loan||(a.club[r.id]={...a.club[r.id],...r,...d,seen:Date.now()},i++)}i&&s("club")}function Q(o,d){if(!d||typeof d!="object")return;if(/players\.json/i.test(o)){for(let p of[d.Players,d.LegendsPlayers])for(let r of p||[])r&&r.id!=null&&(a.names[r.id]=r.c||[r.f,r.l].filter(Boolean).join(" "));s("names");return}if(/\/ut\/game\/[^/?]+\/(scmp|objective|gallery|collection|milestone|season|campaign|album)/i.test(o)){E(o,d),/\/scmp\/objective\/categories\/all/.test(o)&&Array.isArray(d)&&(a.objectives={at:Date.now(),categories:d.map(p=>({categoryId:p.categoryId,name:p.name,groupsList:(p.groupsList||[]).map(r=>({groupId:r.groupId,title:r.title,endTime:r.endTime,objectives:(r.objectives||[]).map(c=>({objectiveId:c.objectiveId,description:c.description,state:c.state,currentProgress:c.currentProgress,multiplier:c.multiplier}))}))}))},s("objectives"));return}if(/\/club(\b|\/|\?|$)/.test(o)&&Array.isArray(d.itemData)){D(d.itemData),f("club",o,d);return}if(/storagepile/i.test(o)&&Array.isArray(d.itemData)){D(d.itemData,{inStorage:!0}),f("storage",o,d);return}if(/\/sbs\/sets/.test(o)&&Array.isArray(d.categories)){for(let p of d.categories)for(let r of p.sets||[])a.sets[r.setId]={setId:r.setId,name:r.name,category:p.name,challengesCount:r.challengesCount};s("sets"),f("sets",o,d);return}let i=o.match(/\/sbs\/setId\/(\d+)\/challenges/);if(i&&Array.isArray(d.challenges)){for(let p of d.challenges)a.challenges[p.challengeId]={challengeId:p.challengeId,setId:Number(i[1]),name:p.name,formation:p.formation||a.challenges[p.challengeId]?.formation||null,status:p.status||null,elgReq:p.elgReq||[],elgOperation:p.elgOperation||"AND"};s("challenges"),f("challenges",o,d);return}if(/\/sbs\/challenge\/\d+\/squad/.test(o)&&d.squad&&Array.isArray(d.squad.players)){D(d.squad.players.map(c=>c.itemData).filter(Boolean));let p=o.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],r=a.challenges[p];r&&!r.formation&&d.squad.formation&&(r.formation=d.squad.formation,s("challenges")),Z(p,d.squad.players.map(c=>c.itemData&&c.itemData.id)),f("challengeSquad",o,d)}}function Z(o,d){let i=(d||[]).filter(p=>p&&String(p)!=="0").map(String);a.sbcSquads[o]=i,s("sbcSquads")}function K(o,d){let i=0;for(let p of o||[])a.club[String(p)]&&(delete a.club[String(p)],i++);return i&&s("club"),i}function w(o,d){let i=a.samples.actions||[];i.unshift({at:Date.now(),method:o.method,url:o.url.replace(/\?.*$/,""),status:o.status,note:d,bodyKeys:o.body&&typeof o.body=="object"?Object.keys(o.body):null}),a.samples.actions=i.slice(0,30),s("samples")}function k(o){if(!o||!o.url)return;let d=o.status>=200&&o.status<300,i=o.url.replace(/\?.*$/,""),p=o.body,r=i.match(/\/sbs\/challenge\/(\d+)\/squad$/);if(r){d&&p&&Array.isArray(p.players)&&Z(r[1],p.players.map(c=>c&&c.itemData&&c.itemData.id)),w(o,"squad");return}if(r=i.match(/\/sbs\/challenge\/(\d+)$/),r&&o.method==="PUT"){if(!d){w(o,"submit-fejl");return}let c=r[1],x=K(a.sbcSquads[c],"sbc");a.challenges[c]&&(a.challenges[c].status="COMPLETED",s("challenges")),delete a.sbcSquads[c],s("sbcSquads"),a.lastSubmit={challengeId:c,removed:x,at:Date.now()},s("lastSubmit"),w(o,`submit: ${x} fjernet`);return}if(!/\/item(\/|$)/.test(i)||!d){w(o,d?"ukendt":"fejl");return}if(o.method==="DELETE"){let c=[],x=i.match(/\/item\/(\d+)$/);x&&c.push(x[1]);let A=o.url.match(/[?&]itemIds=([\d,%C]+)/i);A&&c.push(...decodeURIComponent(A[1]).split(","));let j=K(c,"quicksell");w(o,`quicksell: ${j} fjernet`);return}if(o.method==="PUT"&&p&&Array.isArray(p.itemData)){let c=0;for(let x of p.itemData){if(!x||!x.id||!a.club[String(x.id)])continue;let A=String(x.pile||"").toLowerCase();if(A==="club"){a.club[String(x.id)].inStorage=!1,s("club");continue}if(A==="storage"){a.club[String(x.id)].inStorage=!0,s("club");continue}A&&(delete a.club[String(x.id)],c++,s("club"))}w(o,`flyt: ${c} fjernet`);return}w(o,"ukendt")}window.addEventListener("message",o=>{if(!(o.source!==window||!o.data||o.data.__fc27sbc!==!0))try{if(o.data.labels){for(let d of["club","league","nation"])Object.assign(a.labels[d],o.data.labels[d]||{});s("labels");return}if(o.data.locSample){a.samples.loc={at:Date.now(),body:o.data.locSample},s("samples");return}if(o.data.aliases){for(let d of["club","league","nation"])a.aliases[d]={...a.aliases[d]||{},...o.data.aliases[d]||{}};s("aliases");return}if(o.data.seenUrl){let d=String(o.data.seenUrl).replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,"").replace(/\/\d+(?=\/|$)/g,"/{id}"),i=a.samples.urls||[];i.includes(d)||(i.push(d),a.samples.urls=i.slice(-120),s("samples"));return}if(o.data.action){g?k(o.data.action):b.push(o.data.action);return}Q(o.data.url,o.data.body)}catch(d){console.warn("[FC27 SBC]",d)}});function R(){let o={club:new Set,league:new Set,nation:new Set};for(let i of Object.values(a.club))for(let p of["club","league","nation"])i[p]!=null&&!a.labels[p][i[p]]&&o[p].add(i[p]);for(let i of Object.values(a.challenges))for(let p of i.elgReq||[])p.type==="CLUB_ID"&&!a.labels.club[p.eligibilityValue]&&o.club.add(p.eligibilityValue);let d={};for(let i of Object.keys(o))d[i]=[...o[i]];window.postMessage({__fc27sbcWant:d},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(o=>setTimeout(()=>g&&R(),o))})()}var Ye="0.5.0";var Xe="fc27sbc:",Ie=new Set;function Rt(n){try{let a=localStorage.getItem(Xe+n);return a==null?void 0:JSON.parse(a)}catch{return}}var Be={async get(n){let a=Array.isArray(n)?n:[n],g={};for(let t of a){let M=Rt(t);M!==void 0&&(g[t]=M)}return g},async set(n){let a={};for(let[g,t]of Object.entries(n)){try{localStorage.setItem(Xe+g,JSON.stringify(t))}catch(M){console.warn("[FC27 SBC] kunne ikke gemme",g,M)}a[g]={newValue:t}}setTimeout(()=>Ie.forEach(g=>{try{g(a,"local")}catch(t){console.warn(t)}}),0)}},Je={storage:{local:Be,onChanged:{addListener:n=>Ie.add(n)}}},Qe={get:n=>Be.get(n),set:n=>Be.set(n),watch:n=>Ie.add((a,g)=>g==="local"&&n(a))};function Ze(n){if(!n.length)return 0;let a=n.reduce((M,b)=>M+b,0),g=a/11,t=0;for(let M of n)M>g&&(t+=M-g);return Math.floor(Math.round(a+t)/11)}function ue(n){return n>=75?3:n>=65?2:1}var Ot={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},Nt={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},_t={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},et={club:["Klub",Ot],league:["Liga",Nt],nation:["Nation",_t]},je={club:{},league:{},nation:{}};function tt(n){for(let a of Object.keys(je))je[a]={...n?.[a]||{}}}function we(n,a){return a==null?null:je[n]?.[a]||et[n]?.[1][a]||null}function X(n,a){return a==null?"":we(n,a)||`${et[n]?.[0]||""} #${a}`}var nt=n=>{let a=String(n||"").toUpperCase();return a==="LOWER"||a==="LESS"||a==="MAX"?"max":a==="EXACT"||a==="EQUAL"?"exact":"min"},at={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},zt={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},Pt={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},ot=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),qt={0:"min",1:"max",2:"exact"},Dt={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},it={1:"bronze",2:"sølv",3:"guld"},ae={min:"min.",max:"maks.",exact:"præcis"};function Re(n=[]){let a=new Map;for(let t of n){let M=t.eligibilitySlot??Symbol("slot");a.has(M)||a.set(M,[]),a.get(M).push(t)}let g=[];for(let t of a.values()){let M=t.find(y=>y.type==="SCOPE"),b=M?qt[Number(M.eligibilityValue)]||"min":null,s=t.find(y=>ot.has(y.type)),u=s?Number(s.eligibilityValue):t.find(y=>y.count!=null)?.count,f=b||(s?nt(s.scope):"min"),m=t.filter(y=>!ot.has(y.type)&&y.type!=="SCOPE");if(s&&!m.length)continue;let h=m.find(y=>at[y.type])?.type;if(h){let y=at[h],L=m.filter(I=>I.type===h).map(I=>Number(I.eligibilityValue)),E=u??1;g.push({kind:"count",filter:{field:y,values:L},op:f,n:E,desc:`${ae[f]} ${E} spiller(e) fra ${L.map(I=>y==="rarity"?`sjældenhed ${I}`:X(y,I)).join(" / ")}`});continue}for(let y of m){let L=Number(y.eligibilityValue),E=s?"exact":b||nt(y.scope);switch(y.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":g.push({kind:"rating",op:E,n:L,desc:`Holdrating ${ae[E]} ${L}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":g.push({kind:"chem",op:E,n:L,desc:`Holdkemi ${ae[E]} ${L}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":g.push({kind:"playerChem",n:L,desc:`Kemi pr. spiller min. ${L}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let I={level:L,op:E};u!=null?g.push({kind:"count",filter:I,op:f,n:u,desc:`${ae[f]} ${u} spiller(e) ${ae[E]} ${it[L]||L}`}):g.push({kind:"perPlayer",filter:I,desc:`Alle spillere ${ae[E]} ${it[L]||L}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let I=y.type==="PLAYER_MIN_OVR"?"min":y.type==="PLAYER_MAX_OVR"?"max":"exact",D={ovr:L,op:I};u!=null?g.push({kind:"count",filter:D,op:f,n:u,desc:`${ae[f]} ${u} spiller(e) med rating ${ae[I]} ${L}`}):g.push({kind:"perPlayer",filter:D,desc:`Alle spillere rating ${ae[I]} ${L}`});break}case"PLAYER_RARITY_GROUP":{let I=u??1;g.push({kind:"count",filter:{rare:!0},op:f,n:I,desc:`${ae[f]} ${I} sjældne spiller(e) (antaget, gruppe ${L})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let I=zt[y.type];g.push({kind:"same",field:I,op:E,n:L,desc:`${ae[E]} ${L} spillere fra samme ${Dt[I]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let I=Pt[y.type],D={nation:"nationer",league:"ligaer",club:"klubber"}[I];g.push({kind:"distinct",field:I,op:E,n:L,desc:`Antal forskellige ${D}: ${ae[E]} ${L}`});break}default:g.push({kind:"unknown",raw:y,desc:`Ikke understøttet krav: ${y.type} = ${y.eligibilityValue} (${y.scope||""}) — tjek selv`})}}}return g}var rt=(n,a,g)=>a==="max"?n<=g:a==="exact"?n===g:n>=g,fe=(n,a,g)=>a==="max"?Math.max(0,n-g):a==="exact"?Math.abs(n-g):Math.max(0,g-n);function re(n,a){return a.field?a.values.includes(Number(n[a.field])):a.level!=null?rt(ue(n.rating),a.op,a.level):a.ovr!=null?rt(n.rating,a.op,a.ovr):a.rare?Number(n.rarity)!==0:!0}function st(n,a,g){return n.map(t=>{let M=null,b=0;switch(t.kind){case"rating":M=g.rating,b=fe(M,t.op,t.n)*3;break;case"chem":M=g.chem.total,b=fe(M,t.op,t.n);break;case"playerChem":M=Math.min(...g.chem.per),b=g.chem.per.reduce((s,u)=>s+Math.max(0,t.n-u),0);break;case"count":M=a.filter(s=>re(s,t.filter)).length,b=fe(M,t.op,t.n);break;case"perPlayer":M=a.filter(s=>!re(s,t.filter)).length,b=M;break;case"same":{let s=new Map;for(let u of a)u[t.field]!=null&&s.set(u[t.field],(s.get(u[t.field])||0)+1);M=s.size?Math.max(...s.values()):0,b=fe(M,t.op,t.n);break}case"distinct":{let s=new Set(a.map(f=>f[t.field]).filter(f=>f!=null)).size,u=a.filter(f=>f[t.field]==null).length;M=t.op==="min"?s:s+u,b=fe(M,t.op,t.n);break}default:return{c:t,ok:null,actual:null,gap:0}}return{c:t,ok:b===0,actual:M,gap:b}})}var J=["GK","RB","CB","CB","LB"],de=["GK","CB","CB","CB"],ge=["GK","RWB","CB","CB","CB","LWB"],se={433:[...J,"CM","CM","CM","RW","ST","LW"],"433a":[...J,"CDM","CM","CM","RW","ST","LW"],"433b":[...J,"CDM","CDM","CM","RW","ST","LW"],"433c":[...J,"CM","CM","CAM","RW","ST","LW"],"433d":[...J,"CDM","CM","CM","RW","ST","LW"],4231:[...J,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...J,"CDM","CDM","RM","CAM","LM","ST"],442:[...J,"RM","CM","CM","LM","ST","ST"],"442a":[...J,"RM","CDM","CDM","LM","ST","ST"],4141:[...J,"CDM","RM","CM","CM","LM","ST"],41212:[...J,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...J,"CDM","CM","CM","CAM","ST","ST"],4222:[...J,"CDM","CDM","CAM","CAM","ST","ST"],424:[...J,"CM","CM","RW","ST","ST","LW"],4312:[...J,"CM","CM","CM","CAM","ST","ST"],4321:[...J,"CM","CM","CM","CAM","CAM","ST"],4411:[...J,"RM","CM","CM","LM","CAM","ST"],"4411a":[...J,"RM","CM","CM","LM","CAM","ST"],451:[...J,"RM","CM","CAM","CAM","LM","ST"],"451a":[...J,"RM","CM","CM","CM","LM","ST"],4132:[...J,"CDM","RM","CM","LM","ST","ST"],352:[...de,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...de,"RM","CM","CM","LM","RW","ST","LW"],3412:[...de,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...de,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...de,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...de,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...ge,"CM","CM","CM","ST","ST"],5212:[...ge,"CM","CM","CAM","ST","ST"],5221:[...ge,"CM","CM","RW","ST","LW"],523:[...ge,"CM","CM","RW","ST","LW"],541:[...ge,"RM","CM","CM","LM","ST"]},lt=2118;function Ne(n){let a=String(n||"").trim().toLowerCase();if(!a)return null;let g=a.match(/\((\d)\)/),t=a.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!t)return null;let M=g?"abcde"[Number(g[1])-2]||"":(a.match(/\d([a-e])$/)||[])[1]||"";return se[t+M]?t+M:se[t]?t:null}function be(n){if(!n)return"";let a=String(n).match(/^(\d+)([a-e]?)$/);if(!a)return String(n);let g=a[2]?` (${"abcde".indexOf(a[2])+2})`:"";return a[1].split("").join("-")+g}function ct(n){return se[Ne(n)]||se[433]}var Oe=(n,[a,g,t])=>n>=t?3:n>=g?2:n>=a?1:0;function Ut(n,a,g=!1){let t=new Array(a.length).fill(-1),M=(f,m)=>g||(f.positions||[]).includes(a[m]),b=(f,m)=>{for(let h=0;h<a.length;h++)if(!(m[h]||!M(n[f],h))&&(m[h]=!0,t[h]===-1||b(t[h],m)))return t[h]=f,!0;return!1},s=n.map((f,m)=>m).sort((f,m)=>(n[f].positions?.length||0)-(n[m].positions?.length||0));for(let f of s)b(f,new Array(a.length).fill(!1));let u=new Array(n.length).fill(-1);return t.forEach((f,m)=>{f!==-1&&(u[f]=m)}),u}function dt(n,a,g=!1){let t=Ut(n,a,g),M=new Map,b=new Map,s=new Map,u=(m,h,y=1)=>{h!=null&&m.set(h,(m.get(h)||0)+y)};n.forEach((m,h)=>{if(t[h]===-1)return;let y=m.league===lt;u(M,m.club),u(b,m.nation,y?2:1),y||u(s,m.league)});let f=n.map((m,h)=>{if(t[h]===-1)return 0;if(m.league===lt)return 3;let y=Oe(M.get(m.club)||0,[2,5,7])+Oe(b.get(m.nation)||0,[2,5,8])+Oe(s.get(m.league)||0,[3,5,8]);return Math.min(3,y)});return{total:f.reduce((m,h)=>m+h,0),per:f,slotOf:t}}var Ft={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},ke=["club","league","nation"];function Ht(n,a){let g=n.rating<75?.2+(n.rating-45)/100:Math.pow(1.35,n.rating-75);return Number(n.rarity)>1?g*=2.5:Number(n.rarity)===1&&(g*=1.15),n.untradeable||(g*=a.tradeablePenalty),n.inStorage&&a.preferStorage!==!1&&(g*=.4),g}var Wt=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],Vt=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function Kt(n){return(n<75?.3+(n-55)*.02:Math.pow(1.35,n-75))*2.2+2}var Gt=25,Yt=new Set([13,16,19,31,53]),Xt=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function Jt(n){if(n.generic)return 0;let a=1;return n.required&&(a+=Gt),n.club!=null&&Xt.has(Number(n.club))&&(a+=10),n.league!=null&&Yt.has(Number(n.league))&&(a+=3),n.nation!=null&&(a+=.5),a}var me=(n,a)=>[...n.entries()].sort((g,t)=>t[1]-g[1]).slice(0,a).map(([g])=>g),le=(n,a)=>n.set(a,(n.get(a)||0)+1);function Qt(n,a,g,t){let M=new Map,b=new Map,s=new Map,u=new Map,f=new Map;for(let w of n)w.club!=null&&le(M,w.club),w.nation!=null&&le(b,w.nation),w.club!=null&&w.league!=null&&w.nation!=null&&le(s,`${w.club}|${w.league}|${w.nation}`),w.league!=null&&w.nation!=null&&le(u,`${w.league}|${w.nation}`),w.club!=null&&w.league!=null&&le(f,`${w.club}|${w.league}`);let m=w=>{let k=null,R=0;for(let[o,d]of f){let[i,p]=o.split("|");Number(i)===Number(w)&&d>R&&(R=d,k=Number(p))}return k},h=w=>w==="null"?null:Number(w),y=new Map,L=w=>{let k=`${w.club}|${w.league}|${w.nation}`;y.has(k)||y.set(k,w)},E=new Set,I=new Map;for(let w of a){let k=w.filter;if(w.kind!=="count"||k?.field!=="club"||w.op==="max")continue;let R=k.values.map(Number);R.forEach(i=>E.add(i));let o=new Set(t.filter(i=>R.includes(Number(i.club))).map(he)).size,d=Math.max(0,w.n-o);if(d)for(let i of R)I.set(i,Math.max(I.get(i)||0,d))}for(let w of a){let k=w.filter;if(!(w.kind!=="count"||!k?.field))for(let R of k.values){if(k.field==="club"&&(I.has(Number(R))?L({club:R,league:m(R),nation:null,required:I.get(Number(R))}):E.has(Number(R))||L({club:R,league:m(R),nation:null})),k.field==="league"){L({club:null,league:R,nation:null});for(let[o]of[...u].filter(([d])=>h(d.split("|")[0])===R).sort((d,i)=>i[1]-d[1]).slice(0,3))L({club:null,league:R,nation:h(o.split("|")[1])})}if(k.field==="nation"){L({club:null,league:null,nation:R});for(let[o]of[...u].filter(([d])=>h(d.split("|")[1])===R).sort((d,i)=>i[1]-d[1]).slice(0,3))L({club:null,league:h(o.split("|")[0]),nation:R})}}}let D=w=>!E.has(Number(w));for(let w of me(s,40)){let[k,R,o]=w.split("|").map(h);D(k)&&L({club:k,league:R,nation:o})}for(let w of me(M,14))D(w)&&L({club:w,league:m(w),nation:null});for(let w of me(u,20)){let[k,R]=w.split("|").map(h);L({club:null,league:k,nation:R})}for(let w of me(b,8))L({club:null,league:null,nation:w});L({club:null,league:null,nation:null,generic:!0});let Q=a.some(w=>w.kind==="count"&&(w.filter?.rare||w.filter?.field==="rarity")),Z=[],K=0;for(let w of y.values())for(let k of Vt)for(let R of Q&&(w.generic||w.club!=null)?[0,1]:[0]){let o={id:`buy-${K++}`,placeholder:!0,rating:k,rarity:R,untradeable:!1,club:w.club,league:w.league,nation:w.nation,positions:Wt,requiredClub:!!w.required,maxUses:w.required||null,generic:!!w.generic};g.every(d=>re(o,d.filter))&&Z.push({p:o,cost:(Kt(k)+Jt(w))*(R?1.3:1)})}return Z}function Zt(n){if(n==null)return Math.random;let a=n>>>0;return()=>(a=a*1664525+1013904223>>>0)/4294967296}var he=n=>String(n.assetId??n.resourceId??n.id),en=15;function ut(n,a,g={}){let t={...Ft,...g},M=Zt(t.seed),b=ct(t.formation),s=b.length,u=a.filter(k=>k.kind==="perPlayer"),f=a.filter(k=>k.kind!=="perPlayer"&&k.kind!=="unknown"),m=new Set(t.excludeIds.map(String)),h=new Map;for(let k of n){if(k.loan||m.has(String(k.id))||k.rating>t.maxRating||t.excludeSpecial&&Number(k.rarity)>1||t.onlyUntradeable&&!k.untradeable||!u.every(d=>re(k,d.filter)))continue;let R=Ht(k,t),o=he(k);(!h.has(o)||h.get(o).cost>R)&&h.set(o,{p:k,cost:R})}let y=[...h.values()],L=t.allowBuy&&t.maxBuys>0?Qt(n,f,u,y.map(k=>k.p)):[],E=[...y,...L];if(y.length<s&&!L.length)return{feasible:!1,error:`Kun ${y.length} brugbare spillere fundet (skal bruge ${s}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let I={slots:b,soft:f,opt:t,rand:M,size:s},D=_e(E,I,t.iterations,t.restarts),Q=tn(y,L,f);if(Q.length){let k=Math.max(3e3,Math.round(t.iterations/3));for(let R of Q){let o=E.filter(i=>R.every(([p,r])=>i.p[p]!=null&&r.has(i.p[p])));if(o.length<2||o.filter(i=>!i.p.placeholder).length<s&&!o.some(i=>i.p.placeholder))continue;let d=_e(o,I,k,1);d&&pt(d,D)&&(D=d)}}for(let k=0;k<3&&D&&D.s.viol>0;k++){let R=_e(E,I,t.iterations,2);R&&pt(R,D)&&(D=R)}if(!D)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:Z,s:K}=D;return{overBuyLimit:Z.filter(k=>k.placeholder).length>t.maxBuys,buyLimit:t.maxBuys,feasible:K.viol===0,violation:K.viol,rating:K.rating,chem:K.chem.total,cost:Math.round(K.cost*10)/10,buys:Z.filter(k=>k.placeholder).length,slots:b,squad:Z.map((k,R)=>({player:k,slotIndex:K.chem.slotOf[R],slot:K.chem.slotOf[R]>=0?b[K.chem.slotOf[R]]:"—",chem:K.chem.per[R]})),checks:[...K.res,...a.filter(k=>k.kind==="perPlayer").map(k=>({c:k,ok:!0,actual:null})),...a.filter(k=>k.kind==="unknown").map(k=>({c:k,ok:null,actual:null}))],candidates:E.length}}var pt=(n,a)=>a?n?n.s.viol===0!=(a.s.viol===0)?n.s.viol===0:n.s.viol===0?n.s.cost<a.s.cost:n.s.total<a.s.total:!1:!0;function tn(n,a,g){let t=g.filter(u=>u.kind==="distinct"&&u.op!=="min"&&u.n<=5&&ke.includes(u.field));if(!t.length)return[];let M=[];for(let u of t){let f=new Map;for(let{p:E}of n)E[u.field]!=null&&le(f,E[u.field]);for(let{p:E}of a)E[u.field]!=null&&!f.has(E[u.field])&&f.set(E[u.field],.5);let m=me(f,u.n<=2?8:7),h=Math.min(u.n,m.length),y=[],L=(E,I)=>{if(I.length===h){y.push(I.slice());return}for(let D=E;D<m.length;D++)I.push(m[D]),L(D+1,I),I.pop()};L(0,[]),M.push(y.map(E=>[u.field,new Set(E)]))}let b=[[]];for(let u of M){let f=[];for(let m of b)for(let h of u)f.push([...m,h]);b=f}let s=u=>n.filter(({p:f})=>u.every(([m,h])=>h.has(f[m]))).length;return b.map(u=>({combo:u,n:s(u)})).sort((u,f)=>f.n-u.n).slice(0,14).map(u=>u.combo)}function _e(n,a,g,t){let{slots:M,soft:b,opt:s,rand:u,size:f}=a;if(!n.length)return null;let m=r=>r&&r.length?r[Math.floor(u()*r.length)]:void 0,h=new Map,y=new Map,L={club:new Map,league:new Map,nation:new Map};n.forEach((r,c)=>{h.has(r.p.rating)||h.set(r.p.rating,[]),h.get(r.p.rating).push(c);for(let x of r.p.positions||[])y.has(x)||y.set(x,[]),y.get(x).push(c);for(let x of ke){let A=L[x];A.has(r.p[x])||A.set(r.p[x],[]),A.get(r.p[x]).push(c)}});let E=n.map((r,c)=>c).sort((r,c)=>n[r].cost-n[c].cost),I=E.slice(0,Math.min(E.length,250)),D=new Map;for(let r of b)r.kind==="count"&&r.filter&&D.set(r,n.map((c,x)=>re(c.p,r.filter)?x:-1).filter(c=>c>=0));let Q=(r,c=I,x=40)=>{for(let A=0;A<x;A++){let j=c[Math.floor(u()*c.length)];if(j!==void 0&&r(n[j].p))return j}for(let A=0;A<x;A++){let j=E[Math.floor(u()*E.length)];if(r(n[j].p))return j}},Z=120,K=r=>{let c=r.map(z=>n[z].p),x=Ze(c.map(z=>z.rating)),A=dt(c,M,s.ignorePositions),j=st(b,c,{rating:x,chem:A}),T=0,N=new Map;for(let z of r)n[z].p.placeholder&&(T++,le(N,z));let F=0;for(let[z,V]of N){let G=n[z].p.maxUses;G&&V>G&&(F+=(V-G)*2)}let W=A.slotOf.filter(z=>z<0).length,H=j.reduce((z,V)=>z+V.gap,0)+F,_=r.reduce((z,V)=>z+n[V].cost,0)+Math.max(0,T-s.maxBuys)*en;return{total:_+Z*H+W*2,viol:H,cost:_,rating:x,chem:A,res:j}},w=(r,c,x)=>{if(n[x].p.placeholder)return!1;let A=he(n[x].p);return r.some((j,T)=>T!==c&&!n[j].p.placeholder&&he(n[j].p)===A)},k=(r,c)=>{let x=new Map;return r.forEach((A,j)=>{let T=A[c];x.has(T)||x.set(T,[]),x.get(T).push(j)}),x},R=(r,c,x)=>{let A=c.map(T=>n[T].p),j=r.c;switch(j.kind){case"rating":{if(r.actual>=j.n)return null;let T=A.map((W,H)=>H).sort((W,H)=>A[W].rating-A[H].rating),N=T[Math.floor(u()*Math.min(4,T.length))],F=A[N].rating+1+Math.floor(u()*5);return[N,m(h.get(F))??Q(W=>W.rating>=F)]}case"chem":case"playerChem":{let T=x.chem.per,N=T.map((z,V)=>V).sort((z,V)=>T[z]-T[V]),F=N[Math.floor(u()*Math.min(3,N.length))],W=ke[Math.floor(u()*3)],H=[...k(A,W).entries()].filter(([z])=>z!=null).sort((z,V)=>V[1].length-z[1].length);if(!H.length)return null;let _=H[Math.floor(u()*Math.min(2,H.length))][0];return[F,m(L[W].get(_))]}case"count":{let T=D.get(j)||[],N=A.map(W=>re(W,j.filter));if(r.actual<j.n){let W=N.map((H,_)=>H?-1:_).filter(H=>H>=0);return W.length?[m(W),m(T)]:null}let F=N.map((W,H)=>W?H:-1).filter(W=>W>=0);return F.length?[m(F),Q(W=>!re(W,j.filter))]:null}case"same":{let T=j.field,N=[...k(A,T).entries()].filter(([_])=>_!=null).sort((_,z)=>z[1].length-_[1].length);if(!N.length)return null;let[F,W]=N[0];if(r.actual<j.n){let _=A.map((z,V)=>z[T]!==F?V:-1).filter(z=>z>=0);return _.length?[m(_),m(L[T].get(F))]:null}let H=new Set(N.map(([_])=>_).filter(_=>_!==F));return[m(W),Q(_=>_[T]!=null&&_[T]!==F&&(H.size===0||H.has(_[T])||u()<.3))]}case"distinct":{let T=j.field,N=k(A,T),F=[...N.entries()].filter(([_])=>_!=null).sort((_,z)=>_[1].length-z[1].length);if(r.actual>j.n){let _=N.get(null)||N.get(void 0)||[],z=_.length?_:F[0]?.[1];if(!z?.length)return null;let V=F.filter(([,ne])=>ne!==z).map(([ne])=>ne);if(!V.length)return null;let G=V[V.length-1-Math.floor(u()*Math.min(2,V.length))];return[m(z),m(L[T].get(G))]}let W=F[F.length-1];if(!W)return null;let H=new Set(F.map(([_])=>_));return[m(W[1]),Q(_=>_[T]!=null&&!H.has(_[T]))]}default:return null}},o=r=>{let c=[],x=new Set,A=r===0?E:E.slice(0,80).sort(()=>u()-.5).concat(E);for(let T of A){if(c.length>=f)break;let N=n[T].p;if(!N.placeholder){let F=he(N);if(x.has(F))continue;x.add(F)}c.push(T)}let j=E.filter(T=>n[T].p.placeholder);for(;c.length<f&&j.length;)c.push(m(j));return c.length===f?c:null},d=null,i=null;for(let r=0;r<t;r++){let c=o(r);if(!c)return null;let x=K(c);x.viol===0&&(!d||x.cost<d.s.cost)&&(d={idx:[...c],s:x});for(let A=0;A<g;A++){let j=6*Math.pow(.0015,A/g),T=Math.floor(u()*f),N,F=u(),W=x.res.filter(G=>G.gap>0),H=x.chem.slotOf.map((G,ne)=>G<0?ne:-1).filter(G=>G>=0);if(W.length&&F<.55){let G=R(m(W),c,x);if(!G||G[1]===void 0)continue;[T,N]=G}else if(H.length&&!s.ignorePositions&&F<.65){let G=new Set(x.chem.slotOf.filter(oe=>oe>=0)),ne=M.map((oe,Se)=>G.has(Se)?null:oe).filter(Boolean);T=m(H),N=m(y.get(m(ne)))}else if(F<.78){let G=n[c[T]].p.rating+(u()<.5?-1:1)*(1+Math.floor(u()*3));N=m(h.get(G))??m(I)}else if(F<.92){let G=n[c[Math.floor(u()*f)]].p,ne=ke[Math.floor(u()*3)];N=m(L[ne].get(G[ne]))}else N=m(I);if(N===void 0)continue;let _=c[T];if(N===_||w(c,T,N))continue;c[T]=N;let z=K(c),V=z.total-x.total;V<=0||u()<Math.exp(-V/j)?(x=z,z.viol===0&&(!d||z.cost<d.s.cost)&&(d={idx:[...c],s:z})):c[T]=_}(!i||x.total<i.s.total)&&(i={idx:[...c],s:x})}let p=d||i;return{players:p.idx.map(r=>n[r].p),s:p.s}}var nn={club:{11:["Manchester United","Man United","Man Utd"],18:["Spurs","Tottenham Hotspur","Tottenham"],73:["PSG","Paris Saint-Germain","Paris SG"],219:["OM","Olympique de Marseille","Marseille"],21:["FC Bayern München","FC Bayern Munich","Bayern München","FC Bayern"],22:["Borussia Dortmund","Dortmund"],10:["Manchester City","Man City"],13:["Newcastle United","Newcastle"],112172:["RB Leipzig"],45:["Juventus"],44:["Inter"],47:["AC Milan"]},league:{13:["Premier League"],53:["LALIGA","LaLiga","La Liga"],31:["Serie A"],16:["Ligue 1"],19:["Bundesliga"],308:["Liga Portugal"],10:["Eredivisie"],350:["Saudi Pro League","ROSHN Saudi League"],341:["Liga BBVA MX","Liga MX"],39:["MLS","Major League Soccer"]},nation:{95:["USA","United States","the United States"],34:["the Netherlands","Netherlands","Holland"]}},an=new Set(["match","matches","goal","goals","win","play","score","squad","team","teams","player","players","starting","separate","event","live","free","kick","points","gallery","level","rivals","champions","division","rush","stars","moments","cup","open","pro","any","mode","game","ultimate","football","season","weekly","daily","bonus","tournament","knockout","festive","broadcast","world","fut","pl","min","xi","win","men","women","both"]),ze=n=>String(n||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").toLowerCase(),ft=n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function gt(n={},a={}){let g=[],t=new Set,M=(f,m,h)=>{let y=ze(h).trim();if(y.length<2||an.has(y))return;let L=`${f}:${m}:${y}`;t.has(L)||(t.add(L),g.push({field:f,id:String(m),name:y,short:y.length<4,raw:String(h)}))};for(let f of["club","league","nation"])for(let m of[nn[f],n[f],a[f]])for(let[h,y]of Object.entries(m||{}))for(let L of[].concat(y))if(M(f,h,L),f==="league"){let E=String(L).split(/\s+/);E.length>=3&&M(f,h,E.slice(0,2).join(" "))}let b=new Set(g.filter(f=>f.field==="nation").map(f=>f.name)),s=g.filter(f=>!(f.field==="club"&&b.has(f.name))),u={nation:0,club:1,league:2};return s.sort((f,m)=>m.name.length-f.name.length||u[f.field]-u[m.field]),s}function on(n,a){let g=ze(n),t=new Array(g.length).fill(!1),M=[];for(let b of a){let s=new RegExp(`(^|[^a-z0-9])(${ft(b.name)})(?=$|[^a-z0-9])`,"g"),u;for(;u=s.exec(g);){let f=u.index+u[1].length,m=f+b.name.length;if(!t.slice(f,m).some(Boolean)&&!(b.short&&!new RegExp(`(^|[^A-Za-z])${ft(b.raw)}(?=$|[^A-Za-z])`).test(String(n)))){for(let h=f;h<m;h++)t[h]=!0;M.push({field:b.field,id:b.id,at:f,text:String(n).substr(f,b.name.length)})}}}return M.sort((b,s)=>b.at-s.at)}function rn(n,a){let g=ze(n);if(/\breach [\d,.]+ points\b/.test(g))return{reqs:[],firstOwned:!1,inStartingXI:!1};let t=on(n,a);t.some(h=>h.field==="club")&&(t=t.filter(h=>h.field!=="league"));let M=[];for(let h of t)M.some(y=>y.field===h.field&&y.id===h.id)||M.push(h);let b=g.match(/(?:at least|min\.?|minimum)\s*(\d+)/),u=/\bboth\b/.test(g)?1:b?Number(b[1]):1,f=/first owned/.test(g);return{reqs:M.map(h=>({field:h.field,id:h.id,min:u,text:h.text})),firstOwned:f,inStartingXI:/starting (11|eleven|squad)/.test(g)}}function bt(n,a,g=Date.now()/1e3){let t=[];for(let M of n||[])for(let b of M.groupsList||[])if(!(b.endTime&&b.endTime<g))for(let s of b.objectives||[]){if(["REDEEMED","COMPLETED"].includes(s.state))continue;let u=rn(s.description,a);!u.reqs.length&&!u.firstOwned||t.push({id:s.objectiveId,category:M.name,group:b.title,endTime:b.endTime||null,description:s.description,progress:Number(s.currentProgress)||0,target:Number(s.multiplier)||1,...u})}return t}var mt={CB:[.3,0,.1,0,.35,.25],FB:[.35,0,.15,.1,.25,.15],CDM:[.2,0,.25,0,.3,.25],CM:[.2,0,.3,.25,.1,.15],CAM:[.25,.2,.25,.3,0,0],W:[.4,.15,.15,.3,0,0],ST:[.35,.35,0,.2,0,.1]},sn={CB:"CB",RB:"FB",LB:"FB",RWB:"FB",LWB:"FB",CDM:"CDM",CM:"CM",CAM:"CAM",RM:"W",LM:"W",RW:"W",LW:"W",RF:"W",LF:"W",CF:"ST",ST:"ST"};function ht(n){let a=Number(n.rating)||0,g=n.position||(n.positions||[])[0];if(g==="GK")return a;let t=Array.isArray(n.stats)&&n.stats.length>=6?n.stats.map(Number):null,M=mt[sn[g]]||mt.CM,b=t?t.reduce((u,f,m)=>u+f*M[m],0):a,s=0;return n.skill>=4&&(s+=1),n.skill>=5&&(s+=1),n.wf>=4&&(s+=1),n.wf>=5&&(s+=1),s+=Math.min(Number(n.pp)||0,2)*.5,Math.round((.45*a+.55*b+s)*10)/10}var U=n=>String(n??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);async function vt(n,a,g={}){let t=e=>n.getElementById(e);if(g.version){let e=n.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${U(g.version)}</small>`)}let M={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0,protectEvo:!0,locked:[]},b={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},s={...M},u=null,f=new Set,m=new Set;async function h(){let e=await a.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels","lastSubmit","objectives","aliases"]);b={...b,...e},tt(b.labels),s={...M,...e.settings||{}},delete s.formation,s.formOverride=s.formOverride||{},s.locked=Array.isArray(s.locked)?s.locked.map(String):[]}let y=e=>s.locked.includes(String(e.id));function L(e){let l=String(e.id),v=!y(e);s.locked=v?[...s.locked,l]:s.locked.filter(C=>C!==l),k(),E(),r(v?`${o(e)} er låst – foreslås ikke`:`${o(e)} er låst op`);let S=u?.squad?.some(C=>String(C.player.id)===l);v&&S&&(m.delete(l),_()),t("view-club").classList.contains("active")&&pe()}function E(){let e=s.locked.length;t("lockInfo").textContent=e?`${e} låst${e>1?"e":""} spiller${e>1?"e":""} foreslås aldrig.`:"Ingen låste spillere. Lås en spiller med 🔒 under Liste eller Klub.",t("unlockAll").hidden=!e}t("unlockAll").onclick=()=>{s.locked=[],k(),E(),r("Alle spillere låst op"),t("view-club").classList.contains("active")&&pe()};async function I(){let e=(u?.squad||[]).filter(S=>!S.player.placeholder).map(S=>String(S.player.id));if(!e.length)return;let l={...b.club||{}},v=0;for(let S of e)l[S]&&(delete l[S],v++);b.club=l,await a.set({club:l}),D(v)}function D(e){u=null,m.clear(),f.clear(),t("result").hidden=!0,t("solve").querySelector(".lbl").textContent="Løs SBC",ie(),H(),c(),r(`SBC indsendt – ${e} spiller${e===1?"":"e"} fjernet fra klubben`)}t("markSubmitted").onclick=I;let Q=null,Z=()=>s.mode==="sbc"?String(s.challengeId||""):"manual";function K(){let l=(s.mode==="sbc"?b.challenges?.[s.challengeId]:null)?.formation||null,v=Ne(l),S=s.formOverride[Z()]||"";return{key:(S&&se[S]?S:v)||"433",fromSbc:v,raw:l,override:S}}function w(){let e=K(),l=t("formation"),v=e.fromSbc?`Fra SBC: ${be(e.fromSbc)}`:s.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",S=Object.keys(se).sort((O,B)=>be(O).localeCompare(be(B)));l.innerHTML=`<option value="">${U(v)}</option>`+S.map(O=>`<option value="${O}">${U(be(O))}</option>`).join(""),l.value=e.override&&se[e.override]?e.override:"";let C=t("formWarn"),P=s.mode==="sbc"&&b.challenges?.[s.challengeId];P&&e.raw&&!e.fromSbc?(C.hidden=!1,C.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):P&&!e.raw&&!e.override?(C.hidden=!1,C.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):C.hidden=!0}let k=()=>a.set({settings:s}),R=()=>Object.values(b.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),o=e=>b.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,d=e=>{let l=b.names?.[e.assetId];if(!l)return`#${e.assetId??e.id}`;let v=l.split(" ");return v.length>1?v[v.length-1]:l},i=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][ue(e.rating)],p;function r(e){let l=t("toast");l.textContent=e,l.hidden=!1,clearTimeout(p),p=setTimeout(()=>{l.hidden=!0},2200)}function c(){let e=R(),l=e.filter(C=>C.untradeable).length,v=e.filter(C=>C.inStorage).length,S=Object.keys(b.challenges||{}).length;t("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${l}</b>UT</span>`,`<span class="stat"><b>${v}</b>opbevaring</span>`,`<span class="stat"><b>${S}</b>SBC'er</span>`].join(""),x(),t("onboarding").hidden=e.length>0}function x(){let e=t("liveState"),l=b.lastUpdate?Math.round((Date.now()-b.lastUpdate)/1e3):null,v=l!=null&&l<120;e.classList.toggle("live",v),e.innerHTML=`<span class="dot"></span>${l==null?"Venter på web-appen":v?`Forbundet · opdateret for ${l<5?"lige":l+" s"} siden`:`Sidst opdateret ${new Date(b.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(x,1e4),n.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{n.querySelectorAll(".tab").forEach(l=>l.classList.toggle("active",l===e)),n.querySelectorAll(".view").forEach(l=>l.classList.toggle("active",l.id===`view-${e.dataset.tab}`)),t("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&pe(),e.dataset.tab==="obj"&&xe()}});function A(e){s.mode=e,n.querySelectorAll("#modeSeg button").forEach(l=>l.classList.toggle("on",l.dataset.mode===e)),t("sbcPicker").hidden=e!=="sbc",t("manualForm").hidden=e!=="manual",H(),w()}n.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{A(e.dataset.mode),k()}});function j(){w();let e=b.challenges?.[s.challengeId],l=e&&b.sets?.[e.setId];t("pickerLabel").className=e?"":"muted",t("pickerLabel").innerHTML=e?`<span class="name">${U(e.name)}</span><span class="set">${U(l?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(b.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function T(){let e=t("sbcSearch").value.trim().toLowerCase(),l=new Map;for(let S of Object.values(b.challenges||{})){let C=b.sets?.[S.setId]?.name||`Sæt ${S.setId}`;e&&!`${C} ${S.name}`.toLowerCase().includes(e)||(l.has(C)||l.set(C,[]),l.get(C).push(S))}let v=t("sbcList");if(!l.size){v.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}v.innerHTML="";for(let[S,C]of l){let P=document.createElement("div");P.className="group-title",P.textContent=S,v.appendChild(P);for(let O of C.sort((B,$)=>B.challengeId-$.challengeId)){let B=O.status==="COMPLETED",$=Re(O.elgReq).length,q=document.createElement("button");q.className=`item${String(O.challengeId)===String(s.challengeId)?" sel":""}`,q.innerHTML=`<span>${U(O.name)}</span><span class="badge${B?" done":""}">${B?"Fuldført":`${$} krav`}</span>`,q.onclick=()=>{s.challengeId=String(O.challengeId),f.clear(),m.clear(),u=null,t("result").hidden=!0,k(),F(),j(),H(),ie()},v.appendChild(q)}}}function N(){t("dropdown").hidden=!1,t("sbcSearch").value="",T(),g.touch||t("sbcSearch").focus()}function F(){t("dropdown").hidden=!0}t("pickerBtn").onclick=e=>{e.stopPropagation(),t("dropdown").hidden?N():F()},t("sbcSearch").oninput=T,t("dropdown").onclick=e=>e.stopPropagation(),n.addEventListener("click",F),n.addEventListener("keydown",e=>{e.key==="Escape"&&F()});function W(){if(s.mode==="sbc"){let S=b.challenges?.[s.challengeId];return S?{constraints:Re(S.elgReq),formation:S.formation}:{constraints:[],formation:null}}let e=[],l=Number(t("mRating").value),v=Number(t("mChem").value);return l>0&&e.push({kind:"rating",op:"min",n:l,desc:`Holdrating min. ${l}`}),v>0&&e.push({kind:"chem",op:"min",n:v,desc:`Holdkemi min. ${v}`}),{constraints:e,formation:null}}function H(e){let l=t("reqChips"),v=e||W().constraints.map(S=>({c:S,ok:S.kind==="unknown"?null:void 0}));if(!v.length){l.innerHTML=`<span class="muted small">${s.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}l.innerHTML=v.map(({c:S,ok:C,actual:P})=>{let O=C===!0?"ok":C===!1?"bad":C===null?"warn":"",B=C===!0?"✓":C===!1?"✗":C===null?"!":"•",$=P!=null&&C!==void 0?`<span class="act">${U(P)}</span>`:"";return`<span class="chip ${O}" title="${U(S.desc)}"><i>${B}</i>${U(S.desc)}${$}</span>`}).join("")}t("mRating").oninput=()=>H(),t("mChem").oninput=()=>H();async function _(){let{constraints:e}=W();if(!e.length){r(s.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!R().length){r("Ingen spillere fanget endnu");return}let l=t("solve");l.disabled=!0,l.querySelector(".spinner").hidden=!1,l.querySelector(".lbl").textContent="Løser…",await new Promise(v=>setTimeout(v,30));try{let v=R().filter(S=>!(s.protectEvo&&S.evo));u=ut(v,e,{formation:K().key,maxRating:s.maxRating,excludeSpecial:s.excludeSpecial,onlyUntradeable:s.onlyUntradeable,preferStorage:s.preferStorage,ignorePositions:s.ignorePositions,allowBuy:s.allowBuy,maxBuys:Number(s.maxBuys)||0,excludeIds:[...f,...s.locked]}),Ct()}finally{l.disabled=!1,l.querySelector(".spinner").hidden=!0,l.querySelector(".lbl").textContent=u?"Løs igen":"Løs SBC"}}t("solve").onclick=_;let z={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},V=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function G(e){let l=[...new Set(e.map(P=>z[P]??50))].sort((P,O)=>P-O),v=P=>{let O=l.indexOf(z[P]??50);return l.length===1?50:11+78*O/(l.length-1)},S=new Array(e.length),C=new Map;e.forEach((P,O)=>{let B=v(P);if(V(P)!==0){S[O]={x:V(P)<0?11:89,y:B};return}C.has(B)||C.set(B,[]),C.get(B).push(O)});for(let[P,O]of C){let B=O.length,$=Math.min(24,12*(B-1));O.forEach((q,ee)=>{S[q]={x:B===1?50:50-$+2*$*ee/(B-1),y:P}})}return S}function ne(e){let l=we("club",e);if(l)return l;let v=R().filter(S=>String(S.club)===String(e)&&b.names?.[S.assetId]).sort((S,C)=>C.rating-S.rating).slice(0,2).map(o);return v.length?`Samme klub som ${v.join(" og ")}`:X("club",e)}function oe(e){return e.generic?"Valgfri klub":e.club!=null?ne(e.club):e.league!=null?X("league",e.league):e.nation!=null?X("nation",e.nation):"Valgfri"}function Se(e){if(e.club!=null&&!e.generic&&!we("club",e.club)){let l=R().filter(v=>String(v.club)===String(e.club)&&b.names?.[v.assetId]).sort((v,S)=>S.rating-v.rating)[0];if(l)return`som ${d(l)}`}return oe(e)}let wt=(e,l=11)=>e.length>l?`${e.slice(0,l-1)}…`:e;function Pe(e){let l=e.player;if(l.placeholder){let C=[0,1,2].map(P=>`<s class="${P<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${l.rating}+</span><span class="pos">${U(e.slot)}</span><span class="nm">${U(wt(Se(l)))}</span><span class="chem">${C}</span>`}let v=[0,1,2].map(C=>`<s class="${C<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[l.untradeable?'<span class="tag ut">UT</span>':"",l.inStorage?'<span class="tag st">OPB</span>':"",l.evo?'<span class="tag evo">EVO</span>':""].join("")}</span><span class="ovr">${l.rating}</span><span class="pos">${U(e.slot)}</span><span class="nm">${U(d(l))}</span><span class="chem">${v}</span>`}function kt(e){f.add(String(e.id)),m.delete(String(e.id)),r(`${o(e)} udelukket – løser igen`),_()}function qe(e){let l=!1;try{let v=document.createElement("textarea");v.value=e,v.setAttribute("readonly",""),v.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(n.body||n).appendChild(v),v.focus(),v.select(),v.setSelectionRange(0,e.length),l=document.execCommand("copy"),v.remove()}catch{}return!l&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),l=!0),l}let De=()=>(u?.squad||[]).filter(e=>!e.player.placeholder),St=()=>[...De()].sort((e,l)=>l.player.rating-e.player.rating),Ue=()=>St().find(e=>!m.has(String(e.player.id)));function ve(e){let l=b.names?.[e.assetId];if(m.add(String(e.id)),!l){r(`Navn ukendt – søg på rating ${e.rating} og ${X("club",e.club)}`),ie();return}let v=qe(l);r(v?`Kopieret: ${l}`:`Kunne ikke kopiere – søg: ${l}`),ie(),v&&g.onMinimize&&s.autoMinimize&&setTimeout(()=>g.onMinimize(),450)}function Mt(e){let l=String(e.id);m.has(l)?m.delete(l):m.add(l),ie()}function ie(){let e=De(),l=new Set(e.map(O=>String(O.player.id))),v=[...m].filter(O=>l.has(O)).length,S=!!u&&!u.error&&e.length>0;t("findbar").hidden=!S,S&&(t("findCount").textContent=v===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${v} af ${e.length} fra klubben`,t("findFill").style.width=`${Math.round(100*v/e.length)}%`),n.querySelectorAll("[data-pid]").forEach(O=>O.classList.toggle("found",m.has(O.dataset.pid))),n.querySelectorAll(".act-btn.chk").forEach(O=>O.classList.toggle("on",m.has(O.dataset.pid)));let C=S?Ue():null,P=t("view-solve")?.classList.contains("active")!==!1;t("nextBtn").hidden=!C||!P,C&&(t("nextName").textContent=`${d(C.player)} · ${C.player.rating}`),g.onProgress?.(S?{found:v,total:e.length}:null)}t("nextBtn").onclick=()=>{let e=Ue();e&&ve(e.player)},t("findReset").onclick=()=>{m.clear(),ie()},g.onMinimize&&(t("minimize").hidden=!1,t("minimize").onclick=()=>g.onMinimize());function Ct(){let e=u;t("result").hidden=!1,t("resetExcl").hidden=f.size===0,t("exclCount").textContent=f.size;let l=t("verdict");if(e.error){t("rRating").textContent="–",t("rChem").textContent="–",t("rCost").textContent="–",l.className="verdict bad",l.textContent=e.error,t("pitch").innerHTML="",t("plist").innerHTML="",t("bench").hidden=!0,H(),ie();return}t("rRating").textContent=e.rating,t("rChem").textContent=e.chem,t("rCost").textContent=Math.round(e.cost),l.className=`verdict ${e.feasible?"ok":"bad"}`,l.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",H(e.checks),$t(e);let v=t("pitch");v.innerHTML='<div class="circle"></div>';let S=G(e.slots),C=[];for(let B of e.squad){if(B.slotIndex<0){C.push(B);continue}let $=document.createElement("button");$.className=`pcard ${i(B.player)}`,$.style.left=`${S[B.slotIndex].x}%`,$.style.top=`${S[B.slotIndex].y}%`,B.player.placeholder?($.className="pcard buy",$.title=`Køb: ${oe(B.player)}, rating ${B.player.rating}+, position ${B.slot}`):($.title=`Kopiér navn: ${o(B.player)} · ${B.player.rating} · ${X("club",B.player.club)} · ${X("league",B.player.league)} · ${X("nation",B.player.nation)}`,$.dataset.pid=String(B.player.id),$.onclick=()=>ve(B.player)),$.innerHTML=Pe(B),v.appendChild($)}let P=t("bench");P.innerHTML=C.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let B of C){let $=document.createElement("button");$.className=`pcard ${i(B.player)}`,$.innerHTML=Pe(B),B.player.placeholder||($.dataset.pid=String(B.player.id),$.onclick=()=>ve(B.player)),P.appendChild($)}let O=t("plist");O.innerHTML="";for(let B of[...e.squad].sort(($,q)=>!!$.player.placeholder-!!q.player.placeholder||q.player.rating-$.player.rating)){if(B.player.placeholder){let ee=document.createElement("div");ee.className="prow",ee.innerHTML=`<span class="ov buyov">${B.player.rating}+</span><span class="meta"><b>Køb: ${U(oe(B.player))}</b><span>${U(B.slot)} · se indkøbslisten</span></span><span class="pp">${U(B.slot)}</span><span class="chemtxt">${B.chem}/3</span>`,O.appendChild(ee);continue}let $=String(B.player.id),q=document.createElement("div");q.className="prow pick",q.dataset.pid=$,q.setAttribute("role","button"),q.title="Kopiér navn",q.innerHTML=Me(B.player,`<span class="pp">${U(B.slot)}</span><button class="act-btn chk" data-pid="${U($)}" aria-label="Markér som fundet">✓</button><button class="act-btn lock" aria-label="Lås spilleren">🔒</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),q.onclick=()=>ve(B.player),q.querySelector(".chk").onclick=ee=>{ee.stopPropagation(),Mt(B.player)},q.querySelector(".lock").onclick=ee=>{ee.stopPropagation(),L(B.player)},q.querySelector(".x").onclick=ee=>{ee.stopPropagation(),kt(B.player)},O.appendChild(q)}Fe(),ie()}function $t(e){let l=(e.squad||[]).filter(S=>S.player.placeholder);if(t("shop").hidden=!l.length,!l.length)return;t("shopCount").textContent=`${l.length} spiller${l.length>1?"e":""}`;let v=[];for(let S of W().constraints){if(S.kind!=="same"||S.op!=="max")continue;let C=new Map;for(let P of e.squad){let O=P.player[S.field];O!=null&&C.set(O,(C.get(O)||0)+1)}for(let[P,O]of C)O>=S.n&&v.push(X(S.field,P))}t("shopList").innerHTML=l.sort((S,C)=>C.player.rating-S.player.rating).map(S=>{let C=S.player,P=C.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':C.club!=null?`${U(ne(C.club))}${C.league!=null?` <span class="sub2">· ${U(X("league",C.league))}</span>`:""}`:U(oe(C)),O=C.nation!=null?`Nation: <b>${U(X("nation",C.nation))}</b>`:v.length?`Ikke fra: ${U(v.join(", "))}`:"Valgfri nation",B=C.requiredClub?`Krævet af SBC'en – du ejer ingen · ${O}`:C.generic?`Kun rating tæller · ${O}`:O;return`<div class="shoprow"><span class="pp">${U(S.slot)}</span><span><b>${P}</b><span class="sub2">${B}</span></span><span class="rt">${C.rating}+</span></div>`}).join("")}function Me(e,l){let v=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"")+(e.evo?'<span class="flag evo">EVO</span>':"");return`<span class="ov ${i(e)}">${e.rating}</span>
      <span class="meta"><b>${U(o(e))}${v}</b><span>${U((e.positions||[]).join(" · "))} · ${U(X("club",e.club))} · ${U(X("league",e.league))} · ${U(X("nation",e.nation))}</span></span>
      ${l}`}function Fe(){n.querySelectorAll("#viewSeg button").forEach(l=>l.classList.toggle("on",l.dataset.view===s.view));let e=s.view==="pitch";t("pitch").hidden=!e,t("bench").hidden=!e||!t("bench").children.length,t("plist").hidden=e}n.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{s.view=e.dataset.view,k(),Fe()}}),t("resetExcl").onclick=()=>{f.clear(),_()};let Ce=null,He="";function Lt(){let e=`${Object.keys(b.aliases?.club||{}).length}:${Object.keys(b.labels?.club||{}).length}`;return(!Ce||e!==He)&&(Ce=gt(b.aliases||{},b.labels||{}),He=e),Ce}let $e=new Map,Le=e=>{let l=`${e.id}:${e.rating}:${(e.stats||[]).join(",")}`;return $e.has(l)||$e.set(l,ht(e)),$e.get(l)},Ae=(e,l)=>Le(l)-Le(e)||l.rating-e.rating;function At(e){let l=b.names?.[e.assetId];if(!l){r(`Navn ukendt – søg på rating ${e.rating} og ${X("club",e.club)}`);return}let v=qe(l);r(v?`Kopieret: ${l}`:`Kunne ikke kopiere – søg: ${l}`),v&&g.onMinimize&&s.autoMinimize&&setTimeout(()=>g.onMinimize(),450)}function We(e){return`<div class="prow" data-copy="${U(e.id)}" role="button" title="Kopiér navn">${Me(e,`<span class="meta-badge">Meta ${Le(e).toFixed(0)}</span>`)}</div>`}function xe(){let e=b.objectives,l=t("objList");if(!e?.categories?.length){l.innerHTML="",t("objMeta").textContent="",t("objHint").hidden=!1;return}let v=bt(e.categories,Lt());t("objMeta").textContent=`${v.length} med spillerkrav · hentet ${new Date(e.at).toLocaleString("da-DK",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}`,t("objHint").hidden=v.length>0;let S=[...new Set(v.map(Y=>Y.category))],C=t("objCat"),P=C.value;C.innerHTML='<option value="">Alle kategorier</option>'+S.map(Y=>`<option>${U(Y)}</option>`).join(""),C.value=S.includes(P)?P:"";let O=t("objSearch").value.trim().toLowerCase(),B=v.filter(Y=>(!C.value||Y.category===C.value)&&(!O||`${Y.group} ${Y.description} ${Y.reqs.map(ye=>X(ye.field,ye.id)).join(" ")}`.toLowerCase().includes(O))),$=R(),ee=$.length&&$.filter(Y=>Y.stats).length<$.length/2?'<p class="hint">Meta-score bruger spillernes stats. Bladr klubben igennem i web-appen én gang, så de bliver hentet – indtil da sorteres efter rating.</p>':"",Ve=null;for(let Y of B){Y.category!==Ve&&(ee+=`<div class="objcat-title">${U(Y.category)}</div>`,Ve=Y.category);let ye=Math.min(100,Math.round(100*Y.progress/Y.target)),Ee="";if(Y.firstOwned){let te=$.filter(ce=>Number(ce.owners)===1).sort(Ae);Ee+=`<div class="objreq"><div class="rh${te.length>=11?"":" miss"}">Første ejer (startelleveren) · du har ${te.length}</div>`+(te.length?te.slice(0,11).map(We).join(""):'<p class="hint">Ingen kendte "første ejer"-spillere endnu. Bladr klubben igennem i web-appen.</p>')+"</div>"}for(let te of Y.reqs){let ce=$.filter(jt=>String(jt[te.field])===String(te.id)).sort(Ae),Bt=Math.min(Math.max(te.min+2,3),6),It=`${te.min>1?`Min. ${te.min} fra `:""}${X(te.field,te.id)}`,Ke=ce.length>=te.min;Ee+=`<div class="objreq"><div class="rh${Ke?"":" miss"}">${U(It)} · du har ${ce.length}${Ke?"":` – mangler ${te.min-ce.length}`}</div>`+ce.slice(0,Bt).map(We).join("")+"</div>"}ee+=`<div class="objcard"><div class="og">${U(Y.group||"")}</div><div class="od">${U(Y.description)}</div><div class="oprog"><div class="findtrack"><i style="width:${ye}%"></i></div><span>${Y.progress}/${Y.target}</span></div>${Ee}</div>`}l.innerHTML=ee||'<div class="empty center muted">Ingen objectives matcher.</div>'}t("objSearch").addEventListener("input",xe),t("objCat").addEventListener("input",xe),t("objList").addEventListener("click",e=>{let l=e.target.closest("[data-copy]"),v=l&&b.club?.[l.dataset.copy];v&&At(v)});function pe(){let e=R(),l={gold:0,silver:0,bronze:0,special:0};for(let $ of e)Number($.rarity)>1?l.special++:l[["","bronze","silver","gold"][ue($.rating)]]++;t("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([$,q])=>`<div class="lvl lv-${$}"><b>${l[$]}</b><small>${q}</small></div>`).join("");let v=t("clubSearch").value.trim().toLowerCase(),S=e.filter($=>t("fUT").checked&&!$.untradeable||t("fStorage").checked&&!$.inStorage||t("fSpecial").checked&&!(Number($.rarity)>1)||t("fEvo").checked&&!$.evo||t("fLocked").checked&&!y($)?!1:v?`${o($)} ${$.rating} ${X("league",$.league)} ${X("nation",$.nation)} ${X("club",$.club)} ${($.positions||[]).join(" ")}`.toLowerCase().includes(v):!0),C=t("clubSort").value,P={"rating-desc":($,q)=>q.rating-$.rating,meta:Ae,"rating-asc":($,q)=>$.rating-q.rating,league:($,q)=>$.league-q.league||q.rating-$.rating,nation:($,q)=>$.nation-q.nation||q.rating-$.rating}[C];S.sort(P);let O=150,B=t("clubList");B.innerHTML=S.length?S.slice(0,O).map($=>{let q=y($);return`<div class="prow club${q?" locked":""}">${Me($,`<button class="act-btn lock${q?" on":""}" data-lock="${U($.id)}" aria-label="${q?"Lås op":"Lås"}">🔒</button>`)}</div>`}).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',t("clubMore").textContent=S.length>O?`Viser ${O} af ${S.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial","fEvo","fLocked"].forEach(e=>{t(e).addEventListener("input",pe)}),t("clubList").addEventListener("click",e=>{let l=e.target.closest("[data-lock]");if(!l)return;let v=b.club?.[l.dataset.lock];v&&L(v)});function Tt(){t("maxRating").value=s.maxRating,t("maxRatingVal").textContent=s.maxRating,t("autoMinWrap").hidden=!g.onMinimize,E();for(let e of["excludeSpecial","protectEvo","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])t(e).checked=s[e],t(e).onchange=()=>{s[e]=t(e).checked,k()};t("formation").onchange=()=>{let e=t("formation").value;e?s.formOverride[Z()]=e:delete s.formOverride[Z()],k(),w(),u&&_()},t("allowBuy").checked=s.allowBuy,t("maxBuys").value=String(s.maxBuys),t("maxBuysWrap").hidden=!s.allowBuy,t("allowBuy").onchange=()=>{s.allowBuy=t("allowBuy").checked,t("maxBuysWrap").hidden=!s.allowBuy,k()},t("maxBuys").onchange=()=>{s.maxBuys=Number(t("maxBuys").value),k()},t("maxRating").oninput=()=>{s.maxRating=Number(t("maxRating").value),t("maxRatingVal").textContent=s.maxRating},t("maxRating").onchange=k}function Et(){let e=R().length,l=Object.keys(b.names||{}).length;t("dataInfo").textContent=`${e} spillere og ${Object.keys(b.challenges||{}).length} SBC-udfordringer gemt lokalt. ${l?`${l} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."} ${Object.keys(b.samples?.raw||{}).length} Objectives/Gallery-skærme fanget.${g.version?` Version ${g.version}.`:""}`}t("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await a.set({club:{}}),b.club={},f.clear(),m.clear(),Te(),r("Klubdata ryddet"))},t("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:b.samples,challenges:b.challenges,labels:b.labels},null,2)],{type:"application/json"}),l=document.createElement("a");l.href=URL.createObjectURL(e),l.download="fc27-sbc-debug.json",l.click()};function Te(){c(),j(),t("dropdown").hidden||T(),Et(),u||H(),t("view-club").classList.contains("active")&&pe(),t("view-obj").classList.contains("active")&&xe()}a.watch(async()=>{await h();let e=b.lastSubmit;e&&e.at!==Q&&(Q=e.at,Date.now()-e.at<6e4&&(u&&String(e.challengeId)===String(s.challengeId)?D(e.removed):r(`SBC indsendt – ${e.removed} spiller${e.removed===1?"":"e"} fjernet fra klubben`))),Te()}),await h(),Q=b.lastSubmit?.at??null,Tt(),A(s.mode),Te()}var xt=`<!doctype html>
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
        <p class="hint" id="objHint">Åbn <b>Objectives</b> i web-appen, så vises de åbne objectives her med de bedste spillere fra din klub. Tryk på en spiller for at kopiere navnet.</p>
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
`;var yt=`:root {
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
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}Ge(Je);let n,a,g=!1,t=!1;function M(){return`${yt.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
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
`}function b(){let h=new DOMParser().parseFromString(xt,"text/html");return h.querySelectorAll("script").forEach(y=>y.remove()),h.body.innerHTML}async function s(){g||(g=!0,n=document.createElement("div"),n.id="fc27-sbc-host",a=n.attachShadow({mode:"open"}),a.innerHTML=`<style>${M()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${b()}</div>`,document.documentElement.appendChild(n),a.getElementById("fc27Fab").onclick=()=>f(!0),a.getElementById("fc27Close").onclick=()=>f(!1),u(a.getElementById("fc27Fab")),await vt(a,Qe,{touch:!0,version:Ye,onMinimize:()=>f(!1),onProgress:h=>{let y=a.getElementById("fc27Fab");y.textContent=h&&h.found<h.total?`${h.found}/${h.total}`:"SBC",y.classList.toggle("done",!!h&&h.found>=h.total)}}))}function u(h){let y=0,L=0,E=!1;try{let I=Number(localStorage.getItem("fc27sbc:fabBottom"));I>0&&(h.style.bottom=`${I}px`)}catch{}h.addEventListener("pointerdown",I=>{y=I.clientY,L=parseFloat(getComputedStyle(h).bottom),E=!1,h.setPointerCapture(I.pointerId)}),h.addEventListener("pointermove",I=>{if(!h.hasPointerCapture(I.pointerId))return;let D=y-I.clientY;Math.abs(D)>6&&(E=!0),E&&(h.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,L+D))}px`)}),h.addEventListener("pointerup",()=>{if(E){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(h.style.bottom)))}catch{}h.addEventListener("click",I=>I.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function f(h){await s(),t=h,a.getElementById("fc27App").classList.toggle("closed",!t),a.getElementById("fc27Fab").classList.toggle("hide",t)}window.__fc27sbc={open:()=>f(!0),close:()=>f(!1),toggle:()=>f(!t)};let m=()=>window.__fc27sbcOpen?f(!0):s();document.body?m():document.addEventListener("DOMContentLoaded",m,{once:!0})})();})();
