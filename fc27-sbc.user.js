// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.3.1
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function Ae(n){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let a=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile)|players\.json/i,p=(r,f)=>{try{window.postMessage({__fc27sbc:!0,url:String(r),body:f},window.location.origin)}catch{}},t={club:new Set,league:new Set,nation:new Set},C={club:new Set,league:new Set,nation:new Set},m=[2027,2026,2025],c={club:r=>m.flatMap(f=>[`global.teamFull.${f}.team${r}`,`global.teamabbr15.${f}.team${r}`]).concat([`global.teamFull.team${r}`,`global.teamabbr15.team${r}`]),league:r=>m.flatMap(f=>[`global.leagueFull.${f}.league${r}`,`global.leagueabbr15.${f}.league${r}`]).concat([`global.leagueFull.league${r}`]),nation:r=>[`search.nationName.nation${r}`,`global.nationFull.nation${r}`,`global.nationName.nation${r}`]},d={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},b=null;function u(){if(b)return b;let r=window.services&&window.services.Localization;if(!r)return null;let f=new Set,y=(k,N)=>{if(!k||typeof k!="object"||f.has(k)||N>3)return null;f.add(k);let Y;try{Y=Object.keys(k)}catch{return null}if(Y.length>2e3&&Y.slice(0,50).filter(L=>L.includes(".")&&typeof k[L]=="string").length>25)return k;for(let L of Y.slice(0,200)){let B;try{B=k[L]}catch{continue}let A=y(B,N+1);if(A)return A}return null};return b=y(r,0),b}function g(r){let f=window.services&&window.services.Localization;try{let y=u();if(y&&typeof y[r]=="string")return y[r];if(f&&typeof f.localize=="function"){let k=f.localize(r);if(typeof k=="string"&&k&&k!==r&&!k.includes(r))return k}}catch{}return null}let w=null;function o(){let r={club:{},league:{},nation:{}},f=0,y=u();for(let k of Object.keys(t))for(let N of t[k]){if(C[k].has(N))continue;let Y=null;for(let L of c[k](N))if(Y=g(L),Y)break;if(!Y&&y){let L=new RegExp(`\\D${N}$`),B=Object.keys(y).find(A=>d[k].test(A)&&L.test(A));B&&(Y=y[B])}Y&&(r[k][N]=Y,C[k].add(N),f++)}if(f&&window.postMessage({__fc27sbc:!0,labels:r},window.location.origin),y&&!o.sampled){o.sampled=!0;let k=Object.keys(y).filter(N=>/team|league|nation/i.test(N)).slice(0,60);window.postMessage({__fc27sbc:!0,locSample:k.map(N=>[N,y[N]])},window.location.origin)}}function s(r,f){f==null||f===0||C[r].has(f)||(t[r].add(f),clearTimeout(w),w=setTimeout(o,500))}function l(r){try{let f=[].concat(r.itemData||[]).concat((r.squad&&r.squad.players||[]).map(y=>y.itemData).filter(Boolean));for(let y of f)s("club",y.teamid),s("league",y.leagueId),s("nation",y.nation);for(let y of r.challenges||[])for(let k of y.elgReq||[])k.type==="CLUB_ID"&&s("club",k.eligibilityValue),k.type==="LEAGUE_ID"&&s("league",k.eligibilityValue),k.type==="NATION_ID"&&s("nation",k.eligibilityValue)}catch{}}window.addEventListener("message",r=>{if(!(r.source!==window||!r.data||!r.data.__fc27sbcWant))for(let f of Object.keys(t))for(let y of r.data.__fc27sbcWant[f]||[])s(f,y)});let x=p,E=(r,f)=>{l(f),x(r,f)},J=window.fetch;window.fetch=async function(...r){let f=await J.apply(this,r);try{let y=r[0],k=typeof y=="string"?y:y&&y.url||String(y);a.test(k)&&f.clone().json().then(N=>E(k,N)).catch(()=>{})}catch{}return f};let V=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(r,f,...y){return this.__fc27Url=f,V.call(this,r,f,...y)};let h=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...r){return this.addEventListener("load",()=>{try{let f=String(this.__fc27Url||"");if(!a.test(f))return;let y=null;this.responseType==="json"?y=this.response:(this.responseType===""||this.responseType==="text")&&(y=JSON.parse(this.responseText)),y&&E(f,y)}catch{}}),h.apply(this,r)}})(),(()=>{let a={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},unknownUrls:[]},p=!1,t=new Set,C=null;n.storage.local.get(["club","sets","challenges","names","samples","labels"]).then(o=>{Object.assign(a,{club:o.club||{},sets:o.sets||{},challenges:o.challenges||{},names:o.names||{},samples:o.samples||{},labels:{club:{},league:{},nation:{},...o.labels||{}}});for(let[s,l]of Object.entries(a.club))(!l||!l.id||l.id==="0"||!(l.rating>0))&&(delete a.club[s],t.add("club"));p=!0,c()}),n.storage.onChanged.addListener((o,s)=>{if(s==="local")for(let l of["club","sets","challenges","names"])o[l]&&!t.has(l)&&(a[l]=o[l].newValue||{})});function m(o){t.add(o),c()}function c(){!p||t.size===0||(clearTimeout(C),C=setTimeout(()=>{let o={};for(let s of t)o[s]=a[s];t=new Set,o.lastUpdate=Date.now(),n.storage.local.set(o)},400))}function d(o,s,l){let x=(E,J=0)=>{if(Array.isArray(E))return E.slice(0,2).map(V=>x(V,J+1));if(E&&typeof E=="object"&&J<5){let V={};for(let[h,r]of Object.entries(E))V[h]=x(r,J+1);return V}return E};a.samples[o]={url:s.replace(/\?.*$/,""),at:Date.now(),body:x(l)},m("samples")}function b(o){if(!o||typeof o!="object")return null;let s=o.itemType||o.type;if(s&&s!=="player"||!o.id||!(Number(o.rating)>0)||o.itemState==="invalid"||!o.preferredPosition&&!Array.isArray(o.possiblePositions))return null;let l=o.preferredPosition||o.position||null;return{id:String(o.id),assetId:o.assetId??null,resourceId:o.resourceId??o.definitionId??null,rating:Number(o.rating),nation:o.nation??o.nationId??null,league:o.leagueId??o.league??null,club:o.teamid??o.teamId??o.clubId??null,rarity:o.rareflag??o.rarityId??0,position:l,positions:Array.isArray(o.possiblePositions)&&o.possiblePositions.length?o.possiblePositions:l?[l]:[],untradeable:!!o.untradeable,loan:!!o.loans||Number(o.loans)>0,inStorage:!1}}function u(o,s={}){let l=0;for(let x of o||[]){let E=b(x);!E||E.loan||(a.club[E.id]={...a.club[E.id],...E,...s,seen:Date.now()},l++)}l&&m("club")}function g(o,s){if(!s||typeof s!="object")return;if(/players\.json/i.test(o)){for(let x of[s.Players,s.LegendsPlayers])for(let E of x||[])E&&E.id!=null&&(a.names[E.id]=E.c||[E.f,E.l].filter(Boolean).join(" "));m("names");return}if(/\/club(\b|\/|\?|$)/.test(o)&&Array.isArray(s.itemData)){u(s.itemData),d("club",o,s);return}if(/storagepile/i.test(o)&&Array.isArray(s.itemData)){u(s.itemData,{inStorage:!0}),d("storage",o,s);return}if(/\/sbs\/sets/.test(o)&&Array.isArray(s.categories)){for(let x of s.categories)for(let E of x.sets||[])a.sets[E.setId]={setId:E.setId,name:E.name,category:x.name,challengesCount:E.challengesCount};m("sets"),d("sets",o,s);return}let l=o.match(/\/sbs\/setId\/(\d+)\/challenges/);if(l&&Array.isArray(s.challenges)){for(let x of s.challenges)a.challenges[x.challengeId]={challengeId:x.challengeId,setId:Number(l[1]),name:x.name,formation:x.formation||a.challenges[x.challengeId]?.formation||null,status:x.status||null,elgReq:x.elgReq||[],elgOperation:x.elgOperation||"AND"};m("challenges"),d("challenges",o,s);return}if(/\/sbs\/challenge\/\d+\/squad/.test(o)&&s.squad&&Array.isArray(s.squad.players)){u(s.squad.players.map(J=>J.itemData).filter(Boolean));let x=o.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],E=a.challenges[x];E&&!E.formation&&s.squad.formation&&(E.formation=s.squad.formation,m("challenges")),d("challengeSquad",o,s)}}window.addEventListener("message",o=>{if(!(o.source!==window||!o.data||o.data.__fc27sbc!==!0))try{if(o.data.labels){for(let s of["club","league","nation"])Object.assign(a.labels[s],o.data.labels[s]||{});m("labels");return}if(o.data.locSample){a.samples.loc={at:Date.now(),body:o.data.locSample},m("samples");return}g(o.data.url,o.data.body)}catch(s){console.warn("[FC27 SBC]",s)}});function w(){let o={club:new Set,league:new Set,nation:new Set};for(let l of Object.values(a.club))for(let x of["club","league","nation"])l[x]!=null&&!a.labels[x][l[x]]&&o[x].add(l[x]);for(let l of Object.values(a.challenges))for(let x of l.elgReq||[])x.type==="CLUB_ID"&&!a.labels.club[x.eligibilityValue]&&o.club.add(x.eligibilityValue);let s={};for(let l of Object.keys(o))s[l]=[...o[l]];window.postMessage({__fc27sbcWant:s},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(o=>setTimeout(()=>p&&w(),o))})()}var Ie="0.3.1";var Ee="fc27sbc:",ye=new Set;function at(n){try{let a=localStorage.getItem(Ee+n);return a==null?void 0:JSON.parse(a)}catch{return}}var we={async get(n){let a=Array.isArray(n)?n:[n],p={};for(let t of a){let C=at(t);C!==void 0&&(p[t]=C)}return p},async set(n){let a={};for(let[p,t]of Object.entries(n)){try{localStorage.setItem(Ee+p,JSON.stringify(t))}catch(C){console.warn("[FC27 SBC] kunne ikke gemme",p,C)}a[p]={newValue:t}}setTimeout(()=>ye.forEach(p=>{try{p(a,"local")}catch(t){console.warn(t)}}),0)}},Re={storage:{local:we,onChanged:{addListener:n=>ye.add(n)}}},Ne={get:n=>we.get(n),set:n=>we.set(n),watch:n=>ye.add((a,p)=>p==="local"&&n(a))};function _e(n){if(!n.length)return 0;let a=n.reduce((C,m)=>C+m,0),p=a/11,t=0;for(let C of n)C>p&&(t+=C-p);return Math.floor(Math.round(a+t)/11)}function le(n){return n>=75?3:n>=65?2:1}var ot={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},rt={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},it={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},Oe={club:["Klub",ot],league:["Liga",rt],nation:["Nation",it]},ke={club:{},league:{},nation:{}};function ze(n){for(let a of Object.keys(ke))ke[a]={...n?.[a]||{}}}function be(n,a){return a==null?null:ke[n]?.[a]||Oe[n]?.[1][a]||null}function Q(n,a){return a==null?"":be(n,a)||`${Oe[n]?.[0]||""} #${a}`}var Pe=n=>{let a=String(n||"").toUpperCase();return a==="LOWER"||a==="LESS"||a==="MAX"?"max":a==="EXACT"||a==="EQUAL"?"exact":"min"},Ue={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},st={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},lt={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},De=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),ct={0:"min",1:"max",2:"exact"},dt={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},je={1:"bronze",2:"sølv",3:"guld"},ee={min:"min.",max:"maks.",exact:"præcis"};function Se(n=[]){let a=new Map;for(let t of n){let C=t.eligibilitySlot??Symbol("slot");a.has(C)||a.set(C,[]),a.get(C).push(t)}let p=[];for(let t of a.values()){let C=t.find(w=>w.type==="SCOPE"),m=C?ct[Number(C.eligibilityValue)]||"min":null,c=t.find(w=>De.has(w.type)),d=c?Number(c.eligibilityValue):t.find(w=>w.count!=null)?.count,b=m||(c?Pe(c.scope):"min"),u=t.filter(w=>!De.has(w.type)&&w.type!=="SCOPE");if(c&&!u.length)continue;let g=u.find(w=>Ue[w.type])?.type;if(g){let w=Ue[g],o=u.filter(l=>l.type===g).map(l=>Number(l.eligibilityValue)),s=d??1;p.push({kind:"count",filter:{field:w,values:o},op:b,n:s,desc:`${ee[b]} ${s} spiller(e) fra ${o.map(l=>w==="rarity"?`sjældenhed ${l}`:Q(w,l)).join(" / ")}`});continue}for(let w of u){let o=Number(w.eligibilityValue),s=c?"exact":m||Pe(w.scope);switch(w.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":p.push({kind:"rating",op:s,n:o,desc:`Holdrating ${ee[s]} ${o}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":p.push({kind:"chem",op:s,n:o,desc:`Holdkemi ${ee[s]} ${o}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":p.push({kind:"playerChem",n:o,desc:`Kemi pr. spiller min. ${o}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let l={level:o,op:s};d!=null?p.push({kind:"count",filter:l,op:b,n:d,desc:`${ee[b]} ${d} spiller(e) ${ee[s]} ${je[o]||o}`}):p.push({kind:"perPlayer",filter:l,desc:`Alle spillere ${ee[s]} ${je[o]||o}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let l=w.type==="PLAYER_MIN_OVR"?"min":w.type==="PLAYER_MAX_OVR"?"max":"exact",x={ovr:o,op:l};d!=null?p.push({kind:"count",filter:x,op:b,n:d,desc:`${ee[b]} ${d} spiller(e) med rating ${ee[l]} ${o}`}):p.push({kind:"perPlayer",filter:x,desc:`Alle spillere rating ${ee[l]} ${o}`});break}case"PLAYER_RARITY_GROUP":{let l=d??1;p.push({kind:"count",filter:{rare:!0},op:b,n:l,desc:`${ee[b]} ${l} sjældne spiller(e) (antaget, gruppe ${o})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let l=st[w.type];p.push({kind:"same",field:l,op:s,n:o,desc:`${ee[s]} ${o} spillere fra samme ${dt[l]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let l=lt[w.type],x={nation:"nationer",league:"ligaer",club:"klubber"}[l];p.push({kind:"distinct",field:l,op:s,n:o,desc:`Antal forskellige ${x}: ${ee[s]} ${o}`});break}default:p.push({kind:"unknown",raw:w,desc:`Ikke understøttet krav: ${w.type} = ${w.eligibilityValue} (${w.scope||""}) — tjek selv`})}}}return p}var qe=(n,a,p)=>a==="max"?n<=p:a==="exact"?n===p:n>=p,ce=(n,a,p)=>a==="max"?Math.max(0,n-p):a==="exact"?Math.abs(n-p):Math.max(0,p-n);function ne(n,a){return a.field?a.values.includes(Number(n[a.field])):a.level!=null?qe(le(n.rating),a.op,a.level):a.ovr!=null?qe(n.rating,a.op,a.ovr):a.rare?Number(n.rarity)!==0:!0}function Fe(n,a,p){return n.map(t=>{let C=null,m=0;switch(t.kind){case"rating":C=p.rating,m=ce(C,t.op,t.n)*3;break;case"chem":C=p.chem.total,m=ce(C,t.op,t.n);break;case"playerChem":C=Math.min(...p.chem.per),m=p.chem.per.reduce((c,d)=>c+Math.max(0,t.n-d),0);break;case"count":C=a.filter(c=>ne(c,t.filter)).length,m=ce(C,t.op,t.n);break;case"perPlayer":C=a.filter(c=>!ne(c,t.filter)).length,m=C;break;case"same":{let c=new Map;for(let d of a)d[t.field]!=null&&c.set(d[t.field],(c.get(d[t.field])||0)+1);C=c.size?Math.max(...c.values()):0,m=ce(C,t.op,t.n);break}case"distinct":{let c=new Set(a.map(b=>b[t.field]).filter(b=>b!=null)).size,d=a.filter(b=>b[t.field]==null).length;C=t.op==="min"?c:c+d,m=ce(C,t.op,t.n);break}default:return{c:t,ok:null,actual:null,gap:0}}return{c:t,ok:m===0,actual:C,gap:m}})}var X=["GK","RB","CB","CB","LB"],se=["GK","CB","CB","CB"],de=["GK","RWB","CB","CB","CB","LWB"],ae={433:[...X,"CM","CM","CM","RW","ST","LW"],"433a":[...X,"CDM","CM","CM","RW","ST","LW"],"433b":[...X,"CDM","CDM","CM","RW","ST","LW"],"433c":[...X,"CM","CM","CAM","RW","ST","LW"],"433d":[...X,"CDM","CM","CM","RW","ST","LW"],4231:[...X,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...X,"CDM","CDM","RM","CAM","LM","ST"],442:[...X,"RM","CM","CM","LM","ST","ST"],"442a":[...X,"RM","CDM","CDM","LM","ST","ST"],4141:[...X,"CDM","RM","CM","CM","LM","ST"],41212:[...X,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...X,"CDM","CM","CM","CAM","ST","ST"],4222:[...X,"CDM","CDM","CAM","CAM","ST","ST"],424:[...X,"CM","CM","RW","ST","ST","LW"],4312:[...X,"CM","CM","CM","CAM","ST","ST"],4321:[...X,"CM","CM","CM","CAM","CAM","ST"],4411:[...X,"RM","CM","CM","LM","CAM","ST"],"4411a":[...X,"RM","CM","CM","LM","CAM","ST"],451:[...X,"RM","CM","CAM","CAM","LM","ST"],"451a":[...X,"RM","CM","CM","CM","LM","ST"],4132:[...X,"CDM","RM","CM","LM","ST","ST"],352:[...se,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...se,"RM","CM","CM","LM","RW","ST","LW"],3412:[...se,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...se,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...se,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...se,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...de,"CM","CM","CM","ST","ST"],5212:[...de,"CM","CM","CAM","ST","ST"],5221:[...de,"CM","CM","RW","ST","LW"],523:[...de,"CM","CM","RW","ST","LW"],541:[...de,"RM","CM","CM","LM","ST"]},He=2118;function Ce(n){let a=String(n||"").trim().toLowerCase();if(!a)return null;let p=a.match(/\((\d)\)/),t=a.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!t)return null;let C=p?"abcde"[Number(p[1])-2]||"":(a.match(/\d([a-e])$/)||[])[1]||"";return ae[t+C]?t+C:ae[t]?t:null}function pe(n){if(!n)return"";let a=String(n).match(/^(\d+)([a-e]?)$/);if(!a)return String(n);let p=a[2]?` (${"abcde".indexOf(a[2])+2})`:"";return a[1].split("").join("-")+p}function We(n){return ae[Ce(n)]||ae[433]}var Me=(n,[a,p,t])=>n>=t?3:n>=p?2:n>=a?1:0;function pt(n,a,p=!1){let t=new Array(a.length).fill(-1),C=(b,u)=>p||(b.positions||[]).includes(a[u]),m=(b,u)=>{for(let g=0;g<a.length;g++)if(!(u[g]||!C(n[b],g))&&(u[g]=!0,t[g]===-1||m(t[g],u)))return t[g]=b,!0;return!1},c=n.map((b,u)=>u).sort((b,u)=>(n[b].positions?.length||0)-(n[u].positions?.length||0));for(let b of c)m(b,new Array(a.length).fill(!1));let d=new Array(n.length).fill(-1);return t.forEach((b,u)=>{b!==-1&&(d[b]=u)}),d}function Ve(n,a,p=!1){let t=pt(n,a,p),C=new Map,m=new Map,c=new Map,d=(u,g,w=1)=>{g!=null&&u.set(g,(u.get(g)||0)+w)};n.forEach((u,g)=>{if(t[g]===-1)return;let w=u.league===He;d(C,u.club),d(m,u.nation,w?2:1),w||d(c,u.league)});let b=n.map((u,g)=>{if(t[g]===-1)return 0;if(u.league===He)return 3;let w=Me(C.get(u.club)||0,[2,5,7])+Me(m.get(u.nation)||0,[2,5,8])+Me(c.get(u.league)||0,[3,5,8]);return Math.min(3,w)});return{total:b.reduce((u,g)=>u+g,0),per:b,slotOf:t}}var ut={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},me=["club","league","nation"];function ft(n,a){let p=n.rating<75?.2+(n.rating-45)/100:Math.pow(1.35,n.rating-75);return Number(n.rarity)>1?p*=2.5:Number(n.rarity)===1&&(p*=1.15),n.untradeable||(p*=a.tradeablePenalty),n.inStorage&&a.preferStorage!==!1&&(p*=.4),p}var gt=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],bt=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function mt(n){return(n<75?.3+(n-55)*.02:Math.pow(1.35,n-75))*2.2+2}var ht=25,xt=new Set([13,16,19,31,53]),vt=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function wt(n){if(n.generic)return 0;let a=1;return n.required&&(a+=ht),n.club!=null&&vt.has(Number(n.club))&&(a+=10),n.league!=null&&xt.has(Number(n.league))&&(a+=3),n.nation!=null&&(a+=.5),a}var ue=(n,a)=>[...n.entries()].sort((p,t)=>t[1]-p[1]).slice(0,a).map(([p])=>p),re=(n,a)=>n.set(a,(n.get(a)||0)+1);function yt(n,a,p,t){let C=new Map,m=new Map,c=new Map,d=new Map,b=new Map;for(let h of n)h.club!=null&&re(C,h.club),h.nation!=null&&re(m,h.nation),h.club!=null&&h.league!=null&&h.nation!=null&&re(c,`${h.club}|${h.league}|${h.nation}`),h.league!=null&&h.nation!=null&&re(d,`${h.league}|${h.nation}`),h.club!=null&&h.league!=null&&re(b,`${h.club}|${h.league}`);let u=h=>{let r=null,f=0;for(let[y,k]of b){let[N,Y]=y.split("|");Number(N)===Number(h)&&k>f&&(f=k,r=Number(Y))}return r},g=h=>h==="null"?null:Number(h),w=new Map,o=h=>{let r=`${h.club}|${h.league}|${h.nation}`;w.has(r)||w.set(r,h)},s=new Set,l=new Map;for(let h of a){let r=h.filter;if(h.kind!=="count"||r?.field!=="club"||h.op==="max")continue;let f=r.values.map(Number);f.forEach(N=>s.add(N));let y=new Set(t.filter(N=>f.includes(Number(N.club))).map(fe)).size,k=Math.max(0,h.n-y);if(k)for(let N of f)l.set(N,Math.max(l.get(N)||0,k))}for(let h of a){let r=h.filter;if(!(h.kind!=="count"||!r?.field))for(let f of r.values){if(r.field==="club"&&(l.has(Number(f))?o({club:f,league:u(f),nation:null,required:l.get(Number(f))}):s.has(Number(f))||o({club:f,league:u(f),nation:null})),r.field==="league"){o({club:null,league:f,nation:null});for(let[y]of[...d].filter(([k])=>g(k.split("|")[0])===f).sort((k,N)=>N[1]-k[1]).slice(0,3))o({club:null,league:f,nation:g(y.split("|")[1])})}if(r.field==="nation"){o({club:null,league:null,nation:f});for(let[y]of[...d].filter(([k])=>g(k.split("|")[1])===f).sort((k,N)=>N[1]-k[1]).slice(0,3))o({club:null,league:g(y.split("|")[0]),nation:f})}}}let x=h=>!s.has(Number(h));for(let h of ue(c,40)){let[r,f,y]=h.split("|").map(g);x(r)&&o({club:r,league:f,nation:y})}for(let h of ue(C,14))x(h)&&o({club:h,league:u(h),nation:null});for(let h of ue(d,20)){let[r,f]=h.split("|").map(g);o({club:null,league:r,nation:f})}for(let h of ue(m,8))o({club:null,league:null,nation:h});o({club:null,league:null,nation:null,generic:!0});let E=a.some(h=>h.kind==="count"&&(h.filter?.rare||h.filter?.field==="rarity")),J=[],V=0;for(let h of w.values())for(let r of bt)for(let f of E&&(h.generic||h.club!=null)?[0,1]:[0]){let y={id:`buy-${V++}`,placeholder:!0,rating:r,rarity:f,untradeable:!1,club:h.club,league:h.league,nation:h.nation,positions:gt,requiredClub:!!h.required,maxUses:h.required||null,generic:!!h.generic};p.every(k=>ne(y,k.filter))&&J.push({p:y,cost:(mt(r)+wt(h))*(f?1.3:1)})}return J}function kt(n){if(n==null)return Math.random;let a=n>>>0;return()=>(a=a*1664525+1013904223>>>0)/4294967296}var fe=n=>String(n.assetId??n.resourceId??n.id),St=15;function Ye(n,a,p={}){let t={...ut,...p},C=kt(t.seed),m=We(t.formation),c=m.length,d=a.filter(r=>r.kind==="perPlayer"),b=a.filter(r=>r.kind!=="perPlayer"&&r.kind!=="unknown"),u=new Set(t.excludeIds.map(String)),g=new Map;for(let r of n){if(r.loan||u.has(String(r.id))||r.rating>t.maxRating||t.excludeSpecial&&Number(r.rarity)>1||t.onlyUntradeable&&!r.untradeable||!d.every(k=>ne(r,k.filter)))continue;let f=ft(r,t),y=fe(r);(!g.has(y)||g.get(y).cost>f)&&g.set(y,{p:r,cost:f})}let w=[...g.values()],o=t.allowBuy&&t.maxBuys>0?yt(n,b,d,w.map(r=>r.p)):[],s=[...w,...o];if(w.length<c&&!o.length)return{feasible:!1,error:`Kun ${w.length} brugbare spillere fundet (skal bruge ${c}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let l={slots:m,soft:b,opt:t,rand:C,size:c},x=Le(s,l,t.iterations,t.restarts),E=Mt(w,o,b);if(E.length){let r=Math.max(3e3,Math.round(t.iterations/3));for(let f of E){let y=s.filter(N=>f.every(([Y,L])=>N.p[Y]!=null&&L.has(N.p[Y])));if(y.length<2||y.filter(N=>!N.p.placeholder).length<c&&!y.some(N=>N.p.placeholder))continue;let k=Le(y,l,r,1);k&&Ke(k,x)&&(x=k)}}for(let r=0;r<3&&x&&x.s.viol>0;r++){let f=Le(s,l,t.iterations,2);f&&Ke(f,x)&&(x=f)}if(!x)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:J,s:V}=x;return{overBuyLimit:J.filter(r=>r.placeholder).length>t.maxBuys,buyLimit:t.maxBuys,feasible:V.viol===0,violation:V.viol,rating:V.rating,chem:V.chem.total,cost:Math.round(V.cost*10)/10,buys:J.filter(r=>r.placeholder).length,slots:m,squad:J.map((r,f)=>({player:r,slotIndex:V.chem.slotOf[f],slot:V.chem.slotOf[f]>=0?m[V.chem.slotOf[f]]:"—",chem:V.chem.per[f]})),checks:[...V.res,...a.filter(r=>r.kind==="perPlayer").map(r=>({c:r,ok:!0,actual:null})),...a.filter(r=>r.kind==="unknown").map(r=>({c:r,ok:null,actual:null}))],candidates:s.length}}var Ke=(n,a)=>a?n?n.s.viol===0!=(a.s.viol===0)?n.s.viol===0:n.s.viol===0?n.s.cost<a.s.cost:n.s.total<a.s.total:!1:!0;function Mt(n,a,p){let t=p.filter(d=>d.kind==="distinct"&&d.op!=="min"&&d.n<=5&&me.includes(d.field));if(!t.length)return[];let C=[];for(let d of t){let b=new Map;for(let{p:s}of n)s[d.field]!=null&&re(b,s[d.field]);for(let{p:s}of a)s[d.field]!=null&&!b.has(s[d.field])&&b.set(s[d.field],.5);let u=ue(b,d.n<=2?8:7),g=Math.min(d.n,u.length),w=[],o=(s,l)=>{if(l.length===g){w.push(l.slice());return}for(let x=s;x<u.length;x++)l.push(u[x]),o(x+1,l),l.pop()};o(0,[]),C.push(w.map(s=>[d.field,new Set(s)]))}let m=[[]];for(let d of C){let b=[];for(let u of m)for(let g of d)b.push([...u,g]);m=b}let c=d=>n.filter(({p:b})=>d.every(([u,g])=>g.has(b[u]))).length;return m.map(d=>({combo:d,n:c(d)})).sort((d,b)=>b.n-d.n).slice(0,14).map(d=>d.combo)}function Le(n,a,p,t){let{slots:C,soft:m,opt:c,rand:d,size:b}=a;if(!n.length)return null;let u=L=>L&&L.length?L[Math.floor(d()*L.length)]:void 0,g=new Map,w=new Map,o={club:new Map,league:new Map,nation:new Map};n.forEach((L,B)=>{g.has(L.p.rating)||g.set(L.p.rating,[]),g.get(L.p.rating).push(B);for(let A of L.p.positions||[])w.has(A)||w.set(A,[]),w.get(A).push(B);for(let A of me){let _=o[A];_.has(L.p[A])||_.set(L.p[A],[]),_.get(L.p[A]).push(B)}});let s=n.map((L,B)=>B).sort((L,B)=>n[L].cost-n[B].cost),l=s.slice(0,Math.min(s.length,250)),x=new Map;for(let L of m)L.kind==="count"&&L.filter&&x.set(L,n.map((B,A)=>ne(B.p,L.filter)?A:-1).filter(B=>B>=0));let E=(L,B=l,A=40)=>{for(let _=0;_<A;_++){let U=B[Math.floor(d()*B.length)];if(U!==void 0&&L(n[U].p))return U}for(let _=0;_<A;_++){let U=s[Math.floor(d()*s.length)];if(L(n[U].p))return U}},J=120,V=L=>{let B=L.map(O=>n[O].p),A=_e(B.map(O=>O.rating)),_=Ve(B,C,c.ignorePositions),U=Fe(m,B,{rating:A,chem:_}),R=0,D=new Map;for(let O of L)n[O].p.placeholder&&(R++,re(D,O));let j=0;for(let[O,K]of D){let G=n[O].p.maxUses;G&&K>G&&(j+=(K-G)*2)}let q=_.slotOf.filter(O=>O<0).length,H=U.reduce((O,K)=>O+K.gap,0)+j,z=L.reduce((O,K)=>O+n[K].cost,0)+Math.max(0,R-c.maxBuys)*St;return{total:z+J*H+q*2,viol:H,cost:z,rating:A,chem:_,res:U}},h=(L,B,A)=>{if(n[A].p.placeholder)return!1;let _=fe(n[A].p);return L.some((U,R)=>R!==B&&!n[U].p.placeholder&&fe(n[U].p)===_)},r=(L,B)=>{let A=new Map;return L.forEach((_,U)=>{let R=_[B];A.has(R)||A.set(R,[]),A.get(R).push(U)}),A},f=(L,B,A)=>{let _=B.map(R=>n[R].p),U=L.c;switch(U.kind){case"rating":{if(L.actual>=U.n)return null;let R=_.map((q,H)=>H).sort((q,H)=>_[q].rating-_[H].rating),D=R[Math.floor(d()*Math.min(4,R.length))],j=_[D].rating+1+Math.floor(d()*5);return[D,u(g.get(j))??E(q=>q.rating>=j)]}case"chem":case"playerChem":{let R=A.chem.per,D=R.map((O,K)=>K).sort((O,K)=>R[O]-R[K]),j=D[Math.floor(d()*Math.min(3,D.length))],q=me[Math.floor(d()*3)],H=[...r(_,q).entries()].filter(([O])=>O!=null).sort((O,K)=>K[1].length-O[1].length);if(!H.length)return null;let z=H[Math.floor(d()*Math.min(2,H.length))][0];return[j,u(o[q].get(z))]}case"count":{let R=x.get(U)||[],D=_.map(q=>ne(q,U.filter));if(L.actual<U.n){let q=D.map((H,z)=>H?-1:z).filter(H=>H>=0);return q.length?[u(q),u(R)]:null}let j=D.map((q,H)=>q?H:-1).filter(q=>q>=0);return j.length?[u(j),E(q=>!ne(q,U.filter))]:null}case"same":{let R=U.field,D=[...r(_,R).entries()].filter(([z])=>z!=null).sort((z,O)=>O[1].length-z[1].length);if(!D.length)return null;let[j,q]=D[0];if(L.actual<U.n){let z=_.map((O,K)=>O[R]!==j?K:-1).filter(O=>O>=0);return z.length?[u(z),u(o[R].get(j))]:null}let H=new Set(D.map(([z])=>z).filter(z=>z!==j));return[u(q),E(z=>z[R]!=null&&z[R]!==j&&(H.size===0||H.has(z[R])||d()<.3))]}case"distinct":{let R=U.field,D=r(_,R),j=[...D.entries()].filter(([z])=>z!=null).sort((z,O)=>z[1].length-O[1].length);if(L.actual>U.n){let z=D.get(null)||D.get(void 0)||[],O=z.length?z:j[0]?.[1];if(!O?.length)return null;let K=j.filter(([,Z])=>Z!==O).map(([Z])=>Z);if(!K.length)return null;let G=K[K.length-1-Math.floor(d()*Math.min(2,K.length))];return[u(O),u(o[R].get(G))]}let q=j[j.length-1];if(!q)return null;let H=new Set(j.map(([z])=>z));return[u(q[1]),E(z=>z[R]!=null&&!H.has(z[R]))]}default:return null}},y=L=>{let B=[],A=new Set,_=L===0?s:s.slice(0,80).sort(()=>d()-.5).concat(s);for(let R of _){if(B.length>=b)break;let D=n[R].p;if(!D.placeholder){let j=fe(D);if(A.has(j))continue;A.add(j)}B.push(R)}let U=s.filter(R=>n[R].p.placeholder);for(;B.length<b&&U.length;)B.push(u(U));return B.length===b?B:null},k=null,N=null;for(let L=0;L<t;L++){let B=y(L);if(!B)return null;let A=V(B);A.viol===0&&(!k||A.cost<k.s.cost)&&(k={idx:[...B],s:A});for(let _=0;_<p;_++){let U=6*Math.pow(.0015,_/p),R=Math.floor(d()*b),D,j=d(),q=A.res.filter(G=>G.gap>0),H=A.chem.slotOf.map((G,Z)=>G<0?Z:-1).filter(G=>G>=0);if(q.length&&j<.55){let G=f(u(q),B,A);if(!G||G[1]===void 0)continue;[R,D]=G}else if(H.length&&!c.ignorePositions&&j<.65){let G=new Set(A.chem.slotOf.filter(ie=>ie>=0)),Z=C.map((ie,he)=>G.has(he)?null:ie).filter(Boolean);R=u(H),D=u(w.get(u(Z)))}else if(j<.78){let G=n[B[R]].p.rating+(d()<.5?-1:1)*(1+Math.floor(d()*3));D=u(g.get(G))??u(l)}else if(j<.92){let G=n[B[Math.floor(d()*b)]].p,Z=me[Math.floor(d()*3)];D=u(o[Z].get(G[Z]))}else D=u(l);if(D===void 0)continue;let z=B[R];if(D===z||h(B,R,D))continue;B[R]=D;let O=V(B),K=O.total-A.total;K<=0||d()<Math.exp(-K/U)?(A=O,O.viol===0&&(!k||O.cost<k.s.cost)&&(k={idx:[...B],s:O})):B[R]=z}(!N||A.total<N.s.total)&&(N={idx:[...B],s:A})}let Y=k||N;return{players:Y.idx.map(L=>n[L].p),s:Y.s}}var W=n=>String(n??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);async function Ge(n,a,p={}){let t=e=>n.getElementById(e);if(p.version){let e=n.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${W(p.version)}</small>`)}let C={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0},m={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},c={...C},d=null,b=new Set,u=new Set;async function g(){let e=await a.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels"]);m={...m,...e},ze(m.labels),c={...C,...e.settings||{}},delete c.formation,c.formOverride=c.formOverride||{}}let w=()=>c.mode==="sbc"?String(c.challengeId||""):"manual";function o(){let i=(c.mode==="sbc"?m.challenges?.[c.challengeId]:null)?.formation||null,v=Ce(i),S=c.formOverride[w()]||"";return{key:(S&&ae[S]?S:v)||"433",fromSbc:v,raw:i,override:S}}function s(){let e=o(),i=t("formation"),v=e.fromSbc?`Fra SBC: ${pe(e.fromSbc)}`:c.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",S=Object.keys(ae).sort((I,T)=>pe(I).localeCompare(pe(T)));i.innerHTML=`<option value="">${W(v)}</option>`+S.map(I=>`<option value="${I}">${W(pe(I))}</option>`).join(""),i.value=e.override&&ae[e.override]?e.override:"";let M=t("formWarn"),P=c.mode==="sbc"&&m.challenges?.[c.challengeId];P&&e.raw&&!e.fromSbc?(M.hidden=!1,M.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):P&&!e.raw&&!e.override?(M.hidden=!1,M.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):M.hidden=!0}let l=()=>a.set({settings:c}),x=()=>Object.values(m.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),E=e=>m.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,J=e=>{let i=m.names?.[e.assetId];if(!i)return`#${e.assetId??e.id}`;let v=i.split(" ");return v.length>1?v[v.length-1]:i},V=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][le(e.rating)],h;function r(e){let i=t("toast");i.textContent=e,i.hidden=!1,clearTimeout(h),h=setTimeout(()=>{i.hidden=!0},2200)}function f(){let e=x(),i=e.filter(M=>M.untradeable).length,v=e.filter(M=>M.inStorage).length,S=Object.keys(m.challenges||{}).length;t("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${i}</b>UT</span>`,`<span class="stat"><b>${v}</b>opbevaring</span>`,`<span class="stat"><b>${S}</b>SBC'er</span>`].join(""),y(),t("onboarding").hidden=e.length>0}function y(){let e=t("liveState"),i=m.lastUpdate?Math.round((Date.now()-m.lastUpdate)/1e3):null,v=i!=null&&i<120;e.classList.toggle("live",v),e.innerHTML=`<span class="dot"></span>${i==null?"Venter på web-appen":v?`Forbundet · opdateret for ${i<5?"lige":i+" s"} siden`:`Sidst opdateret ${new Date(m.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(y,1e4),n.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{n.querySelectorAll(".tab").forEach(i=>i.classList.toggle("active",i===e)),n.querySelectorAll(".view").forEach(i=>i.classList.toggle("active",i.id===`view-${e.dataset.tab}`)),t("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&xe()}});function k(e){c.mode=e,n.querySelectorAll("#modeSeg button").forEach(i=>i.classList.toggle("on",i.dataset.mode===e)),t("sbcPicker").hidden=e!=="sbc",t("manualForm").hidden=e!=="manual",_(),s()}n.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{k(e.dataset.mode),l()}});function N(){s();let e=m.challenges?.[c.challengeId],i=e&&m.sets?.[e.setId];t("pickerLabel").className=e?"":"muted",t("pickerLabel").innerHTML=e?`<span class="name">${W(e.name)}</span><span class="set">${W(i?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(m.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function Y(){let e=t("sbcSearch").value.trim().toLowerCase(),i=new Map;for(let S of Object.values(m.challenges||{})){let M=m.sets?.[S.setId]?.name||`Sæt ${S.setId}`;e&&!`${M} ${S.name}`.toLowerCase().includes(e)||(i.has(M)||i.set(M,[]),i.get(M).push(S))}let v=t("sbcList");if(!i.size){v.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}v.innerHTML="";for(let[S,M]of i){let P=document.createElement("div");P.className="group-title",P.textContent=S,v.appendChild(P);for(let I of M.sort((T,$)=>T.challengeId-$.challengeId)){let T=I.status==="COMPLETED",$=Se(I.elgReq).length,F=document.createElement("button");F.className=`item${String(I.challengeId)===String(c.challengeId)?" sel":""}`,F.innerHTML=`<span>${W(I.name)}</span><span class="badge${T?" done":""}">${T?"Fuldført":`${$} krav`}</span>`,F.onclick=()=>{c.challengeId=String(I.challengeId),b.clear(),u.clear(),d=null,t("result").hidden=!0,l(),B(),N(),_(),oe()},v.appendChild(F)}}}function L(){t("dropdown").hidden=!1,t("sbcSearch").value="",Y(),p.touch||t("sbcSearch").focus()}function B(){t("dropdown").hidden=!0}t("pickerBtn").onclick=e=>{e.stopPropagation(),t("dropdown").hidden?L():B()},t("sbcSearch").oninput=Y,t("dropdown").onclick=e=>e.stopPropagation(),n.addEventListener("click",B),n.addEventListener("keydown",e=>{e.key==="Escape"&&B()});function A(){if(c.mode==="sbc"){let S=m.challenges?.[c.challengeId];return S?{constraints:Se(S.elgReq),formation:S.formation}:{constraints:[],formation:null}}let e=[],i=Number(t("mRating").value),v=Number(t("mChem").value);return i>0&&e.push({kind:"rating",op:"min",n:i,desc:`Holdrating min. ${i}`}),v>0&&e.push({kind:"chem",op:"min",n:v,desc:`Holdkemi min. ${v}`}),{constraints:e,formation:null}}function _(e){let i=t("reqChips"),v=e||A().constraints.map(S=>({c:S,ok:S.kind==="unknown"?null:void 0}));if(!v.length){i.innerHTML=`<span class="muted small">${c.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}i.innerHTML=v.map(({c:S,ok:M,actual:P})=>{let I=M===!0?"ok":M===!1?"bad":M===null?"warn":"",T=M===!0?"✓":M===!1?"✗":M===null?"!":"•",$=P!=null&&M!==void 0?`<span class="act">${W(P)}</span>`:"";return`<span class="chip ${I}" title="${W(S.desc)}"><i>${T}</i>${W(S.desc)}${$}</span>`}).join("")}t("mRating").oninput=()=>_(),t("mChem").oninput=()=>_();async function U(){let{constraints:e}=A();if(!e.length){r(c.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!x().length){r("Ingen spillere fanget endnu");return}let i=t("solve");i.disabled=!0,i.querySelector(".spinner").hidden=!1,i.querySelector(".lbl").textContent="Løser…",await new Promise(v=>setTimeout(v,30));try{d=Ye(x(),e,{formation:o().key,maxRating:c.maxRating,excludeSpecial:c.excludeSpecial,onlyUntradeable:c.onlyUntradeable,preferStorage:c.preferStorage,ignorePositions:c.ignorePositions,allowBuy:c.allowBuy,maxBuys:Number(c.maxBuys)||0,excludeIds:[...b]}),Ze()}finally{i.disabled=!1,i.querySelector(".spinner").hidden=!0,i.querySelector(".lbl").textContent=d?"Løs igen":"Løs SBC"}}t("solve").onclick=U;let R={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},D=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function j(e){let i=[...new Set(e.map(P=>R[P]??50))].sort((P,I)=>P-I),v=P=>{let I=i.indexOf(R[P]??50);return i.length===1?50:11+78*I/(i.length-1)},S=new Array(e.length),M=new Map;e.forEach((P,I)=>{let T=v(P);if(D(P)!==0){S[I]={x:D(P)<0?11:89,y:T};return}M.has(T)||M.set(T,[]),M.get(T).push(I)});for(let[P,I]of M){let T=I.length,$=Math.min(24,12*(T-1));I.forEach((F,te)=>{S[F]={x:T===1?50:50-$+2*$*te/(T-1),y:P}})}return S}function q(e){let i=be("club",e);if(i)return i;let v=x().filter(S=>String(S.club)===String(e)&&m.names?.[S.assetId]).sort((S,M)=>M.rating-S.rating).slice(0,2).map(E);return v.length?`Samme klub som ${v.join(" og ")}`:Q("club",e)}function H(e){return e.generic?"Valgfri klub":e.club!=null?q(e.club):e.league!=null?Q("league",e.league):e.nation!=null?Q("nation",e.nation):"Valgfri"}function z(e){if(e.club!=null&&!e.generic&&!be("club",e.club)){let i=x().filter(v=>String(v.club)===String(e.club)&&m.names?.[v.assetId]).sort((v,S)=>S.rating-v.rating)[0];if(i)return`som ${J(i)}`}return H(e)}let O=(e,i=11)=>e.length>i?`${e.slice(0,i-1)}…`:e;function K(e){let i=e.player;if(i.placeholder){let M=[0,1,2].map(P=>`<s class="${P<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${i.rating}+</span><span class="pos">${W(e.slot)}</span><span class="nm">${W(O(z(i)))}</span><span class="chem">${M}</span>`}let v=[0,1,2].map(M=>`<s class="${M<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[i.untradeable?'<span class="tag ut">UT</span>':"",i.inStorage?'<span class="tag st">OPB</span>':""].join("")}</span><span class="ovr">${i.rating}</span><span class="pos">${W(e.slot)}</span><span class="nm">${W(J(i))}</span><span class="chem">${v}</span>`}function G(e){b.add(String(e.id)),u.delete(String(e.id)),r(`${E(e)} udelukket – løser igen`),U()}function Z(e){let i=!1;try{let v=document.createElement("textarea");v.value=e,v.setAttribute("readonly",""),v.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(n.body||n).appendChild(v),v.focus(),v.select(),v.setSelectionRange(0,e.length),i=document.execCommand("copy"),v.remove()}catch{}return!i&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),i=!0),i}let ie=()=>(d?.squad||[]).filter(e=>!e.player.placeholder),he=()=>[...ie()].sort((e,i)=>i.player.rating-e.player.rating),$e=()=>he().find(e=>!u.has(String(e.player.id)));function ge(e){let i=m.names?.[e.assetId];if(u.add(String(e.id)),!i){r(`Navn ukendt – søg på rating ${e.rating} og ${Q("club",e.club)}`),oe();return}let v=Z(i);r(v?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),oe(),v&&p.onMinimize&&c.autoMinimize&&setTimeout(()=>p.onMinimize(),450)}function Qe(e){let i=String(e.id);u.has(i)?u.delete(i):u.add(i),oe()}function oe(){let e=ie(),i=new Set(e.map(I=>String(I.player.id))),v=[...u].filter(I=>i.has(I)).length,S=!!d&&!d.error&&e.length>0;t("findbar").hidden=!S,S&&(t("findCount").textContent=v===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${v} af ${e.length} fra klubben`,t("findFill").style.width=`${Math.round(100*v/e.length)}%`),n.querySelectorAll("[data-pid]").forEach(I=>I.classList.toggle("found",u.has(I.dataset.pid))),n.querySelectorAll(".act-btn.chk").forEach(I=>I.classList.toggle("on",u.has(I.dataset.pid)));let M=S?$e():null,P=t("view-solve")?.classList.contains("active")!==!1;t("nextBtn").hidden=!M||!P,M&&(t("nextName").textContent=`${J(M.player)} · ${M.player.rating}`),p.onProgress?.(S?{found:v,total:e.length}:null)}t("nextBtn").onclick=()=>{let e=$e();e&&ge(e.player)},t("findReset").onclick=()=>{u.clear(),oe()},p.onMinimize&&(t("minimize").hidden=!1,t("minimize").onclick=()=>p.onMinimize());function Ze(){let e=d;t("result").hidden=!1,t("resetExcl").hidden=b.size===0,t("exclCount").textContent=b.size;let i=t("verdict");if(e.error){t("rRating").textContent="–",t("rChem").textContent="–",t("rCost").textContent="–",i.className="verdict bad",i.textContent=e.error,t("pitch").innerHTML="",t("plist").innerHTML="",t("bench").hidden=!0,_(),oe();return}t("rRating").textContent=e.rating,t("rChem").textContent=e.chem,t("rCost").textContent=Math.round(e.cost),i.className=`verdict ${e.feasible?"ok":"bad"}`,i.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",_(e.checks),et(e);let v=t("pitch");v.innerHTML='<div class="circle"></div>';let S=j(e.slots),M=[];for(let T of e.squad){if(T.slotIndex<0){M.push(T);continue}let $=document.createElement("button");$.className=`pcard ${V(T.player)}`,$.style.left=`${S[T.slotIndex].x}%`,$.style.top=`${S[T.slotIndex].y}%`,T.player.placeholder?($.className="pcard buy",$.title=`Køb: ${H(T.player)}, rating ${T.player.rating}+, position ${T.slot}`):($.title=`Kopiér navn: ${E(T.player)} · ${T.player.rating} · ${Q("club",T.player.club)} · ${Q("league",T.player.league)} · ${Q("nation",T.player.nation)}`,$.dataset.pid=String(T.player.id),$.onclick=()=>ge(T.player)),$.innerHTML=K(T),v.appendChild($)}let P=t("bench");P.innerHTML=M.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let T of M){let $=document.createElement("button");$.className=`pcard ${V(T.player)}`,$.innerHTML=K(T),T.player.placeholder||($.dataset.pid=String(T.player.id),$.onclick=()=>ge(T.player)),P.appendChild($)}let I=t("plist");I.innerHTML="";for(let T of[...e.squad].sort(($,F)=>!!$.player.placeholder-!!F.player.placeholder||F.player.rating-$.player.rating)){if(T.player.placeholder){let te=document.createElement("div");te.className="prow",te.innerHTML=`<span class="ov buyov">${T.player.rating}+</span><span class="meta"><b>Køb: ${W(H(T.player))}</b><span>${W(T.slot)} · se indkøbslisten</span></span><span class="pp">${W(T.slot)}</span><span class="chemtxt">${T.chem}/3</span>`,I.appendChild(te);continue}let $=String(T.player.id),F=document.createElement("div");F.className="prow pick",F.dataset.pid=$,F.setAttribute("role","button"),F.title="Kopiér navn",F.innerHTML=Te(T.player,`<span class="pp">${W(T.slot)}</span><button class="act-btn chk" data-pid="${W($)}" aria-label="Markér som fundet">✓</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),F.onclick=()=>ge(T.player),F.querySelector(".chk").onclick=te=>{te.stopPropagation(),Qe(T.player)},F.querySelector(".x").onclick=te=>{te.stopPropagation(),G(T.player)},I.appendChild(F)}Be(),oe()}function et(e){let i=(e.squad||[]).filter(S=>S.player.placeholder);if(t("shop").hidden=!i.length,!i.length)return;t("shopCount").textContent=`${i.length} spiller${i.length>1?"e":""}`;let v=[];for(let S of A().constraints){if(S.kind!=="same"||S.op!=="max")continue;let M=new Map;for(let P of e.squad){let I=P.player[S.field];I!=null&&M.set(I,(M.get(I)||0)+1)}for(let[P,I]of M)I>=S.n&&v.push(Q(S.field,P))}t("shopList").innerHTML=i.sort((S,M)=>M.player.rating-S.player.rating).map(S=>{let M=S.player,P=M.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':M.club!=null?`${W(q(M.club))}${M.league!=null?` <span class="sub2">· ${W(Q("league",M.league))}</span>`:""}`:W(H(M)),I=M.nation!=null?`Nation: <b>${W(Q("nation",M.nation))}</b>`:v.length?`Ikke fra: ${W(v.join(", "))}`:"Valgfri nation",T=M.requiredClub?`Krævet af SBC'en – du ejer ingen · ${I}`:M.generic?`Kun rating tæller · ${I}`:I;return`<div class="shoprow"><span class="pp">${W(S.slot)}</span><span><b>${P}</b><span class="sub2">${T}</span></span><span class="rt">${M.rating}+</span></div>`}).join("")}function Te(e,i){let v=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"");return`<span class="ov ${V(e)}">${e.rating}</span>
      <span class="meta"><b>${W(E(e))}${v}</b><span>${W((e.positions||[]).join(" · "))} · ${W(Q("club",e.club))} · ${W(Q("league",e.league))} · ${W(Q("nation",e.nation))}</span></span>
      ${i}`}function Be(){n.querySelectorAll("#viewSeg button").forEach(i=>i.classList.toggle("on",i.dataset.view===c.view));let e=c.view==="pitch";t("pitch").hidden=!e,t("bench").hidden=!e||!t("bench").children.length,t("plist").hidden=e}n.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{c.view=e.dataset.view,l(),Be()}}),t("resetExcl").onclick=()=>{b.clear(),U()};function xe(){let e=x(),i={gold:0,silver:0,bronze:0,special:0};for(let $ of e)Number($.rarity)>1?i.special++:i[["","bronze","silver","gold"][le($.rating)]]++;t("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([$,F])=>`<div class="lvl lv-${$}"><b>${i[$]}</b><small>${F}</small></div>`).join("");let v=t("clubSearch").value.trim().toLowerCase(),S=e.filter($=>t("fUT").checked&&!$.untradeable||t("fStorage").checked&&!$.inStorage||t("fSpecial").checked&&!(Number($.rarity)>1)?!1:v?`${E($)} ${$.rating} ${Q("league",$.league)} ${Q("nation",$.nation)} ${Q("club",$.club)} ${($.positions||[]).join(" ")}`.toLowerCase().includes(v):!0),M=t("clubSort").value,P={"rating-desc":($,F)=>F.rating-$.rating,"rating-asc":($,F)=>$.rating-F.rating,league:($,F)=>$.league-F.league||F.rating-$.rating,nation:($,F)=>$.nation-F.nation||F.rating-$.rating}[M];S.sort(P);let I=150,T=t("clubList");T.innerHTML=S.length?S.slice(0,I).map($=>`<div class="prow">${Te($,"<span></span><span></span>")}</div>`).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',t("clubMore").textContent=S.length>I?`Viser ${I} af ${S.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial"].forEach(e=>{t(e).addEventListener("input",xe)});function tt(){t("maxRating").value=c.maxRating,t("maxRatingVal").textContent=c.maxRating,t("autoMinWrap").hidden=!p.onMinimize;for(let e of["excludeSpecial","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])t(e).checked=c[e],t(e).onchange=()=>{c[e]=t(e).checked,l()};t("formation").onchange=()=>{let e=t("formation").value;e?c.formOverride[w()]=e:delete c.formOverride[w()],l(),s(),d&&U()},t("allowBuy").checked=c.allowBuy,t("maxBuys").value=String(c.maxBuys),t("maxBuysWrap").hidden=!c.allowBuy,t("allowBuy").onchange=()=>{c.allowBuy=t("allowBuy").checked,t("maxBuysWrap").hidden=!c.allowBuy,l()},t("maxBuys").onchange=()=>{c.maxBuys=Number(t("maxBuys").value),l()},t("maxRating").oninput=()=>{c.maxRating=Number(t("maxRating").value),t("maxRatingVal").textContent=c.maxRating},t("maxRating").onchange=l}function nt(){let e=x().length,i=Object.keys(m.names||{}).length;t("dataInfo").textContent=`${e} spillere og ${Object.keys(m.challenges||{}).length} SBC-udfordringer gemt lokalt. ${i?`${i} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."}${p.version?` Version ${p.version}.`:""}`}t("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await a.set({club:{}}),m.club={},b.clear(),u.clear(),ve(),r("Klubdata ryddet"))},t("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:m.samples,challenges:m.challenges,labels:m.labels},null,2)],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="fc27-sbc-debug.json",i.click()};function ve(){f(),N(),t("dropdown").hidden||Y(),nt(),d||_(),t("view-club").classList.contains("active")&&xe()}a.watch(async()=>{await g(),ve()}),await g(),tt(),k(c.mode),ve()}var Xe=`<!doctype html>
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
        </div>

        <div class="pitch" id="pitch"></div>
        <div class="bench" id="bench" hidden></div>
        <div class="plist" id="plist" hidden></div>

        <p class="hint">Tryk på en spiller for at kopiere navnet og markere den som fundet. Indsæt navnet i søgefeltet i web-appen. Under <b>Liste</b> kan du udelukke en spiller (✕) og løse igen.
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
`;var Je=`:root {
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
.prow.pick:hover { border-color: var(--accent); }
.prow.pick { grid-template-columns: 38px 1fr auto auto auto; cursor: pointer; }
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
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}Ae(Re);let n,a,p=!1,t=!1;function C(){return`${Je.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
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
`}function m(){let g=new DOMParser().parseFromString(Xe,"text/html");return g.querySelectorAll("script").forEach(w=>w.remove()),g.body.innerHTML}async function c(){p||(p=!0,n=document.createElement("div"),n.id="fc27-sbc-host",a=n.attachShadow({mode:"open"}),a.innerHTML=`<style>${C()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${m()}</div>`,document.documentElement.appendChild(n),a.getElementById("fc27Fab").onclick=()=>b(!0),a.getElementById("fc27Close").onclick=()=>b(!1),d(a.getElementById("fc27Fab")),await Ge(a,Ne,{touch:!0,version:Ie,onMinimize:()=>b(!1),onProgress:g=>{let w=a.getElementById("fc27Fab");w.textContent=g&&g.found<g.total?`${g.found}/${g.total}`:"SBC",w.classList.toggle("done",!!g&&g.found>=g.total)}}))}function d(g){let w=0,o=0,s=!1;try{let l=Number(localStorage.getItem("fc27sbc:fabBottom"));l>0&&(g.style.bottom=`${l}px`)}catch{}g.addEventListener("pointerdown",l=>{w=l.clientY,o=parseFloat(getComputedStyle(g).bottom),s=!1,g.setPointerCapture(l.pointerId)}),g.addEventListener("pointermove",l=>{if(!g.hasPointerCapture(l.pointerId))return;let x=w-l.clientY;Math.abs(x)>6&&(s=!0),s&&(g.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,o+x))}px`)}),g.addEventListener("pointerup",()=>{if(s){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(g.style.bottom)))}catch{}g.addEventListener("click",l=>l.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function b(g){await c(),t=g,a.getElementById("fc27App").classList.toggle("closed",!t),a.getElementById("fc27Fab").classList.toggle("hide",t)}window.__fc27sbc={open:()=>b(!0),close:()=>b(!1),toggle:()=>b(!t)};let u=()=>window.__fc27sbcOpen?b(!0):c();document.body?u():document.addEventListener("DOMContentLoaded",u,{once:!0})})();})();
