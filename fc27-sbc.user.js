// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.6.1
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function ct(n){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let o=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile|scmp|objective|gallery|collection|milestone|season|campaign|album)|players\.json/i,d=(h,l)=>{try{window.postMessage({__fc27sbc:!0,url:String(h),body:l},window.location.origin)}catch{}},t={club:new Set,league:new Set,nation:new Set,pack:new Set},m={club:new Set,league:new Set,nation:new Set,pack:new Set},u=new Set,r=[2027,2026,2025],f={club:h=>r.flatMap(l=>[`global.teamFull.${l}.team${h}`,`global.teamabbr15.${l}.team${h}`]).concat([`global.teamFull.team${h}`,`global.teamabbr15.team${h}`]),league:h=>r.flatMap(l=>[`global.leagueFull.${l}.league${h}`,`global.leagueabbr15.${l}.league${h}`]).concat([`global.leagueFull.league${h}`]),pack:h=>[`FUT_STORE_PACK_${h}_NAME`],nation:h=>[`search.nationName.nation${h}`,`global.nationFull.nation${h}`,`global.nationName.nation${h}`]},s={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},b=null;function c(){if(b)return b;let h=window.services&&window.services.Localization;if(!h)return null;let l=new Set,p=(g,$)=>{if(!g||typeof g!="object"||l.has(g)||$>3)return null;l.add(g);let O;try{O=Object.keys(g)}catch{return null}if(O.length>2e3&&O.slice(0,50).filter(T=>T.includes(".")&&typeof g[T]=="string").length>25)return g;for(let T of O.slice(0,200)){let _;try{_=g[T]}catch{continue}let q=p(_,$+1);if(q)return q}return null};return b=p(h,0),b}function k(h){let l=window.services&&window.services.Localization;try{let p=c();if(p&&typeof p[h]=="string")return p[h];if(l&&typeof l.localize=="function"){let g=l.localize(h);if(typeof g=="string"&&g&&g!==h&&!g.includes(h))return g}}catch{}return null}let L=null;function B(){let h={club:{},league:{},nation:{},pack:{}},l=0,p=c();for(let g of Object.keys(t))for(let $ of t[g]){if(m[g].has($))continue;let O=null;for(let T of f[g]($))if(O=k(T),O)break;if(!O&&p&&g==="pack"){if(u.has($))continue;let T=new RegExp(`(^|\\D)${$}(\\D|$)`),_=Object.keys(p).find(q=>/pack/i.test(q)&&/name|title/i.test(q)&&T.test(q));_?O=p[_]:u.add($)}else if(!O&&p){let T=new RegExp(`\\D${$}$`),_=Object.keys(p).find(q=>s[g].test(q)&&T.test(q));_&&(O=p[_])}O&&(h[g][$]=O,m[g].add($),l++)}if(l&&window.postMessage({__fc27sbc:!0,labels:h},window.location.origin),p&&!B.aliasesSent){B.aliasesSent=!0;let g={club:{},league:{},nation:{}};for(let $ of Object.keys(p)){let O=($.match(/\D(\d+)$/)||[])[1];if(!(!O||typeof p[$]!="string"))for(let T of Object.keys(g)){if(!s[T].test($))continue;let _=p[$].trim();if(!_||_.length>60)continue;let q=g[T][O]||(g[T][O]=[]);q.includes(_)||q.push(_)}}window.postMessage({__fc27sbc:!0,aliases:g},window.location.origin)}if(p&&!B.sampled){B.sampled=!0;let g=Object.keys(p).filter($=>/team|league|nation/i.test($)).slice(0,60).concat(Object.keys(p).filter($=>/pack/i.test($)&&/\d/.test($)).slice(0,30));window.postMessage({__fc27sbc:!0,locSample:g.map($=>[$,p[$]])},window.location.origin)}}function E(h,l){l==null||l===0||m[h].has(l)||(t[h].add(l),clearTimeout(L),L=setTimeout(B,500))}function z(h){try{let l=[].concat(h.itemData||[]).concat((h.squad&&h.squad.players||[]).map(p=>p.itemData).filter(Boolean));for(let p of l)E("club",p.teamid),E("league",p.leagueId),E("nation",p.nation);if(Array.isArray(h))for(let p of h)for(let g of p&&p.groupsList||[])for(let $ of[].concat(g.awardsList||[],...(g.objectives||[]).map(O=>O.awards||[])))$.awardType==="pack"&&E("pack",$.value);for(let p of h.challenges||[])for(let g of p.elgReq||[])g.type==="CLUB_ID"&&E("club",g.eligibilityValue),g.type==="LEAGUE_ID"&&E("league",g.eligibilityValue),g.type==="NATION_ID"&&E("nation",g.eligibilityValue)}catch{}}window.addEventListener("message",h=>{if(!(h.source!==window||!h.data||!h.data.__fc27sbcWant))for(let l of Object.keys(t))for(let p of h.data.__fc27sbcWant[l]||[])E(l,p)});let Y=d,W=(h,l)=>{z(l),Y(h,l)},K=/\/ut\/game\/[^/?]+\/(sbs\/challenge|item)/i,S=(h,l,p,g)=>{try{let $=null;if(typeof g=="string"&&g.length<2e4)try{$=JSON.parse(g)}catch{}window.postMessage({__fc27sbc:!0,action:{method:String(h||"GET").toUpperCase(),url:String(l),status:p,body:$}},window.location.origin)}catch{}},C=new Set,R=h=>{let l=String(h).replace(/\?.*$/,"");C.has(l)||(C.add(l),window.postMessage({__fc27sbc:!0,seenUrl:l},window.location.origin))},a=window.fetch;window.fetch=async function(...h){let l=await a.apply(this,h);try{let p=h[0],g=typeof p=="string"?p:p&&p.url||String(p),$=h[1]&&h[1].method||p&&typeof p=="object"&&p.method||"GET";o.test(g)&&l.clone().json().then(O=>W(g,O)).catch(()=>{}),/\/ut\/game\//.test(g)&&R(g),String($).toUpperCase()!=="GET"&&K.test(g)&&S($,g,l.status,h[1]&&h[1].body)}catch{}return l};let v=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(h,l,...p){return this.__fc27Url=l,this.__fc27Method=h,v.call(this,h,l,...p)};let w=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...h){return this.addEventListener("load",()=>{try{let l=String(this.__fc27Url||""),p=String(this.__fc27Method||"GET").toUpperCase();if(p!=="GET"&&K.test(l)&&S(p,l,this.status,h[0]),/\/ut\/game\//.test(l)&&R(l),!o.test(l))return;let g=null;this.responseType==="json"?g=this.response:(this.responseType===""||this.responseType==="text")&&(g=JSON.parse(this.responseText)),g&&W(l,g)}catch{}}),w.apply(this,h)}})(),(()=>{let o={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},sbcSquads:{},lastSubmit:null,objectives:null,aliases:{club:{},league:{},nation:{}},unknownUrls:[]},d=!1,t=new Set,m=null,u=[];n.storage.local.get(["club","sets","challenges","names","samples","labels","sbcSquads","aliases"]).then(a=>{a.aliases&&(o.aliases={club:{},league:{},nation:{},...a.aliases}),Object.assign(o,{club:a.club||{},sets:a.sets||{},challenges:a.challenges||{},names:a.names||{},samples:a.samples||{},labels:{club:{},league:{},nation:{},...a.labels||{}},sbcSquads:a.sbcSquads||{}});for(let[v,w]of Object.entries(o.club))(!w||!w.id||w.id==="0"||!(w.rating>0))&&(delete o.club[v],t.add("club"));d=!0,u.splice(0).forEach(C),f()}),n.storage.onChanged.addListener((a,v)=>{if(v==="local")for(let w of["club","sets","challenges","names"])a[w]&&!t.has(w)&&(o[w]=a[w].newValue||{})});function r(a){t.add(a),f()}function f(){!d||t.size===0||(clearTimeout(m),m=setTimeout(()=>{let a={};for(let v of t)a[v]=o[v];t=new Set,a.lastUpdate=Date.now(),n.storage.local.set(a)},400))}function s(a,v,w){let h=(l,p=0)=>{if(Array.isArray(l))return l.slice(0,2).map(g=>h(g,p+1));if(l&&typeof l=="object"&&p<5){let g={};for(let[$,O]of Object.entries(l))g[$]=h(O,p+1);return g}return l};o.samples[a]={url:v.replace(/\?.*$/,""),at:Date.now(),body:h(w)},r("samples")}let b=/evol|upgrade|academy|evo(?![a-z])/i;function c(a){if(Array.isArray(a.academyAttributes))return a.academyAttributes.some(v=>Number(v&&v.totalBonus)>0);for(let[v,w]of Object.entries(a))if(v!=="tradableBeforeAcademy"&&!(!b.test(v)||/(able|eligible|eligibility|slots?|count)$/i.test(v))&&!(w==null||w===!1||w===0||w==="")&&!(Array.isArray(w)&&!w.length)&&!(typeof w=="object"&&!Array.isArray(w)&&!Object.keys(w).length))return!0;return!1}let k=new Set;function L(a){let v=!1;for(let w of Object.keys(a))k.has(w)||(k.add(w),v=!0);b.test(Object.keys(a).join(" "))&&c(a)&&!o.samples.evoItem&&(o.samples.evoItem={at:Date.now(),body:a},v=!0),v&&(o.samples.itemKeys=[...k],r("samples"))}function B(a,v){let w=a.replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,""),h=(a.match(/\?(.*)$/)||[])[1]||"",l;try{l=JSON.stringify(v)}catch{return}let p=o.samples.raw||{},g=`${w}?${h.replace(/(^|&)(_|nocache|timestamp)=[^&]*/g,"")}`.slice(0,200);p[g]={at:Date.now(),size:l.length,body:l.length<=25e4?v:JSON.parse(JSON.stringify(v,(O,T)=>Array.isArray(T)&&T.length>40?T.slice(0,40):T))};let $=Object.keys(p).sort((O,T)=>p[T].at-p[O].at);for(let O of $.slice(25))delete p[O];o.samples.raw=p,r("samples")}function E(a){if(!a||typeof a!="object")return null;let v=a.itemType||a.type;if(v&&v!=="player"||!a.id||!(Number(a.rating)>0)||a.itemState==="invalid"||!a.preferredPosition&&!Array.isArray(a.possiblePositions))return null;let w=a.preferredPosition||a.position||null;return L(a),{evo:c(a),id:String(a.id),assetId:a.assetId??null,resourceId:a.resourceId??a.definitionId??null,rating:Number(a.rating),nation:a.nation??a.nationId??null,league:a.leagueId??a.league??null,club:a.teamid??a.teamId??a.clubId??null,rarity:a.rareflag??a.rarityId??0,position:w,positions:Array.isArray(a.possiblePositions)&&a.possiblePositions.length?a.possiblePositions:w?[w]:[],untradeable:!!a.untradeable,stats:Array.isArray(a.attributeArray)?a.attributeArray.slice(0,6):null,skill:a.skillmoves??null,wf:a.weakfootabilitytypecode??null,pp:Array.isArray(a.plusPlusRoles)?a.plusPlusRoles.length:0,owners:a.owners??null,loan:!!a.loans||Number(a.loans)>0,inStorage:!1}}function z(a,v={}){let w=0;for(let h of a||[]){let l=E(h);!l||l.loan||(o.club[l.id]={...o.club[l.id],...l,...v,seen:Date.now()},w++)}w&&r("club")}function Y(a,v){if(!v||typeof v!="object")return;if(/players\.json/i.test(a)){for(let h of[v.Players,v.LegendsPlayers])for(let l of h||[])l&&l.id!=null&&(o.names[l.id]=l.c||[l.f,l.l].filter(Boolean).join(" "));r("names");return}if(/\/ut\/game\/[^/?]+\/(scmp|objective|gallery|collection|milestone|season|campaign|album)/i.test(a)){if(B(a,v),/\/scmp\/objective\/categories\/all/.test(a)&&Array.isArray(v)){let h=l=>(l||[]).map(p=>{let g=p.itemDataReduced||p.itemData;return{t:p.awardType,v:p.value,n:p.count||1,...g?{i:{type:g.itemType,desc:g.description,rating:g.rating,assetId:g.assetId,pos:g.preferredPosition}}:{}}});o.objectives={at:Date.now(),categories:v.map(l=>({categoryId:l.categoryId,name:l.name,groupsList:(l.groupsList||[]).map(p=>({groupId:p.groupId,title:p.title,endTime:p.endTime,awards:h(p.awardsList),objectives:(p.objectives||[]).map(g=>({objectiveId:g.objectiveId,description:g.description,state:g.state,currentProgress:g.currentProgress,multiplier:g.multiplier,awards:h(g.awards)}))}))}))},r("objectives")}return}if(/\/club(\b|\/|\?|$)/.test(a)&&Array.isArray(v.itemData)){z(v.itemData),s("club",a,v);return}if(/storagepile/i.test(a)&&Array.isArray(v.itemData)){z(v.itemData,{inStorage:!0}),s("storage",a,v);return}if(/\/sbs\/sets/.test(a)&&Array.isArray(v.categories)){for(let h of v.categories)for(let l of h.sets||[])o.sets[l.setId]={setId:l.setId,name:l.name,category:h.name,challengesCount:l.challengesCount};r("sets"),s("sets",a,v);return}let w=a.match(/\/sbs\/setId\/(\d+)\/challenges/);if(w&&Array.isArray(v.challenges)){for(let h of v.challenges)o.challenges[h.challengeId]={challengeId:h.challengeId,setId:Number(w[1]),name:h.name,formation:h.formation||o.challenges[h.challengeId]?.formation||null,status:h.status||null,elgReq:h.elgReq||[],elgOperation:h.elgOperation||"AND"};r("challenges"),s("challenges",a,v);return}if(/\/sbs\/challenge\/\d+\/squad/.test(a)&&v.squad&&Array.isArray(v.squad.players)){z(v.squad.players.map(p=>p.itemData).filter(Boolean));let h=a.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],l=o.challenges[h];l&&!l.formation&&v.squad.formation&&(l.formation=v.squad.formation,r("challenges")),W(h,v.squad.players.map(p=>p.itemData&&p.itemData.id)),s("challengeSquad",a,v)}}function W(a,v){let w=(v||[]).filter(h=>h&&String(h)!=="0").map(String);o.sbcSquads[a]=w,r("sbcSquads")}function K(a,v){let w=0;for(let h of a||[])o.club[String(h)]&&(delete o.club[String(h)],w++);return w&&r("club"),w}function S(a,v){let w=o.samples.actions||[];w.unshift({at:Date.now(),method:a.method,url:a.url.replace(/\?.*$/,""),status:a.status,note:v,bodyKeys:a.body&&typeof a.body=="object"?Object.keys(a.body):null}),o.samples.actions=w.slice(0,30),r("samples")}function C(a){if(!a||!a.url)return;let v=a.status>=200&&a.status<300,w=a.url.replace(/\?.*$/,""),h=a.body,l=w.match(/\/sbs\/challenge\/(\d+)\/squad$/);if(l){v&&h&&Array.isArray(h.players)&&W(l[1],h.players.map(p=>p&&p.itemData&&p.itemData.id)),S(a,"squad");return}if(l=w.match(/\/sbs\/challenge\/(\d+)$/),l&&a.method==="PUT"){if(!v){S(a,"submit-fejl");return}let p=l[1],g=K(o.sbcSquads[p],"sbc");o.challenges[p]&&(o.challenges[p].status="COMPLETED",r("challenges")),delete o.sbcSquads[p],r("sbcSquads"),o.lastSubmit={challengeId:p,removed:g,at:Date.now()},r("lastSubmit"),S(a,`submit: ${g} fjernet`);return}if(!/\/item(\/|$)/.test(w)||!v){S(a,v?"ukendt":"fejl");return}if(a.method==="DELETE"){let p=[],g=w.match(/\/item\/(\d+)$/);g&&p.push(g[1]);let $=a.url.match(/[?&]itemIds=([\d,%C]+)/i);$&&p.push(...decodeURIComponent($[1]).split(","));let O=K(p,"quicksell");S(a,`quicksell: ${O} fjernet`);return}if(a.method==="PUT"&&h&&Array.isArray(h.itemData)){let p=0;for(let g of h.itemData){if(!g||!g.id||!o.club[String(g.id)])continue;let $=String(g.pile||"").toLowerCase();if($==="club"){o.club[String(g.id)].inStorage=!1,r("club");continue}if($==="storage"){o.club[String(g.id)].inStorage=!0,r("club");continue}$&&(delete o.club[String(g.id)],p++,r("club"))}S(a,`flyt: ${p} fjernet`);return}S(a,"ukendt")}window.addEventListener("message",a=>{if(!(a.source!==window||!a.data||a.data.__fc27sbc!==!0))try{if(a.data.labels){for(let v of["club","league","nation","pack"])o.labels[v]=Object.assign(o.labels[v]||{},a.data.labels[v]||{});r("labels");return}if(a.data.locSample){o.samples.loc={at:Date.now(),body:a.data.locSample},r("samples");return}if(a.data.aliases){for(let v of["club","league","nation"])o.aliases[v]={...o.aliases[v]||{},...a.data.aliases[v]||{}};r("aliases");return}if(a.data.seenUrl){let v=String(a.data.seenUrl).replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,"").replace(/\/\d+(?=\/|$)/g,"/{id}"),w=o.samples.urls||[];w.includes(v)||(w.push(v),o.samples.urls=w.slice(-120),r("samples"));return}if(a.data.action){d?C(a.data.action):u.push(a.data.action);return}Y(a.data.url,a.data.body)}catch(v){console.warn("[FC27 SBC]",v)}});function R(){let a={club:new Set,league:new Set,nation:new Set};for(let w of Object.values(o.club))for(let h of["club","league","nation"])w[h]!=null&&!o.labels[h][w[h]]&&a[h].add(w[h]);for(let w of Object.values(o.challenges))for(let h of w.elgReq||[])h.type==="CLUB_ID"&&!o.labels.club[h.eligibilityValue]&&a.club.add(h.eligibilityValue);let v={};for(let w of Object.keys(a))v[w]=[...a[w]];window.postMessage({__fc27sbcWant:v},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(a=>setTimeout(()=>d&&R(),a))})()}var dt="0.6.1";var pt="fc27sbc:",Fe=new Set;function Xt(n){try{let o=localStorage.getItem(pt+n);return o==null?void 0:JSON.parse(o)}catch{return}}var Ue={async get(n){let o=Array.isArray(n)?n:[n],d={};for(let t of o){let m=Xt(t);m!==void 0&&(d[t]=m)}return d},async set(n){let o={};for(let[d,t]of Object.entries(n)){try{localStorage.setItem(pt+d,JSON.stringify(t))}catch(m){console.warn("[FC27 SBC] kunne ikke gemme",d,m)}o[d]={newValue:t}}setTimeout(()=>Fe.forEach(d=>{try{d(o,"local")}catch(t){console.warn(t)}}),0)}},ut={storage:{local:Ue,onChanged:{addListener:n=>Fe.add(n)}}},ft={get:n=>Ue.get(n),set:n=>Ue.set(n),watch:n=>Fe.add((o,d)=>d==="local"&&n(o))};function gt(n){if(!n.length)return 0;let o=n.reduce((m,u)=>m+u,0),d=o/11,t=0;for(let m of n)m>d&&(t+=m-d);return Math.floor(Math.round(o+t)/11)}function xe(n){return n>=75?3:n>=65?2:1}var Jt={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},Qt={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},Zt={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},bt={club:["Klub",Jt],league:["Liga",Qt],nation:["Nation",Zt]},He={club:{},league:{},nation:{}};function mt(n){for(let o of Object.keys(He))He[o]={...n?.[o]||{}}}function je(n,o){return o==null?null:He[n]?.[o]||bt[n]?.[1][o]||null}function Z(n,o){return o==null?"":je(n,o)||`${bt[n]?.[0]||""} #${o}`}var ht=n=>{let o=String(n||"").toUpperCase();return o==="LOWER"||o==="LESS"||o==="MAX"?"max":o==="EXACT"||o==="EQUAL"?"exact":"min"},vt={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},en={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},tn={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},xt=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),nn={0:"min",1:"max",2:"exact"},on={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},kt={1:"bronze",2:"sølv",3:"guld"},se={min:"min.",max:"maks.",exact:"præcis"};function We(n=[]){let o=new Map;for(let t of n){let m=t.eligibilitySlot??Symbol("slot");o.has(m)||o.set(m,[]),o.get(m).push(t)}let d=[];for(let t of o.values()){let m=t.find(k=>k.type==="SCOPE"),u=m?nn[Number(m.eligibilityValue)]||"min":null,r=t.find(k=>xt.has(k.type)),f=r?Number(r.eligibilityValue):t.find(k=>k.count!=null)?.count,s=u||(r?ht(r.scope):"min"),b=t.filter(k=>!xt.has(k.type)&&k.type!=="SCOPE");if(r&&!b.length)continue;let c=b.find(k=>vt[k.type])?.type;if(c){let k=vt[c],L=b.filter(E=>E.type===c).map(E=>Number(E.eligibilityValue)),B=f??1;d.push({kind:"count",filter:{field:k,values:L},op:s,n:B,desc:`${se[s]} ${B} spiller(e) fra ${L.map(E=>k==="rarity"?`sjældenhed ${E}`:Z(k,E)).join(" / ")}`});continue}for(let k of b){let L=Number(k.eligibilityValue),B=r?"exact":u||ht(k.scope);switch(k.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":d.push({kind:"rating",op:B,n:L,desc:`Holdrating ${se[B]} ${L}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":d.push({kind:"chem",op:B,n:L,desc:`Holdkemi ${se[B]} ${L}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":d.push({kind:"playerChem",n:L,desc:`Kemi pr. spiller min. ${L}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let E={level:L,op:B};f!=null?d.push({kind:"count",filter:E,op:s,n:f,desc:`${se[s]} ${f} spiller(e) ${se[B]} ${kt[L]||L}`}):d.push({kind:"perPlayer",filter:E,desc:`Alle spillere ${se[B]} ${kt[L]||L}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let E=k.type==="PLAYER_MIN_OVR"?"min":k.type==="PLAYER_MAX_OVR"?"max":"exact",z={ovr:L,op:E};f!=null?d.push({kind:"count",filter:z,op:s,n:f,desc:`${se[s]} ${f} spiller(e) med rating ${se[E]} ${L}`}):d.push({kind:"perPlayer",filter:z,desc:`Alle spillere rating ${se[E]} ${L}`});break}case"PLAYER_RARITY_GROUP":{let E=f??1;d.push({kind:"count",filter:{rare:!0},op:s,n:E,desc:`${se[s]} ${E} sjældne spiller(e) (antaget, gruppe ${L})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let E=en[k.type];d.push({kind:"same",field:E,op:B,n:L,desc:`${se[B]} ${L} spillere fra samme ${on[E]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let E=tn[k.type],z={nation:"nationer",league:"ligaer",club:"klubber"}[E];d.push({kind:"distinct",field:E,op:B,n:L,desc:`Antal forskellige ${z}: ${se[B]} ${L}`});break}default:d.push({kind:"unknown",raw:k,desc:`Ikke understøttet krav: ${k.type} = ${k.eligibilityValue} (${k.scope||""}) — tjek selv`})}}}return d}var wt=(n,o,d)=>o==="max"?n<=d:o==="exact"?n===d:n>=d,ke=(n,o,d)=>o==="max"?Math.max(0,n-d):o==="exact"?Math.abs(n-d):Math.max(0,d-n);function pe(n,o){return o.field?o.values.includes(Number(n[o.field])):o.level!=null?wt(xe(n.rating),o.op,o.level):o.ovr!=null?wt(n.rating,o.op,o.ovr):o.rare?Number(n.rarity)!==0:!0}function yt(n,o,d){return n.map(t=>{let m=null,u=0;switch(t.kind){case"rating":m=d.rating,u=ke(m,t.op,t.n)*3;break;case"chem":m=d.chem.total,u=ke(m,t.op,t.n);break;case"playerChem":m=Math.min(...d.chem.per),u=d.chem.per.reduce((r,f)=>r+Math.max(0,t.n-f),0);break;case"count":m=o.filter(r=>pe(r,t.filter)).length,u=ke(m,t.op,t.n);break;case"perPlayer":m=o.filter(r=>!pe(r,t.filter)).length,u=m;break;case"same":{let r=new Map;for(let f of o)f[t.field]!=null&&r.set(f[t.field],(r.get(f[t.field])||0)+1);m=r.size?Math.max(...r.values()):0,u=ke(m,t.op,t.n);break}case"distinct":{let r=new Set(o.map(s=>s[t.field]).filter(s=>s!=null)).size,f=o.filter(s=>s[t.field]==null).length;m=t.op==="min"?r:r+f,u=ke(m,t.op,t.n);break}default:return{c:t,ok:null,actual:null,gap:0}}return{c:t,ok:u===0,actual:m,gap:u}})}var te=["GK","RB","CB","CB","LB"],me=["GK","CB","CB","CB"],we=["GK","RWB","CB","CB","CB","LWB"],le={433:[...te,"CM","CM","CM","RW","ST","LW"],"433a":[...te,"CDM","CM","CM","RW","ST","LW"],"433b":[...te,"CDM","CDM","CM","RW","ST","LW"],"433c":[...te,"CM","CM","CAM","RW","ST","LW"],"433d":[...te,"CDM","CM","CM","RW","ST","LW"],4231:[...te,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...te,"CDM","CDM","RM","CAM","LM","ST"],442:[...te,"RM","CM","CM","LM","ST","ST"],"442a":[...te,"RM","CDM","CDM","LM","ST","ST"],4141:[...te,"CDM","RM","CM","CM","LM","ST"],41212:[...te,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...te,"CDM","CM","CM","CAM","ST","ST"],4222:[...te,"CDM","CDM","CAM","CAM","ST","ST"],424:[...te,"CM","CM","RW","ST","ST","LW"],4312:[...te,"CM","CM","CM","CAM","ST","ST"],4321:[...te,"CM","CM","CM","CAM","CAM","ST"],4411:[...te,"RM","CM","CM","LM","CAM","ST"],"4411a":[...te,"RM","CM","CM","LM","CAM","ST"],451:[...te,"RM","CM","CAM","CAM","LM","ST"],"451a":[...te,"RM","CM","CM","CM","LM","ST"],4132:[...te,"CDM","RM","CM","LM","ST","ST"],352:[...me,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...me,"RM","CM","CM","LM","RW","ST","LW"],3412:[...me,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...me,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...me,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...me,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...we,"CM","CM","CM","ST","ST"],5212:[...we,"CM","CM","CAM","ST","ST"],5221:[...we,"CM","CM","RW","ST","LW"],523:[...we,"CM","CM","RW","ST","LW"],541:[...we,"RM","CM","CM","LM","ST"]},ye=2118;function Ve(n){let o=String(n||"").trim().toLowerCase();if(!o)return null;let d=o.match(/\((\d)\)/),t=o.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!t)return null;let m=d?"abcde"[Number(d[1])-2]||"":(o.match(/\d([a-e])$/)||[])[1]||"";return le[t+m]?t+m:le[t]?t:null}function ue(n){if(!n)return"";let o=String(n).match(/^(\d+)([a-e]?)$/);if(!o)return String(n);let d=o[2]?` (${"abcde".indexOf(o[2])+2})`:"";return o[1].split("").join("-")+d}function St(n){return le[Ve(n)]||le[433]}var Ke=(n,[o,d,t])=>n>=t?3:n>=d?2:n>=o?1:0;function an(n,o,d=!1){let t=new Array(o.length).fill(-1),m=(s,b)=>d||(s.positions||[]).includes(o[b]),u=(s,b)=>{for(let c=0;c<o.length;c++)if(!(b[c]||!m(n[s],c))&&(b[c]=!0,t[c]===-1||u(t[c],b)))return t[c]=s,!0;return!1},r=n.map((s,b)=>b).sort((s,b)=>(n[s].positions?.length||0)-(n[b].positions?.length||0));for(let s of r)u(s,new Array(o.length).fill(!1));let f=new Array(n.length).fill(-1);return t.forEach((s,b)=>{s!==-1&&(f[s]=b)}),f}function Mt(n,o,d=!1){let t=an(n,o,d),m=new Map,u=new Map,r=new Map,f=(b,c,k=1)=>{c!=null&&b.set(c,(b.get(c)||0)+k)};n.forEach((b,c)=>{if(t[c]===-1)return;let k=b.league===ye;f(m,b.club),f(u,b.nation,k?2:1),k||f(r,b.league)});let s=n.map((b,c)=>{if(t[c]===-1)return 0;if(b.league===ye)return 3;let k=Ke(m.get(b.club)||0,[2,5,7])+Ke(u.get(b.nation)||0,[2,5,8])+Ke(r.get(b.league)||0,[3,5,8]);return Math.min(3,k)});return{total:s.reduce((b,c)=>b+c,0),per:s,slotOf:t}}var rn={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},Ae=["club","league","nation"];function sn(n,o){let d=n.rating<75?.2+(n.rating-45)/100:Math.pow(1.35,n.rating-75);return Number(n.rarity)>1?d*=2.5:Number(n.rarity)===1&&(d*=1.15),n.untradeable||(d*=o.tradeablePenalty),n.inStorage&&o.preferStorage!==!1&&(d*=.4),d}var ln=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],cn=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function dn(n){return(n<75?.3+(n-55)*.02:Math.pow(1.35,n-75))*2.2+2}var pn=25,un=new Set([13,16,19,31,53]),fn=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function gn(n){if(n.generic)return 0;let o=1;return n.required&&(o+=pn),n.club!=null&&fn.has(Number(n.club))&&(o+=10),n.league!=null&&un.has(Number(n.league))&&(o+=3),n.nation!=null&&(o+=.5),o}var Se=(n,o)=>[...n.entries()].sort((d,t)=>t[1]-d[1]).slice(0,o).map(([d])=>d),fe=(n,o)=>n.set(o,(n.get(o)||0)+1);function bn(n,o,d,t){let m=new Map,u=new Map,r=new Map,f=new Map,s=new Map;for(let S of n)S.club!=null&&fe(m,S.club),S.nation!=null&&fe(u,S.nation),S.club!=null&&S.league!=null&&S.nation!=null&&fe(r,`${S.club}|${S.league}|${S.nation}`),S.league!=null&&S.nation!=null&&fe(f,`${S.league}|${S.nation}`),S.club!=null&&S.league!=null&&fe(s,`${S.club}|${S.league}`);let b=S=>{let C=null,R=0;for(let[a,v]of s){let[w,h]=a.split("|");Number(w)===Number(S)&&v>R&&(R=v,C=Number(h))}return C},c=S=>S==="null"?null:Number(S),k=new Map,L=S=>{let C=`${S.club}|${S.league}|${S.nation}`;k.has(C)||k.set(C,S)},B=new Set,E=new Map;for(let S of o){let C=S.filter;if(S.kind!=="count"||C?.field!=="club"||S.op==="max")continue;let R=C.values.map(Number);R.forEach(w=>B.add(w));let a=new Set(t.filter(w=>R.includes(Number(w.club))).map(Me)).size,v=Math.max(0,S.n-a);if(v)for(let w of R)E.set(w,Math.max(E.get(w)||0,v))}for(let S of o){let C=S.filter;if(!(S.kind!=="count"||!C?.field))for(let R of C.values){if(C.field==="club"&&(E.has(Number(R))?L({club:R,league:b(R),nation:null,required:E.get(Number(R))}):B.has(Number(R))||L({club:R,league:b(R),nation:null})),C.field==="league"){L({club:null,league:R,nation:null});for(let[a]of[...f].filter(([v])=>c(v.split("|")[0])===R).sort((v,w)=>w[1]-v[1]).slice(0,3))L({club:null,league:R,nation:c(a.split("|")[1])})}if(C.field==="nation"){L({club:null,league:null,nation:R});for(let[a]of[...f].filter(([v])=>c(v.split("|")[1])===R).sort((v,w)=>w[1]-v[1]).slice(0,3))L({club:null,league:c(a.split("|")[0]),nation:R})}}}let z=S=>!B.has(Number(S));for(let S of Se(r,40)){let[C,R,a]=S.split("|").map(c);z(C)&&L({club:C,league:R,nation:a})}for(let S of Se(m,14))z(S)&&L({club:S,league:b(S),nation:null});for(let S of Se(f,20)){let[C,R]=S.split("|").map(c);L({club:null,league:C,nation:R})}for(let S of Se(u,8))L({club:null,league:null,nation:S});L({club:null,league:null,nation:null,generic:!0});let Y=o.some(S=>S.kind==="count"&&(S.filter?.rare||S.filter?.field==="rarity")),W=[],K=0;for(let S of k.values())for(let C of cn)for(let R of Y&&(S.generic||S.club!=null)?[0,1]:[0]){let a={id:`buy-${K++}`,placeholder:!0,rating:C,rarity:R,untradeable:!1,club:S.club,league:S.league,nation:S.nation,positions:ln,requiredClub:!!S.required,maxUses:S.required||null,generic:!!S.generic};d.every(v=>pe(a,v.filter))&&W.push({p:a,cost:(dn(C)+gn(S))*(R?1.3:1)})}return W}function mn(n){if(n==null)return Math.random;let o=n>>>0;return()=>(o=o*1664525+1013904223>>>0)/4294967296}var Me=n=>String(n.assetId??n.resourceId??n.id),hn=15;function $t(n,o,d={}){let t={...rn,...d},m=mn(t.seed),u=St(t.formation),r=u.length,f=o.filter(C=>C.kind==="perPlayer"),s=o.filter(C=>C.kind!=="perPlayer"&&C.kind!=="unknown"),b=new Set(t.excludeIds.map(String)),c=new Map;for(let C of n){if(C.loan||b.has(String(C.id))||C.rating>t.maxRating||t.excludeSpecial&&Number(C.rarity)>1||t.onlyUntradeable&&!C.untradeable||!f.every(v=>pe(C,v.filter)))continue;let R=sn(C,t),a=Me(C);(!c.has(a)||c.get(a).cost>R)&&c.set(a,{p:C,cost:R})}let k=[...c.values()],L=t.allowBuy&&t.maxBuys>0?bn(n,s,f,k.map(C=>C.p)):[],B=[...k,...L];if(k.length<r&&!L.length)return{feasible:!1,error:`Kun ${k.length} brugbare spillere fundet (skal bruge ${r}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let E={slots:u,soft:s,opt:t,rand:m,size:r},z=Ge(B,E,t.iterations,t.restarts),Y=vn(k,L,s);if(Y.length){let C=Math.max(3e3,Math.round(t.iterations/3));for(let R of Y){let a=B.filter(w=>R.every(([h,l])=>w.p[h]!=null&&l.has(w.p[h])));if(a.length<2||a.filter(w=>!w.p.placeholder).length<r&&!a.some(w=>w.p.placeholder))continue;let v=Ge(a,E,C,1);v&&Ct(v,z)&&(z=v)}}for(let C=0;C<3&&z&&z.s.viol>0;C++){let R=Ge(B,E,t.iterations,2);R&&Ct(R,z)&&(z=R)}if(!z)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:W,s:K}=z;return{overBuyLimit:W.filter(C=>C.placeholder).length>t.maxBuys,buyLimit:t.maxBuys,feasible:K.viol===0,violation:K.viol,rating:K.rating,chem:K.chem.total,cost:Math.round(K.cost*10)/10,buys:W.filter(C=>C.placeholder).length,slots:u,squad:W.map((C,R)=>({player:C,slotIndex:K.chem.slotOf[R],slot:K.chem.slotOf[R]>=0?u[K.chem.slotOf[R]]:"—",chem:K.chem.per[R]})),checks:[...K.res,...o.filter(C=>C.kind==="perPlayer").map(C=>({c:C,ok:!0,actual:null})),...o.filter(C=>C.kind==="unknown").map(C=>({c:C,ok:null,actual:null}))],candidates:B.length}}var Ct=(n,o)=>o?n?n.s.viol===0!=(o.s.viol===0)?n.s.viol===0:n.s.viol===0?n.s.cost<o.s.cost:n.s.total<o.s.total:!1:!0;function vn(n,o,d){let t=d.filter(f=>f.kind==="distinct"&&f.op!=="min"&&f.n<=5&&Ae.includes(f.field));if(!t.length)return[];let m=[];for(let f of t){let s=new Map;for(let{p:B}of n)B[f.field]!=null&&fe(s,B[f.field]);for(let{p:B}of o)B[f.field]!=null&&!s.has(B[f.field])&&s.set(B[f.field],.5);let b=Se(s,f.n<=2?8:7),c=Math.min(f.n,b.length),k=[],L=(B,E)=>{if(E.length===c){k.push(E.slice());return}for(let z=B;z<b.length;z++)E.push(b[z]),L(z+1,E),E.pop()};L(0,[]),m.push(k.map(B=>[f.field,new Set(B)]))}let u=[[]];for(let f of m){let s=[];for(let b of u)for(let c of f)s.push([...b,c]);u=s}let r=f=>n.filter(({p:s})=>f.every(([b,c])=>c.has(s[b]))).length;return u.map(f=>({combo:f,n:r(f)})).sort((f,s)=>s.n-f.n).slice(0,14).map(f=>f.combo)}function Ge(n,o,d,t){let{slots:m,soft:u,opt:r,rand:f,size:s}=o;if(!n.length)return null;let b=l=>l&&l.length?l[Math.floor(f()*l.length)]:void 0,c=new Map,k=new Map,L={club:new Map,league:new Map,nation:new Map};n.forEach((l,p)=>{c.has(l.p.rating)||c.set(l.p.rating,[]),c.get(l.p.rating).push(p);for(let g of l.p.positions||[])k.has(g)||k.set(g,[]),k.get(g).push(p);for(let g of Ae){let $=L[g];$.has(l.p[g])||$.set(l.p[g],[]),$.get(l.p[g]).push(p)}});let B=n.map((l,p)=>p).sort((l,p)=>n[l].cost-n[p].cost),E=B.slice(0,Math.min(B.length,250)),z=new Map;for(let l of u)l.kind==="count"&&l.filter&&z.set(l,n.map((p,g)=>pe(p.p,l.filter)?g:-1).filter(p=>p>=0));let Y=(l,p=E,g=40)=>{for(let $=0;$<g;$++){let O=p[Math.floor(f()*p.length)];if(O!==void 0&&l(n[O].p))return O}for(let $=0;$<g;$++){let O=B[Math.floor(f()*B.length)];if(l(n[O].p))return O}},W=120,K=l=>{let p=l.map(U=>n[U].p),g=gt(p.map(U=>U.rating)),$=Mt(p,m,r.ignorePositions),O=yt(u,p,{rating:g,chem:$}),T=0,_=new Map;for(let U of l)n[U].p.placeholder&&(T++,fe(_,U));let q=0;for(let[U,J]of _){let Q=n[U].p.maxUses;Q&&J>Q&&(q+=(J-Q)*2)}let V=$.slotOf.filter(U=>U<0).length,G=O.reduce((U,J)=>U+J.gap,0)+q,D=l.reduce((U,J)=>U+n[J].cost,0)+Math.max(0,T-r.maxBuys)*hn;return{total:D+W*G+V*2,viol:G,cost:D,rating:g,chem:$,res:O}},S=(l,p,g)=>{if(n[g].p.placeholder)return!1;let $=Me(n[g].p);return l.some((O,T)=>T!==p&&!n[O].p.placeholder&&Me(n[O].p)===$)},C=(l,p)=>{let g=new Map;return l.forEach(($,O)=>{let T=$[p];g.has(T)||g.set(T,[]),g.get(T).push(O)}),g},R=(l,p,g)=>{let $=p.map(T=>n[T].p),O=l.c;switch(O.kind){case"rating":{if(l.actual>=O.n)return null;let T=$.map((V,G)=>G).sort((V,G)=>$[V].rating-$[G].rating),_=T[Math.floor(f()*Math.min(4,T.length))],q=$[_].rating+1+Math.floor(f()*5);return[_,b(c.get(q))??Y(V=>V.rating>=q)]}case"chem":case"playerChem":{let T=g.chem.per,_=T.map((U,J)=>J).sort((U,J)=>T[U]-T[J]),q=_[Math.floor(f()*Math.min(3,_.length))],V=Ae[Math.floor(f()*3)],G=[...C($,V).entries()].filter(([U])=>U!=null).sort((U,J)=>J[1].length-U[1].length);if(!G.length)return null;let D=G[Math.floor(f()*Math.min(2,G.length))][0];return[q,b(L[V].get(D))]}case"count":{let T=z.get(O)||[],_=$.map(V=>pe(V,O.filter));if(l.actual<O.n){let V=_.map((G,D)=>G?-1:D).filter(G=>G>=0);return V.length?[b(V),b(T)]:null}let q=_.map((V,G)=>V?G:-1).filter(V=>V>=0);return q.length?[b(q),Y(V=>!pe(V,O.filter))]:null}case"same":{let T=O.field,_=[...C($,T).entries()].filter(([D])=>D!=null).sort((D,U)=>U[1].length-D[1].length);if(!_.length)return null;let[q,V]=_[0];if(l.actual<O.n){let D=$.map((U,J)=>U[T]!==q?J:-1).filter(U=>U>=0);return D.length?[b(D),b(L[T].get(q))]:null}let G=new Set(_.map(([D])=>D).filter(D=>D!==q));return[b(V),Y(D=>D[T]!=null&&D[T]!==q&&(G.size===0||G.has(D[T])||f()<.3))]}case"distinct":{let T=O.field,_=C($,T),q=[..._.entries()].filter(([D])=>D!=null).sort((D,U)=>D[1].length-U[1].length);if(l.actual>O.n){let D=_.get(null)||_.get(void 0)||[],U=D.length?D:q[0]?.[1];if(!U?.length)return null;let J=q.filter(([,re])=>re!==U).map(([re])=>re);if(!J.length)return null;let Q=J[J.length-1-Math.floor(f()*Math.min(2,J.length))];return[b(U),b(L[T].get(Q))]}let V=q[q.length-1];if(!V)return null;let G=new Set(q.map(([D])=>D));return[b(V[1]),Y(D=>D[T]!=null&&!G.has(D[T]))]}default:return null}},a=l=>{let p=[],g=new Set,$=l===0?B:B.slice(0,80).sort(()=>f()-.5).concat(B);for(let T of $){if(p.length>=s)break;let _=n[T].p;if(!_.placeholder){let q=Me(_);if(g.has(q))continue;g.add(q)}p.push(T)}let O=B.filter(T=>n[T].p.placeholder);for(;p.length<s&&O.length;)p.push(b(O));return p.length===s?p:null},v=null,w=null;for(let l=0;l<t;l++){let p=a(l);if(!p)return null;let g=K(p);g.viol===0&&(!v||g.cost<v.s.cost)&&(v={idx:[...p],s:g});for(let $=0;$<d;$++){let O=6*Math.pow(.0015,$/d),T=Math.floor(f()*s),_,q=f(),V=g.res.filter(Q=>Q.gap>0),G=g.chem.slotOf.map((Q,re)=>Q<0?re:-1).filter(Q=>Q>=0);if(V.length&&q<.55){let Q=R(b(V),p,g);if(!Q||Q[1]===void 0)continue;[T,_]=Q}else if(G.length&&!r.ignorePositions&&q<.65){let Q=new Set(g.chem.slotOf.filter(ce=>ce>=0)),re=m.map((ce,Ie)=>Q.has(Ie)?null:ce).filter(Boolean);T=b(G),_=b(k.get(b(re)))}else if(q<.78){let Q=n[p[T]].p.rating+(f()<.5?-1:1)*(1+Math.floor(f()*3));_=b(c.get(Q))??b(E)}else if(q<.92){let Q=n[p[Math.floor(f()*s)]].p,re=Ae[Math.floor(f()*3)];_=b(L[re].get(Q[re]))}else _=b(E);if(_===void 0)continue;let D=p[T];if(_===D||S(p,T,_))continue;p[T]=_;let U=K(p),J=U.total-g.total;J<=0||f()<Math.exp(-J/O)?(g=U,U.viol===0&&(!v||U.cost<v.s.cost)&&(v={idx:[...p],s:U})):p[T]=D}(!w||g.total<w.s.total)&&(w={idx:[...p],s:g})}let h=v||w;return{players:h.idx.map(l=>n[l].p),s:h.s}}var xn={club:{11:["Manchester United","Man United","Man Utd"],18:["Spurs","Tottenham Hotspur","Tottenham"],73:["PSG","Paris Saint-Germain","Paris SG"],219:["OM","Olympique de Marseille","Marseille"],21:["FC Bayern München","FC Bayern Munich","Bayern München","FC Bayern"],22:["Borussia Dortmund","Dortmund"],10:["Manchester City","Man City"],13:["Newcastle United","Newcastle"],112172:["RB Leipzig"],9:["Liverpool"],481:["Sevilla FC","Sevilla"],449:["Real Betis"],52:["AS Roma","Roma"],115841:["SS Lazio","Lazio"],45:["Juventus"],44:["Inter"],47:["AC Milan"]},league:{13:["Premier League"],53:["LALIGA","LaLiga","La Liga"],31:["Serie A"],16:["Ligue 1"],19:["Bundesliga"],308:["Liga Portugal"],10:["Eredivisie"],350:["Saudi Pro League","ROSHN Saudi League"],341:["Liga BBVA MX","Liga MX"],39:["MLS","Major League Soccer"]},nation:{95:["USA","United States","the United States"],34:["the Netherlands","Netherlands","Holland"]}},kn=new Set(["match","matches","goal","goals","win","play","score","squad","team","teams","player","players","starting","separate","event","live","free","kick","points","gallery","level","rivals","champions","division","rush","stars","moments","cup","open","pro","any","mode","game","ultimate","football","season","weekly","daily","bonus","tournament","knockout","festive","broadcast","world","fut","pl","min","xi","win","men","women","both"]),Ye=n=>String(n||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").toLowerCase(),Lt=n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function jt(n={},o={}){let d=[],t=new Set,m=(s,b,c)=>{let k=Ye(c).trim();if(k.length<2||kn.has(k))return;let L=`${s}:${b}:${k}`;t.has(L)||(t.add(L),d.push({field:s,id:String(b),name:k,short:k.length<4,raw:String(c)}))};for(let s of["club","league","nation"])for(let b of[xn[s],n[s],o[s]])for(let[c,k]of Object.entries(b||{}))for(let L of[].concat(k))if(m(s,c,L),s==="league"){let B=String(L).split(/\s+/);B.length>=3&&m(s,c,B.slice(0,2).join(" "))}let u=new Set(d.filter(s=>s.field==="nation").map(s=>s.name)),r=d.filter(s=>!(s.field==="club"&&u.has(s.name))),f={nation:0,club:1,league:2};return r.sort((s,b)=>b.name.length-s.name.length||f[s.field]-f[b.field]),r}function wn(n,o){let d=Ye(n),t=new Array(d.length).fill(!1),m=[];for(let u of o){let r=new RegExp(`(^|[^a-z0-9])(${Lt(u.name)})(?=$|[^a-z0-9])`,"g"),f;for(;f=r.exec(d);){let s=f.index+f[1].length,b=s+u.name.length;if(!t.slice(s,b).some(Boolean)&&!(u.short&&!new RegExp(`(^|[^A-Za-z])${Lt(u.raw)}(?=$|[^A-Za-z])`).test(String(n)))){for(let c=s;c<b;c++)t[c]=!0;m.push({field:u.field,id:u.id,at:s,text:String(n).substr(s,u.name.length)})}}}return m.sort((u,r)=>u.at-r.at)}function yn(n,o){let d=Ye(n);if(/\breach [\d,.]+ points\b/.test(d))return{reqs:[],firstOwned:!1,inStartingXI:!1};let t=wn(n,o);t.some(c=>c.field==="club")&&(t=t.filter(c=>c.field!=="league"));let m=[];for(let c of t)m.some(k=>k.field===c.field&&k.id===c.id)||m.push(c);let u=d.match(/(?:at least|min\.?|minimum)\s*(\d+)/),r=/\bboth\b/.test(d),f=r?1:u?Number(u[1]):1,s=/first owned/.test(d),b=m.map(c=>({field:c.field,id:c.id,min:f,text:c.text}));return r&&b.length<2?{reqs:[],unclear:!0,firstOwned:s,inStartingXI:!0}:{reqs:b,firstOwned:s,inStartingXI:/starting (11|eleven|squad)/.test(d)}}function Xe(n,o,d=Date.now()/1e3){let t=[];for(let m of n||[])for(let u of m.groupsList||[]){if(u.endTime&&u.endTime<d)continue;let r=(u.objectives||[]).filter(f=>!["REDEEMED","COMPLETED"].includes(f.state)).length;for(let f of u.objectives||[]){if(["REDEEMED","COMPLETED"].includes(f.state))continue;let s=yn(f.description,o);!s.reqs.length&&!s.firstOwned&&!s.unclear||t.push({id:f.objectiveId,category:m.name,group:u.title,endTime:u.endTime||null,description:f.description,progress:Number(f.currentProgress)||0,target:Number(f.multiplier)||1,awards:f.awards||[],groupId:u.groupId,groupAwards:u.awards||[],groupLeft:r,groupTotal:(u.objectives||[]).length,...s})}}return t}var At={CB:[.3,0,.1,0,.35,.25],FB:[.35,0,.15,.1,.25,.15],CDM:[.2,0,.25,0,.3,.25],CM:[.2,0,.3,.25,.1,.15],CAM:[.25,.2,.25,.3,0,0],W:[.4,.15,.15,.3,0,0],ST:[.35,.35,0,.2,0,.1]},Sn={CB:"CB",RB:"FB",LB:"FB",RWB:"FB",LWB:"FB",CDM:"CDM",CM:"CM",CAM:"CAM",RM:"W",LM:"W",RW:"W",LW:"W",RF:"W",LF:"W",CF:"ST",ST:"ST"};function Te(n){let o=Number(n.rating)||0,d=n.position||(n.positions||[])[0];if(d==="GK")return o;let t=Array.isArray(n.stats)&&n.stats.length>=6?n.stats.map(Number):null,m=At[Sn[d]]||At.CM,u=t?t.reduce((f,s,b)=>f+s*m[b],0):o,r=0;return n.skill>=4&&(r+=1),n.skill>=5&&(r+=1),n.wf>=4&&(r+=1),n.wf>=5&&(r+=1),r+=Math.min(Number(n.pp)||0,2)*.5,Math.round((.45*o+.55*u+r)*10)/10}var Mn=100,Cn=25,$n=1.2,Ln=40,Je=(n,[o,d,t])=>n>=t?3:n>=d?2:n>=o?1:0;function jn(n){let o=n>>>0||1;return()=>(o=o*1664525+1013904223>>>0)/4294967296}function An(n){let o=new Map;for(let d of n){let t=d.firstOwned?[...d.reqs,{field:"owners",id:"1",min:11}]:d.reqs;if(!t.length)continue;let m=t.map(u=>`${u.field}:${u.id}:${u.min}`).sort().join("|");o.has(m)||o.set(m,{key:m,reqs:t,objectives:[]}),o.get(m).objectives.push(d)}return[...o.values()]}var Et=(n,o)=>String(n[o.field])===String(o.id);function Tn(n,o){let d=new Map,t=new Map,m=new Map,u=(s,b,c=1)=>{b!=null&&s.set(b,(s.get(b)||0)+c)},r=n.map((s,b)=>s&&(s.positions||[]).includes(o[b]));n.forEach((s,b)=>{if(!r[b])return;let c=s.league===ye;u(d,s.club),u(t,s.nation,c?2:1),c||u(m,s.league)});let f=n.map((s,b)=>r[b]?s.league===ye?3:Math.min(3,Je(d.get(s.club)||0,[2,5,7])+Je(t.get(s.nation)||0,[2,5,8])+Je(m.get(s.league)||0,[3,5,8])):0);return{total:f.reduce((s,b)=>s+b,0),per:f}}function Tt(n,o,d,t){let m=0,u=[];for(let f of d){let s=!0,b=0;for(let c of f.reqs){let k=n.filter(L=>L&&Et(L,c)).length;k<c.min&&(s=!1),b+=Math.min(k,c.min)/c.min}s?(m+=Mn*f.objectives.length,u.push(f)):m+=Cn*(b/f.reqs.length)*f.objectives.length}n.forEach((f,s)=>{if(!f)return;let b=t.get(f.id);m+=(f.positions||[]).includes(o[s])?b:b-Ln});let r=Tn(n,o);return m+=$n*r.total,{score:m,done:u,chem:r}}function En(n,o,d,t,m){let u=jn(m.seed),r=z=>d.some(Y=>Y.reqs.some(W=>Et(z,W))),f=n,s=o.map(z=>{let Y=f.filter(S=>(S.positions||[]).includes(z)).sort((S,C)=>t.get(C.id)-t.get(S.id)),W=Y.slice(0,25),K=Y.filter(r).slice(0,60);return[...new Set([...W,...K])]}),b=f.filter(r).sort((z,Y)=>t.get(Y.id)-t.get(z.id)).slice(0,80),c=new Array(o.length).fill(null),k=new Set;o.forEach((z,Y)=>{let W=s[Y].find(K=>!k.has(K.id))||f.find(K=>!k.has(K.id));W&&(c[Y]=W,k.add(W.id))});let L=Tt(c,o,d,t),B={squad:[...c],...L},E=m.iterations;for(let z=0;z<E;z++){let Y=30*(1-z/E)+.5,W=Math.floor(u()*o.length),K=c[W],S=-1,C=u();if(C<.2){if(S=Math.floor(u()*o.length),S===W)continue;[c[W],c[S]]=[c[S],c[W]]}else{let a=C<.75?s[W]:b;if(!a.length)continue;let v=a[Math.floor(u()*a.length)];if(k.has(v.id))continue;c[W]=v,K&&k.delete(K.id),k.add(v.id)}let R=Tt(c,o,d,t);R.score>=L.score||u()<Math.exp((R.score-L.score)/Y)?(L=R,L.score>B.score&&(B={squad:[...c],...L})):S>=0?[c[W],c[S]]=[c[S],c[W]]:(k.delete(c[W].id),c[W]=K,K&&k.add(K.id))}return B}var In=["433","4231","442","4321","41212","352","343","4141","532"];function It(n,o,{formation:d="auto",seed:t=7,iterations:m=9e3}={}){let u=An(o),r=new Map(n.map(c=>[c.id,Te(c)])),f=d==="auto"?In:[d],s=null;for(let c of f){let k=le[c];if(!k)continue;let L=En(n,k,u,r,{seed:t,iterations:d==="auto"?Math.round(m*.6):m});(!s||L.score>s.score)&&(s={...L,formation:c,slots:k})}if(!s)return null;let b=new Set(s.done.map(c=>c.key));return{formation:s.formation,slots:s.slots,squad:s.squad.map((c,k)=>({player:c,slot:s.slots[k],chem:s.chem.per[k],inPos:!!c&&(c.positions||[]).includes(s.slots[k]),meta:c?r.get(c.id):0})),chem:s.chem.total,groups:u.map(c=>({...c,done:b.has(c.key)})),completed:s.done.reduce((c,k)=>c+k.objectives.length,0),total:u.reduce((c,k)=>c+k.objectives.length,0)}}var Ee=n=>Number(n).toLocaleString("da-DK"),Bn={manager:"Manager",kit:"Trøje",vanity:"Kosmetisk",custom:"Klubgenstand",training:"Forbrugskort"};function Bt(n,o={}){let d=Number(n.n)||1,t=d>1?` ×${d}`:"",m=n.i||{};if(n.t==="pack")return{kind:"pack",rank:2,text:`${o.pack?.(n.v)||"Pakke"}${t}`};if(n.t==="coin")return{kind:"coin",rank:3,amount:n.v*d,text:`${Ee(n.v*d)} coins`};if(n.t==="xp")return{kind:"xp",rank:5,amount:n.v*d,text:`${Ee(n.v*d)} XP`};if(/^event_token/.test(n.t))return{kind:n.t,rank:4,amount:n.v*d,text:`${Ee(n.v*d)} event-tokens`};if(/transfer_market/.test(n.t))return{kind:"other",rank:6,text:"Adgang til transfermarkedet"};if(n.t==="item"){if(m.type==="player")return{kind:"player",rank:0,text:`${m.rating} ${o.player?.(m.assetId)||`${m.pos||""} spiller`.trim()}${t}`};if(m.type==="misc"){if(/pick/i.test(m.desc||""))return{kind:"pick",rank:1,text:`${m.desc}${t}`};if(/SlotEVO/i.test(m.desc||""))return{kind:"evo",rank:2,text:`Evolution${t}`};if(/SlotCosmetic/i.test(m.desc||""))return{kind:"other",rank:6,text:`Kosmetisk evolution${t}`};if(m.desc)return{kind:"other",rank:6,text:`${m.desc}${t}`}}return{kind:"other",rank:6,text:`${Bn[m.type]||"Genstand"}${t}`}}return{kind:"other",rank:7,text:"Anden præmie"}}var Ot=(n,o)=>(n||[]).map(d=>Bt(d,o)).sort((d,t)=>d.rank-t.rank);function Rt(n,o){let d=new Map;for(let m of n||[]){let u=Bt({...m,n:1},o),r=Number(m.n)||1,f=u.amount!=null?u.kind:`${u.kind}|${u.text}`,s=d.get(f)||{...u,amount:u.amount!=null?0:void 0,count:0};u.amount!=null&&(s.amount+=u.amount*r),s.count+=r,d.set(f,s)}let t={coin:"coins",xp:"XP"};return[...d.values()].map(m=>({kind:m.kind,rank:m.rank,text:m.amount!=null?`${Ee(m.amount)} ${t[m.kind]||"event-tokens"}`:`${m.text}${m.count>1?` ×${m.count}`:""}`})).sort((m,u)=>m.rank-u.rank)}var P=n=>String(n??"").replace(/[&<>"']/g,o=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[o]);async function Nt(n,o,d={}){let t=e=>n.getElementById(e);if(d.version){let e=n.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${P(d.version)}</small>`)}let m={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0,protectEvo:!0,locked:[]},u={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},r={...m},f=null,s=new Set,b=new Set;async function c(){let e=await o.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels","lastSubmit","objectives","aliases"]);u={...u,...e},mt(u.labels),r={...m,...e.settings||{}},delete r.formation,r.formOverride=r.formOverride||{},r.locked=Array.isArray(r.locked)?r.locked.map(String):[]}let k=e=>r.locked.includes(String(e.id));function L(e){let i=String(e.id),x=!k(e);r.locked=x?[...r.locked,i]:r.locked.filter(M=>M!==i),C(),B(),l(x?`${a(e)} er låst – foreslås ikke`:`${a(e)} er låst op`);let y=f?.squad?.some(M=>String(M.player.id)===i);x&&y&&(b.delete(i),D()),t("view-club").classList.contains("active")&&he()}function B(){let e=r.locked.length;t("lockInfo").textContent=e?`${e} låst${e>1?"e":""} spiller${e>1?"e":""} foreslås aldrig.`:"Ingen låste spillere. Lås en spiller med 🔒 under Liste eller Klub.",t("unlockAll").hidden=!e}t("unlockAll").onclick=()=>{r.locked=[],C(),B(),l("Alle spillere låst op"),t("view-club").classList.contains("active")&&he()};async function E(){let e=(f?.squad||[]).filter(y=>!y.player.placeholder).map(y=>String(y.player.id));if(!e.length)return;let i={...u.club||{}},x=0;for(let y of e)i[y]&&(delete i[y],x++);u.club=i,await o.set({club:i}),z(x)}function z(e){f=null,b.clear(),s.clear(),t("result").hidden=!0,t("solve").querySelector(".lbl").textContent="Løs SBC",de(),G(),p(),l(`SBC indsendt – ${e} spiller${e===1?"":"e"} fjernet fra klubben`)}t("markSubmitted").onclick=E;let Y=null,W=()=>r.mode==="sbc"?String(r.challengeId||""):"manual";function K(){let i=(r.mode==="sbc"?u.challenges?.[r.challengeId]:null)?.formation||null,x=Ve(i),y=r.formOverride[W()]||"";return{key:(y&&le[y]?y:x)||"433",fromSbc:x,raw:i,override:y}}function S(){let e=K(),i=t("formation"),x=e.fromSbc?`Fra SBC: ${ue(e.fromSbc)}`:r.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",y=Object.keys(le).sort((N,I)=>ue(N).localeCompare(ue(I)));i.innerHTML=`<option value="">${P(x)}</option>`+y.map(N=>`<option value="${N}">${P(ue(N))}</option>`).join(""),i.value=e.override&&le[e.override]?e.override:"";let M=t("formWarn"),F=r.mode==="sbc"&&u.challenges?.[r.challengeId];F&&e.raw&&!e.fromSbc?(M.hidden=!1,M.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):F&&!e.raw&&!e.override?(M.hidden=!1,M.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):M.hidden=!0}let C=()=>o.set({settings:r}),R=()=>Object.values(u.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),a=e=>u.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,v=e=>{let i=u.names?.[e.assetId];if(!i)return`#${e.assetId??e.id}`;let x=i.split(" ");return x.length>1?x[x.length-1]:i},w=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][xe(e.rating)],h;function l(e){let i=t("toast");i.textContent=e,i.hidden=!1,clearTimeout(h),h=setTimeout(()=>{i.hidden=!0},2200)}function p(){let e=R(),i=e.filter(M=>M.untradeable).length,x=e.filter(M=>M.inStorage).length,y=Object.keys(u.challenges||{}).length;t("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${i}</b>UT</span>`,`<span class="stat"><b>${x}</b>opbevaring</span>`,`<span class="stat"><b>${y}</b>SBC'er</span>`].join(""),g(),t("onboarding").hidden=e.length>0}function g(){let e=t("liveState"),i=u.lastUpdate?Math.round((Date.now()-u.lastUpdate)/1e3):null,x=i!=null&&i<120;e.classList.toggle("live",x),e.innerHTML=`<span class="dot"></span>${i==null?"Venter på web-appen":x?`Forbundet · opdateret for ${i<5?"lige":i+" s"} siden`:`Sidst opdateret ${new Date(u.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(g,1e4),n.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{n.querySelectorAll(".tab").forEach(i=>i.classList.toggle("active",i===e)),n.querySelectorAll(".view").forEach(i=>i.classList.toggle("active",i.id===`view-${e.dataset.tab}`)),t("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&he(),e.dataset.tab==="obj"&&Le()}});function $(e){r.mode=e,n.querySelectorAll("#modeSeg button").forEach(i=>i.classList.toggle("on",i.dataset.mode===e)),t("sbcPicker").hidden=e!=="sbc",t("manualForm").hidden=e!=="manual",G(),S()}n.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{$(e.dataset.mode),C()}});function O(){S();let e=u.challenges?.[r.challengeId],i=e&&u.sets?.[e.setId];t("pickerLabel").className=e?"":"muted",t("pickerLabel").innerHTML=e?`<span class="name">${P(e.name)}</span><span class="set">${P(i?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(u.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function T(){let e=t("sbcSearch").value.trim().toLowerCase(),i=new Map;for(let y of Object.values(u.challenges||{})){let M=u.sets?.[y.setId]?.name||`Sæt ${y.setId}`;e&&!`${M} ${y.name}`.toLowerCase().includes(e)||(i.has(M)||i.set(M,[]),i.get(M).push(y))}let x=t("sbcList");if(!i.size){x.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}x.innerHTML="";for(let[y,M]of i){let F=document.createElement("div");F.className="group-title",F.textContent=y,x.appendChild(F);for(let N of M.sort((I,A)=>I.challengeId-A.challengeId)){let I=N.status==="COMPLETED",A=We(N.elgReq).length,H=document.createElement("button");H.className=`item${String(N.challengeId)===String(r.challengeId)?" sel":""}`,H.innerHTML=`<span>${P(N.name)}</span><span class="badge${I?" done":""}">${I?"Fuldført":`${A} krav`}</span>`,H.onclick=()=>{r.challengeId=String(N.challengeId),s.clear(),b.clear(),f=null,t("result").hidden=!0,C(),q(),O(),G(),de()},x.appendChild(H)}}}function _(){t("dropdown").hidden=!1,t("sbcSearch").value="",T(),d.touch||t("sbcSearch").focus()}function q(){t("dropdown").hidden=!0}t("pickerBtn").onclick=e=>{e.stopPropagation(),t("dropdown").hidden?_():q()},t("sbcSearch").oninput=T,t("dropdown").onclick=e=>e.stopPropagation(),n.addEventListener("click",q),n.addEventListener("keydown",e=>{e.key==="Escape"&&q()});function V(){if(r.mode==="sbc"){let y=u.challenges?.[r.challengeId];return y?{constraints:We(y.elgReq),formation:y.formation}:{constraints:[],formation:null}}let e=[],i=Number(t("mRating").value),x=Number(t("mChem").value);return i>0&&e.push({kind:"rating",op:"min",n:i,desc:`Holdrating min. ${i}`}),x>0&&e.push({kind:"chem",op:"min",n:x,desc:`Holdkemi min. ${x}`}),{constraints:e,formation:null}}function G(e){let i=t("reqChips"),x=e||V().constraints.map(y=>({c:y,ok:y.kind==="unknown"?null:void 0}));if(!x.length){i.innerHTML=`<span class="muted small">${r.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}i.innerHTML=x.map(({c:y,ok:M,actual:F})=>{let N=M===!0?"ok":M===!1?"bad":M===null?"warn":"",I=M===!0?"✓":M===!1?"✗":M===null?"!":"•",A=F!=null&&M!==void 0?`<span class="act">${P(F)}</span>`:"";return`<span class="chip ${N}" title="${P(y.desc)}"><i>${I}</i>${P(y.desc)}${A}</span>`}).join("")}t("mRating").oninput=()=>G(),t("mChem").oninput=()=>G();async function D(){let{constraints:e}=V();if(!e.length){l(r.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!R().length){l("Ingen spillere fanget endnu");return}let i=t("solve");i.disabled=!0,i.querySelector(".spinner").hidden=!1,i.querySelector(".lbl").textContent="Løser…",await new Promise(x=>setTimeout(x,30));try{let x=R().filter(y=>!(r.protectEvo&&y.evo));f=$t(x,e,{formation:K().key,maxRating:r.maxRating,excludeSpecial:r.excludeSpecial,onlyUntradeable:r.onlyUntradeable,preferStorage:r.preferStorage,ignorePositions:r.ignorePositions,allowBuy:r.allowBuy,maxBuys:Number(r.maxBuys)||0,excludeIds:[...s,...r.locked]}),Ft()}finally{i.disabled=!1,i.querySelector(".spinner").hidden=!0,i.querySelector(".lbl").textContent=f?"Løs igen":"Løs SBC"}}t("solve").onclick=D;let U={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},J=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function Q(e){let i=[...new Set(e.map(F=>U[F]??50))].sort((F,N)=>F-N),x=F=>{let N=i.indexOf(U[F]??50);return i.length===1?50:11+78*N/(i.length-1)},y=new Array(e.length),M=new Map;e.forEach((F,N)=>{let I=x(F);if(J(F)!==0){y[N]={x:J(F)<0?11:89,y:I};return}M.has(I)||M.set(I,[]),M.get(I).push(N)});for(let[F,N]of M){let I=N.length,A=Math.min(24,12*(I-1));N.forEach((H,ne)=>{y[H]={x:I===1?50:50-A+2*A*ne/(I-1),y:F}})}return y}function re(e){let i=je("club",e);if(i)return i;let x=R().filter(y=>String(y.club)===String(e)&&u.names?.[y.assetId]).sort((y,M)=>M.rating-y.rating).slice(0,2).map(a);return x.length?`Samme klub som ${x.join(" og ")}`:Z("club",e)}function ce(e){return e.generic?"Valgfri klub":e.club!=null?re(e.club):e.league!=null?Z("league",e.league):e.nation!=null?Z("nation",e.nation):"Valgfri"}function Ie(e){if(e.club!=null&&!e.generic&&!je("club",e.club)){let i=R().filter(x=>String(x.club)===String(e.club)&&u.names?.[x.assetId]).sort((x,y)=>y.rating-x.rating)[0];if(i)return`som ${v(i)}`}return ce(e)}let qt=(e,i=11)=>e.length>i?`${e.slice(0,i-1)}…`:e;function Be(e){let i=e.player;if(i.placeholder){let M=[0,1,2].map(F=>`<s class="${F<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${i.rating}+</span><span class="pos">${P(e.slot)}</span><span class="nm">${P(qt(Ie(i)))}</span><span class="chem">${M}</span>`}let x=[0,1,2].map(M=>`<s class="${M<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[i.untradeable?'<span class="tag ut">UT</span>':"",i.inStorage?'<span class="tag st">OPB</span>':"",i.evo?'<span class="tag evo">EVO</span>':""].join("")}</span><span class="ovr">${i.rating}</span><span class="pos">${P(e.slot)}</span><span class="nm">${P(v(i))}</span><span class="chem">${x}</span>`}function Pt(e){s.add(String(e.id)),b.delete(String(e.id)),l(`${a(e)} udelukket – løser igen`),D()}function Qe(e){let i=!1;try{let x=document.createElement("textarea");x.value=e,x.setAttribute("readonly",""),x.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(n.body||n).appendChild(x),x.focus(),x.select(),x.setSelectionRange(0,e.length),i=document.execCommand("copy"),x.remove()}catch{}return!i&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),i=!0),i}let Ze=()=>(f?.squad||[]).filter(e=>!e.player.placeholder),Dt=()=>[...Ze()].sort((e,i)=>i.player.rating-e.player.rating),et=()=>Dt().find(e=>!b.has(String(e.player.id)));function Ce(e){let i=u.names?.[e.assetId];if(b.add(String(e.id)),!i){l(`Navn ukendt – søg på rating ${e.rating} og ${Z("club",e.club)}`),de();return}let x=Qe(i);l(x?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),de(),x&&d.onMinimize&&r.autoMinimize&&setTimeout(()=>d.onMinimize(),450)}function Ut(e){let i=String(e.id);b.has(i)?b.delete(i):b.add(i),de()}function de(){let e=Ze(),i=new Set(e.map(N=>String(N.player.id))),x=[...b].filter(N=>i.has(N)).length,y=!!f&&!f.error&&e.length>0;t("findbar").hidden=!y,y&&(t("findCount").textContent=x===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${x} af ${e.length} fra klubben`,t("findFill").style.width=`${Math.round(100*x/e.length)}%`),n.querySelectorAll("[data-pid]").forEach(N=>N.classList.toggle("found",b.has(N.dataset.pid))),n.querySelectorAll(".act-btn.chk").forEach(N=>N.classList.toggle("on",b.has(N.dataset.pid)));let M=y?et():null,F=t("view-solve")?.classList.contains("active")!==!1;t("nextBtn").hidden=!M||!F,M&&(t("nextName").textContent=`${v(M.player)} · ${M.player.rating}`),d.onProgress?.(y?{found:x,total:e.length}:null)}t("nextBtn").onclick=()=>{let e=et();e&&Ce(e.player)},t("findReset").onclick=()=>{b.clear(),de()},d.onMinimize&&(t("minimize").hidden=!1,t("minimize").onclick=()=>d.onMinimize());function Ft(){let e=f;t("result").hidden=!1,t("resetExcl").hidden=s.size===0,t("exclCount").textContent=s.size;let i=t("verdict");if(e.error){t("rRating").textContent="–",t("rChem").textContent="–",t("rCost").textContent="–",i.className="verdict bad",i.textContent=e.error,t("pitch").innerHTML="",t("plist").innerHTML="",t("bench").hidden=!0,G(),de();return}t("rRating").textContent=e.rating,t("rChem").textContent=e.chem,t("rCost").textContent=Math.round(e.cost),i.className=`verdict ${e.feasible?"ok":"bad"}`,i.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",G(e.checks),Ht(e);let x=t("pitch");x.innerHTML='<div class="circle"></div>';let y=Q(e.slots),M=[];for(let I of e.squad){if(I.slotIndex<0){M.push(I);continue}let A=document.createElement("button");A.className=`pcard ${w(I.player)}`,A.style.left=`${y[I.slotIndex].x}%`,A.style.top=`${y[I.slotIndex].y}%`,I.player.placeholder?(A.className="pcard buy",A.title=`Køb: ${ce(I.player)}, rating ${I.player.rating}+, position ${I.slot}`):(A.title=`Kopiér navn: ${a(I.player)} · ${I.player.rating} · ${Z("club",I.player.club)} · ${Z("league",I.player.league)} · ${Z("nation",I.player.nation)}`,A.dataset.pid=String(I.player.id),A.onclick=()=>Ce(I.player)),A.innerHTML=Be(I),x.appendChild(A)}let F=t("bench");F.innerHTML=M.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let I of M){let A=document.createElement("button");A.className=`pcard ${w(I.player)}`,A.innerHTML=Be(I),I.player.placeholder||(A.dataset.pid=String(I.player.id),A.onclick=()=>Ce(I.player)),F.appendChild(A)}let N=t("plist");N.innerHTML="";for(let I of[...e.squad].sort((A,H)=>!!A.player.placeholder-!!H.player.placeholder||H.player.rating-A.player.rating)){if(I.player.placeholder){let ne=document.createElement("div");ne.className="prow",ne.innerHTML=`<span class="ov buyov">${I.player.rating}+</span><span class="meta"><b>Køb: ${P(ce(I.player))}</b><span>${P(I.slot)} · se indkøbslisten</span></span><span class="pp">${P(I.slot)}</span><span class="chemtxt">${I.chem}/3</span>`,N.appendChild(ne);continue}let A=String(I.player.id),H=document.createElement("div");H.className="prow pick",H.dataset.pid=A,H.setAttribute("role","button"),H.title="Kopiér navn",H.innerHTML=Oe(I.player,`<span class="pp">${P(I.slot)}</span><button class="act-btn chk" data-pid="${P(A)}" aria-label="Markér som fundet">✓</button><button class="act-btn lock" aria-label="Lås spilleren">🔒</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),H.onclick=()=>Ce(I.player),H.querySelector(".chk").onclick=ne=>{ne.stopPropagation(),Ut(I.player)},H.querySelector(".lock").onclick=ne=>{ne.stopPropagation(),L(I.player)},H.querySelector(".x").onclick=ne=>{ne.stopPropagation(),Pt(I.player)},N.appendChild(H)}tt(),de()}function Ht(e){let i=(e.squad||[]).filter(y=>y.player.placeholder);if(t("shop").hidden=!i.length,!i.length)return;t("shopCount").textContent=`${i.length} spiller${i.length>1?"e":""}`;let x=[];for(let y of V().constraints){if(y.kind!=="same"||y.op!=="max")continue;let M=new Map;for(let F of e.squad){let N=F.player[y.field];N!=null&&M.set(N,(M.get(N)||0)+1)}for(let[F,N]of M)N>=y.n&&x.push(Z(y.field,F))}t("shopList").innerHTML=i.sort((y,M)=>M.player.rating-y.player.rating).map(y=>{let M=y.player,F=M.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':M.club!=null?`${P(re(M.club))}${M.league!=null?` <span class="sub2">· ${P(Z("league",M.league))}</span>`:""}`:P(ce(M)),N=M.nation!=null?`Nation: <b>${P(Z("nation",M.nation))}</b>`:x.length?`Ikke fra: ${P(x.join(", "))}`:"Valgfri nation",I=M.requiredClub?`Krævet af SBC'en – du ejer ingen · ${N}`:M.generic?`Kun rating tæller · ${N}`:N;return`<div class="shoprow"><span class="pp">${P(y.slot)}</span><span><b>${F}</b><span class="sub2">${I}</span></span><span class="rt">${M.rating}+</span></div>`}).join("")}function Oe(e,i){let x=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"")+(e.evo?'<span class="flag evo">EVO</span>':"");return`<span class="ov ${w(e)}">${e.rating}</span>
      <span class="meta"><b>${P(a(e))}${x}</b><span>${P((e.positions||[]).join(" · "))} · ${P(Z("club",e.club))} · ${P(Z("league",e.league))} · ${P(Z("nation",e.nation))}</span></span>
      ${i}`}function tt(){n.querySelectorAll("#viewSeg button").forEach(i=>i.classList.toggle("on",i.dataset.view===r.view));let e=r.view==="pitch";t("pitch").hidden=!e,t("bench").hidden=!e||!t("bench").children.length,t("plist").hidden=e}n.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{r.view=e.dataset.view,C(),tt()}}),t("resetExcl").onclick=()=>{s.clear(),D()};let Re=null,nt="";function ot(){let e=`${Object.keys(u.aliases?.club||{}).length}:${Object.keys(u.labels?.club||{}).length}`;return(!Re||e!==nt)&&(Re=jt(u.aliases||{},u.labels||{}),nt=e),Re}let Ne=new Map,_e=e=>{let i=`${e.id}:${e.rating}:${(e.stats||[]).join(",")}`;return Ne.has(i)||Ne.set(i,Te(e)),Ne.get(i)},ze=(e,i)=>_e(i)-_e(e)||i.rating-e.rating;function at(e){let i=u.names?.[e.assetId];if(!i){l(`Navn ukendt – søg på rating ${e.rating} og ${Z("club",e.club)}`);return}let x=Qe(i);l(x?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),x&&d.onMinimize&&r.autoMinimize&&setTimeout(()=>d.onMinimize(),450)}function it(e){return`<div class="prow" data-copy="${P(e.id)}" role="button" title="Kopiér navn">${Oe(e,`<span class="meta-badge">Meta ${_e(e).toFixed(0)}</span>`)}</div>`}function rt(e){let i=t("objCat").value,x=t("objSearch").value.trim().toLowerCase();return e.filter(y=>(!i||y.category===i)&&(!x||`${y.group} ${y.description} ${y.reqs.map(M=>Z(M.field,M.id)).join(" ")}`.toLowerCase().includes(x)))}{let e=t("objForm");e.innerHTML='<option value="auto">Automatisk (bedste)</option>'+Object.keys(le).map(i=>`<option value="${i}">${P(ue(i))}</option>`).join(""),e.addEventListener("input",()=>{r.objFormation=e.value,C()})}function Wt(){let e=u.objectives;if(!e?.categories?.length){l("Åbn Objectives i web-appen først");return}let i=rt(Xe(e.categories,ot()));if(!i.length){l("Ingen objectives med spillerkrav at bygge til");return}let x=t("objBuild");x.disabled=!0,x.textContent="Bygger…",setTimeout(()=>{try{let y=It(R(),i,{formation:t("objForm").value||"auto"});y&&(y.unclear=i.filter(M=>M.unclear)),Kt(y)}finally{x.disabled=!1,x.textContent="Byg trup igen"}},30)}t("objBuild").addEventListener("click",Wt);let st={pack:e=>u.labels?.pack?.[e],player:e=>u.names?.[e]},lt=e=>`<span class="awards">${e.map(i=>`<span class="award k-${P(i.kind)}">${P(i.text)}</span>`).join("")}</span>`,$e=e=>e?.length?lt(Ot(e,st)):"";t("objDone").addEventListener("click",e=>{let i=e.target.closest(".objhit");if(!i)return;let x=!i.classList.contains("on");n.querySelectorAll(".objhit.on").forEach(M=>M.classList.remove("on")),i.classList.toggle("on",x);let y=new Set(i.dataset.ids.split(","));t("objPitch").querySelectorAll(".pcard").forEach(M=>{M.classList.toggle("hl",x&&y.has(M.dataset.pid)),M.classList.toggle("dim",x&&!y.has(M.dataset.pid))}),x&&t("objSquad").scrollIntoView({behavior:"smooth",block:"start"})});function Kt(e){let i=t("objSquad");if(!e){i.hidden=!0;return}i.hidden=!1;let x=Math.round(e.squad.reduce((j,X)=>j+(X.player?.rating||0),0)/e.squad.length);t("objSquadMeta").textContent=`${ue(e.formation)} · kemi ${e.chem} · snit ${x}`;let y=t("objPitch");y.innerHTML='<div class="circle"></div>';let M=Q(e.slots);e.squad.forEach((j,X)=>{if(!j.player)return;let ae=document.createElement("button");ae.className=`pcard ${w(j.player)}${j.inPos?"":" offpos"}`,ae.style.left=`${M[X].x}%`,ae.style.top=`${M[X].y}%`,ae.title=`Kopiér navn: ${a(j.player)}${j.inPos?"":" (uden for position)"}`,ae.dataset.pid=String(j.player.id),ae.onclick=()=>at(j.player),ae.innerHTML=Be(j),y.appendChild(ae)});let F=j=>j.field==="owners"?"11 første ejer-spillere":`${j.min>1?`${j.min} fra `:""}${Z(j.field,j.id)}`,N=j=>e.squad.filter(X=>X.player&&String(X.player[j.field])===String(j.id)).map(X=>X.player),I=e.groups.filter(j=>j.done).flatMap(j=>j.objectives.map(X=>({o:X,g:j}))).sort((j,X)=>X.o.progress/X.o.target-j.o.progress/j.o.target),A=e.groups.filter(j=>!j.done).flatMap(j=>j.objectives.map(X=>({o:X,g:j}))).concat((e.unclear||[]).map(j=>({o:j,g:{reqs:[]}}))),H=new Map;for(let{o:j}of I){let X=H.get(j.groupId)||{o:j,n:0};X.n++,H.set(j.groupId,X)}let ne=[...H.values()].filter(j=>j.n>=j.o.groupLeft),ve=Rt([...I.flatMap(({o:j})=>j.awards||[]),...ne.flatMap(j=>j.o.groupAwards||[])],st),ee=({o:j,g:X})=>{let ae=[...new Set(X.reqs.flatMap(N))],be=j.firstOwned?"Hele holdet":ae.map(v).join(", "),ie=Math.min(100,Math.round(100*j.progress/j.target)),De=Math.max(0,j.target-j.progress);return`<button class="objhit" data-ids="${P(ae.map(Yt=>Yt.id).join(","))}"><span class="og">${P(j.group||"")}</span><span class="od">${P(j.description)}</span><span class="oprog"><span class="findtrack"><i style="width:${ie}%"></i></span><span>${j.progress}/${j.target} · mangler ${De}</span></span><span class="who">${P(X.reqs.map(F).join(" + "))}: <b>${P(be)}</b></span>${$e(j.awards)}</button>`},Pe=({o:j,g:X})=>{let ae=X.reqs.map(ie=>({r:ie,n:ie.min-R().filter(De=>String(De[ie.field])===String(ie.id)).length})).filter(ie=>ie.n>0),be=j.unclear?"Toolet kunne ikke aflæse begge klubber – tjek selv kravet":ae.length?`Du mangler ${ae.map(ie=>ie.r.field==="owners"?`${ie.n} første ejer-spillere`:`${ie.n} fra ${Z(ie.r.field,ie.r.id)}`).join(" og ")}`:"Du har spillerne, men de passer ikke ind sammen med resten";return`<div class="objmiss"><span class="od">${P(j.description)}</span><span class="why">${P(be)}</span>${$e(j.awards)}</div>`},ge=e.squad.filter(j=>j.player&&!j.inPos).length,oe=!I.some(({o:j})=>j.awards?.length);t("objDone").innerHTML=(ge?`<p class="hint">${ge} spiller(e) står uden for position (orange) for at klare flere objectives.</p>`:"")+(ve.length?`<div class="objtotal"><h3>Præmier du kan få med holdet</h3>${lt(ve)}</div>`:"")+(oe&&I.length?'<p class="hint">Åbn Objectives i web-appen igen, så præmierne bliver hentet.</p>':"")+`<h3 class="objh ok">Holdet dækker ${I.length} objectives</h3>`+(I.length?'<p class="hint">Holdet opfylder spillerkravet. Du skal stadig spille kampene. Tryk på et objective for at se spillerne på banen.</p>':"")+I.map(ee).join("")+ne.filter(j=>j.o.groupAwards?.length).map(j=>`<div class="objgroup"><b>Hele "${P(j.o.group||"")}" kan klares</b>${$e(j.o.groupAwards)}</div>`).join("")+(A.length?`<details class="objrest"><summary>${A.length} objectives er ikke med</summary>${A.map(Pe).join("")}</details>`:""),i.scrollIntoView({behavior:"smooth",block:"start"})}function Le(){let e=u.objectives,i=r.objFormation;t("objForm").value=i&&(i==="auto"||le[i])?i:"auto";let x=t("objList");if(!e?.categories?.length){x.innerHTML="",t("objMeta").textContent="",t("objHint").hidden=!1;return}let y=Xe(e.categories,ot());t("objMeta").textContent=`${y.length} med spillerkrav · hentet ${new Date(e.at).toLocaleString("da-DK",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}`,t("objHint").hidden=y.length>0;let M=[...new Set(y.map(ee=>ee.category))],F=t("objCat"),N=F.value;F.innerHTML='<option value="">Alle kategorier</option>'+M.map(ee=>`<option>${P(ee)}</option>`).join(""),F.value=M.includes(N)?N:"";let I=rt(y),A=R(),ne=A.length&&A.filter(ee=>ee.stats).length<A.length/2?'<p class="hint">Meta-score bruger spillernes stats. Bladr klubben igennem i web-appen én gang, så de bliver hentet – indtil da sorteres efter rating.</p>':"",ve=null;for(let ee of I){ee.category!==ve&&(ne+=`<div class="objcat-title">${P(ee.category)}</div>`,ve=ee.category);let Pe=Math.min(100,Math.round(100*ee.progress/ee.target)),ge=ee.unclear?'<p class="hint">Toolet kunne ikke aflæse begge klubber – tjek selv kravet.</p>':"";if(ee.firstOwned){let oe=A.filter(j=>Number(j.owners)===1).sort(ze);ge+=`<div class="objreq"><div class="rh${oe.length>=11?"":" miss"}">Første ejer (startelleveren) · du har ${oe.length}</div>`+(oe.length?oe.slice(0,11).map(it).join(""):'<p class="hint">Ingen kendte "første ejer"-spillere endnu. Bladr klubben igennem i web-appen.</p>')+"</div>"}for(let oe of ee.reqs){let j=A.filter(ie=>String(ie[oe.field])===String(oe.id)).sort(ze),X=Math.min(Math.max(oe.min+2,3),6),ae=`${oe.min>1?`Min. ${oe.min} fra `:""}${Z(oe.field,oe.id)}`,be=j.length>=oe.min;ge+=`<div class="objreq"><div class="rh${be?"":" miss"}">${P(ae)} · du har ${j.length}${be?"":` – mangler ${oe.min-j.length}`}</div>`+j.slice(0,X).map(it).join("")+"</div>"}ne+=`<div class="objcard"><div class="og">${P(ee.group||"")}</div><div class="od">${P(ee.description)}</div><div class="oprog"><div class="findtrack"><i style="width:${Pe}%"></i></div><span>${ee.progress}/${ee.target}</span></div>${$e(ee.awards)}${ge}</div>`}x.innerHTML=ne||'<div class="empty center muted">Ingen objectives matcher.</div>'}t("objSearch").addEventListener("input",Le),t("objCat").addEventListener("input",Le),t("objList").addEventListener("click",e=>{let i=e.target.closest("[data-copy]"),x=i&&u.club?.[i.dataset.copy];x&&at(x)});function he(){let e=R(),i={gold:0,silver:0,bronze:0,special:0};for(let A of e)Number(A.rarity)>1?i.special++:i[["","bronze","silver","gold"][xe(A.rating)]]++;t("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([A,H])=>`<div class="lvl lv-${A}"><b>${i[A]}</b><small>${H}</small></div>`).join("");let x=t("clubSearch").value.trim().toLowerCase(),y=e.filter(A=>t("fUT").checked&&!A.untradeable||t("fStorage").checked&&!A.inStorage||t("fSpecial").checked&&!(Number(A.rarity)>1)||t("fEvo").checked&&!A.evo||t("fLocked").checked&&!k(A)?!1:x?`${a(A)} ${A.rating} ${Z("league",A.league)} ${Z("nation",A.nation)} ${Z("club",A.club)} ${(A.positions||[]).join(" ")}`.toLowerCase().includes(x):!0),M=t("clubSort").value,F={"rating-desc":(A,H)=>H.rating-A.rating,meta:ze,"rating-asc":(A,H)=>A.rating-H.rating,league:(A,H)=>A.league-H.league||H.rating-A.rating,nation:(A,H)=>A.nation-H.nation||H.rating-A.rating}[M];y.sort(F);let N=150,I=t("clubList");I.innerHTML=y.length?y.slice(0,N).map(A=>{let H=k(A);return`<div class="prow club${H?" locked":""}">${Oe(A,`<button class="act-btn lock${H?" on":""}" data-lock="${P(A.id)}" aria-label="${H?"Lås op":"Lås"}">🔒</button>`)}</div>`}).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',t("clubMore").textContent=y.length>N?`Viser ${N} af ${y.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial","fEvo","fLocked"].forEach(e=>{t(e).addEventListener("input",he)}),t("clubList").addEventListener("click",e=>{let i=e.target.closest("[data-lock]");if(!i)return;let x=u.club?.[i.dataset.lock];x&&L(x)});function Vt(){t("maxRating").value=r.maxRating,t("maxRatingVal").textContent=r.maxRating,t("autoMinWrap").hidden=!d.onMinimize,B();for(let e of["excludeSpecial","protectEvo","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])t(e).checked=r[e],t(e).onchange=()=>{r[e]=t(e).checked,C()};t("formation").onchange=()=>{let e=t("formation").value;e?r.formOverride[W()]=e:delete r.formOverride[W()],C(),S(),f&&D()},t("allowBuy").checked=r.allowBuy,t("maxBuys").value=String(r.maxBuys),t("maxBuysWrap").hidden=!r.allowBuy,t("allowBuy").onchange=()=>{r.allowBuy=t("allowBuy").checked,t("maxBuysWrap").hidden=!r.allowBuy,C()},t("maxBuys").onchange=()=>{r.maxBuys=Number(t("maxBuys").value),C()},t("maxRating").oninput=()=>{r.maxRating=Number(t("maxRating").value),t("maxRatingVal").textContent=r.maxRating},t("maxRating").onchange=C}function Gt(){let e=R().length,i=Object.keys(u.names||{}).length;t("dataInfo").textContent=`${e} spillere og ${Object.keys(u.challenges||{}).length} SBC-udfordringer gemt lokalt. ${i?`${i} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."} ${Object.keys(u.samples?.raw||{}).length} Objectives/Gallery-skærme fanget.${d.version?` Version ${d.version}.`:""}`}t("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await o.set({club:{}}),u.club={},s.clear(),b.clear(),qe(),l("Klubdata ryddet"))},t("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:u.samples,challenges:u.challenges,labels:u.labels},null,2)],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="fc27-sbc-debug.json",i.click()};function qe(){p(),O(),t("dropdown").hidden||T(),Gt(),f||G(),t("view-club").classList.contains("active")&&he(),t("view-obj").classList.contains("active")&&Le()}o.watch(async()=>{await c();let e=u.lastSubmit;e&&e.at!==Y&&(Y=e.at,Date.now()-e.at<6e4&&(f&&String(e.challengeId)===String(r.challengeId)?z(e.removed):l(`SBC indsendt – ${e.removed} spiller${e.removed===1?"":"e"} fjernet fra klubben`))),qe()}),await c(),Y=u.lastSubmit?.at??null,Vt(),$(r.mode),qe()}var _t=`<!doctype html>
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
`;var zt=`:root {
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
#objDone { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; font-size: 12px; }
#objDone h3 { margin: 0; font-size: 14px; }
#objDone .hint { margin: 0; }
.objh.ok { color: var(--accent); margin-top: 4px !important; }
.objh.ok::before { content: "✓ "; }
.awards { display: flex; flex-wrap: wrap; gap: 5px; }
.award { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; border: 1px solid var(--line); color: var(--fg); background: color-mix(in srgb, var(--fg) 6%, transparent); }
.award.k-player, .award.k-pick, .award.k-pack { border-color: color-mix(in srgb, var(--warn) 50%, transparent); color: var(--warn); }
.objtotal, .objgroup { display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: var(--radius); border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent); background: color-mix(in srgb, var(--accent) 8%, transparent); }
.objhit, .objmiss { display: flex; flex-direction: column; gap: 6px; width: 100%; padding: 12px; text-align: left; font: inherit; color: var(--fg); background: transparent; border: 1px solid var(--line); border-radius: var(--radius); }
.objhit { cursor: pointer; }
.objhit.on { border-color: var(--accent); }
.objhit .og { font-size: 10px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); }
.objhit .od, .objmiss .od { font-size: 13px; font-weight: 600; line-height: 1.35; }
.objhit .oprog { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--muted); }
.objhit .oprog .findtrack { flex: 1; display: block; }
.objhit .who { color: var(--muted); }
.objhit .who b { color: var(--accent); }
.objmiss { margin-top: 8px; }
.objmiss .why { color: var(--warn); }
.objrest summary { cursor: pointer; padding: 10px 0; font-weight: 700; color: var(--muted); }
.objcard .awards { margin-bottom: 8px; }
.pcard.dim { opacity: .3; }
.pcard.hl { outline: 3px solid var(--accent); outline-offset: 2px; }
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
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}ct(ut);let n,o,d=!1,t=!1;function m(){return`${zt.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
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
`}function u(){let c=new DOMParser().parseFromString(_t,"text/html");return c.querySelectorAll("script").forEach(k=>k.remove()),c.body.innerHTML}async function r(){d||(d=!0,n=document.createElement("div"),n.id="fc27-sbc-host",o=n.attachShadow({mode:"open"}),o.innerHTML=`<style>${m()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${u()}</div>`,document.documentElement.appendChild(n),o.getElementById("fc27Fab").onclick=()=>s(!0),o.getElementById("fc27Close").onclick=()=>s(!1),f(o.getElementById("fc27Fab")),await Nt(o,ft,{touch:!0,version:dt,onMinimize:()=>s(!1),onProgress:c=>{let k=o.getElementById("fc27Fab");k.textContent=c&&c.found<c.total?`${c.found}/${c.total}`:"SBC",k.classList.toggle("done",!!c&&c.found>=c.total)}}))}function f(c){let k=0,L=0,B=!1;try{let E=Number(localStorage.getItem("fc27sbc:fabBottom"));E>0&&(c.style.bottom=`${E}px`)}catch{}c.addEventListener("pointerdown",E=>{k=E.clientY,L=parseFloat(getComputedStyle(c).bottom),B=!1,c.setPointerCapture(E.pointerId)}),c.addEventListener("pointermove",E=>{if(!c.hasPointerCapture(E.pointerId))return;let z=k-E.clientY;Math.abs(z)>6&&(B=!0),B&&(c.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,L+z))}px`)}),c.addEventListener("pointerup",()=>{if(B){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(c.style.bottom)))}catch{}c.addEventListener("click",E=>E.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function s(c){await r(),t=c,o.getElementById("fc27App").classList.toggle("closed",!t),o.getElementById("fc27Fab").classList.toggle("hide",t)}window.__fc27sbc={open:()=>s(!0),close:()=>s(!1),toggle:()=>s(!t)};let b=()=>window.__fc27sbcOpen?s(!0):r();document.body?b():document.addEventListener("DOMContentLoaded",b,{once:!0})})();})();
