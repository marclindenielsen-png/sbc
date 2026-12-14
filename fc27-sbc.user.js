// ==UserScript==
// @name         FC27 SBC Solver
// @namespace    fc27-sbc-solver
// @version      0.4.1
// @description  Løs SBC'er med spillere fra din egen klub. Læser kun – klikker ikke og laver ingen egne kald.
// @match        https://www.ea.com/*ultimate-team/web-app*
// @updateURL    https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @downloadURL  https://marclindenielsen-png.github.io/sbc/fc27-sbc.user.js
// @run-at       document-start
// @inject-into  page
// @grant        none
// ==/UserScript==
(()=>{function Be(o){(()=>{if(window.__fc27SbcHooked)return;window.__fc27SbcHooked=!0;let a=/\/ut\/game\/[^/?]+\/(club|sbs\/|purchased\/items|storagepile|scmp|objective|gallery|collection|milestone|season|campaign|album)|players\.json/i,f=(t,r)=>{try{window.postMessage({__fc27sbc:!0,url:String(t),body:r},window.location.origin)}catch{}},n={club:new Set,league:new Set,nation:new Set},L={club:new Set,league:new Set,nation:new Set},y=[2027,2026,2025],l={club:t=>y.flatMap(r=>[`global.teamFull.${r}.team${t}`,`global.teamabbr15.${r}.team${t}`]).concat([`global.teamFull.team${t}`,`global.teamabbr15.team${t}`]),league:t=>y.flatMap(r=>[`global.leagueFull.${r}.league${t}`,`global.leagueabbr15.${r}.league${t}`]).concat([`global.leagueFull.league${t}`]),nation:t=>[`search.nationName.nation${t}`,`global.nationFull.nation${t}`,`global.nationName.nation${t}`]},p={club:/team(full|abbr15|name)/i,league:/league(full|abbr15|name)/i,nation:/nation(full|name)/i},b=null;function g(){if(b)return b;let t=window.services&&window.services.Localization;if(!t)return null;let r=new Set,s=(d,c)=>{if(!d||typeof d!="object"||r.has(d)||c>3)return null;r.add(d);let u;try{u=Object.keys(d)}catch{return null}if(u.length>2e3&&u.slice(0,50).filter(w=>w.includes(".")&&typeof d[w]=="string").length>25)return d;for(let w of u.slice(0,200)){let R;try{R=d[w]}catch{continue}let O=s(R,c+1);if(O)return O}return null};return b=s(t,0),b}function h(t){let r=window.services&&window.services.Localization;try{let s=g();if(s&&typeof s[t]=="string")return s[t];if(r&&typeof r.localize=="function"){let d=r.localize(t);if(typeof d=="string"&&d&&d!==t&&!d.includes(t))return d}}catch{}return null}let S=null;function A(){let t={club:{},league:{},nation:{}},r=0,s=g();for(let d of Object.keys(n))for(let c of n[d]){if(L[d].has(c))continue;let u=null;for(let w of l[d](c))if(u=h(w),u)break;if(!u&&s){let w=new RegExp(`\\D${c}$`),R=Object.keys(s).find(O=>p[d].test(O)&&w.test(O));R&&(u=s[R])}u&&(t[d][c]=u,L[d].add(c),r++)}if(r&&window.postMessage({__fc27sbc:!0,labels:t},window.location.origin),s&&!A.sampled){A.sampled=!0;let d=Object.keys(s).filter(c=>/team|league|nation/i.test(c)).slice(0,60);window.postMessage({__fc27sbc:!0,locSample:d.map(c=>[c,s[c]])},window.location.origin)}}function $(t,r){r==null||r===0||L[t].has(r)||(n[t].add(r),clearTimeout(S),S=setTimeout(A,500))}function T(t){try{let r=[].concat(t.itemData||[]).concat((t.squad&&t.squad.players||[]).map(s=>s.itemData).filter(Boolean));for(let s of r)$("club",s.teamid),$("league",s.leagueId),$("nation",s.nation);for(let s of t.challenges||[])for(let d of s.elgReq||[])d.type==="CLUB_ID"&&$("club",d.eligibilityValue),d.type==="LEAGUE_ID"&&$("league",d.eligibilityValue),d.type==="NATION_ID"&&$("nation",d.eligibilityValue)}catch{}}window.addEventListener("message",t=>{if(!(t.source!==window||!t.data||!t.data.__fc27sbcWant))for(let r of Object.keys(n))for(let s of t.data.__fc27sbcWant[r]||[])$(r,s)});let P=f,J=(t,r)=>{T(r),P(t,r)},Q=/\/ut\/game\/[^/?]+\/(sbs\/challenge|item)/i,K=(t,r,s,d)=>{try{let c=null;if(typeof d=="string"&&d.length<2e4)try{c=JSON.parse(d)}catch{}window.postMessage({__fc27sbc:!0,action:{method:String(t||"GET").toUpperCase(),url:String(r),status:s,body:c}},window.location.origin)}catch{}},x=window.fetch;window.fetch=async function(...t){let r=await x.apply(this,t);try{let s=t[0],d=typeof s=="string"?s:s&&s.url||String(s),c=t[1]&&t[1].method||s&&typeof s=="object"&&s.method||"GET";a.test(d)&&r.clone().json().then(u=>J(d,u)).catch(()=>{}),String(c).toUpperCase()!=="GET"&&Q.test(d)&&K(c,d,r.status,t[1]&&t[1].body)}catch{}return r};let v=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(t,r,...s){return this.__fc27Url=r,this.__fc27Method=t,v.call(this,t,r,...s)};let B=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(...t){return this.addEventListener("load",()=>{try{let r=String(this.__fc27Url||""),s=String(this.__fc27Method||"GET").toUpperCase();if(s!=="GET"&&Q.test(r)&&K(s,r,this.status,t[0]),!a.test(r))return;let d=null;this.responseType==="json"?d=this.response:(this.responseType===""||this.responseType==="text")&&(d=JSON.parse(this.responseText)),d&&J(r,d)}catch{}}),B.apply(this,t)}})(),(()=>{let a={club:{},sets:{},challenges:{},names:{},samples:{},labels:{club:{},league:{},nation:{}},sbcSquads:{},lastSubmit:null,unknownUrls:[]},f=!1,n=new Set,L=null,y=[];o.storage.local.get(["club","sets","challenges","names","samples","labels","sbcSquads"]).then(t=>{Object.assign(a,{club:t.club||{},sets:t.sets||{},challenges:t.challenges||{},names:t.names||{},samples:t.samples||{},labels:{club:{},league:{},nation:{},...t.labels||{}},sbcSquads:t.sbcSquads||{}});for(let[r,s]of Object.entries(a.club))(!s||!s.id||s.id==="0"||!(s.rating>0))&&(delete a.club[r],n.add("club"));f=!0,y.splice(0).forEach(v),p()}),o.storage.onChanged.addListener((t,r)=>{if(r==="local")for(let s of["club","sets","challenges","names"])t[s]&&!n.has(s)&&(a[s]=t[s].newValue||{})});function l(t){n.add(t),p()}function p(){!f||n.size===0||(clearTimeout(L),L=setTimeout(()=>{let t={};for(let r of n)t[r]=a[r];n=new Set,t.lastUpdate=Date.now(),o.storage.local.set(t)},400))}function b(t,r,s){let d=(c,u=0)=>{if(Array.isArray(c))return c.slice(0,2).map(w=>d(w,u+1));if(c&&typeof c=="object"&&u<5){let w={};for(let[R,O]of Object.entries(c))w[R]=d(O,u+1);return w}return c};a.samples[t]={url:r.replace(/\?.*$/,""),at:Date.now(),body:d(s)},l("samples")}let g=/evol|upgrade|academy|evo(?![a-z])/i;function h(t){for(let[r,s]of Object.entries(t))if(!(!g.test(r)||/(able|eligible|eligibility|slots?|count)$/i.test(r))&&!(s==null||s===!1||s===0||s==="")&&!(Array.isArray(s)&&!s.length)&&!(typeof s=="object"&&!Array.isArray(s)&&!Object.keys(s).length))return!0;return!1}let S=new Set;function A(t){let r=!1;for(let s of Object.keys(t))S.has(s)||(S.add(s),r=!0);g.test(Object.keys(t).join(" "))&&h(t)&&!a.samples.evoItem&&(a.samples.evoItem={at:Date.now(),body:t},r=!0),r&&(a.samples.itemKeys=[...S],l("samples"))}function $(t,r){let s=t.replace(/^https?:\/\/[^/]+/,"").replace(/\?.*$/,"").replace(/\/ut\/game\/[^/]+/,""),d=(t.match(/\?(.*)$/)||[])[1]||"",c;try{c=JSON.stringify(r)}catch{return}let u=a.samples.raw||{},w=`${s}?${d.replace(/(^|&)(_|nocache|timestamp)=[^&]*/g,"")}`.slice(0,200);u[w]={at:Date.now(),size:c.length,body:c.length<=25e4?r:JSON.parse(JSON.stringify(r,(O,I)=>Array.isArray(I)&&I.length>40?I.slice(0,40):I))};let R=Object.keys(u).sort((O,I)=>u[I].at-u[O].at);for(let O of R.slice(25))delete u[O];a.samples.raw=u,l("samples")}function T(t){if(!t||typeof t!="object")return null;let r=t.itemType||t.type;if(r&&r!=="player"||!t.id||!(Number(t.rating)>0)||t.itemState==="invalid"||!t.preferredPosition&&!Array.isArray(t.possiblePositions))return null;let s=t.preferredPosition||t.position||null;return A(t),{evo:h(t),id:String(t.id),assetId:t.assetId??null,resourceId:t.resourceId??t.definitionId??null,rating:Number(t.rating),nation:t.nation??t.nationId??null,league:t.leagueId??t.league??null,club:t.teamid??t.teamId??t.clubId??null,rarity:t.rareflag??t.rarityId??0,position:s,positions:Array.isArray(t.possiblePositions)&&t.possiblePositions.length?t.possiblePositions:s?[s]:[],untradeable:!!t.untradeable,loan:!!t.loans||Number(t.loans)>0,inStorage:!1}}function P(t,r={}){let s=0;for(let d of t||[]){let c=T(d);!c||c.loan||(a.club[c.id]={...a.club[c.id],...c,...r,seen:Date.now()},s++)}s&&l("club")}function J(t,r){if(!r||typeof r!="object")return;if(/players\.json/i.test(t)){for(let d of[r.Players,r.LegendsPlayers])for(let c of d||[])c&&c.id!=null&&(a.names[c.id]=c.c||[c.f,c.l].filter(Boolean).join(" "));l("names");return}if(/\/ut\/game\/[^/?]+\/(scmp|objective|gallery|collection|milestone|season|campaign|album)/i.test(t)){$(t,r);return}if(/\/club(\b|\/|\?|$)/.test(t)&&Array.isArray(r.itemData)){P(r.itemData),b("club",t,r);return}if(/storagepile/i.test(t)&&Array.isArray(r.itemData)){P(r.itemData,{inStorage:!0}),b("storage",t,r);return}if(/\/sbs\/sets/.test(t)&&Array.isArray(r.categories)){for(let d of r.categories)for(let c of d.sets||[])a.sets[c.setId]={setId:c.setId,name:c.name,category:d.name,challengesCount:c.challengesCount};l("sets"),b("sets",t,r);return}let s=t.match(/\/sbs\/setId\/(\d+)\/challenges/);if(s&&Array.isArray(r.challenges)){for(let d of r.challenges)a.challenges[d.challengeId]={challengeId:d.challengeId,setId:Number(s[1]),name:d.name,formation:d.formation||a.challenges[d.challengeId]?.formation||null,status:d.status||null,elgReq:d.elgReq||[],elgOperation:d.elgOperation||"AND"};l("challenges"),b("challenges",t,r);return}if(/\/sbs\/challenge\/\d+\/squad/.test(t)&&r.squad&&Array.isArray(r.squad.players)){P(r.squad.players.map(u=>u.itemData).filter(Boolean));let d=t.match(/\/sbs\/challenge\/(\d+)\/squad/)[1],c=a.challenges[d];c&&!c.formation&&r.squad.formation&&(c.formation=r.squad.formation,l("challenges")),Q(d,r.squad.players.map(u=>u.itemData&&u.itemData.id)),b("challengeSquad",t,r)}}function Q(t,r){let s=(r||[]).filter(d=>d&&String(d)!=="0").map(String);a.sbcSquads[t]=s,l("sbcSquads")}function K(t,r){let s=0;for(let d of t||[])a.club[String(d)]&&(delete a.club[String(d)],s++);return s&&l("club"),s}function x(t,r){let s=a.samples.actions||[];s.unshift({at:Date.now(),method:t.method,url:t.url.replace(/\?.*$/,""),status:t.status,note:r,bodyKeys:t.body&&typeof t.body=="object"?Object.keys(t.body):null}),a.samples.actions=s.slice(0,30),l("samples")}function v(t){if(!t||!t.url)return;let r=t.status>=200&&t.status<300,s=t.url.replace(/\?.*$/,""),d=t.body,c=s.match(/\/sbs\/challenge\/(\d+)\/squad$/);if(c){r&&d&&Array.isArray(d.players)&&Q(c[1],d.players.map(u=>u&&u.itemData&&u.itemData.id)),x(t,"squad");return}if(c=s.match(/\/sbs\/challenge\/(\d+)$/),c&&t.method==="PUT"){if(!r){x(t,"submit-fejl");return}let u=c[1],w=K(a.sbcSquads[u],"sbc");a.challenges[u]&&(a.challenges[u].status="COMPLETED",l("challenges")),delete a.sbcSquads[u],l("sbcSquads"),a.lastSubmit={challengeId:u,removed:w,at:Date.now()},l("lastSubmit"),x(t,`submit: ${w} fjernet`);return}if(!/\/item(\/|$)/.test(s)||!r){x(t,r?"ukendt":"fejl");return}if(t.method==="DELETE"){let u=[],w=s.match(/\/item\/(\d+)$/);w&&u.push(w[1]);let R=t.url.match(/[?&]itemIds=([\d,%C]+)/i);R&&u.push(...decodeURIComponent(R[1]).split(","));let O=K(u,"quicksell");x(t,`quicksell: ${O} fjernet`);return}if(t.method==="PUT"&&d&&Array.isArray(d.itemData)){let u=0;for(let w of d.itemData){if(!w||!w.id||!a.club[String(w.id)])continue;let R=String(w.pile||"").toLowerCase();if(R==="club"){a.club[String(w.id)].inStorage=!1,l("club");continue}if(R==="storage"){a.club[String(w.id)].inStorage=!0,l("club");continue}R&&(delete a.club[String(w.id)],u++,l("club"))}x(t,`flyt: ${u} fjernet`);return}x(t,"ukendt")}window.addEventListener("message",t=>{if(!(t.source!==window||!t.data||t.data.__fc27sbc!==!0))try{if(t.data.labels){for(let r of["club","league","nation"])Object.assign(a.labels[r],t.data.labels[r]||{});l("labels");return}if(t.data.locSample){a.samples.loc={at:Date.now(),body:t.data.locSample},l("samples");return}if(t.data.action){f?v(t.data.action):y.push(t.data.action);return}J(t.data.url,t.data.body)}catch(r){console.warn("[FC27 SBC]",r)}});function B(){let t={club:new Set,league:new Set,nation:new Set};for(let s of Object.values(a.club))for(let d of["club","league","nation"])s[d]!=null&&!a.labels[d][s[d]]&&t[d].add(s[d]);for(let s of Object.values(a.challenges))for(let d of s.elgReq||[])d.type==="CLUB_ID"&&!a.labels.club[d.eligibilityValue]&&t.club.add(d.eligibilityValue);let r={};for(let s of Object.keys(t))r[s]=[...t[s]];window.postMessage({__fc27sbcWant:r},window.location.origin)}[4e3,12e3,3e4,6e4].forEach(t=>setTimeout(()=>f&&B(),t))})()}var Re="0.4.1";var _e="fc27sbc:",we=new Set;function ct(o){try{let a=localStorage.getItem(_e+o);return a==null?void 0:JSON.parse(a)}catch{return}}var ye={async get(o){let a=Array.isArray(o)?o:[o],f={};for(let n of a){let L=ct(n);L!==void 0&&(f[n]=L)}return f},async set(o){let a={};for(let[f,n]of Object.entries(o)){try{localStorage.setItem(_e+f,JSON.stringify(n))}catch(L){console.warn("[FC27 SBC] kunne ikke gemme",f,L)}a[f]={newValue:n}}setTimeout(()=>we.forEach(f=>{try{f(a,"local")}catch(n){console.warn(n)}}),0)}},Oe={storage:{local:ye,onChanged:{addListener:o=>we.add(o)}}},Ne={get:o=>ye.get(o),set:o=>ye.set(o),watch:o=>we.add((a,f)=>f==="local"&&o(a))};function ze(o){if(!o.length)return 0;let a=o.reduce((L,y)=>L+y,0),f=a/11,n=0;for(let L of o)L>f&&(n+=L-f);return Math.floor(Math.round(a+n)/11)}function ce(o){return o>=75?3:o>=65?2:1}var dt={1:"Arsenal",2:"Aston Villa",5:"Chelsea",7:"Everton",9:"Liverpool",10:"Manchester City",11:"Manchester United",13:"Newcastle",18:"Tottenham",21:"FC Bayern",22:"Borussia Dortmund",32:"Leverkusen",39:"Atalanta",44:"Inter",45:"Juventus",46:"Lazio",47:"AC Milan",48:"Napoli",52:"Roma",65:"LOSC",66:"Lyon",69:"Monaco",73:"Paris SG",74:"Stade Rennais",78:"Celtic",219:"Marseille",229:"Anderlecht",231:"Club Brugge",234:"Benfica",236:"FC Porto",237:"Sporting CP",240:"Atlético de Madrid",241:"FC Barcelona",243:"Real Madrid",245:"Ajax",246:"Feyenoord",247:"PSV",448:"Athletic Club",449:"Real Betis",457:"Real Sociedad",461:"Valencia",481:"Sevilla",483:"Villarreal",110374:"Fiorentina",112172:"RB Leipzig"},pt={1:"Superliga",4:"Belgian Pro League",10:"Eredivisie",13:"Premier League",14:"Championship",16:"Ligue 1",19:"Bundesliga",20:"2. Bundesliga",31:"Serie A",39:"MLS",50:"Scottish Prem",53:"LaLiga",68:"Süper Lig",308:"Liga Portugal",350:"Saudi Pro League",2118:"Icons"},ut={4:"Østrig",7:"Belgien",10:"Kroatien",13:"Danmark",14:"England",18:"Frankrig",21:"Tyskland",27:"Italien",34:"Holland",36:"Norge",37:"Polen",38:"Portugal",42:"Skotland",45:"Spanien",46:"Sverige",47:"Schweiz",50:"Wales",52:"Argentina",54:"Brasilien",56:"Colombia",60:"Uruguay",83:"Mexico",95:"USA",129:"Marokko",136:"Senegal",163:"Japan"},Pe={club:["Klub",dt],league:["Liga",pt],nation:["Nation",ut]},ke={club:{},league:{},nation:{}};function je(o){for(let a of Object.keys(ke))ke[a]={...o?.[a]||{}}}function me(o,a){return a==null?null:ke[o]?.[a]||Pe[o]?.[1][a]||null}function X(o,a){return a==null?"":me(o,a)||`${Pe[o]?.[0]||""} #${a}`}var De=o=>{let a=String(o||"").toUpperCase();return a==="LOWER"||a==="LESS"||a==="MAX"?"max":a==="EXACT"||a==="EQUAL"?"exact":"min"},qe={NATION_ID:"nation",LEAGUE_ID:"league",CLUB_ID:"club",PLAYER_RARITY:"rarity"},ft={SAME_NATION_COUNT:"nation",SAME_LEAGUE_COUNT:"league",SAME_CLUB_COUNT:"club"},gt={NATION_COUNT:"nation",LEAGUE_COUNT:"league",CLUB_COUNT:"club"},Ue=new Set(["PLAYER_COUNT","PLAYER_COUNT_COMBINED"]),bt={0:"min",1:"max",2:"exact"},mt={nation:"nation",league:"liga",club:"klub",rarity:"sjældenhed"},Fe={1:"bronze",2:"sølv",3:"guld"},ee={min:"min.",max:"maks.",exact:"præcis"};function Se(o=[]){let a=new Map;for(let n of o){let L=n.eligibilitySlot??Symbol("slot");a.has(L)||a.set(L,[]),a.get(L).push(n)}let f=[];for(let n of a.values()){let L=n.find(S=>S.type==="SCOPE"),y=L?bt[Number(L.eligibilityValue)]||"min":null,l=n.find(S=>Ue.has(S.type)),p=l?Number(l.eligibilityValue):n.find(S=>S.count!=null)?.count,b=y||(l?De(l.scope):"min"),g=n.filter(S=>!Ue.has(S.type)&&S.type!=="SCOPE");if(l&&!g.length)continue;let h=g.find(S=>qe[S.type])?.type;if(h){let S=qe[h],A=g.filter(T=>T.type===h).map(T=>Number(T.eligibilityValue)),$=p??1;f.push({kind:"count",filter:{field:S,values:A},op:b,n:$,desc:`${ee[b]} ${$} spiller(e) fra ${A.map(T=>S==="rarity"?`sjældenhed ${T}`:X(S,T)).join(" / ")}`});continue}for(let S of g){let A=Number(S.eligibilityValue),$=l?"exact":y||De(S.scope);switch(S.type){case"TEAM_RATING":case"TEAM_RATING_1_TO_100":f.push({kind:"rating",op:$,n:A,desc:`Holdrating ${ee[$]} ${A}`});break;case"TEAM_CHEMISTRY":case"CHEMISTRY_POINTS":f.push({kind:"chem",op:$,n:A,desc:`Holdkemi ${ee[$]} ${A}`});break;case"ALL_PLAYERS_CHEMISTRY_POINTS":f.push({kind:"playerChem",n:A,desc:`Kemi pr. spiller min. ${A}`});break;case"PLAYER_LEVEL":case"PLAYER_QUALITY":{let T={level:A,op:$};p!=null?f.push({kind:"count",filter:T,op:b,n:p,desc:`${ee[b]} ${p} spiller(e) ${ee[$]} ${Fe[A]||A}`}):f.push({kind:"perPlayer",filter:T,desc:`Alle spillere ${ee[$]} ${Fe[A]||A}`});break}case"PLAYER_MIN_OVR":case"PLAYER_MAX_OVR":case"PLAYER_EXACT_OVR":{let T=S.type==="PLAYER_MIN_OVR"?"min":S.type==="PLAYER_MAX_OVR"?"max":"exact",P={ovr:A,op:T};p!=null?f.push({kind:"count",filter:P,op:b,n:p,desc:`${ee[b]} ${p} spiller(e) med rating ${ee[T]} ${A}`}):f.push({kind:"perPlayer",filter:P,desc:`Alle spillere rating ${ee[T]} ${A}`});break}case"PLAYER_RARITY_GROUP":{let T=p??1;f.push({kind:"count",filter:{rare:!0},op:b,n:T,desc:`${ee[b]} ${T} sjældne spiller(e) (antaget, gruppe ${A})`});break}case"SAME_NATION_COUNT":case"SAME_LEAGUE_COUNT":case"SAME_CLUB_COUNT":{let T=ft[S.type];f.push({kind:"same",field:T,op:$,n:A,desc:`${ee[$]} ${A} spillere fra samme ${mt[T]}`});break}case"NATION_COUNT":case"LEAGUE_COUNT":case"CLUB_COUNT":{let T=gt[S.type],P={nation:"nationer",league:"ligaer",club:"klubber"}[T];f.push({kind:"distinct",field:T,op:$,n:A,desc:`Antal forskellige ${P}: ${ee[$]} ${A}`});break}default:f.push({kind:"unknown",raw:S,desc:`Ikke understøttet krav: ${S.type} = ${S.eligibilityValue} (${S.scope||""}) — tjek selv`})}}}return f}var He=(o,a,f)=>a==="max"?o<=f:a==="exact"?o===f:o>=f,de=(o,a,f)=>a==="max"?Math.max(0,o-f):a==="exact"?Math.abs(o-f):Math.max(0,f-o);function oe(o,a){return a.field?a.values.includes(Number(o[a.field])):a.level!=null?He(ce(o.rating),a.op,a.level):a.ovr!=null?He(o.rating,a.op,a.ovr):a.rare?Number(o.rarity)!==0:!0}function Ve(o,a,f){return o.map(n=>{let L=null,y=0;switch(n.kind){case"rating":L=f.rating,y=de(L,n.op,n.n)*3;break;case"chem":L=f.chem.total,y=de(L,n.op,n.n);break;case"playerChem":L=Math.min(...f.chem.per),y=f.chem.per.reduce((l,p)=>l+Math.max(0,n.n-p),0);break;case"count":L=a.filter(l=>oe(l,n.filter)).length,y=de(L,n.op,n.n);break;case"perPlayer":L=a.filter(l=>!oe(l,n.filter)).length,y=L;break;case"same":{let l=new Map;for(let p of a)p[n.field]!=null&&l.set(p[n.field],(l.get(p[n.field])||0)+1);L=l.size?Math.max(...l.values()):0,y=de(L,n.op,n.n);break}case"distinct":{let l=new Set(a.map(b=>b[n.field]).filter(b=>b!=null)).size,p=a.filter(b=>b[n.field]==null).length;L=n.op==="min"?l:l+p,y=de(L,n.op,n.n);break}default:return{c:n,ok:null,actual:null,gap:0}}return{c:n,ok:y===0,actual:L,gap:y}})}var Y=["GK","RB","CB","CB","LB"],se=["GK","CB","CB","CB"],pe=["GK","RWB","CB","CB","CB","LWB"],re={433:[...Y,"CM","CM","CM","RW","ST","LW"],"433a":[...Y,"CDM","CM","CM","RW","ST","LW"],"433b":[...Y,"CDM","CDM","CM","RW","ST","LW"],"433c":[...Y,"CM","CM","CAM","RW","ST","LW"],"433d":[...Y,"CDM","CM","CM","RW","ST","LW"],4231:[...Y,"CDM","CDM","CAM","CAM","CAM","ST"],"4231a":[...Y,"CDM","CDM","RM","CAM","LM","ST"],442:[...Y,"RM","CM","CM","LM","ST","ST"],"442a":[...Y,"RM","CDM","CDM","LM","ST","ST"],4141:[...Y,"CDM","RM","CM","CM","LM","ST"],41212:[...Y,"CDM","RM","LM","CAM","ST","ST"],"41212a":[...Y,"CDM","CM","CM","CAM","ST","ST"],4222:[...Y,"CDM","CDM","CAM","CAM","ST","ST"],424:[...Y,"CM","CM","RW","ST","ST","LW"],4312:[...Y,"CM","CM","CM","CAM","ST","ST"],4321:[...Y,"CM","CM","CM","CAM","CAM","ST"],4411:[...Y,"RM","CM","CM","LM","CAM","ST"],"4411a":[...Y,"RM","CM","CM","LM","CAM","ST"],451:[...Y,"RM","CM","CAM","CAM","LM","ST"],"451a":[...Y,"RM","CM","CM","CM","LM","ST"],4132:[...Y,"CDM","RM","CM","LM","ST","ST"],352:[...se,"CDM","CDM","RM","LM","CAM","ST","ST"],343:[...se,"RM","CM","CM","LM","RW","ST","LW"],3412:[...se,"RM","CM","CM","LM","CAM","ST","ST"],3421:[...se,"RM","CM","CM","LM","CAM","CAM","ST"],3142:[...se,"CDM","RM","CM","CM","LM","ST","ST"],3511:[...se,"CDM","CDM","RM","LM","CAM","CAM","ST"],532:[...pe,"CM","CM","CM","ST","ST"],5212:[...pe,"CM","CM","CAM","ST","ST"],5221:[...pe,"CM","CM","RW","ST","LW"],523:[...pe,"CM","CM","RW","ST","LW"],541:[...pe,"RM","CM","CM","LM","ST"]},We=2118;function Ce(o){let a=String(o||"").trim().toLowerCase();if(!a)return null;let f=a.match(/\((\d)\)/),n=a.replace(/\(\d\)/,"").replace(/[^0-9]/g,"");if(!n)return null;let L=f?"abcde"[Number(f[1])-2]||"":(a.match(/\d([a-e])$/)||[])[1]||"";return re[n+L]?n+L:re[n]?n:null}function ue(o){if(!o)return"";let a=String(o).match(/^(\d+)([a-e]?)$/);if(!a)return String(o);let f=a[2]?` (${"abcde".indexOf(a[2])+2})`:"";return a[1].split("").join("-")+f}function Ke(o){return re[Ce(o)]||re[433]}var Me=(o,[a,f,n])=>o>=n?3:o>=f?2:o>=a?1:0;function ht(o,a,f=!1){let n=new Array(a.length).fill(-1),L=(b,g)=>f||(b.positions||[]).includes(a[g]),y=(b,g)=>{for(let h=0;h<a.length;h++)if(!(g[h]||!L(o[b],h))&&(g[h]=!0,n[h]===-1||y(n[h],g)))return n[h]=b,!0;return!1},l=o.map((b,g)=>g).sort((b,g)=>(o[b].positions?.length||0)-(o[g].positions?.length||0));for(let b of l)y(b,new Array(a.length).fill(!1));let p=new Array(o.length).fill(-1);return n.forEach((b,g)=>{b!==-1&&(p[b]=g)}),p}function Ge(o,a,f=!1){let n=ht(o,a,f),L=new Map,y=new Map,l=new Map,p=(g,h,S=1)=>{h!=null&&g.set(h,(g.get(h)||0)+S)};o.forEach((g,h)=>{if(n[h]===-1)return;let S=g.league===We;p(L,g.club),p(y,g.nation,S?2:1),S||p(l,g.league)});let b=o.map((g,h)=>{if(n[h]===-1)return 0;if(g.league===We)return 3;let S=Me(L.get(g.club)||0,[2,5,7])+Me(y.get(g.nation)||0,[2,5,8])+Me(l.get(g.league)||0,[3,5,8]);return Math.min(3,S)});return{total:b.reduce((g,h)=>g+h,0),per:b,slotOf:n}}var xt={maxRating:99,excludeSpecial:!0,onlyUntradeable:!1,tradeablePenalty:1.6,ignorePositions:!1,iterations:2e4,restarts:3,excludeIds:[],allowBuy:!1,maxBuys:4,seed:null},he=["club","league","nation"];function vt(o,a){let f=o.rating<75?.2+(o.rating-45)/100:Math.pow(1.35,o.rating-75);return Number(o.rarity)>1?f*=2.5:Number(o.rarity)===1&&(f*=1.15),o.untradeable||(f*=a.tradeablePenalty),o.inStorage&&a.preferStorage!==!1&&(f*=.4),f}var yt=["GK","RB","CB","LB","RWB","LWB","CDM","CM","CAM","RM","LM","RW","LW","ST"],wt=[60,65,70,75,77,79,80,81,82,83,84,85,86,87];function kt(o){return(o<75?.3+(o-55)*.02:Math.pow(1.35,o-75))*2.2+2}var St=25,Mt=new Set([13,16,19,31,53]),Ct=new Set([1,5,9,10,11,18,21,22,44,45,47,48,73,240,241,243]);function Lt(o){if(o.generic)return 0;let a=1;return o.required&&(a+=St),o.club!=null&&Ct.has(Number(o.club))&&(a+=10),o.league!=null&&Mt.has(Number(o.league))&&(a+=3),o.nation!=null&&(a+=.5),a}var fe=(o,a)=>[...o.entries()].sort((f,n)=>n[1]-f[1]).slice(0,a).map(([f])=>f),ie=(o,a)=>o.set(a,(o.get(a)||0)+1);function $t(o,a,f,n){let L=new Map,y=new Map,l=new Map,p=new Map,b=new Map;for(let x of o)x.club!=null&&ie(L,x.club),x.nation!=null&&ie(y,x.nation),x.club!=null&&x.league!=null&&x.nation!=null&&ie(l,`${x.club}|${x.league}|${x.nation}`),x.league!=null&&x.nation!=null&&ie(p,`${x.league}|${x.nation}`),x.club!=null&&x.league!=null&&ie(b,`${x.club}|${x.league}`);let g=x=>{let v=null,B=0;for(let[t,r]of b){let[s,d]=t.split("|");Number(s)===Number(x)&&r>B&&(B=r,v=Number(d))}return v},h=x=>x==="null"?null:Number(x),S=new Map,A=x=>{let v=`${x.club}|${x.league}|${x.nation}`;S.has(v)||S.set(v,x)},$=new Set,T=new Map;for(let x of a){let v=x.filter;if(x.kind!=="count"||v?.field!=="club"||x.op==="max")continue;let B=v.values.map(Number);B.forEach(s=>$.add(s));let t=new Set(n.filter(s=>B.includes(Number(s.club))).map(ge)).size,r=Math.max(0,x.n-t);if(r)for(let s of B)T.set(s,Math.max(T.get(s)||0,r))}for(let x of a){let v=x.filter;if(!(x.kind!=="count"||!v?.field))for(let B of v.values){if(v.field==="club"&&(T.has(Number(B))?A({club:B,league:g(B),nation:null,required:T.get(Number(B))}):$.has(Number(B))||A({club:B,league:g(B),nation:null})),v.field==="league"){A({club:null,league:B,nation:null});for(let[t]of[...p].filter(([r])=>h(r.split("|")[0])===B).sort((r,s)=>s[1]-r[1]).slice(0,3))A({club:null,league:B,nation:h(t.split("|")[1])})}if(v.field==="nation"){A({club:null,league:null,nation:B});for(let[t]of[...p].filter(([r])=>h(r.split("|")[1])===B).sort((r,s)=>s[1]-r[1]).slice(0,3))A({club:null,league:h(t.split("|")[0]),nation:B})}}}let P=x=>!$.has(Number(x));for(let x of fe(l,40)){let[v,B,t]=x.split("|").map(h);P(v)&&A({club:v,league:B,nation:t})}for(let x of fe(L,14))P(x)&&A({club:x,league:g(x),nation:null});for(let x of fe(p,20)){let[v,B]=x.split("|").map(h);A({club:null,league:v,nation:B})}for(let x of fe(y,8))A({club:null,league:null,nation:x});A({club:null,league:null,nation:null,generic:!0});let J=a.some(x=>x.kind==="count"&&(x.filter?.rare||x.filter?.field==="rarity")),Q=[],K=0;for(let x of S.values())for(let v of wt)for(let B of J&&(x.generic||x.club!=null)?[0,1]:[0]){let t={id:`buy-${K++}`,placeholder:!0,rating:v,rarity:B,untradeable:!1,club:x.club,league:x.league,nation:x.nation,positions:yt,requiredClub:!!x.required,maxUses:x.required||null,generic:!!x.generic};f.every(r=>oe(t,r.filter))&&Q.push({p:t,cost:(kt(v)+Lt(x))*(B?1.3:1)})}return Q}function Tt(o){if(o==null)return Math.random;let a=o>>>0;return()=>(a=a*1664525+1013904223>>>0)/4294967296}var ge=o=>String(o.assetId??o.resourceId??o.id),At=15;function Xe(o,a,f={}){let n={...xt,...f},L=Tt(n.seed),y=Ke(n.formation),l=y.length,p=a.filter(v=>v.kind==="perPlayer"),b=a.filter(v=>v.kind!=="perPlayer"&&v.kind!=="unknown"),g=new Set(n.excludeIds.map(String)),h=new Map;for(let v of o){if(v.loan||g.has(String(v.id))||v.rating>n.maxRating||n.excludeSpecial&&Number(v.rarity)>1||n.onlyUntradeable&&!v.untradeable||!p.every(r=>oe(v,r.filter)))continue;let B=vt(v,n),t=ge(v);(!h.has(t)||h.get(t).cost>B)&&h.set(t,{p:v,cost:B})}let S=[...h.values()],A=n.allowBuy&&n.maxBuys>0?$t(o,b,p,S.map(v=>v.p)):[],$=[...S,...A];if(S.length<l&&!A.length)return{feasible:!1,error:`Kun ${S.length} brugbare spillere fundet (skal bruge ${l}). Bladr mere i klubben, løsn filtrene eller slå køb til.`};let T={slots:y,soft:b,opt:n,rand:L,size:l},P=Le($,T,n.iterations,n.restarts),J=Et(S,A,b);if(J.length){let v=Math.max(3e3,Math.round(n.iterations/3));for(let B of J){let t=$.filter(s=>B.every(([d,c])=>s.p[d]!=null&&c.has(s.p[d])));if(t.length<2||t.filter(s=>!s.p.placeholder).length<l&&!t.some(s=>s.p.placeholder))continue;let r=Le(t,T,v,1);r&&Ye(r,P)&&(P=r)}}for(let v=0;v<3&&P&&P.s.viol>0;v++){let B=Le($,T,n.iterations,2);B&&Ye(B,P)&&(P=B)}if(!P)return{feasible:!1,error:"Kunne ikke sætte et hold sammen. Bladr mere i klubben eller slå køb til."};let{players:Q,s:K}=P;return{overBuyLimit:Q.filter(v=>v.placeholder).length>n.maxBuys,buyLimit:n.maxBuys,feasible:K.viol===0,violation:K.viol,rating:K.rating,chem:K.chem.total,cost:Math.round(K.cost*10)/10,buys:Q.filter(v=>v.placeholder).length,slots:y,squad:Q.map((v,B)=>({player:v,slotIndex:K.chem.slotOf[B],slot:K.chem.slotOf[B]>=0?y[K.chem.slotOf[B]]:"—",chem:K.chem.per[B]})),checks:[...K.res,...a.filter(v=>v.kind==="perPlayer").map(v=>({c:v,ok:!0,actual:null})),...a.filter(v=>v.kind==="unknown").map(v=>({c:v,ok:null,actual:null}))],candidates:$.length}}var Ye=(o,a)=>a?o?o.s.viol===0!=(a.s.viol===0)?o.s.viol===0:o.s.viol===0?o.s.cost<a.s.cost:o.s.total<a.s.total:!1:!0;function Et(o,a,f){let n=f.filter(p=>p.kind==="distinct"&&p.op!=="min"&&p.n<=5&&he.includes(p.field));if(!n.length)return[];let L=[];for(let p of n){let b=new Map;for(let{p:$}of o)$[p.field]!=null&&ie(b,$[p.field]);for(let{p:$}of a)$[p.field]!=null&&!b.has($[p.field])&&b.set($[p.field],.5);let g=fe(b,p.n<=2?8:7),h=Math.min(p.n,g.length),S=[],A=($,T)=>{if(T.length===h){S.push(T.slice());return}for(let P=$;P<g.length;P++)T.push(g[P]),A(P+1,T),T.pop()};A(0,[]),L.push(S.map($=>[p.field,new Set($)]))}let y=[[]];for(let p of L){let b=[];for(let g of y)for(let h of p)b.push([...g,h]);y=b}let l=p=>o.filter(({p:b})=>p.every(([g,h])=>h.has(b[g]))).length;return y.map(p=>({combo:p,n:l(p)})).sort((p,b)=>b.n-p.n).slice(0,14).map(p=>p.combo)}function Le(o,a,f,n){let{slots:L,soft:y,opt:l,rand:p,size:b}=a;if(!o.length)return null;let g=c=>c&&c.length?c[Math.floor(p()*c.length)]:void 0,h=new Map,S=new Map,A={club:new Map,league:new Map,nation:new Map};o.forEach((c,u)=>{h.has(c.p.rating)||h.set(c.p.rating,[]),h.get(c.p.rating).push(u);for(let w of c.p.positions||[])S.has(w)||S.set(w,[]),S.get(w).push(u);for(let w of he){let R=A[w];R.has(c.p[w])||R.set(c.p[w],[]),R.get(c.p[w]).push(u)}});let $=o.map((c,u)=>u).sort((c,u)=>o[c].cost-o[u].cost),T=$.slice(0,Math.min($.length,250)),P=new Map;for(let c of y)c.kind==="count"&&c.filter&&P.set(c,o.map((u,w)=>oe(u.p,c.filter)?w:-1).filter(u=>u>=0));let J=(c,u=T,w=40)=>{for(let R=0;R<w;R++){let O=u[Math.floor(p()*u.length)];if(O!==void 0&&c(o[O].p))return O}for(let R=0;R<w;R++){let O=$[Math.floor(p()*$.length)];if(c(o[O].p))return O}},Q=120,K=c=>{let u=c.map(z=>o[z].p),w=ze(u.map(z=>z.rating)),R=Ge(u,L,l.ignorePositions),O=Ve(y,u,{rating:w,chem:R}),I=0,q=new Map;for(let z of c)o[z].p.placeholder&&(I++,ie(q,z));let U=0;for(let[z,W]of q){let G=o[z].p.maxUses;G&&W>G&&(U+=(W-G)*2)}let H=R.slotOf.filter(z=>z<0).length,F=O.reduce((z,W)=>z+W.gap,0)+U,N=c.reduce((z,W)=>z+o[W].cost,0)+Math.max(0,I-l.maxBuys)*At;return{total:N+Q*F+H*2,viol:F,cost:N,rating:w,chem:R,res:O}},x=(c,u,w)=>{if(o[w].p.placeholder)return!1;let R=ge(o[w].p);return c.some((O,I)=>I!==u&&!o[O].p.placeholder&&ge(o[O].p)===R)},v=(c,u)=>{let w=new Map;return c.forEach((R,O)=>{let I=R[u];w.has(I)||w.set(I,[]),w.get(I).push(O)}),w},B=(c,u,w)=>{let R=u.map(I=>o[I].p),O=c.c;switch(O.kind){case"rating":{if(c.actual>=O.n)return null;let I=R.map((H,F)=>F).sort((H,F)=>R[H].rating-R[F].rating),q=I[Math.floor(p()*Math.min(4,I.length))],U=R[q].rating+1+Math.floor(p()*5);return[q,g(h.get(U))??J(H=>H.rating>=U)]}case"chem":case"playerChem":{let I=w.chem.per,q=I.map((z,W)=>W).sort((z,W)=>I[z]-I[W]),U=q[Math.floor(p()*Math.min(3,q.length))],H=he[Math.floor(p()*3)],F=[...v(R,H).entries()].filter(([z])=>z!=null).sort((z,W)=>W[1].length-z[1].length);if(!F.length)return null;let N=F[Math.floor(p()*Math.min(2,F.length))][0];return[U,g(A[H].get(N))]}case"count":{let I=P.get(O)||[],q=R.map(H=>oe(H,O.filter));if(c.actual<O.n){let H=q.map((F,N)=>F?-1:N).filter(F=>F>=0);return H.length?[g(H),g(I)]:null}let U=q.map((H,F)=>H?F:-1).filter(H=>H>=0);return U.length?[g(U),J(H=>!oe(H,O.filter))]:null}case"same":{let I=O.field,q=[...v(R,I).entries()].filter(([N])=>N!=null).sort((N,z)=>z[1].length-N[1].length);if(!q.length)return null;let[U,H]=q[0];if(c.actual<O.n){let N=R.map((z,W)=>z[I]!==U?W:-1).filter(z=>z>=0);return N.length?[g(N),g(A[I].get(U))]:null}let F=new Set(q.map(([N])=>N).filter(N=>N!==U));return[g(H),J(N=>N[I]!=null&&N[I]!==U&&(F.size===0||F.has(N[I])||p()<.3))]}case"distinct":{let I=O.field,q=v(R,I),U=[...q.entries()].filter(([N])=>N!=null).sort((N,z)=>N[1].length-z[1].length);if(c.actual>O.n){let N=q.get(null)||q.get(void 0)||[],z=N.length?N:U[0]?.[1];if(!z?.length)return null;let W=U.filter(([,Z])=>Z!==z).map(([Z])=>Z);if(!W.length)return null;let G=W[W.length-1-Math.floor(p()*Math.min(2,W.length))];return[g(z),g(A[I].get(G))]}let H=U[U.length-1];if(!H)return null;let F=new Set(U.map(([N])=>N));return[g(H[1]),J(N=>N[I]!=null&&!F.has(N[I]))]}default:return null}},t=c=>{let u=[],w=new Set,R=c===0?$:$.slice(0,80).sort(()=>p()-.5).concat($);for(let I of R){if(u.length>=b)break;let q=o[I].p;if(!q.placeholder){let U=ge(q);if(w.has(U))continue;w.add(U)}u.push(I)}let O=$.filter(I=>o[I].p.placeholder);for(;u.length<b&&O.length;)u.push(g(O));return u.length===b?u:null},r=null,s=null;for(let c=0;c<n;c++){let u=t(c);if(!u)return null;let w=K(u);w.viol===0&&(!r||w.cost<r.s.cost)&&(r={idx:[...u],s:w});for(let R=0;R<f;R++){let O=6*Math.pow(.0015,R/f),I=Math.floor(p()*b),q,U=p(),H=w.res.filter(G=>G.gap>0),F=w.chem.slotOf.map((G,Z)=>G<0?Z:-1).filter(G=>G>=0);if(H.length&&U<.55){let G=B(g(H),u,w);if(!G||G[1]===void 0)continue;[I,q]=G}else if(F.length&&!l.ignorePositions&&U<.65){let G=new Set(w.chem.slotOf.filter(ne=>ne>=0)),Z=L.map((ne,xe)=>G.has(xe)?null:ne).filter(Boolean);I=g(F),q=g(S.get(g(Z)))}else if(U<.78){let G=o[u[I]].p.rating+(p()<.5?-1:1)*(1+Math.floor(p()*3));q=g(h.get(G))??g(T)}else if(U<.92){let G=o[u[Math.floor(p()*b)]].p,Z=he[Math.floor(p()*3)];q=g(A[Z].get(G[Z]))}else q=g(T);if(q===void 0)continue;let N=u[I];if(q===N||x(u,I,q))continue;u[I]=q;let z=K(u),W=z.total-w.total;W<=0||p()<Math.exp(-W/O)?(w=z,z.viol===0&&(!r||z.cost<r.s.cost)&&(r={idx:[...u],s:z})):u[I]=N}(!s||w.total<s.s.total)&&(s={idx:[...u],s:w})}let d=r||s;return{players:d.idx.map(c=>o[c].p),s:d.s}}var V=o=>String(o??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]);async function Je(o,a,f={}){let n=e=>o.getElementById(e);if(f.version){let e=o.querySelector(".title");e&&e.insertAdjacentHTML("beforeend",`<small class="ver">v${V(f.version)}</small>`)}let L={formOverride:{},maxRating:88,excludeSpecial:!0,onlyUntradeable:!1,preferStorage:!0,ignorePositions:!1,mode:"sbc",challengeId:"",view:"pitch",allowBuy:!0,maxBuys:4,autoMinimize:!0,protectEvo:!0,locked:[]},y={club:{},sets:{},challenges:{},names:{},samples:{},lastUpdate:0},l={...L},p=null,b=new Set,g=new Set;async function h(){let e=await a.get(["club","sets","challenges","names","samples","lastUpdate","settings","labels","lastSubmit"]);y={...y,...e},je(y.labels),l={...L,...e.settings||{}},delete l.formation,l.formOverride=l.formOverride||{},l.locked=Array.isArray(l.locked)?l.locked.map(String):[]}let S=e=>l.locked.includes(String(e.id));function A(e){let i=String(e.id),m=!S(e);l.locked=m?[...l.locked,i]:l.locked.filter(M=>M!==i),v(),$(),c(m?`${t(e)} er låst – foreslås ikke`:`${t(e)} er låst op`);let k=p?.squad?.some(M=>String(M.player.id)===i);m&&k&&(g.delete(i),N()),n("view-club").classList.contains("active")&&le()}function $(){let e=l.locked.length;n("lockInfo").textContent=e?`${e} låst${e>1?"e":""} spiller${e>1?"e":""} foreslås aldrig.`:"Ingen låste spillere. Lås en spiller med 🔒 under Liste eller Klub.",n("unlockAll").hidden=!e}n("unlockAll").onclick=()=>{l.locked=[],v(),$(),c("Alle spillere låst op"),n("view-club").classList.contains("active")&&le()};async function T(){let e=(p?.squad||[]).filter(k=>!k.player.placeholder).map(k=>String(k.player.id));if(!e.length)return;let i={...y.club||{}},m=0;for(let k of e)i[k]&&(delete i[k],m++);y.club=i,await a.set({club:i}),P(m)}function P(e){p=null,g.clear(),b.clear(),n("result").hidden=!0,n("solve").querySelector(".lbl").textContent="Løs SBC",ae(),F(),u(),c(`SBC indsendt – ${e} spiller${e===1?"":"e"} fjernet fra klubben`)}n("markSubmitted").onclick=T;let J=null,Q=()=>l.mode==="sbc"?String(l.challengeId||""):"manual";function K(){let i=(l.mode==="sbc"?y.challenges?.[l.challengeId]:null)?.formation||null,m=Ce(i),k=l.formOverride[Q()]||"";return{key:(k&&re[k]?k:m)||"433",fromSbc:m,raw:i,override:k}}function x(){let e=K(),i=n("formation"),m=e.fromSbc?`Fra SBC: ${ue(e.fromSbc)}`:l.mode==="sbc"?"Fra SBC: ukendt (bruger 4-3-3)":"Standard (4-3-3)",k=Object.keys(re).sort((_,E)=>ue(_).localeCompare(ue(E)));i.innerHTML=`<option value="">${V(m)}</option>`+k.map(_=>`<option value="${_}">${V(ue(_))}</option>`).join(""),i.value=e.override&&re[e.override]?e.override:"";let M=n("formWarn"),j=l.mode==="sbc"&&y.challenges?.[l.challengeId];j&&e.raw&&!e.fromSbc?(M.hidden=!1,M.textContent=`SBC'ens formation "${e.raw}" kendes ikke – vælg den rigtige ovenfor.`):j&&!e.raw&&!e.override?(M.hidden=!1,M.textContent="Formationen er ikke fanget endnu – åbn SBC'en i web-appen, eller vælg den ovenfor."):M.hidden=!0}let v=()=>a.set({settings:l}),B=()=>Object.values(y.club||{}).filter(e=>e&&e.id&&e.id!=="0"&&e.rating>0),t=e=>y.names?.[e.assetId]||`Spiller #${e.assetId??e.id}`,r=e=>{let i=y.names?.[e.assetId];if(!i)return`#${e.assetId??e.id}`;let m=i.split(" ");return m.length>1?m[m.length-1]:i},s=e=>Number(e.rarity)>1?"lv-special":["","lv-bronze","lv-silver","lv-gold"][ce(e.rating)],d;function c(e){let i=n("toast");i.textContent=e,i.hidden=!1,clearTimeout(d),d=setTimeout(()=>{i.hidden=!0},2200)}function u(){let e=B(),i=e.filter(M=>M.untradeable).length,m=e.filter(M=>M.inStorage).length,k=Object.keys(y.challenges||{}).length;n("stats").innerHTML=[`<span class="stat"><b>${e.length}</b>spillere</span>`,`<span class="stat"><b>${i}</b>UT</span>`,`<span class="stat"><b>${m}</b>opbevaring</span>`,`<span class="stat"><b>${k}</b>SBC'er</span>`].join(""),w(),n("onboarding").hidden=e.length>0}function w(){let e=n("liveState"),i=y.lastUpdate?Math.round((Date.now()-y.lastUpdate)/1e3):null,m=i!=null&&i<120;e.classList.toggle("live",m),e.innerHTML=`<span class="dot"></span>${i==null?"Venter på web-appen":m?`Forbundet · opdateret for ${i<5?"lige":i+" s"} siden`:`Sidst opdateret ${new Date(y.lastUpdate).toLocaleTimeString("da-DK",{hour:"2-digit",minute:"2-digit"})}`}`}setInterval(w,1e4),o.querySelectorAll(".tab").forEach(e=>{e.onclick=()=>{o.querySelectorAll(".tab").forEach(i=>i.classList.toggle("active",i===e)),o.querySelectorAll(".view").forEach(i=>i.classList.toggle("active",i.id===`view-${e.dataset.tab}`)),n("dock").hidden=e.dataset.tab!=="solve",e.dataset.tab==="club"&&le()}});function R(e){l.mode=e,o.querySelectorAll("#modeSeg button").forEach(i=>i.classList.toggle("on",i.dataset.mode===e)),n("sbcPicker").hidden=e!=="sbc",n("manualForm").hidden=e!=="manual",F(),x()}o.querySelectorAll("#modeSeg button").forEach(e=>{e.onclick=()=>{R(e.dataset.mode),v()}});function O(){x();let e=y.challenges?.[l.challengeId],i=e&&y.sets?.[e.setId];n("pickerLabel").className=e?"":"muted",n("pickerLabel").innerHTML=e?`<span class="name">${V(e.name)}</span><span class="set">${V(i?.name||`Sæt ${e.setId}`)}</span>`:Object.keys(y.challenges||{}).length?"Vælg en SBC…":"Ingen SBC'er fanget endnu – åbn SBC i web-appen"}function I(){let e=n("sbcSearch").value.trim().toLowerCase(),i=new Map;for(let k of Object.values(y.challenges||{})){let M=y.sets?.[k.setId]?.name||`Sæt ${k.setId}`;e&&!`${M} ${k.name}`.toLowerCase().includes(e)||(i.has(M)||i.set(M,[]),i.get(M).push(k))}let m=n("sbcList");if(!i.size){m.innerHTML=`<div class="none">Ingen SBC'er matcher</div>`;return}m.innerHTML="";for(let[k,M]of i){let j=document.createElement("div");j.className="group-title",j.textContent=k,m.appendChild(j);for(let _ of M.sort((E,C)=>E.challengeId-C.challengeId)){let E=_.status==="COMPLETED",C=Se(_.elgReq).length,D=document.createElement("button");D.className=`item${String(_.challengeId)===String(l.challengeId)?" sel":""}`,D.innerHTML=`<span>${V(_.name)}</span><span class="badge${E?" done":""}">${E?"Fuldført":`${C} krav`}</span>`,D.onclick=()=>{l.challengeId=String(_.challengeId),b.clear(),g.clear(),p=null,n("result").hidden=!0,v(),U(),O(),F(),ae()},m.appendChild(D)}}}function q(){n("dropdown").hidden=!1,n("sbcSearch").value="",I(),f.touch||n("sbcSearch").focus()}function U(){n("dropdown").hidden=!0}n("pickerBtn").onclick=e=>{e.stopPropagation(),n("dropdown").hidden?q():U()},n("sbcSearch").oninput=I,n("dropdown").onclick=e=>e.stopPropagation(),o.addEventListener("click",U),o.addEventListener("keydown",e=>{e.key==="Escape"&&U()});function H(){if(l.mode==="sbc"){let k=y.challenges?.[l.challengeId];return k?{constraints:Se(k.elgReq),formation:k.formation}:{constraints:[],formation:null}}let e=[],i=Number(n("mRating").value),m=Number(n("mChem").value);return i>0&&e.push({kind:"rating",op:"min",n:i,desc:`Holdrating min. ${i}`}),m>0&&e.push({kind:"chem",op:"min",n:m,desc:`Holdkemi min. ${m}`}),{constraints:e,formation:null}}function F(e){let i=n("reqChips"),m=e||H().constraints.map(k=>({c:k,ok:k.kind==="unknown"?null:void 0}));if(!m.length){i.innerHTML=`<span class="muted small">${l.mode==="sbc"?"Vælg en SBC for at se kravene.":"Angiv rating og/eller kemi."}</span>`;return}i.innerHTML=m.map(({c:k,ok:M,actual:j})=>{let _=M===!0?"ok":M===!1?"bad":M===null?"warn":"",E=M===!0?"✓":M===!1?"✗":M===null?"!":"•",C=j!=null&&M!==void 0?`<span class="act">${V(j)}</span>`:"";return`<span class="chip ${_}" title="${V(k.desc)}"><i>${E}</i>${V(k.desc)}${C}</span>`}).join("")}n("mRating").oninput=()=>F(),n("mChem").oninput=()=>F();async function N(){let{constraints:e}=H();if(!e.length){c(l.mode==="sbc"?"Vælg en SBC først":"Angiv mindst ét krav");return}if(!B().length){c("Ingen spillere fanget endnu");return}let i=n("solve");i.disabled=!0,i.querySelector(".spinner").hidden=!1,i.querySelector(".lbl").textContent="Løser…",await new Promise(m=>setTimeout(m,30));try{let m=B().filter(k=>!(l.protectEvo&&k.evo));p=Xe(m,e,{formation:K().key,maxRating:l.maxRating,excludeSpecial:l.excludeSpecial,onlyUntradeable:l.onlyUntradeable,preferStorage:l.preferStorage,ignorePositions:l.ignorePositions,allowBuy:l.allowBuy,maxBuys:Number(l.maxBuys)||0,excludeIds:[...b,...l.locked]}),rt()}finally{i.disabled=!1,i.querySelector(".spinner").hidden=!0,i.querySelector(".lbl").textContent=p?"Løs igen":"Løs SBC"}}n("solve").onclick=N;let z={ST:12,CF:12,RW:18,LW:18,CAM:34,RM:48,LM:48,CM:48,CDM:62,RWB:70,LWB:70,RB:77,LB:77,CB:77,GK:90},W=e=>/^L/.test(e)?-1:/^R/.test(e)?1:0;function G(e){let i=[...new Set(e.map(j=>z[j]??50))].sort((j,_)=>j-_),m=j=>{let _=i.indexOf(z[j]??50);return i.length===1?50:11+78*_/(i.length-1)},k=new Array(e.length),M=new Map;e.forEach((j,_)=>{let E=m(j);if(W(j)!==0){k[_]={x:W(j)<0?11:89,y:E};return}M.has(E)||M.set(E,[]),M.get(E).push(_)});for(let[j,_]of M){let E=_.length,C=Math.min(24,12*(E-1));_.forEach((D,te)=>{k[D]={x:E===1?50:50-C+2*C*te/(E-1),y:j}})}return k}function Z(e){let i=me("club",e);if(i)return i;let m=B().filter(k=>String(k.club)===String(e)&&y.names?.[k.assetId]).sort((k,M)=>M.rating-k.rating).slice(0,2).map(t);return m.length?`Samme klub som ${m.join(" og ")}`:X("club",e)}function ne(e){return e.generic?"Valgfri klub":e.club!=null?Z(e.club):e.league!=null?X("league",e.league):e.nation!=null?X("nation",e.nation):"Valgfri"}function xe(e){if(e.club!=null&&!e.generic&&!me("club",e.club)){let i=B().filter(m=>String(m.club)===String(e.club)&&y.names?.[m.assetId]).sort((m,k)=>k.rating-m.rating)[0];if(i)return`som ${r(i)}`}return ne(e)}let et=(e,i=11)=>e.length>i?`${e.slice(0,i-1)}…`:e;function $e(e){let i=e.player;if(i.placeholder){let M=[0,1,2].map(j=>`<s class="${j<e.chem?"on":""}"></s>`).join("");return`<span class="tags"><span class="tag buy">KØB</span></span><span class="ovr">${i.rating}+</span><span class="pos">${V(e.slot)}</span><span class="nm">${V(et(xe(i)))}</span><span class="chem">${M}</span>`}let m=[0,1,2].map(M=>`<s class="${M<e.chem?"on":""}"></s>`).join("");return`<span class="tags">${[i.untradeable?'<span class="tag ut">UT</span>':"",i.inStorage?'<span class="tag st">OPB</span>':"",i.evo?'<span class="tag evo">EVO</span>':""].join("")}</span><span class="ovr">${i.rating}</span><span class="pos">${V(e.slot)}</span><span class="nm">${V(r(i))}</span><span class="chem">${m}</span>`}function tt(e){b.add(String(e.id)),g.delete(String(e.id)),c(`${t(e)} udelukket – løser igen`),N()}function nt(e){let i=!1;try{let m=document.createElement("textarea");m.value=e,m.setAttribute("readonly",""),m.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;",(o.body||o).appendChild(m),m.focus(),m.select(),m.setSelectionRange(0,e.length),i=document.execCommand("copy"),m.remove()}catch{}return!i&&navigator.clipboard?.writeText&&(navigator.clipboard.writeText(e).catch(()=>{}),i=!0),i}let Te=()=>(p?.squad||[]).filter(e=>!e.player.placeholder),at=()=>[...Te()].sort((e,i)=>i.player.rating-e.player.rating),Ae=()=>at().find(e=>!g.has(String(e.player.id)));function be(e){let i=y.names?.[e.assetId];if(g.add(String(e.id)),!i){c(`Navn ukendt – søg på rating ${e.rating} og ${X("club",e.club)}`),ae();return}let m=nt(i);c(m?`Kopieret: ${i}`:`Kunne ikke kopiere – søg: ${i}`),ae(),m&&f.onMinimize&&l.autoMinimize&&setTimeout(()=>f.onMinimize(),450)}function ot(e){let i=String(e.id);g.has(i)?g.delete(i):g.add(i),ae()}function ae(){let e=Te(),i=new Set(e.map(_=>String(_.player.id))),m=[...g].filter(_=>i.has(_)).length,k=!!p&&!p.error&&e.length>0;n("findbar").hidden=!k,k&&(n("findCount").textContent=m===e.length?`Alle ${e.length} spillere fra klubben fundet ✓`:`Fundet ${m} af ${e.length} fra klubben`,n("findFill").style.width=`${Math.round(100*m/e.length)}%`),o.querySelectorAll("[data-pid]").forEach(_=>_.classList.toggle("found",g.has(_.dataset.pid))),o.querySelectorAll(".act-btn.chk").forEach(_=>_.classList.toggle("on",g.has(_.dataset.pid)));let M=k?Ae():null,j=n("view-solve")?.classList.contains("active")!==!1;n("nextBtn").hidden=!M||!j,M&&(n("nextName").textContent=`${r(M.player)} · ${M.player.rating}`),f.onProgress?.(k?{found:m,total:e.length}:null)}n("nextBtn").onclick=()=>{let e=Ae();e&&be(e.player)},n("findReset").onclick=()=>{g.clear(),ae()},f.onMinimize&&(n("minimize").hidden=!1,n("minimize").onclick=()=>f.onMinimize());function rt(){let e=p;n("result").hidden=!1,n("resetExcl").hidden=b.size===0,n("exclCount").textContent=b.size;let i=n("verdict");if(e.error){n("rRating").textContent="–",n("rChem").textContent="–",n("rCost").textContent="–",i.className="verdict bad",i.textContent=e.error,n("pitch").innerHTML="",n("plist").innerHTML="",n("bench").hidden=!0,F(),ae();return}n("rRating").textContent=e.rating,n("rChem").textContent=e.chem,n("rCost").textContent=Math.round(e.cost),i.className=`verdict ${e.feasible?"ok":"bad"}`,i.textContent=e.feasible?e.overBuyLimit?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb (mere end dit maks. på ${e.buyLimit})`:e.buys?`Løst med ${11-e.buys} fra klubben + ${e.buys} køb`:"Løst kun med spillere fra klubben":"Ingen gyldig løsning – tætteste bud vises",F(e.checks),it(e);let m=n("pitch");m.innerHTML='<div class="circle"></div>';let k=G(e.slots),M=[];for(let E of e.squad){if(E.slotIndex<0){M.push(E);continue}let C=document.createElement("button");C.className=`pcard ${s(E.player)}`,C.style.left=`${k[E.slotIndex].x}%`,C.style.top=`${k[E.slotIndex].y}%`,E.player.placeholder?(C.className="pcard buy",C.title=`Køb: ${ne(E.player)}, rating ${E.player.rating}+, position ${E.slot}`):(C.title=`Kopiér navn: ${t(E.player)} · ${E.player.rating} · ${X("club",E.player.club)} · ${X("league",E.player.league)} · ${X("nation",E.player.nation)}`,C.dataset.pid=String(E.player.id),C.onclick=()=>be(E.player)),C.innerHTML=$e(E),m.appendChild(C)}let j=n("bench");j.innerHTML=M.length?'<div class="bench-title">Uden passende position (0 kemi):</div>':"";for(let E of M){let C=document.createElement("button");C.className=`pcard ${s(E.player)}`,C.innerHTML=$e(E),E.player.placeholder||(C.dataset.pid=String(E.player.id),C.onclick=()=>be(E.player)),j.appendChild(C)}let _=n("plist");_.innerHTML="";for(let E of[...e.squad].sort((C,D)=>!!C.player.placeholder-!!D.player.placeholder||D.player.rating-C.player.rating)){if(E.player.placeholder){let te=document.createElement("div");te.className="prow",te.innerHTML=`<span class="ov buyov">${E.player.rating}+</span><span class="meta"><b>Køb: ${V(ne(E.player))}</b><span>${V(E.slot)} · se indkøbslisten</span></span><span class="pp">${V(E.slot)}</span><span class="chemtxt">${E.chem}/3</span>`,_.appendChild(te);continue}let C=String(E.player.id),D=document.createElement("div");D.className="prow pick",D.dataset.pid=C,D.setAttribute("role","button"),D.title="Kopiér navn",D.innerHTML=Ee(E.player,`<span class="pp">${V(E.slot)}</span><button class="act-btn chk" data-pid="${V(C)}" aria-label="Markér som fundet">✓</button><button class="act-btn lock" aria-label="Lås spilleren">🔒</button><button class="act-btn x" aria-label="Udeluk og løs igen">✕</button>`),D.onclick=()=>be(E.player),D.querySelector(".chk").onclick=te=>{te.stopPropagation(),ot(E.player)},D.querySelector(".lock").onclick=te=>{te.stopPropagation(),A(E.player)},D.querySelector(".x").onclick=te=>{te.stopPropagation(),tt(E.player)},_.appendChild(D)}Ie(),ae()}function it(e){let i=(e.squad||[]).filter(k=>k.player.placeholder);if(n("shop").hidden=!i.length,!i.length)return;n("shopCount").textContent=`${i.length} spiller${i.length>1?"e":""}`;let m=[];for(let k of H().constraints){if(k.kind!=="same"||k.op!=="max")continue;let M=new Map;for(let j of e.squad){let _=j.player[k.field];_!=null&&M.set(_,(M.get(_)||0)+1)}for(let[j,_]of M)_>=k.n&&m.push(X(k.field,j))}n("shopList").innerHTML=i.sort((k,M)=>M.player.rating-k.player.rating).map(k=>{let M=k.player,j=M.generic?'Hvilken som helst spiller <span class="sub2">· billigst fra en mindre liga</span>':M.club!=null?`${V(Z(M.club))}${M.league!=null?` <span class="sub2">· ${V(X("league",M.league))}</span>`:""}`:V(ne(M)),_=M.nation!=null?`Nation: <b>${V(X("nation",M.nation))}</b>`:m.length?`Ikke fra: ${V(m.join(", "))}`:"Valgfri nation",E=M.requiredClub?`Krævet af SBC'en – du ejer ingen · ${_}`:M.generic?`Kun rating tæller · ${_}`:_;return`<div class="shoprow"><span class="pp">${V(k.slot)}</span><span><b>${j}</b><span class="sub2">${E}</span></span><span class="rt">${M.rating}+</span></div>`}).join("")}function Ee(e,i){let m=(e.untradeable?'<span class="flag ut">UT</span>':"")+(e.inStorage?'<span class="flag st">OPB</span>':"")+(e.evo?'<span class="flag evo">EVO</span>':"");return`<span class="ov ${s(e)}">${e.rating}</span>
      <span class="meta"><b>${V(t(e))}${m}</b><span>${V((e.positions||[]).join(" · "))} · ${V(X("club",e.club))} · ${V(X("league",e.league))} · ${V(X("nation",e.nation))}</span></span>
      ${i}`}function Ie(){o.querySelectorAll("#viewSeg button").forEach(i=>i.classList.toggle("on",i.dataset.view===l.view));let e=l.view==="pitch";n("pitch").hidden=!e,n("bench").hidden=!e||!n("bench").children.length,n("plist").hidden=e}o.querySelectorAll("#viewSeg button").forEach(e=>{e.onclick=()=>{l.view=e.dataset.view,v(),Ie()}}),n("resetExcl").onclick=()=>{b.clear(),N()};function le(){let e=B(),i={gold:0,silver:0,bronze:0,special:0};for(let C of e)Number(C.rarity)>1?i.special++:i[["","bronze","silver","gold"][ce(C.rating)]]++;n("levels").innerHTML=[["gold","Guld"],["silver","Sølv"],["bronze","Bronze"],["special","Special"]].map(([C,D])=>`<div class="lvl lv-${C}"><b>${i[C]}</b><small>${D}</small></div>`).join("");let m=n("clubSearch").value.trim().toLowerCase(),k=e.filter(C=>n("fUT").checked&&!C.untradeable||n("fStorage").checked&&!C.inStorage||n("fSpecial").checked&&!(Number(C.rarity)>1)||n("fEvo").checked&&!C.evo||n("fLocked").checked&&!S(C)?!1:m?`${t(C)} ${C.rating} ${X("league",C.league)} ${X("nation",C.nation)} ${X("club",C.club)} ${(C.positions||[]).join(" ")}`.toLowerCase().includes(m):!0),M=n("clubSort").value,j={"rating-desc":(C,D)=>D.rating-C.rating,"rating-asc":(C,D)=>C.rating-D.rating,league:(C,D)=>C.league-D.league||D.rating-C.rating,nation:(C,D)=>C.nation-D.nation||D.rating-C.rating}[M];k.sort(j);let _=150,E=n("clubList");E.innerHTML=k.length?k.slice(0,_).map(C=>{let D=S(C);return`<div class="prow club${D?" locked":""}">${Ee(C,`<button class="act-btn lock${D?" on":""}" data-lock="${V(C.id)}" aria-label="${D?"Lås op":"Lås"}">🔒</button>`)}</div>`}).join(""):'<div class="empty center muted">Ingen spillere matcher.</div>',n("clubMore").textContent=k.length>_?`Viser ${_} af ${k.length} – søg for at indsnævre`:""}["clubSearch","clubSort","fUT","fStorage","fSpecial","fEvo","fLocked"].forEach(e=>{n(e).addEventListener("input",le)}),n("clubList").addEventListener("click",e=>{let i=e.target.closest("[data-lock]");if(!i)return;let m=y.club?.[i.dataset.lock];m&&A(m)});function st(){n("maxRating").value=l.maxRating,n("maxRatingVal").textContent=l.maxRating,n("autoMinWrap").hidden=!f.onMinimize,$();for(let e of["excludeSpecial","protectEvo","onlyUntradeable","preferStorage","ignorePositions","autoMinimize"])n(e).checked=l[e],n(e).onchange=()=>{l[e]=n(e).checked,v()};n("formation").onchange=()=>{let e=n("formation").value;e?l.formOverride[Q()]=e:delete l.formOverride[Q()],v(),x(),p&&N()},n("allowBuy").checked=l.allowBuy,n("maxBuys").value=String(l.maxBuys),n("maxBuysWrap").hidden=!l.allowBuy,n("allowBuy").onchange=()=>{l.allowBuy=n("allowBuy").checked,n("maxBuysWrap").hidden=!l.allowBuy,v()},n("maxBuys").onchange=()=>{l.maxBuys=Number(n("maxBuys").value),v()},n("maxRating").oninput=()=>{l.maxRating=Number(n("maxRating").value),n("maxRatingVal").textContent=l.maxRating},n("maxRating").onchange=v}function lt(){let e=B().length,i=Object.keys(y.names||{}).length;n("dataInfo").textContent=`${e} spillere og ${Object.keys(y.challenges||{}).length} SBC-udfordringer gemt lokalt. ${i?`${i} spillernavne kendt.`:"Ingen spillernavne endnu (vises som #ID)."} ${Object.keys(y.samples?.raw||{}).length} Objectives/Gallery-skærme fanget.${f.version?` Version ${f.version}.`:""}`}n("clearClub").onclick=async()=>{confirm("Slet alle gemte spillere? Bladr klubben igennem igen bagefter.")&&(await a.set({club:{}}),y.club={},b.clear(),g.clear(),ve(),c("Klubdata ryddet"))},n("exportDebug").onclick=()=>{let e=new Blob([JSON.stringify({samples:y.samples,challenges:y.challenges,labels:y.labels},null,2)],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(e),i.download="fc27-sbc-debug.json",i.click()};function ve(){u(),O(),n("dropdown").hidden||I(),lt(),p||F(),n("view-club").classList.contains("active")&&le()}a.watch(async()=>{await h();let e=y.lastSubmit;e&&e.at!==J&&(J=e.at,Date.now()-e.at<6e4&&(p&&String(e.challengeId)===String(l.challengeId)?P(e.removed):c(`SBC indsendt – ${e.removed} spiller${e.removed===1?"":"e"} fjernet fra klubben`))),ve()}),await h(),J=y.lastSubmit?.at??null,st(),R(l.mode),ve()}var Qe=`<!doctype html>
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
`;(()=>{if(window.__fc27sbc){window.__fc27sbc.toggle();return}Be(Oe);let o,a,f=!1,n=!1;function L(){return`${Ze.replace(/@media \(prefers-color-scheme: light\) \{[\s\S]*?\n\}\n/,"").replace(/:root\[data-theme="dark"\][^\n]*\n/,"").replace(":root {",":host {").replace("html, body { margin: 0; }","").replace(/(^|\n)body \{/,"$1.app {")}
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
`}function y(){let h=new DOMParser().parseFromString(Qe,"text/html");return h.querySelectorAll("script").forEach(S=>S.remove()),h.body.innerHTML}async function l(){f||(f=!0,o=document.createElement("div"),o.id="fc27-sbc-host",a=o.attachShadow({mode:"open"}),a.innerHTML=`<style>${L()}</style>
      <button class="fab" id="fc27Fab" aria-label="Åbn SBC Solver">SBC</button>
      <div class="app closed" id="fc27App"><button class="close" id="fc27Close" aria-label="Luk">✕</button>${y()}</div>`,document.documentElement.appendChild(o),a.getElementById("fc27Fab").onclick=()=>b(!0),a.getElementById("fc27Close").onclick=()=>b(!1),p(a.getElementById("fc27Fab")),await Je(a,Ne,{touch:!0,version:Re,onMinimize:()=>b(!1),onProgress:h=>{let S=a.getElementById("fc27Fab");S.textContent=h&&h.found<h.total?`${h.found}/${h.total}`:"SBC",S.classList.toggle("done",!!h&&h.found>=h.total)}}))}function p(h){let S=0,A=0,$=!1;try{let T=Number(localStorage.getItem("fc27sbc:fabBottom"));T>0&&(h.style.bottom=`${T}px`)}catch{}h.addEventListener("pointerdown",T=>{S=T.clientY,A=parseFloat(getComputedStyle(h).bottom),$=!1,h.setPointerCapture(T.pointerId)}),h.addEventListener("pointermove",T=>{if(!h.hasPointerCapture(T.pointerId))return;let P=S-T.clientY;Math.abs(P)>6&&($=!0),$&&(h.style.bottom=`${Math.max(10,Math.min(window.innerHeight-70,A+P))}px`)}),h.addEventListener("pointerup",()=>{if($){try{localStorage.setItem("fc27sbc:fabBottom",String(parseFloat(h.style.bottom)))}catch{}h.addEventListener("click",T=>T.stopImmediatePropagation(),{once:!0,capture:!0})}})}async function b(h){await l(),n=h,a.getElementById("fc27App").classList.toggle("closed",!n),a.getElementById("fc27Fab").classList.toggle("hide",n)}window.__fc27sbc={open:()=>b(!0),close:()=>b(!1),toggle:()=>b(!n)};let g=()=>window.__fc27sbcOpen?b(!0):l();document.body?g():document.addEventListener("DOMContentLoaded",g,{once:!0})})();})();
