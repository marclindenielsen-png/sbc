// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.4.0
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function Be(o){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let a=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile)|players\.json/i,u=(r,i)=>{try{window.postMessage({__fc27sbc:!0,url:String(r),body:i},window.location.origin)}catch{}},t={club:new Set,league:new Set,nation:new Set},$={club:new Set,league:new Set,nation:new Set},y=[2027,2026,2025],l={club:r=>y.flatMap(i=>[`global.teamFull.${i}.team${r}`,`global.teamabbr15.${i}.team${r}`]).concat([`global.teamFull.team${r}`,`global.teamabbr15.team${r}`]),league:r=>y.flatMap(i=>[`global.leagueFull.${i}.league${r}`,`global.leagueabbr15.${i}.league${r}`]).concat([`global.leagueFull.league${r}`]),nation:r=>[`search.nationName.nation${r}`,`global.nationFull.nation${r}`,`global.nationName.nation${r}`]},p={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},b=null;function f(){if(b)return b;let r=window.services&&window.services.Localization;if(!r)return null;let i=new Set,c=(g,d)=>{if(!g||typeof g!="object"||i.has(g)||d>3)return null;i.add(g);let m;try{m=Object.keys(g)}catch{return null}if(m.length>2e3&&m.slice(0,50).filter(C=>C.includes(".")&&typeof g[C]=="string").length>25)return g;for(let C of m.slice(0,200)){let _;try{_=g[C]}catch{continue}let z=c(_,d+1);if(z)return z}return null};return b=c(r,0),b}function x(r){let i=window.services&&window.services.Localization;try{let c=f();if(c&&typeof c[r]=="string")return c[r];if(i&&typeof i.localize=="function"){let g=i.localize(r);if(typeof g=="string"&&g&&g!==r&&!g.includes(r))return g}}catch{}return null}let S=null;function E(){let r={club:{},league:{},nation:{}},i=0,c=f();for(let g of Object.keys(t))for(let d of t[g]){if($[g].has(d))continue;let m=null;for(let C of l[g](d))if(m=x(C),m)break;if(!m&&c){let C=new RegExp(`\\D${d}$`),_=Object.keys(c).find(z=>p[g].test(z)&&C.test(z));_&&(m=c[_])}m&&(r[g][d]=m,$[g].add(d),i++)}if(i&&window.postMessage({__fc27sbc:!0,labels:r},window.location.origin),c&&!E.sampled){E.sampled=!0;let g=Object.keys(c).filter(d=>/team|league|nation/i.test(d)).slice(0,60);window.postMessage({__fc27sbc:!0,locSample:g.map(d=>[d,c[d]])},window.location.origin)}}function T(r,i){i==null||i===0||$[r].has(i)||(t[r].add(i),clearTimeout(S),S=setTimeout(E,500))}function A(r){try{let i=[].concat(r.itemData||[]).concat((r.squad&&r.squad.players||[]).map(c=>c.itemData).filter(Boolean));for(let c of i)T("club",c.teamid),T("league",c.leagueId),T("nation",c.nation);for(let c of r.challenges||[])for(let g of c.elgReq||[])g.type==="CLUB_ID"&&T("club",g.eligibilityValue),g.type==="LEAGUE_ID"&&T("league",g.eligibilityValue),g.type==="NATION_ID"&&T("nation",g.eligibilityValue)}catch{}}window.addEventListener("message",r=>{if(!(r.source!==window||!r.data||!r.data.__fc27sbcWant))for(let i of Object.keys(t))for(let c of r.data.__fc27sbcWant[i]||[])T(i,c)});let U=u,X=(r,i)=>{A(i),U(r,i)},Q=/\/ut\/game\/[^/?]+\/(sbs\/challenge|item)/i,W=(r,i,c,g)=>{try{let d=null;if(typeof g=="string"&&g.length<2e4)try{d=JSON.parse(g)}catch{}window.postMessage({__fc27sbc:!0,action:{method:String(r||"GET").toUpperCase(),url:String(i),status:c,body:d}},window.location.origin)}catch{}},k=window.fetch;window.fetch=async function(...r){let i=await k.apply(this,r);try{let c=r[0],g=typeof c=="string"?c:c&&c.url||String(c),d=r[1]&&r[1].method||c&&typeof c=="object"&&c.method||"GET";a.test(g)&&i.clone().json().then(m=>X(g,m)).catch(()=>{}),String(d).toUpperCase()!=="GET"&&Q.test(g)&&W(d,g,i.status,r[1]&&r[1].body)}catch{}return i};let v=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(r,i,...c){return this.__fc27Url=i,this.__fc27Method=r,v.call(this,r,i,...c)};let n=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...r){return this.addEventListener("load",()=>{try{let i=String(this.__fc27Url||""),c=String(this.__fc27Method||"GET").toUpperCase();if(c!=="GET"&&Q.test(i)&&W(c,i,this.status,r[0]),!a.test(i))return;let g=null;this.responseType==="json"?g=this.response:(this.responseType===""||this.responseType==="text")&&(g=JSON.parse(this.responseText)),g&&X(i,g)}catch{}}),n.apply(this,r)}})(),(()=>{let a={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},sbcSquads:{},lastSubmit:null,unknownUrls:[]},u=!1,t=new Set,$=null,y=[];o.storage.local.get(["club","sets","challenges","names","samples","labels","sbcSquads"]).then(n=>{Object.assign(a,{club:n.club||{},sets:n.sets||{},challenges:n.challenges||{},names:n.names||{},samples:n.samples||{},labels:{club:{},league:{},nation:{},...n.labels||{}},sbcSquads:n.sbcSquads||{}});for(let[r,i]of Object.entries(a.club))(!i||!i.id||i.id==="0"||!(i.rating>0))&&(delete a.club[r],t.add("club"));u=!0,y.splice(0).forEach(k),p()}),o.storage.onChanged.addListener((n,r)=>{if(r==="local")for(let i of["club","sets","challenges","names"])n[i]&&!t.has(i)&&(a[i]=n[i].newValue||{})});function l(n){t.add(n),p()}function p(){!u||t.size===0||(clearTimeout($),$=setTimeout(()=>{let n={};for(let r of t)n[r]=a[r];t=new Set,n.lastUpdate=Date.now(),o.storage.local.set(n)},400))}function b(n,r,i){let c=(g,d=0)=>{if(Array.isArray(g))return g.slice(0,2).map(m=>c(m,d+1));if(g&&typeof g=="object"&&d<5){let m={};for(let[C,_]of Object.entries(g))m[C]=c(_,d+1);return m}return g};a.samples[n]={url:r.replace(/\?.*$/,""),at:Date.now(),body:c(i)},l("samples")}let f=/evol|upgrade|academy|evo(?![a-z])/i;function x(n){for(let[r,i]of Object.entries(n))if(!(!f.test(r)||/(able|eligible|eligibility|slots?|count)$/i.test(r))&&!(i==null||i===!1||i===0||i==="")&&!(Array.isArray(i)&&!i.length)&&!(typeof i=="object"&&!Array.isArray(i)&&!Object.keys(i).length))return!0;return!1}let S=new Set;function E(n){let r=!1;for(let i of Object.keys(n))S.has(i)||(S.add(i),r=!0);f.test(Object.keys(n).join(" "))&&x(n)&&!a.samples.evoItem&&(a.samples.evoItem={at:Date.now(),body:n},r=!0),r&&(a.samples.itemKeys=[...S],l("samples"))}function T(n){if(!n||typeof n!="object")return null;let r=n.itemType||n.type;if(r&&r!=="player"||!n.id||!(Number(n.rating)>0)||n.itemState==="invalid"||!n.preferredPosition&&!Array.isArray(n.possiblePositions))return null;let i=n.preferredPosition||n.position||null;return E(n),{evo:x(n),id:String(n.id),assetId:n.assetId??null,resourceId:n.resourceId??n.definitionId??null,rating:Number(n.rating),nation:n.nation??n.nationId??null,league:n.leagueId??n.league??null,club:n.teamid??n.teamId??n.clubId??null,rarity:n.rareflag??n.rarityId??0,position:i,positions:Array.isArray(n.possiblePositions)&&n.possiblePositions.length?n.possiblePositions:i?[i]:[],untradeable:!!n.untradeable,loan:!!n.loans||Number(n.loans)>0,inStorage:!1}}function A(n,r={}){let i=0;for(let c of n||[]){let g=T(c);!g||g.loan||(a.club[g.id]={...a.club[g.id],...g,...r,seen:Date.now()},i++)}i&&l("club")}function U(n,r){if(!r||typeof r!="object")return;if(/players\.json/i.test(n)){for(let c of[r.Players,r.LegendsPlayers])for(let g of c||[])g&&g.id!=null&&(a.names[g.id]=g.c||[g.f,g.l].filter(Boolean).join(" "));l("names");return}if(/\/club(\b|\/|\?|$)/.test(n)&&Array.isArray(r.itemData)){A(r.itemData),b("club",n,r);return}if(/storagepile/i.test(n)&&Array.isArray(r.itemData)){A(r.itemData,{inStorage:!0}),b("storage",n,r);return}if(/\/sbs\/sets/.test(n)&&Array.isArray(r.categories)){for(let c of r.categories)for(let g of c.sets||[])a.sets[g.setId]={setId:g.setId,name:g.name,category:c.name,challengesCount:g.challengesCount};l("sets"),b("sets",n,r);return}let i=n.match(/\/sbs\/setId\/(\d+)\/challenges/);if(i&&Array.isArray(r.challenges)){for(let c of r.challenges)a.challenges[c.challengeId]={challengeId:c.challengeId,setId:Number(i[1]),name:c.name,formation:c.formation||a.challenges[c.challengeId]?.formation||null,status:c.status||null,elgReq:c.elgReq||[],elgOperation:c.elgOperation||"AND"};l("challenges"),b("challenges",n,r);return}if(/\/sbs\/challenge\/\d+\/squad/.test(n)&&r.squad&&Array.isArray(r.squad.players)){A(r.squad.players.map(d=>d.itemData).filter(Boolean));let c=n.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],g=a.challenges[c];g&&!g.formation&&r.squad.formation&&(g.formation=r.squad.formation,l("challenges")),X(c,r.squad.players.map(d=>d.itemData&&d.itemData.id)),b("challengeSquad",n,r)}}function X(n,r){let i=(r||[]).filter(c=>c&&String(c)!=="0").map(String);a.sbcSquads[n]=i,l("sbcSquads")}function Q(n,r){let i=0;for(let c of n||[])a.club[String(c)]&&(delete a.club[String(c)],i++);return i&&l("club"),i}function W(n,r){let i=a.samples.actions||[];i.unshift({at:Date.now(),method:n.method,url:n.url.replace(/\?.*$/,""),status:n.status,note:r,bodyKeys:n.body&&typeof n.body=="object"?Object.keys(n.body):null}),a.samples.actions=i.slice(0,30),l("samples")}function k(n){if(!n||!n.url)return;let r=n.status>=200&&n.status<300,i=n.url.replace(/\?.*$/,""),c=n.body,g=i.match(/\/sbs\/challenge\/(\d+)\/squad$/);if(g){r&&c&&Array.isArray(c.players)&&X(g[1],c.players.map(d=>d&&d.itemData&&d.itemData.id)),W(n,"squad");return}if(g=i.match(/\/sbs\/challenge\/(\d+)$/),g&&n.method==="PUT"){if(!r){W(n,"submit-fejl");return}let d=g[1],m=Q(a.sbcSquads[d],"sbc");a.challenges[d]&&(a.challenges[d].status="COMPLETED",l("challenges")),delete a.sbcSquads[d],l("sbcSquads"),a.lastSubmit={challengeId:d,removed:m,at:Date.now()},l("lastSubmit"),W(n,`submit: ${m} fjernet`);return}if(!/\/item(\/|$)/.test(i)||!r){W(n,r?"ukendt":"fejl");return}if(n.method==="DELETE"){let d=[],m=i.match(/\/item\/(\d+)$/);m&&d.push(m[1]);let C=n.url.match(/[?&]itemIds=([\d,%C]+)/i);C&&d.push(...decodeURIComponent(C[1]).split(","));let _=Q(d,"quicksell");W(n,`quicksell: ${_} fjernet`);return}if(n.method==="PUT"&&c&&Array.isArray(c.itemData)){let d=0;for(let m of c.itemData){if(!m||!m.id||!a.club[String(m.id)])continue;let C=String(m.pile||"").toLowerCase();if(C==="club"){a.club[String(m.id)].inStorage=!1,l("club");continue}if(C==="storage"){a.club[String(m.id)].inStorage=!0,l("club");continue}C&&(delete a.club[String(m.id)],d++,l("club"))}W(n,`flyt: ${d} fjernet`);return}W(n,"ukendt")}window.addEventListener("message",n=>{if(!(n.source!==window||!n.data||n.data.__fc27sbc!==!0))try{if(n.data.labels){for(let r of["club","league","nation"])Object.assign(a.labels[r],n.data.labels[r]||{});l("labels");return}if(n.data.locSample){a.samples.loc={at:Date.now(),body:n.data.locSample},l("samples");return}if(n.data.action){u?k(n.data.action):y.push(n.data.action);return}U(n.data.url,n.data.body)}catch(r){console.warn("[FC27 SBC]",r)}});function v(){let n={club:new Set,league:new Set,nation:new Set};for(let i of Object.values(a.club))for(let c of["club","league","nation"])i[c]!=null&&!a.labels[c][i[c]]&&n[c].add(i[c]);for(let i of Object.values(a.challenges))for(let c of i.elgReq||[])c.type==="CLUB_ID"&&!a.labels.club[c.eligibilityValue]&&n.club.add(c.eligibilityValue);let r={};for(let i of Object.keys(n))r[i]=[...n[i]];window.postMessage({__fc27sbcWant:r},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(n=>setTimeout(()=>u&&v(),n))})()}var Re="0.4.0";var _e="fc27sbc:",we=new Set;function ct(o){try{let a=localStorage.getItem(_e+o);return a==null?void 0:JSON.parse(a)}catch{return}}var ye={async get(o){let a=Array.isArray(o)?o:[o],u={};for(let t of a){let $=ct(t);$!==void 0&&(u[t]=$)}return u},async set(o){let a={};for(let[u,t]of Object.entries(o)){try{localStorage.setItem(_e+u,JSON.stringify(t))}catch($){console.warn("[FC27 SBC] kunne ikke gemme",u,$)}a[u]={newValue:t}}setTimeout(()=>we.forEach(u=>{try{u(a,"local")}catch(t){console.warn(t)}}),0)}},Oe={storage:{local:ye,onChanged:{addListener:o=>we.add(o)}}},Ne={get:o=>ye.get(o),set:o=>ye.set(o),watch:o=>we.add((a,u)=>u==="local"&&o(a))};function ze(o){if(!o.length)return 0;let a=o.reduce(($,y)=>$+y,0),u=a/11,t=0;for(let $ of o)$>u&&(t+=$-u);return Math.floor(Math.round(a+t)/11)}function ce(o){return o>=75?3:o>=65?2:1}var dt={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},pt={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},ut={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},Pe={club:["Klub",dt],league:["Liga",pt],nation:["Nation",ut]},ke={club:{},league:{},nation:{}};function De(o){for(let a of Object.keys(ke))ke[a]={...o?.[a]||{}}}function me(o,a){return a==null?null:ke[o]?.[a]||Pe[o]?.[1][a]||null}function J(o,a){return a==null?"":me(o,a)||`${Pe[o]?.[0]||""} #${a}`}var Ue=o=>{let a=String(o||"").toUpperCase();return a==="LOWER"||a==="LESS"||a==="MAX"?"max":a==="EXACT"||a==="EQUAL"?"exact":"min"},je={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},ft={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},gt={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},qe=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),bt={0:"min",1:"max",2:"exact"},mt={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},Fe={1:"bronze",2:"sølv",3:"guld"},ee={min:"min.",max:"maks.",exact:"præcis"};function Se(o=[]){let a=new Map;for(let t of o){let $=t.eligibilitySlot??Symbol("slot");a.has($)||a.set($,[]),a.get($).push(t)}let u=[];for(let t of a.values()){let $=t.find(S=>S.type==="SCOPE"),y=$?bt[Number($.eligibilityValue)]||"min":null,l=t.find(S=>qe.has(S.type)),p=l?Number(l.eligibilityValue):t.find(S=>S.count!=null)?.count,b=y||(l?Ue(l.scope):"min"),f=t.filter(S=>!qe.has(S.type)&&S.type!=="SCOPE");if(l&&!f.length)continue;let x=f.find(S=>je[S.type])?.type;if(x){let S=je[x],E=f.filter(A=>A.type===x).map(A=>Number(A.eligibilityValue)),T=p??1;u.push({kind:"count",filter:{field:S,values:E},op:b,n:T,desc:`${ee[b]} ${T} spiller(e) fra ${E.map(A=>S==="rarity"?`sjældenhed ${A}`:J(S,A)).join(" / ")}`});continue}for(let S of f){let E=Number(S.eligibilityValue),T=l?"exact":y||Ue(S.scope);switch(S.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":u.push({kind:"rating",op:T,n:E,desc:`Holdrating ${ee[T]} ${E}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":u.push({kind:"chem",op:T,n:E,desc:`Holdkemi ${ee[T]} ${E}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":u.push({kind:"playerChem",n:E,desc:`Kemi pr. spiller min. ${E}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let A={level:E,op:T};p!=null?u.push({kind:"count",filter:A,op:b,n:p,desc:`${ee[b]} ${p} spiller(e) ${ee[T]} ${Fe[E]||E}`}):u.push({kind:"perPlayer",filter:A,desc:`Alle spillere ${ee[T]} ${Fe[E]||E}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let A=S.type==="PLAYER_MIN_OVR"?"min":S.type==="PLAYER_MAX_OVR"?"max":"exact",U={ovr:E,op:A};p!=null?u.push({kind:"count",filter:U,op:b,n:p,desc:`${ee[b]} ${p} spiller(e) med rating ${ee[A]} ${E}`}):u.push({kind:"perPlayer",filter:U,desc:`Alle spillere rating ${ee[A]} ${E}`});break}case"PLAYER_RARITY_GROUP":{let A=p??1;u.push({kind:"count",filter:{rare:!0},op:b,n:A,desc:`${ee[b]} ${A} sjældne spiller(e) (antaget, gruppe ${E})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let A=ft[S.type];u.push({kind:"same",field:A,op:T,n:E,desc:`${ee[T]} ${E} spillere fra samme ${mt[A]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let A=gt[S.type],U={nation:"nationer",league:"ligaer",club:"klubber"}[A];u.push({kind:"distinct",field:A,op:T,n:E,desc:`Antal forskellige ${U}: ${ee[T]} ${E}`});break}default:u.push({kind:"unknown",raw:S,desc:`Ikke understøttet krav: ${S.type} = ${S.eligibilityValue} (${S.scope||""}) — tjek selv`})}}}return u}var He=(o,a,u)=>a==="max"?o<=u:a==="exact"?o===u:o>=u,de=(o,a,u)=>a==="max"?Math.max(0,o-u):a==="exact"?Math.abs(o-u):Math.max(0,u-o);function oe(o,a){return a.field?a.values.includes(Number(o[a.field])):a.level!=null?He(ce(o.rating),a.op,a.level):a.ovr!=null?He(o.rating,a.op,a.ovr):a.rare?Number(o.rarity)!==0:!0}function Ve(o,a,u){return o.map(t=>{let $=null,y=0;switch(t.kind){case"rating":$=u.rating,y=de($,t.op,t.n)*3;break;case"chem":$=u.chem.total,y=de($,t.op,t.n);break;case"playerChem":$=Math.min(...u.chem.per),y=u.chem.per.reduce((l,p)=>l+Math.max(0,t.n-p),0);break;case"count":$=a.filter(l=>oe(l,t.filter)).length,y=de($,t.op,t.n);break;case"perPlayer":$=a.filter(l=>!oe(l,t.filter)).length,y=$;break;case"same":{let l=new Map;for(let p of a)p[t.field]!=null&&l.set(p[t.field],(l.get(p[t.field])||0)+1);$=l.size?Math.max(...l.values()):0,y=de($,t.op,t.n);break}case"distinct":{let l=new Set(a.map(b=>b[t.field]).filter(b=>b!=null)).size,p=a.filter(b=>b[t.field]==null).length;$=t.op==="min"?l:l+p,y=de($,t.op,t.n);break}default:return{c:t,ok:null,actual:null,gap:0}}return{c:t,ok:y===0,actual:$,gap:y}})}var G=["GK","RB","CB","CB","LB"],se=["GK","CB","CB","CB"],pe=["GK","RWB","CB","CB","CB","LWB"],re={433:[...G,"CM","CM","CM","RW","ST","LW"],"433a":[...G,"CDM","CM","CM","RW","ST","LW"],"433b":[...G,"CDM","CDM","CM","RW","ST","LW"],"433c":[...G,"CM","CM","CAM","RW","ST","LW"],"433d":[...G,"CDM","CM","CM","RW","ST","LW"],4231:[...G,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...G,"CDM","CDM","RM","CAM","LM","ST"],442:[...G,"RM","CM","CM","LM","ST","ST"],"442a":[...G,"RM","CDM","CDM","LM","ST","ST"],4141:[...G,"CDM","RM","CM","CM","LM","ST"],41212:[...G,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...G,"CDM","CM","CM","CAM","ST","ST"],4222:[...G,"CDM","CDM","CAM","CAM","ST","ST"],424:[...G,"CM","CM","RW","ST","ST","LW"],4312:[...G,"CM","CM","CM","CAM","ST","ST"],4321:[...G,"CM","CM","CM","CAM","CAM","ST"],4411:[...G,"RM","CM","CM","LM","CAM","ST"],"4411a":[...G,"RM","CM","CM","LM","CAM","ST"],451:[...G,"RM","CM","CAM","CAM","LM","ST"],"451a":[...G,"RM","CM","CM","CM","LM","ST"],4132:[...G,"CDM","RM","CM","LM","ST","ST"],352:[...se,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...se,"RM","CM","CM","LM","RW","ST","LW"],3412:[...se,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...se,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...se,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...se,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...pe,"CM","CM","CM","ST","ST"],5212:[...pe,"CM","CM","CAM","ST","ST"],5221:[...pe,"CM","CM","RW","ST","LW"],523:[...pe,"CM","CM","RW","ST","LW"],541:[...pe,"RM","CM","CM","LM","ST"]},We=2118;function Ce(o){let a=String(o||"").trim().toLowerCase();if(!a)return null;let u=a.match(/\((\d)\)/),t=a.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!t)return null;let $=u?"abcde"[Number(u[1])-2]||"":(a.match(/\d([a-e])$/)||[])[1]||"";return re[t+$]?t+$:re[t]?t:null}function ue(o){if(!o)return"";let a=String(o).match(/^(\d+)([a-e]?)$/);if(!a)return String(o);let u=a[2]?` (${"abcde".indexOf(a[2])+2})`:"";return a[1].split("").join("-")+u}function Ke(o){return re[Ce(o)]||re[433]}var Me=(o,[a,u,t])=>o>=t?3:o>=u?2:o>=a?1:0;function ht(o,a,u=!1){let t=new Array(a.length).fill(-1),$=(b,f)=>u||(b.positions||[]).includes(a[f]),y=(b,f)=>{for(let x=0;x<a.length;x++)if(!(f[x]||!$(o[b],x))&&(f[x]=!0,t[x]===-1||y(t[x],f)))return t[x]=b,!0;return!1},l=o.map((b,f)=>f).sort((b,f)=>(o[b].positions?.length||0)-(o[f].positions?.length||0));for(let b of l)y(b,new Array(a.length).fill(!1));let p=new Array(o.length).fill(-1);return t.forEach((b,f)=>{b!==-1&&(p[b]=f)}),p}function Ye(o,a,u=!1){let t=ht(o,a,u),$=new Map,y=new Map,l=new Map,p=(f,x,S=1)=>{x!=null&&f.set(x,(f.get(x)||0)+S)};o.forEach((f,x)=>{if(t[x]===-1)return;let S=f.league===We;p($,f.club),p(y,f.nation,S?2:1),S||p(l,f.league)});let b=o.map((f,x)=>{if(t[x]===-1)return 0;if(f.league===We)return 3;let S=Me($.get(f.club)||0,[2,5,7])+Me(y.get(f.nation)||0,[2,5,8])+Me(l.get(f.league)||0,[3,5,8]);return Math.min(3,S)});return{total:b.reduce((f,x)=>f+x,0),per:b,slotOf:t}}var xt={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},he=["club","league","nation"];function vt(o,a){let u=o.rating<75?.2+(o.rating-45)/100:Math.pow(1.35,o.rating-75);return Number(o.rarity)>1?u*=2.5:Number(o.rarity)===1&&(u*=1.15),o.untradeable||(u*=a.tradeablePenalty),o.inStorage&&a.preferStorage!==!1&&(u*=.4),u}var yt=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],wt=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function kt(o){return(o<75?.3+(o-55)*.02:Math.pow(1.35,o-75))*2.2+2}var St=25,Mt=new Set([13,16,19,31,53]),Ct=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function Lt(o){if(o.generic)return 0;let a=1;return o.required&&(a+=St),o.club!=null&&Ct.has(Number(o.club))&&(a+=10),o.league!=null&&Mt.has(Number(o.league))&&(a+=3),o.nation!=null&&(a+=.5),a}var fe=(o,a)=>[...o.entries()].sort((u,t)=>t[1]-u[1]).slice(0,a).map(([u])=>u),ie=(o,a)=>o.set(a,(o.get(a)||0)+1);function $t(o,a,u,t){let $=new Map,y=new Map,l=new Map,p=new Map,b=new Map;for(let k of o)k.club!=null&&ie($,k.club),k.nation!=null&&ie(y,k.nation),k.club!=null&&k.league!=null&&k.nation!=null&&ie(l,`${k.club}|${k.league}|${k.nation}`),k.league!=null&&k.nation!=null&&ie(p,`${k.league}|${k.nation}`),k.club!=null&&k.league!=null&&ie(b,`${k.club}|${k.league}`);let f=k=>{let v=null,n=0;for(let[r,i]of b){let[c,g]=r.split("|");Number(c)===Number(k)&&i>n&&(n=i,v=Number(g))}return v},x=k=>k==="null"?null:Number(k),S=new Map,E=k=>{let v=`${k.club}|${k.league}|${k.nation}`;S.has(v)||S.set(v,k)},T=new Set,A=new Map;for(let k of a){let v=k.filter;if(k.kind!=="count"||v?.field!=="club"||k.op==="max")continue;let n=v.values.map(Number);n.forEach(c=>T.add(c));let r=new Set(t.filter(c=>n.includes(Number(c.club))).map(ge)).size,i=Math.max(0,k.n-r);if(i)for(let c of n)A.set(c,Math.max(A.get(c)||0,i))}for(let k of a){let v=k.filter;if(!(k.kind!=="count"||!v?.field))for(let n of v.values){if(v.field==="club"&&(A.has(Number(n))?E({club:n,league:f(n),nation:null,required:A.get(Number(n))}):T.has(Number(n))||E({club:n,league:f(n),nation:null})),v.field==="league"){E({club:null,league:n,nation:null});for(let[r]of[...p].filter(([i])=>x(i.split("|")[0])===n).sort((i,c)=>c[1]-i[1]).slice(0,3))E({club:null,league:n,nation:x(r.split("|")[1])})}if(v.field==="nation"){E({club:null,league:null,nation:n});for(let[r]of[...p].filter(([i])=>x(i.split("|")[1])===n).sort((i,c)=>c[1]-i[1]).slice(0,3))E({club:null,league:x(r.split("|")[0]),nation:n})}}}let U=k=>!T.has(Number(k));for(let k of fe(l,40)){let[v,n,r]=k.split("|").map(x);U(v)&&E({club:v,league:n,nation:r})}for(let k of fe($,14))U(k)&&E({club:k,league:f(k),nation:null});for(let k of fe(p,20)){let[v,n]=k.split("|").map(x);E({club:null,league:v,nation:n})}for(let k of fe(y,8))E({club:null,league:null,nation:k});E({club:null,league:null,nation:null,generic:!0});let X=a.some(k=>k.kind==="count"&&(k.filter?.rare||k.filter?.field==="rarity")),Q=[],W=0;for(let k of S.values())for(let v of wt)for(let n of X&&(k.generic||k.club!=null)?[0,1]:[0]){let r={id:`buy-${W++}`,placeholder:!0,rating:v,rarity:n,untradeable:!1,club:k.club,league:k.league,nation:k.nation,positions:yt,requiredClub:!!k.required,maxUses:k.required||null,generic:!!k.generic};u.every(i=>oe(r,i.filter))&&Q.push({p:r,cost:(kt(v)+Lt(k))*(n?1.3:1)})}return Q}function Tt(o){if(o==null)return Math.random;let a=o>>>0;return()=>(a=a*1664525+1013904223>>>0)/4294967296}var ge=o=>String(o.assetId??o.resourceId??o.id),At=15;function Xe(o,a,u={}){let t={...xt,...u},$=Tt(t.seed),y=Ke(t.formation),l=y.length,p=a.filter(v=>v.kind==="perPlayer"),b=a.filter(v=>v.kind!=="perPlayer"&&v.kind!=="unknown"),f=new Set(t.excludeIds.map(String)),x=new Map;for(let v of o){if(v.loan||f.has(String(v.id))||v.rating>t.maxRating||t.excludeSpecial&&Number(v.rarity)>1||t.onlyUntradeable&&!v.untradeable||!p.every(i=>oe(v,i.filter)))continue;let n=vt(v,t),r=ge(v);(!x.has(r)||x.get(r).cost>n)&&x.set(r,{p:v,cost:n})}let S=[...x.values()],E=t.allowBuy&&t.maxBuys>0?$t(o,b,p,S.map(v=>v.p)):[],T=[...S,...E];if(S.length<l&&!E.length)return{feasible:!1,error:`Kun ${S.length} brugbare spillere fundet (skal bruge ${l}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let A={slots:y,soft:b,opt:t,rand:$,size:l},U=Le(T,A,t.iterations,t.restarts),X=Et(S,E,b);if(X.length){let v=Math.max(3e3,Math.round(t.iterations/3));for(let n of X){let r=T.filter(c=>n.every(([g,d])=>c.p[g]!=null&&d.has(c.p[g])));if(r.length<2||r.filter(c=>!c.p.placeholder).length<l&&!r.some(c=>c.p.placeholder))continue;let i=Le(r,A,v,1);i&&Ge(i,U)&&(U=i)}}for(let v=0;v<3&&U&&U.s.viol>0;v++){let n=Le(T,A,t.iterations,2);n&&Ge(n,U)&&(U=n)}if(!U)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:Q,s:W}=U;return{overBuyLimit:Q.filter(v=>v.placeholder).length>t.maxBuys,buyLimit:t.maxBuys,feasible:W.viol===0,violation:W.viol,rating:W.rating,chem:W.chem.total,cost:Math.round(W.cost*10)/10,buys:Q.filter(v=>v.placeholder).length,slots:y,squad:Q.map((v,n)=>({player:v,slotIndex:W.chem.slotOf[n],slot:W.chem.slotOf[n]>=0?y[W.chem.slotOf[n]]:"—",chem:W.chem.per[n]})),checks:[...W.res,...a.filter(v=>v.kind==="perPlayer").map(v=>({c:v,ok:!0,actual:null})),...a.filter(v=>v.kind==="unknown").map(v=>({c:v,ok:null,actual:null}))],candidates:T.length}}var Ge=(o,a)=>a?o?o.s.viol===0!=(a.s.viol===0)?o.s.viol===0:o.s.viol===0?o.s.cost<a.s.cost:o.s.total<a.s.total:!1:!0;function Et(o,a,u){let t=u.filter(p=>p.kind==="distinct"&&p.op!=="min"&&p.n<=5&&he.includes(p.field));if(!t.length)return[];let $=[];for(let p of t){let b=new Map;for(let{p:T}of o)T[p.field]!=null&&ie(b,T[p.field]);for(let{p:T}of a)T[p.field]!=null&&!b.has(T[p.field])&&b.set(T[p.field],.5);let f=fe(b,p.n<=2?8:7),x=Math.min(p.n,f.length),S=[],E=(T,A)=>{if(A.length===x){S.push(A.slice());return}for(let U=T;U<f.length;U++)A.push(f[U]),E(U+1,A),A.pop()};E(0,[]),$.push(S.map(T=>[p.field,new Set(T)]))}let y=[[]];for(let p of $){let b=[];for(let f of y)for(let x of p)b.push([...f,x]);y=b}let l=p=>o.filter(({p:b})=>p.every(([f,x])=>x.has(b[f]))).length;return y.map(p=>({combo:p,n:l(p)})).sort((p,b)=>b.n-p.n).slice(0,14).map(p=>p.combo)}function Le(o,a,u,t){let{slots:$,soft:y,opt:l,rand:p,size:b}=a;if(!o.length)return null;let f=d=>d&&d.length?d[Math.floor(p()*d.length)]:void 0,x=new Map,S=new Map,E={club:new Map,league:new Map,nation:new Map};o.forEach((d,m)=>{x.has(d.p.rating)||x.set(d.p.rating,[]),x.get(d.p.rating).push(m);for(let C of d.p.positions||[])S.has(C)||S.set(C,[]),S.get(C).push(m);for(let C of he){let _=E[C];_.has(d.p[C])||_.set(d.p[C],[]),_.get(d.p[C]).push(m)}});let T=o.map((d,m)=>m).sort((d,m)=>o[d].cost-o[m].cost),A=T.slice(0,Math.min(T.length,250)),U=new Map;for(let d of y)d.kind==="count"&&d.filter&&U.set(d,o.map((m,C)=>oe(m.p,d.filter)?C:-1).filter(m=>m>=0));let X=(d,m=A,C=40)=>{for(let _=0;_<C;_++){let z=m[Math.floor(p()*m.length)];if(z!==void 0&&d(o[z].p))return z}for(let _=0;_<C;_++){let z=T[Math.floor(p()*T.length)];if(d(o[z].p))return z}},Q=120,W=d=>{let m=d.map(N=>o[N].p),C=ze(m.map(N=>N.rating)),_=Ye(m,$,l.ignorePositions),z=Ve(y,m,{rating:C,chem:_}),R=0,j=new Map;for(let N of d)o[N].p.placeholder&&(R++,ie(j,N));let q=0;for(let[N,K]of j){let Y=o[N].p.maxUses;Y&&K>Y&&(q+=(K-Y)*2)}let H=_.slotOf.filter(N=>N<0).length,F=z.reduce((N,K)=>N+K.gap,0)+q,O=d.reduce((N,K)=>N+o[K].cost,0)+Math.max(0,R-l.maxBuys)*At;return{total:O+Q*F+H*2,viol:F,cost:O,rating:C,chem:_,res:z}},k=(d,m,C)=>{if(o[C].p.placeholder)return!1;let _=ge(o[C].p);return d.some((z,R)=>R!==m&&!o[z].p.placeholder&&ge(o[z].p)===_)},v=(d,m)=>{let C=new Map;return d.forEach((_,z)=>{let R=_[m];C.has(R)||C.set(R,[]),C.get(R).push(z)}),C},n=(d,m,C)=>{let _=m.map(R=>o[R].p),z=d.c;switch(z.kind){case"rating":{if(d.actual>=z.n)return null;let R=_.map((H,F)=>F).sort((H,F)=>_[H].rating-_[F].rating),j=R[Math.floor(p()*Math.min(4,R.length))],q=_[j].rating+1+Math.floor(p()*5);return[j,f(x.get(q))??X(H=>H.rating>=q)]}case"chem":case"playerChem":{let R=C.chem.per,j=R.map((N,K)=>K).sort((N,K)=>R[N]-R[K]),q=j[Math.floor(p()*Math.min(3,j.length))],H=he[Math.floor(p()*3)],F=[...v(_,H).entries()].filter(([N])=>N!=null).sort((N,K)=>K[1].length-N[1].length);if(!F.length)return null;let O=F[Math.floor(p()*Math.min(2,F.length))][0];return[q,f(E[H].get(O))]}case"count":{let R=U.get(z)||[],j=_.map(H=>oe(H,z.filter));if(d.actual<z.n){let H=j.map((F,O)=>F?-1:O).filter(F=>F>=0);return H.length?[f(H),f(R)]:null}let q=j.map((H,F)=>H?F:-1).filter(H=>H>=0);return q.length?[f(q),X(H=>!oe(H,z.filter))]:null}case"same":{let R=z.field,j=[...v(_,R).entries()].filter(([O])=>O!=null).sort((O,N)=>N[1].length-O[1].length);if(!j.length)return null;let[q,H]=j[0];if(d.actual<z.n){let O=_.map((N,K)=>N[R]!==q?K:-1).filter(N=>N>=0);return O.length?[f(O),f(E[R].get(q))]:null}let F=new Set(j.map(([O])=>O).filter(O=>O!==q));return[f(H),X(O=>O[R]!=null&&O[R]!==q&&(F.size===0||F.has(O[R])||p()<.3))]}case"distinct":{let R=z.field,j=v(_,R),q=[...j.entries()].filter(([O])=>O!=null).sort((O,N)=>O[1].length-N[1].length);if(d.actual>z.n){let O=j.get(null)||j.get(void 0)||[],N=O.length?O:q[0]?.[1];if(!N?.length)return null;let K=q.filter(([,Z])=>Z!==N).map(([Z])=>Z);if(!K.length)return null;let Y=K[K.length-1-Math.floor(p()*Math.min(2,K.length))];return[f(N),f(E[R].get(Y))]}let H=q[q.length-1];if(!H)return null;let F=new Set(q.map(([O])=>O));return[f(H[1]),X(O=>O[R]!=null&&!F.has(O[R]))]}default:return null}},r=d=>{let m=[],C=new Set,_=d===0?T:T.slice(0,80).sort(()=>p()-.5).concat(T);for(let R of _){if(m.length>=b)break;let j=o[R].p;if(!j.placeholder){let q=ge(j);if(C.has(q))continue;C.add(q)}m.push(R)}let z=T.filter(R=>o[R].p.placeholder);for(;m.length<b&&z.length;)m.push(f(z));return m.length===b?m:null},i=null,c=null;for(let d=0;d<t;d++){let m=r(d);if(!m)return null;let C=W(m);C.viol===0&&(!i||C.cost<i.s.cost)&&(i={idx:[...m],s:C});for(let _=0;_<u;_++){let z=6*Math.pow(.0015,_/u),R=Math.floor(p()*b),j,q=p(),H=C.res.filter(Y=>Y.gap>0),F=C.chem.slotOf.map((Y,Z)=>Y<0?Z:-1).filter(Y=>Y>=0);if(H.length&&q<.55){let Y=n(f(H),m,C);if(!Y||Y[1]===void 0)continue;[R,j]=Y}else if(F.length&&!l.ignorePositions&&q<.65){let Y=new Set(C.chem.slotOf.filter(ne=>ne>=0)),Z=$.map((ne,xe)=>Y.has(xe)?null:ne).filter(Boolean);R=f(F),j=f(S.get(f(Z)))}else if(q<.78){let Y=o[m[R]].p.rating+(p()<.5?-1:1)*(1+Math.floor(p()*3));j=f(x.get(Y))??f(A)}else if(q<.92){let Y=o[m[Math.floor(p()*b)]].p,Z=he[Math.floor(p()*3)];j=f(E[Z].get(Y[Z]))}else j=f(A);if(j===void 0)continue;let O=m[R];if(j===O||k(m,R,j))continue;m[R]=j;let N=W(m),K=N.total-C.total;K<=0||p()<Math.exp(-K/z)?(C=N,N.viol===0&&(!i||N.cost<i.s.cost)&&(i={idx:[...m],s:N})):m[R]=O}(!c||C.total<c.s.total)&&(c={idx:[...m],s:C})}let g=i||c;return{players:g.idx.map(d=>o[d].p),s:g.s}}var V=o=>String(o??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);async function Je(o,a,u={}){let t=e=>o.getElementById(e);if(u.version){let e=o.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${V(u.version)}</small>`)}let $={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0,protectEvo:!0,locked:[]},y={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},l={...$},p=null,b=new Set,f=new Set;async function x(){let e=await a.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels","lastSubmit"]);y={...y,...e},De(y.labels),l={...$,...e.settings||{}},delete l.formation,l.formOverride=l.formOverride||{},l.locked=Array.isArray(l.locked)?l.locked.map(String):[]}let S=e=>l.locked.includes(String(e.id));function E(e){let s=String(e.id),h=!S(e);l.locked=h?[...l.locked,s]:l.locked.filter(M=>M!==s),v(),T(),d(h?`${r(e)} er låst – foreslås ikke`:`${r(e)} er låst op`);let w=p?.squad?.some(M=>String(M.player.id)===s);h&&w&&(f.delete(s),O()),t("view-club").classList.contains("active")&&le()}function T(){let e=l.locked.length;t("lockInfo").textContent=e?`${e} låst${e>1?"e":""} spiller${e>1?"e":""} foreslås aldrig.`:"Ingen låste spillere. Lås en spiller med 🔒 under Liste eller Klub.",t("unlockAll").hidden=!e}t("unlockAll").onclick=()=>{l.locked=[],v(),T(),d("Alle spillere låst op"),t("view-club").classList.contains("active")&&le()};async function A(){let e=(p?.squad||[]).filter(w=>!w.player.placeholder).map(w=>String(w.player.id));if(!e.length)return;let s={...y.club||{}},h=0;for(let w of e)s[w]&&(delete s[w],h++);y.club=s,await a.set({club:s}),U(h)}function U(e){p=null,f.clear(),b.clear(),t("result").hidden=!0,t("solve").querySelector(".lbl").textContent="Løs SBC",ae(),F(),m(),d(`SBC indsendt – ${e} spiller${e===1?"":"e"} fjernet fra klubben`)}t("markSubmitted").onclick=A;let X=null,Q=()=>l.mode==="sbc"?String(l.challengeId||""):"manual";function W(){let s=(l.mode==="sbc"?y.challenges?.[l.challengeId]:null)?.formation||null,h=Ce(s),w=l.formOverride[Q()]||"";return{key:(w&&re[w]?w:h)||"433",fromSbc:h,raw:s,override:w}}function k(){let e=W(),s=t("formation"),h=e.fromSbc?`Fra SBC: ${ue(e.fromSbc)}`:l.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",w=Object.keys(re).sort((B,I)=>ue(B).localeCompare(ue(I)));s.innerHTML=`<option value="">${V(h)}</option>`+w.map(B=>`<option value="${B}">${V(ue(B))}</option>`).join(""),s.value=e.override&&re[e.override]?e.override:"";let M=t("formWarn"),P=l.mode==="sbc"&&y.challenges?.[l.challengeId];P&&e.raw&&!e.fromSbc?(M.hidden=!1,M.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):P&&!e.raw&&!e.override?(M.hidden=!1,M.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):M.hidden=!0}let v=()=>a.set({settings:l}),n=()=>Object.values(y.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),r=e=>y.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,i=e=>{let s=y.names?.[e.assetId];if(!s)return`#${e.assetId??e.id}`;let h=s.split(" ");return h.length>1?h[h.length-1]:s},c=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][ce(e.rating)],g;function d(e){let s=t("toast");s.textContent=e,s.hidden=!1,clearTimeout(g),g=setTimeout(()=>{s.hidden=!0},2200)}function m(){let e=n(),s=e.filter(M=>M.untradeable).length,h=e.filter(M=>M.inStorage).length,w=Object.keys(y.challenges||{}).length;t("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${s}</b>UT</span>`,`<span class="stat"><b>${h}</b>opbevaring</span>`,`<span class="stat"><b>${w}</b>SBC'er</span>`].join(""),C(),t("onboarding").hidden=e.length>0}function C(){let e=t("liveState"),s=y.lastUpdate?Math.round((Date.now()-y.lastUpdate)/1e3):null,h=s!=null&&s<120;e.classList.toggle("live",h),e.innerHTML=`<span class="dot"></span>${s==null?"Venter på web-appen":h?`Forbundet · opdateret for ${s<5?"lige":s+" s"} siden`:`Sidst opdateret ${new Date(y.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(C,1e4),o.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{o.querySelectorAll(".tab").forEach(s=>s.classList.toggle("active",s===e)),o.querySelectorAll(".view").forEach(s=>s.classList.toggle("active",s.id===`view-${e.dataset.tab}`)),t("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&le()}});function _(e){l.mode=e,o.querySelectorAll("#modeSeg button").forEach(s=>s.classList.toggle("on",s.dataset.mode===e)),t("sbcPicker").hidden=e!=="sbc",t("manualForm").hidden=e!=="manual",F(),k()}o.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{_(e.dataset.mode),v()}});function z(){k();let e=y.challenges?.[l.challengeId],s=e&&y.sets?.[e.setId];t("pickerLabel").className=e?"":"muted",t("pickerLabel").innerHTML=e?`<span class="name">${V(e.name)}</span><span class="set">${V(s?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(y.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function R(){let e=t("sbcSearch").value.trim().toLowerCase(),s=new Map;for(let w of Object.values(y.challenges||{})){let M=y.sets?.[w.setId]?.name||`Sæt ${w.setId}`;e&&!`${M} ${w.name}`.toLowerCase().includes(e)||(s.has(M)||s.set(M,[]),s.get(M).push(w))}let h=t("sbcList");if(!s.size){h.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}h.innerHTML="";for(let[w,M]of s){let P=document.createElement("div");P.className="group-title",P.textContent=w,h.appendChild(P);for(let B of M.sort((I,L)=>I.challengeId-L.challengeId)){let I=B.status==="COMPLETED",L=Se(B.elgReq).length,D=document.createElement("button");D.className=`item${String(B.challengeId)===String(l.challengeId)?" sel":""}`,D.innerHTML=`<span>${V(B.name)}</span><span class="badge${I?" done":""}">${I?"Fuldført":`${L} krav`}</span>`,D.onclick=()=>{l.challengeId=String(B.challengeId),b.clear(),f.clear(),p=null,t("result").hidden=!0,v(),q(),z(),F(),ae()},h.appendChild(D)}}}function j(){t("dropdown").hidden=!1,t("sbcSearch").value="",R(),u.touch||t("sbcSearch").focus()}function q(){t("dropdown").hidden=!0}t("pickerBtn").onclick=e=>{e.stopPropagation(),t("dropdown").hidden?j():q()},t("sbcSearch").oninput=R,t("dropdown").onclick=e=>e.stopPropagation(),o.addEventListener("click",q),o.addEventListener("keydown",e=>{e.key==="Escape"&&q()});function H(){if(l.mode==="sbc"){let w=y.challenges?.[l.challengeId];return w?{constraints:Se(w.elgReq),formation:w.formation}:{constraints:[],formation:null}}let e=[],s=Number(t("mRating").value),h=Number(t("mChem").value);return s>0&&e.push({kind:"rating",op:"min",n:s,desc:`Holdrating min. ${s}`}),h>0&&e.push({kind:"chem",op:"min",n:h,desc:`Holdkemi min. ${h}`}),{constraints:e,formation:null}}function F(e){let s=t("reqChips"),h=e||H().constraints.map(w=>({c:w,ok:w.kind==="unknown"?null:void 0}));if(!h.length){s.innerHTML=`<span class="muted small">${l.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}s.innerHTML=h.map(({c:w,ok:M,actual:P})=>{let B=M===!0?"ok":M===!1?"bad":M===null?"warn":"",I=M===!0?"✓":M===!1?"✗":M===null?"!":"•",L=P!=null&&M!==void 0?`<span class="act">${V(P)}</span>`:"";return`<span class="chip ${B}" title="${V(w.desc)}"><i>${I}</i>${V(w.desc)}${L}</span>`}).join("")}t("mRating").oninput=()=>F(),t("mChem").oninput=()=>F();async function O(){let{constraints:e}=H();if(!e.length){d(l.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!n().length){d("Ingen spillere fanget endnu");return}let s=t("solve");s.disabled=!0,s.querySelector(".spinner").hidden=!1,s.querySelector(".lbl").textContent="Løser…",await new Promise(h=>setTimeout(h,30));try{let h=n().filter(w=>!(l.protectEvo&&w.evo));p=Xe(h,e,{formation:W().key,maxRating:l.maxRating,excludeSpecial:l.excludeSpecial,onlyUntradeable:l.onlyUntradeable,preferStorage:l.preferStorage,ignorePositions:l.ignorePositions,allowBuy:l.allowBuy,maxBuys:Number(l.maxBuys)||0,excludeIds:[...b,...l.locked]}),rt()}finally{s.disabled=!1,s.querySelector(".spinner").hidden=!0,s.querySelector(".lbl").textContent=p?"Løs igen":"Løs SBC"}}t("solve").onclick=O;let N={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},K=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function Y(e){let s=[...new Set(e.map(P=>N[P]??50))].sort((P,B)=>P-B),h=P=>{let B=s.indexOf(N[P]??50);return s.length===1?50:11+78*B/(s.length-1)},w=new Array(e.length),M=new Map;e.forEach((P,B)=>{let I=h(P);if(K(P)!==0){w[B]={x:K(P)<0?11:89,y:I};return}M.has(I)||M.set(I,[]),M.get(I).push(B)});for(let[P,B]of M){let I=B.length,L=Math.min(24,12*(I-1));B.forEach((D,te)=>{w[D]={x:I===1?50:50-L+2*L*te/(I-1),y:P}})}return w}function Z(e){let s=me("club",e);if(s)return s;let h=n().filter(w=>String(w.club)===String(e)&&y.names?.[w.assetId]).sort((w,M)=>M.rating-w.rating).slice(0,2).map(r);return h.length?`Samme klub som ${h.join(" og ")}`:J("club",e)}function ne(e){return e.generic?"Valgfri klub":e.club!=null?Z(e.club):e.league!=null?J("league",e.league):e.nation!=null?J("nation",e.nation):"Valgfri"}function xe(e){if(e.club!=null&&!e.generic&&!me("club",e.club)){let s=n().filter(h=>String(h.club)===String(e.club)&&y.names?.[h.assetId]).sort((h,w)=>w.rating-h.rating)[0];if(s)return`som ${i(s)}`}return ne(e)}let et=(e,s=11)=>e.length>s?`${e.slice(0,s-1)}…`:e;function $e(e){let s=e.player;if(s.placeholder){let M=[0,1,2].map(P=>`<s class="${P<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${s.rating}+</span><span class="pos">${V(e.slot)}</span><span class="nm">${V(et(xe(s)))}</span><span class="chem">${M}</span>`}let h=[0,1,2].map(M=>`<s class="${M<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[s.untradeable?'<span class="tag ut">UT</span>':"",s.inStorage?'<span class="tag st">OPB</span>':"",s.evo?'<span class="tag evo">EVO</span>':""].join("")}</span><span class="ovr">${s.rating}</span><span class="pos">${V(e.slot)}</span><span class="nm">${V(i(s))}</span><span class="chem">${h}</span>`}function tt(e){b.add(String(e.id)),f.delete(String(e.id)),d(`${r(e)} udelukket – løser igen`),O()}function nt(e){let s=!1;try{let h=document.createElement("textarea");h.value=e,h.setAttribute("readonly",""),h.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(o.body||o).appendChild(h),h.focus(),h.select(),h.setSelectionRange(0,e.length),s=document.execCommand("copy"),h.remove()}catch{}return!s&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),s=!0),s}let Te=()=>(p?.squad||[]).filter(e=>!e.player.placeholder),at=()=>[...Te()].sort((e,s)=>s.player.rating-e.player.rating),Ae=()=>at().find(e=>!f.has(String(e.player.id)));function be(e){let s=y.names?.[e.assetId];if(f.add(String(e.id)),!s){d(`Navn ukendt – søg på rating ${e.rating} og ${J("club",e.club)}`),ae();return}let h=nt(s);d(h?`Kopieret: ${s}`:`Kunne ikke kopiere – søg: ${s}`),ae(),h&&u.onMinimize&&l.autoMinimize&&setTimeout(()=>u.onMinimize(),450)}function ot(e){let s=String(e.id);f.has(s)?f.delete(s):f.add(s),ae()}function ae(){let e=Te(),s=new Set(e.map(B=>String(B.player.id))),h=[...f].filter(B=>s.has(B)).length,w=!!p&&!p.error&&e.length>0;t("findbar").hidden=!w,w&&(t("findCount").textContent=h===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${h} af ${e.length} fra klubben`,t("findFill").style.width=`${Math.round(100*h/e.length)}%`),o.querySelectorAll("[data-pid]").forEach(B=>B.classList.toggle("found",f.has(B.dataset.pid))),o.querySelectorAll(".act-btn.chk").forEach(B=>B.classList.toggle("on",f.has(B.dataset.pid)));let M=w?Ae():null,P=t("view-solve")?.classList.contains("active")!==!1;t("nextBtn").hidden=!M||!P,M&&(t("nextName").textContent=`${i(M.player)} · ${M.player.rating}`),u.onProgress?.(w?{found:h,total:e.length}:null)}t("nextBtn").onclick=()=>{let e=Ae();e&&be(e.player)},t("findReset").onclick=()=>{f.clear(),ae()},u.onMinimize&&(t("minimize").hidden=!1,t("minimize").onclick=()=>u.onMinimize());function rt(){let e=p;t("result").hidden=!1,t("resetExcl").hidden=b.size===0,t("exclCount").textContent=b.size;let s=t("verdict");if(e.error){t("rRating").textContent="–",t("rChem").textContent="–",t("rCost").textContent="–",s.className="verdict bad",s.textContent=e.error,t("pitch").innerHTML="",t("plist").innerHTML="",t("bench").hidden=!0,F(),ae();return}t("rRating").textContent=e.rating,t("rChem").textContent=e.chem,t("rCost").textContent=Math.round(e.cost),s.className=`verdict ${e.feasible?"ok":"bad"}`,s.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",F(e.checks),it(e);let h=t("pitch");h.innerHTML='<div class="circle"></div>';let w=Y(e.slots),M=[];for(let I of e.squad){if(I.slotIndex<0){M.push(I);continue}let L=document.createElement("button");L.className=`pcard ${c(I.player)}`,L.style.left=`${w[I.slotIndex].x}%`,L.style.top=`${w[I.slotIndex].y}%`,I.player.placeholder?(L.className="pcard buy",L.title=`Køb: ${ne(I.player)}, rating ${I.player.rating}+, position ${I.slot}`):(L.title=`Kopiér navn: ${r(I.player)} · ${I.player.rating} · ${J("club",I.player.club)} · ${J("league",I.player.league)} · ${J("nation",I.player.nation)}`,L.dataset.pid=String(I.player.id),L.onclick=()=>be(I.player)),L.innerHTML=$e(I),h.appendChild(L)}let P=t("bench");P.innerHTML=M.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let I of M){let L=document.createElement("button");L.className=`pcard ${c(I.player)}`,L.innerHTML=$e(I),I.player.placeholder||(L.dataset.pid=String(I.player.id),L.onclick=()=>be(I.player)),P.appendChild(L)}let B=t("plist");B.innerHTML="";for(let I of[...e.squad].sort((L,D)=>!!L.player.placeholder-!!D.player.placeholder||D.player.rating-L.player.rating)){if(I.player.placeholder){let te=document.createElement("div");te.className="prow",te.innerHTML=`<span class="ov buyov">${I.player.rating}+</span><span class="meta"><b>Køb: ${V(ne(I.player))}</b><span>${V(I.slot)} · se indkøbslisten</span></span><span class="pp">${V(I.slot)}</span><span class="chemtxt">${I.chem}/3</span>`,B.appendChild(te);continue}let L=String(I.player.id),D=document.createElement("div");D.className="prow pick",D.dataset.pid=L,D.setAttribute("role","button"),D.title="Kopiér navn",D.innerHTML=Ee(I.player,`<span class="pp">${V(I.slot)}</span><button class="act-btn chk" data-pid="${V(L)}" aria-label="Markér som fundet">✓</button><button class="act-btn lock" aria-label="Lås spilleren">🔒</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),D.onclick=()=>be(I.player),D.querySelector(".chk").onclick=te=>{te.stopPropagation(),ot(I.player)},D.querySelector(".lock").onclick=te=>{te.stopPropagation(),E(I.player)},D.querySelector(".x").onclick=te=>{te.stopPropagation(),tt(I.player)},B.appendChild(D)}Ie(),ae()}function it(e){let s=(e.squad||[]).filter(w=>w.player.placeholder);if(t("shop").hidden=!s.length,!s.length)return;t("shopCount").textContent=`${s.length} spiller${s.length>1?"e":""}`;let h=[];for(let w of H().constraints){if(w.kind!=="same"||w.op!=="max")continue;let M=new Map;for(let P of e.squad){let B=P.player[w.field];B!=null&&M.set(B,(M.get(B)||0)+1)}for(let[P,B]of M)B>=w.n&&h.push(J(w.field,P))}t("shopList").innerHTML=s.sort((w,M)=>M.player.rating-w.player.rating).map(w=>{let M=w.player,P=M.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':M.club!=null?`${V(Z(M.club))}${M.league!=null?` <span class="sub2">· ${V(J("league",M.league))}</span>`:""}`:V(ne(M)),B=M.nation!=null?`Nation: <b>${V(J("nation",M.nation))}</b>`:h.length?`Ikke fra: ${V(h.join(", "))}`:"Valgfri nation",I=M.requiredClub?`Krævet af SBC'en – du ejer ingen · ${B}`:M.generic?`Kun rating tæller · ${B}`:B;return`<div class="shoprow"><span class="pp">${V(w.slot)}</span><span><b>${P}</b><span class="sub2">${I}</span></span><span class="rt">${M.rating}+</span></div>`}).join("")}function Ee(e,s){let h=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"")+(e.evo?'<span class="flag evo">EVO</span>':"");return`<span class="ov ${c(e)}">${e.rating}</span>
      <span class="meta"><b>${V(r(e))}${h}</b><span>${V((e.positions||[]).join(" · "))} · ${V(J("club",e.club))} · ${V(J("league",e.league))} · ${V(J("nation",e.nation))}</span></span>
      ${s}`}function Ie(){o.querySelectorAll("#viewSeg button").forEach(s=>s.classList.toggle("on",s.dataset.view===l.view));let e=l.view==="pitch";t("pitch").hidden=!e,t("bench").hidden=!e||!t("bench").children.length,t("plist").hidden=e}o.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{l.view=e.dataset.view,v(),Ie()}}),t("resetExcl").onclick=()=>{b.clear(),O()};function le(){let e=n(),s={gold:0,silver:0,bronze:0,special:0};for(let L of e)Number(L.rarity)>1?s.special++:s[["","bronze","silver","gold"][ce(L.rating)]]++;t("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([L,D])=>`<div class="lvl lv-${L}"><b>${s[L]}</b><small>${D}</small></div>`).join("");let h=t("clubSearch").value.trim().toLowerCase(),w=e.filter(L=>t("fUT").checked&&!L.untradeable||t("fStorage").checked&&!L.inStorage||t("fSpecial").checked&&!(Number(L.rarity)>1)||t("fEvo").checked&&!L.evo||t("fLocked").checked&&!S(L)?!1:h?`${r(L)} ${L.rating} ${J("league",L.league)} ${J("nation",L.nation)} ${J("club",L.club)} ${(L.positions||[]).join(" ")}`.toLowerCase().includes(h):!0),M=t("clubSort").value,P={"rating-desc":(L,D)=>D.rating-L.rating,"rating-asc":(L,D)=>L.rating-D.rating,league:(L,D)=>L.league-D.league||D.rating-L.rating,nation:(L,D)=>L.nation-D.nation||D.rating-L.rating}[M];w.sort(P);let B=150,I=t("clubList");I.innerHTML=w.length?w.slice(0,B).map(L=>{let D=S(L);return`<div class="prow club${D?" locked":""}">${Ee(L,`<button class="act-btn lock${D?" on":""}" data-lock="${V(L.id)}" aria-label="${D?"Lås op":"Lås"}">🔒</button>`)}</div>`}).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',t("clubMore").textContent=w.length>B?`Viser ${B} af ${w.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial","fEvo","fLocked"].forEach(e=>{t(e).addEventListener("input",le)}),t("clubList").addEventListener("click",e=>{let s=e.target.closest("[data-lock]");if(!s)return;let h=y.club?.[s.dataset.lock];h&&E(h)});function st(){t("maxRating").value=l.maxRating,t("maxRatingVal").textContent=l.maxRating,t("autoMinWrap").hidden=!u.onMinimize,T();for(let e of["excludeSpecial","protectEvo","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])t(e).checked=l[e],t(e).onchange=()=>{l[e]=t(e).checked,v()};t("formation").onchange=()=>{let e=t("formation").value;e?l.formOverride[Q()]=e:delete l.formOverride[Q()],v(),k(),p&&O()},t("allowBuy").checked=l.allowBuy,t("maxBuys").value=String(l.maxBuys),t("maxBuysWrap").hidden=!l.allowBuy,t("allowBuy").onchange=()=>{l.allowBuy=t("allowBuy").checked,t("maxBuysWrap").hidden=!l.allowBuy,v()},t("maxBuys").onchange=()=>{l.maxBuys=Number(t("maxBuys").value),v()},t("maxRating").oninput=()=>{l.maxRating=Number(t("maxRating").value),t("maxRatingVal").textContent=l.maxRating},t("maxRating").onchange=v}function lt(){let e=n().length,s=Object.keys(y.names||{}).length;t("dataInfo").textContent=`${e} spillere og ${Object.keys(y.challenges||{}).length} SBC-udfordringer gemt lokalt. ${s?`${s} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."}${u.version?` Version ${u.version}.`:""}`}t("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await a.set({club:{}}),y.club={},b.clear(),f.clear(),ve(),d("Klubdata ryddet"))},t("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:y.samples,challenges:y.challenges,labels:y.labels},null,2)],{type:"application/json"}),s=document.createElement("a");s.href=URL.createObjectURL(e),s.download="fc27-sbc-debug.json",s.click()};function ve(){m(),z(),t("dropdown").hidden||R(),lt(),p||F(),t("view-club").classList.contains("active")&&le()}a.watch(async()=>{await x();let e=y.lastSubmit;e&&e.at!==X&&(X=e.at,Date.now()-e.at<6e4&&(p&&String(e.challengeId)===String(l.challengeId)?U(e.removed):d(`SBC indsendt – ${e.removed} spiller${e.removed===1?"":"e"} fjernet fra klubben`))),ve()}),await x(),X=y.lastSubmit?.at??null,st(),_(l.mode),ve()}var Qe=`<!doctype html>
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
    <section class="view" id="view-club">
      <div class="card">
        <div class="levels" id="levels"></div>
        <div class="toolbar">
          <input id="clubSearch" type="search" placeholder="Søg navn, rating, liga-ID…">
          <select id="clubSort">
            <option value="rating-desc">Rating ↓</option>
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
`;var Ze=`:root {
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
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}Be(Oe);let o,a,u=!1,t=!1;function $(){return`${Ze.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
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
`}function y(){let x=new DOMParser().parseFromString(Qe,"text/html");return x.querySelectorAll("script").forEach(S=>S.remove()),x.body.innerHTML}async function l(){u||(u=!0,o=document.createElement("div"),o.id="fc27-sbc-host",a=o.attachShadow({mode:"open"}),a.innerHTML=`<style>${$()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${y()}</div>`,document.documentElement.appendChild(o),a.getElementById("fc27Fab").onclick=()=>b(!0),a.getElementById("fc27Close").onclick=()=>b(!1),p(a.getElementById("fc27Fab")),await Je(a,Ne,{touch:!0,version:Re,onMinimize:()=>b(!1),onProgress:x=>{let S=a.getElementById("fc27Fab");S.textContent=x&&x.found<x.total?`${x.found}/${x.total}`:"SBC",S.classList.toggle("done",!!x&&x.found>=x.total)}}))}function p(x){let S=0,E=0,T=!1;try{let A=Number(localStorage.getItem("fc27sbc:fabBottom"));A>0&&(x.style.bottom=`${A}px`)}catch{}x.addEventListener("pointerdown",A=>{S=A.clientY,E=parseFloat(getComputedStyle(x).bottom),T=!1,x.setPointerCapture(A.pointerId)}),x.addEventListener("pointermove",A=>{if(!x.hasPointerCapture(A.pointerId))return;let U=S-A.clientY;Math.abs(U)>6&&(T=!0),T&&(x.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,E+U))}px`)}),x.addEventListener("pointerup",()=>{if(T){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(x.style.bottom)))}catch{}x.addEventListener("click",A=>A.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function b(x){await l(),t=x,a.getElementById("fc27App").classList.toggle("closed",!t),a.getElementById("fc27Fab").classList.toggle("hide",t)}window.__fc27sbc={open:()=>b(!0),close:()=>b(!1),toggle:()=>b(!t)};let f=()=>window.__fc27sbcOpen?b(!0):l();document.body?f():document.addEventListener("DOMContentLoaded",f,{once:!0})})();})();
