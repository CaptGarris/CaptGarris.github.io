(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const n of l.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();const O="gem-red-forge-bridge",fe="0.93.0",ge=1,V=["int","ref","dex","tech","cool","will","luck","move","body","emp"],Ye=["mook","character","blackIce","demon","container"],Qe=["armor","clothing","cyberdeck","cyberware","gear","itemUpgrade","vehicle","weapon"],Ze=["ammo","cyberdeck","cyberware","itemUpgrade","program"],Xe=["poor","standard","excellent"],et=["assaultRifle","bow","grenadeLauncher","heavyMelee","heavyPistol","heavySmg","lightMelee","martialArts","medMelee","medPistol","rocketLauncher","shotgun","smg","sniperRifle","thrownWeapon","unarmed","vHeavyMelee","vHeavyPistol"],tt=["cyberAudioSuite","cyberEye","cyberArm","cyberLeg","neuralWare","cyberwareInternal","cyberwareExternal","fashionware","borgware"],at=["awarenessSkills","bodySkills","controlSkills","educationSkills","fightingSkills","performanceSkills","rangedweaponSkills","socialSkills","techniqueSkills"],st=["archery","athletics","autofire","brawling","handgun","heavyweapons","meleeweapon","shoulderarms"],ot=[{name:"Accounting",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Acting",stat:"cool",category:"performanceSkills",difficulty:"typical",basic:!1},{name:"Air Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Animal Handling",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Archery",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Athletics",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Autofire",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Basic Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Brawling",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"Bribery",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Bureaucracy",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Business",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Composition",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Conceal/Reveal Object",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Concentration",stat:"will",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Contortionist",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Conversation",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Criminology",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cryptography",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cybertech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Dance",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Deduction",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Demolitions",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Drive Land Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Education",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Electronics/Security Tech",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Endurance",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Evasion",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"First Aid",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!0},{name:"Forgery",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Gamble",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Handgun",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Heavy Weapons",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Human Perception",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Interrogation",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Land Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Language (Streetslang)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Library Search",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Lip Reading",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Local Expert (Your Home)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Melee Weapon",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!1},{name:"Paint/Draw/Sculpt",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Paramedic",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Perception",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Personal Grooming",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Persuasion",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Photography/Film",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Lock",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Pocket",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pilot Air Vehicle",stat:"ref",category:"controlSkills",difficulty:"difficult",basic:!1},{name:"Pilot Sea Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Resist Torture/Drugs",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Riding",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Sea Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Shoulder Arms",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Stealth",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Streetwise",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Tactics",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Tracking",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Trading",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Wardrobe & Style",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Weaponstech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Wilderness Survival",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1}],nt=[{name:"Internal Body Cyberware",cyberwareType:"cyberwareInternal",slots:7},{name:"External Body Cyberware",cyberwareType:"cyberwareExternal",slots:7},{name:"Fashionware",cyberwareType:"fashionware",slots:7},{name:"Borgware",cyberwareType:"borgware",slots:7}],Ie="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",it=/^[A-Za-z0-9]{16}$/;function te(e){return typeof e=="string"&&it.test(e)}function v(e=16){const a=new Uint8Array(e);if(typeof globalThis.crypto<"u"&&globalThis.crypto.getRandomValues)globalThis.crypto.getRandomValues(a);else for(let s=0;s<e;s++)a[s]=Math.floor(Math.random()*256);let t="";for(let s=0;s<e;s++)t+=Ie[a[s]%Ie.length];return t}function He(){return typeof globalThis.crypto<"u"&&globalThis.crypto.randomUUID?globalThis.crypto.randomUUID():`rf-${v(16)}`}function Z(e){return String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"")}new Set(Qe);const lt=new Set(Ze);function rt(e){return lt.has(e.type)}function ie(e){const a=e.system;return Array.isArray(a?.installedItems?.list)?a.installedItems.list:[]}function ct(e,a){if(e.system.installedItems?.list?.includes(a))return{kind:"actor",actor:e};for(const t of e.items)if(ie(t).includes(a))return{kind:"item",item:t};return null}function be(e,a,t=new Set){if(t.has(a))return!1;if(t.add(a),e.system.installedItems?.list?.includes(a))return!0;const s=ct(e,a);return s?s.kind==="actor"?!0:be(e,s.item._id,t):!1}function Re(e,a){const t=a.system.installedItems;if(!t)return{total:0,used:0,available:0};let s=Number(t.slots??0),o=null,l=0;for(const u of t.list??[]){const c=e.items.find(r=>r._id===u);if(!c)continue;const d=Number(c.system?.size??0);if(Number.isFinite(d)&&d>0&&(l+=d),c.type==="itemUpgrade"){const r=c.system.modifiers?.slots;if(r&&r.value!==""&&r.value!==void 0){const m=Number(r.value);Number.isFinite(m)&&(r.type==="override"?o=o===null?m:Math.max(o,m):s+=m)}}}const n=o!==null?o:s;return{total:n,used:l,available:Math.max(0,n-l)}}function ve(e){for(const a of e.items){const t=a.system.installedItems;if(!t||typeof t.slots!="number")continue;const{used:s}=Re(e,a);t.usedSlots=s}}function dt(e,a){const t=[...ie(a.item)],s=new Set,o=[];for(;t.length>0;){const l=t.shift();if(s.has(l))continue;s.add(l);const n=e.items.find(u=>u._id===l);if(n){o.push(n);for(const u of ie(n))s.has(u)||t.push(u)}}return o}function ut(e,a,t){if(!rt(t))return{ok:!1,reason:`Item type "${t.type}" is not installable.`};if(a.kind==="actor"){const c=e.system.installedItems;return c?.allowed?c.allowedTypes.includes(t.type)?t.type==="cyberware"&&!t.system.isFoundational?{ok:!1,reason:"Non-foundational cyberware must be installed inside compatible foundational cyberware."}:{ok:!0}:{ok:!1,reason:`Actor only accepts ${c.allowedTypes.join(", ")}.`}:{ok:!1,reason:"Actor does not allow installed items."}}const s=a.item;if(s._id===t._id)return{ok:!1,reason:"Cannot install an item into itself."};if(dt(e,{item:t}).some(c=>c._id===s._id))return{ok:!1,reason:"Circular installation is not allowed."};const l=s.system.installedItems;if(!l?.allowed)return{ok:!1,reason:`${s.name} does not accept installed items.`};if(!l.allowedTypes.includes(t.type))return{ok:!1,reason:`${s.name} does not accept "${t.type}" items.`};if(t.type==="itemUpgrade"){const c=t.system.type;if(c&&c!==s.type)return{ok:!1,reason:`Upgrade targets "${c}", not "${s.type}".`}}if(t.type==="cyberware"&&s.type==="cyberware"){const c=t.system,d=s.system;if(c.isFoundational)return{ok:!1,reason:"Foundational cyberware installs directly into the actor."};if(c.type&&d.type&&c.type!==d.type)return{ok:!1,reason:`Cyberware type "${c.type}" does not match "${d.type}".`}}const n=Number(t.system?.size??0),{available:u}=Re(e,s);return!l.list.includes(t._id)&&n>u?{ok:!1,reason:`Not enough slots in ${s.name} (needs ${n}, ${u} free).`}:{ok:!0}}function $e(e,a,t){const s=e.items.find(l=>l._id===t);if(!s)return{ok:!1,reason:`Item ${t} not found on actor.`};const o=ut(e,a,s);if(!o.ok)return o;if(s.type!=="ammo"&&mt(e,t),a.kind==="actor")e.system.installedItems.list.includes(t)||e.system.installedItems.list.push(t);else{const l=a.item.system.installedItems;l.list.includes(t)||l.list.push(t)}return ve(e),{ok:!0}}function mt(e,a){e.system.installedItems?.list&&(e.system.installedItems.list=e.system.installedItems.list.filter(t=>t!==a));for(const t of e.items){const s=t.system.installedItems;s?.list?.includes(a)&&(s.list=s.list.filter(o=>o!==a))}ve(e)}function pt(e,a,t=0){return Math.max(0,10+5*Math.ceil((e+a)/2)+t)}function yt(e){return Math.ceil(Math.max(0,e)/2)}function xe(e,a,t){const s=Number(t==="body"?a.system.bodyLocation?.sp??0:a.system.headLocation?.sp??0),o=Number(t==="body"?a.system.bodyLocation?.ablation??0:a.system.headLocation?.ablation??0),l=t==="body"?"bodySp":"headSp";let n=0,u=null;for(const d of a.system.installedItems?.list??[]){const r=e.items.find(f=>f._id===d);if(!r||r.type!=="itemUpgrade")continue;const m=r.system.modifiers?.[l];if(!m||m.value===void 0||m.value==="")continue;const p=Number(m.value);Number.isFinite(p)&&(m.type==="override"?u=u===null?p:Math.max(u,p):n+=p)}const c=u!==null?u:s+n;return Math.max(0,c-o)}function ft(e){const a=e.items.filter(d=>d.type==="armor"&&d.system.equipped==="equipped");let t=0,s="",o=0,l="",n=0,u="",c=0;for(const d of a){const r=d.system,m=Math.abs(Number(r.penalty??0));if(r.isBodyLocation){const p=xe(e,d,"body");p>=t&&(t=p,s=d._id),c=Math.max(c,m)}if(r.isHeadLocation){const p=xe(e,d,"head");p>=o&&(o=p,l=d._id),c=Math.max(c,m)}if(r.isShield){const p=Number(r.shieldHitPoints?.value??0);p>=n&&(n=p,u=d._id)}}return{bodySp:t,headSp:o,shieldHp:n,penalty:c,trackedBodyId:s,trackedHeadId:l,trackedShieldId:u}}function gt(e,a=0){const t=Number(e.system.stats.emp?.max??e.system.stats.emp?.value??0);let s=0;for(const o of e.items){if(o.type!=="cyberware"||!be(e,o._id))continue;const l=o.system;l.core||(l.type==="borgware"?s+=4:parseInt(String(l.humanityLoss?.static??0),10)>0&&(s+=2))}return Math.max(0,10*t-s+a)}function bt(e){const a=[],{stats:t}=e.system,s=new Map;for(const d of e.items){if(d.type!=="skill")continue;const r=d.system,m=Number(t[r.stat]?.value??0);s.set(Z(d.name),{name:d.name,level:Number(r.level??0),stat:m,skillType:r.skillType??"generic"})}const o=s.get("evasion");t.ref.value>=8&&o&&o.level>=6&&a.push("REF 8+ & Evasion 6+ (bullet dodging)");const l=new Set(st),n=new Set;for(const[d,r]of s.entries())r.skillType==="martialArt"&&(l.add(d),n.add(d));const u=e.items.filter(d=>d.type==="weapon"?d.system.equipped==="equipped":d.type==="cyberware"?d.system.isWeapon&&be(e,d._id):!1);for(const d of u){const r=d.system.weaponSkill;r&&l.add(Z(r))}for(const d of l){const r=s.get(d);r&&r.stat+r.level>=15&&a.push(`Attack Base 15+ (${r.name}: ${r.stat+r.level})`)}t.will.value+t.body.value>=16&&a.push(`WILL + BODY >= 16 (${t.will.value+t.body.value})`);for(const d of u){const r=Number(d.system.price?.market??0);r>=5e3&&a.push(`Weapon >= 5,000eb (${d.name}: ${r}eb)`)}t.dex.value>=8&&t.move.value>=8&&a.push("DEX 8+ & MOVE 8+");const c=s.get("autofire");c&&c.level>=6&&a.push(`Autofire 6+ (${c.level})`);for(const d of n){const r=s.get(d);r&&r.level>=6&&a.push(`Martial Arts 6+ (${r.name}: ${r.level})`)}for(const d of e.items){if(d.type!=="role")continue;const r=d.system;Z(d.name)==="solo"&&Number(r.rank??0)>=4&&a.push(`Solo Rank 4+ (Rank ${r.rank})`)}return{value:a.length>0,reasons:a}}function Oe(e){const{stats:a,derivedStats:t}=e.system,s=pt(a.will.value,a.body.value),o=yt(s),l=ft(e),n=Math.max(0,a.move.value-l.penalty),u=n*2,c=n*4,d=gt(e),r=Math.min(Number(t.humanity?.value??d),d),m=Math.floor(Math.min(r,d)/10),p=bt(e);return{maxHp:s,seriouslyWounded:o,walk:u,run:c,maxHumanity:d,currentHumanity:r,empValue:m,armor:l,hardened:p}}function M(e,a={}){ve(e);const t=Oe(e);return e.system.derivedStats.hp.max=t.maxHp,(a.resetHpToMax||e.system.derivedStats.hp.value>t.maxHp)&&(e.system.derivedStats.hp.value=t.maxHp),e.system.derivedStats.seriouslyWounded=t.seriouslyWounded,e.system.derivedStats.walk.value=t.walk,e.system.derivedStats.run.value=t.run,e.system.derivedStats.deathSave.value=e.system.stats.body.value,e.system.derivedStats.humanity.max=t.maxHumanity,(a.resetHumanityToMax||e.system.derivedStats.humanity.value>t.maxHumanity)&&(e.system.derivedStats.humanity.value=t.maxHumanity),e.system.stats.emp.value=Math.floor(Math.min(e.system.derivedStats.humanity.value,t.maxHumanity)/10),e.system.externalData.currentArmorBody={id:t.armor.trackedBodyId,value:t.armor.bodySp,max:t.armor.bodySp},e.system.externalData.currentArmorHead={id:t.armor.trackedHeadId,value:t.armor.headSp,max:t.armor.headSp},e.system.externalData.currentArmorShield={id:t.armor.trackedShieldId,value:t.armor.shieldHp,max:t.armor.shieldHp},t}const vt=new Set(["brawling","meleeweapon","archery","handgun","heavyweapons","shoulderarms","athletics"]);function he(e){const a=Z(e.name);if(vt.has(a))return"combat";if(a==="evasion")return"evasion";if(a==="autofire")return"autofire";const t=e.system?.category;return t==="socialSkills"||t==="awarenessSkills"?"socialAwareness":"general"}function H(e,a){const t=e.system?.stats;if(t)for(const s of e.items??[]){if(s.type!=="skill")continue;const o=s,l=he(o),n=Number(a[l]??0),u=Number(t[o.system.stat]?.value??0);o.system.level=Math.max(0,n-u)}}function ht(e){const a=e.system?.stats,t={combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},s={combat:[],evasion:[],autofire:[],socialAwareness:[],general:[]};for(const o of e.items??[]){if(o.type!=="skill")continue;const l=o,n=Number(l.system?.level??0);if(n<=0)continue;const c=Number(a?.[l.system.stat]?.value??0)+n;s[he(l)].push(c)}for(const o of Object.keys(s))s[o].length>0&&(t[o]=Math.max(...s[o]));return t}function _e(e){let a=0,t=0,s=0;for(const o of e.items??[]){if(o.type==="skill"||o.type==="role"||o.type==="criticalInjury")continue;const l=o.system;if(o.type==="cyberware"&&l?.core)continue;const n=Math.max(1,Number(l?.amount??1)),u=Number(l?.price?.market??0),c=(Number.isFinite(u)?u:0)*n;if(o.type==="cyberware"){a+=c;const d=Number(l?.humanityLoss?.static??0);Number.isFinite(d)&&d>0&&(t+=d*n)}else s+=c}return{cyberwareEb:a,cyberwareHl:t,otherEb:s,totalEb:a+s}}function le(e){return JSON.parse(JSON.stringify(e))}function ke(e){return{_id:e._id??v(),name:e.name,type:"skill",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Skill.svg",system:{description:{value:e.description?.value??""},favorite:e.favorite??!1,ignoredByBrowser:e.ignoredByBrowser??!1,sources:e.sources??[],level:e.level??0,stat:e.stat??"int",category:e.category??"awarenessSkills",difficulty:e.difficulty??"typical",skillType:e.skillType??"generic",core:e.core??!1,basic:e.basic??!1},effects:[],flags:{}}}function A(e={}){return{_id:v(),name:e.name??"New Weapon",type:"weapon",img:e.img??"systems/cyberpunk-red-core/icons/compendium/weapons/HeavyPistol.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],weaponType:e.weaponType??"heavyPistol",weaponSkill:e.weaponSkill??"Handgun",fireModes:e.fireModes??{autoFire:0,suppressiveFire:!1},damage:e.damage??"3d6",damageCrit:e.damageCrit??{threshold:0,count:2,bonus:5},rof:e.rof??2,dvTable:e.dvTable??"DV Pistol",isRanged:e.isRanged??!0,unarmedAutomaticCalculation:e.unarmedAutomaticCalculation??!1,attackmod:e.attackmod??0,critFailEffect:e.critFailEffect??"jammed",canIgnoreArmor:e.canIgnoreArmor??!1,ignoreArmorPercent:e.ignoreArmorPercent??0,ignoreBelowSP:e.ignoreBelowSP??0,handsReq:e.handsReq??1,equipped:e.equipped??"equipped",quality:e.quality??"standard",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!0,isConcealed:!1},brand:e.brand??"",usesType:"magazine",magazine:e.magazine??{value:8,max:8},ammoVariety:e.ammoVariety??["heavyPistol"],installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade","ammo"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function P(e={}){return{_id:v(),name:e.name??"New Armor",type:"armor",img:e.img??"systems/cyberpunk-red-core/icons/compendium/armor/light_armor_jack.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],isBodyLocation:e.isBodyLocation??!0,isHeadLocation:e.isHeadLocation??!1,isShield:e.isShield??!1,bodyLocation:e.bodyLocation??{sp:11,ablation:0},headLocation:e.headLocation??{sp:0,ablation:0},shieldHitPoints:e.shieldHitPoints??{value:10,max:10},penalty:e.penalty??0,equipped:e.equipped??"equipped",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function S(e={}){return{_id:v(),name:e.name??"New Cyberware",type:"cyberware",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberware.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"cyberwareInternal",isWeapon:e.isWeapon??!1,isFoundational:e.isFoundational??!1,core:e.core??!1,humanityLoss:e.humanityLoss??{static:7,roll:"2d6"},installLocation:e.installLocation??"clinic",size:e.size??1,price:{market:e.price?.market??500},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!0,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["cyberware","itemUpgrade"],list:[],slots:e.isFoundational?4:0,usedSlots:0},revealed:!0,usage:"installed"},effects:[],flags:{}}}function re(e={}){return{_id:v(),name:e.name??"New Upgrade",type:"itemUpgrade",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Upgrade.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"weapon",handsReq:e.handsReq??0,size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??100},concealable:{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:0,usedSlots:0},modifiers:e.modifiers??{},revealed:!0,usage:"installed"},effects:[],flags:{}}}function D(e={}){return{_id:v(),name:e.name??"Heavy Pistol (Basic)",type:"ammo",img:e.img??"systems/cyberpunk-red-core/icons/compendium/ammo/pistolheavy_basic.png",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"basic",variety:e.variety??"heavyPistol",ablationValue:e.ablationValue??1,amount:e.amount??10,size:0,installLocation:"notApplicable",price:{market:e.price?.market??10},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",overrides:e.overrides??{autofire:{minimum:3,mode:"none",value:-1},damage:{minimum:"1d6",mode:"none",value:"3d6"},crit:{override:!1,threshold:0,count:2,bonus:5}}},effects:[],flags:{}}}function X(e={}){return{_id:v(),name:e.name??"New Gear",type:"gear",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Gear.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"toggled"},effects:[],flags:{}}}function ce(e={}){return{_id:v(),name:e.name??"New Drug",type:"drug",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Drug.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],consumed:e.consumed??"None",amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",revealed:!0,usage:"snorted"},effects:[],flags:{}}}function We(e={}){return{_id:v(),name:e.name??"New Cyberdeck",type:"cyberdeck",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberdeck.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],equipped:e.equipped??"equipped",quality:e.quality??"standard",size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??500},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:!0,providesHardening:!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade","program"],list:[],slots:7,usedSlots:0}},effects:[],flags:{}}}function de(e={}){return{_id:v(),name:e.name??"New Program",type:"program",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Program.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],class:e.class??"defender",blackIceType:e.blackIceType??"antipersonnel",prototypeActor:e.prototypeActor??"",interface:e.interface??0,isRezzed:!1,damage:e.damage??{standard:"1d6",blackIce:""},per:e.per??0,spd:e.spd??0,atk:e.atk??0,def:e.def??0,rez:e.rez??{value:7,max:7,transactions:[]},size:e.size??1,installLocation:"notApplicable",price:{market:e.price?.market??100},revealed:!0,usage:"rezzed"},effects:[],flags:{}}}function kt(e={}){return{_id:v(),name:e.name??"Solo",type:"role",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Role.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],rank:e.rank??4,mainRoleAbility:e.mainRoleAbility??"combatAwareness",hasRoll:e.hasRoll??!1,addRoleAbilityRank:e.addRoleAbilityRank??!1,stat:e.stat??"--",skill:e.skill??"--",bonuses:e.bonuses??[],universalBonuses:e.universalBonuses??[],bonusRatio:e.bonusRatio??1,abilities:e.abilities??[],isSituational:e.isSituational??!1,onByDefault:e.onByDefault??!1},effects:[],flags:{}}}function St(e,a){switch(e){case"weapon":return A({name:a});case"armor":return P({name:a});case"cyberware":return S({name:a});case"itemUpgrade":return re({name:a});case"ammo":return D({name:a});case"gear":return X({name:a});case"drug":return ce({name:a});case"cyberdeck":return We({name:a});case"program":return de({name:a});case"role":return kt({name:a});case"skill":return ke({name:a??"New Skill"});default:return{_id:v(),name:a??`New ${e}`,type:e,img:"icons/svg/item-bag.svg",system:{description:{value:""},favorite:!1,ignoredByBrowser:!1,sources:[]},effects:[],flags:{}}}}function je(e={}){const a=e.actorType??"mook",t=e.stats??{},s=t.emp??6,o=t.luck??6,l=e.systemMeta?.coreSkills?.length?e.systemMeta.coreSkills.map(m=>{const p=le(m);return p._id=v(),p}):ot.map(m=>ke({name:m.name,stat:m.stat,category:m.category,difficulty:m.difficulty,basic:m.basic,core:!0,level:0})),n=e.systemMeta?.coreCyberware?.length?e.systemMeta.coreCyberware.map(m=>{const p=le(m);return p._id=v(),p.system.core=!0,p.system.isFoundational=!0,p.system.installedItems={allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:7,usedSlots:0},p}):nt.map(m=>S({name:m.name,type:m.cyberwareType,isFoundational:!0,core:!0,humanityLoss:{static:0,roll:"0"},installLocation:"notApplicable",size:0,price:{market:0},installedItems:{allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:m.slots,usedSlots:0}})),u=n.map(m=>m._id),c={stats:{int:{value:t.int??6},ref:{value:t.ref??6},dex:{value:t.dex??6},tech:{value:t.tech??6},cool:{value:t.cool??6},will:{value:t.will??6},luck:{value:o,max:o},move:{value:t.move??6},body:{value:t.body??6},emp:{value:s,max:s}},externalData:{currentArmorBody:{id:"",value:0,max:0},currentArmorHead:{id:"",value:0,max:0},currentArmorShield:{id:"",value:0,max:0},currentWeapon:{id:"",value:0,max:0}},derivedStats:{deathSave:{basePenalty:0,penalty:0,value:t.body??6},hp:{value:40,max:40,transactions:[]},humanity:{value:s*10,max:s*10,transactions:[]},run:{value:(t.move??6)*4},seriouslyWounded:20,walk:{value:(t.move??6)*2}},information:{alias:"",description:"",history:"",notes:""},reputation:{value:0,transactions:[]},roleInfo:{activeNetRole:"",activeRole:""},installedItems:{allowed:!0,allowedTypes:["cyberware"],list:u}},d=a==="character"?{...c,wealth:{value:0,transactions:[]},improvementPoints:{value:0,transactions:[]},lifepath:{},lifestyle:{fashion:{desription:""},housing:{cost:1e3,description:"Cargo Container"},lifeStyle:{cost:100,description:"Kibble"},traumaTeam:{cost:0,description:""}}}:c,r={name:e.name??(a==="mook"?"New Mook":"New NPC"),type:a,img:"systems/cyberpunk-red-core/icons/compendium/default/Default_Mook.svg",folder:e.folderId??null,system:d,items:[...l,...n],effects:[],prototypeToken:{name:e.name??(a==="mook"?"New Mook":"New NPC"),disposition:a==="mook"?-1:0,actorLink:a==="character",sight:{enabled:!0},bar1:{attribute:"derivedStats.hp"},bar2:{attribute:null}},flags:{}};return M(r,{resetHpToMax:!0,resetHumanityToMax:!0}),r}function ee(e){const a=He(),t=new Date().toISOString(),s=le(e.document);return s.flags={...s.flags??{},[O]:{forgeId:a,revision:1,schemaVersion:ge,cprVersion:fe,sourceUuid:e.sourceUuid??null,syncedAt:null}},{forgeId:a,docKind:e.docKind,docType:s.type,name:s.name,targetFolderId:e.targetFolderId??s.folder??null,targetFolderPath:e.targetFolderPath??null,foundryId:null,revision:1,syncStatus:"local",lastError:null,tags:e.tags??[],updatedAt:t,syncedAt:null,document:s}}function ae(e){return JSON.parse(JSON.stringify(e))}function Ue(e){const a=ae(e),t=new Map,s=new Set;for(const u of a.items??[]){const c=u._id;let d=c;if(!te(d)||s.has(d))do d=v();while(s.has(d));s.add(d),c&&t.set(c,d),u._id=d}const o=u=>t.get(u)??u,l=new Set(a.items.map(u=>u._id));a.system?.installedItems?.list&&(a.system.installedItems.list=Array.from(new Set(a.system.installedItems.list.map(o).filter(u=>l.has(u)))));for(const u of a.items??[]){const c=u.system?.installedItems;c&&Array.isArray(c.list)&&(c.list=Array.from(new Set(c.list.map(o).filter(d=>l.has(d)))))}const n=a.system?.externalData;if(n)for(const u of["currentArmorBody","currentArmorHead","currentArmorShield","currentWeapon"]){const c=n[u]?.id;if(c){const d=o(c);n[u].id=l.has(d)?d:""}}if(a.system?.roleInfo?.activeNetRole){const u=o(a.system.roleInfo.activeNetRole);a.system.roleInfo.activeNetRole=l.has(u)?u:""}return a}function Se(e){const a=e.system;if(!a)return;if("source"in a){const s=a.source;s&&(s.book||s.page)&&(!Array.isArray(a.sources)||a.sources.length===0)&&(a.sources=[{book:s.book??"",page:Number(s.page??0)}]),delete a.source}const t=a.magazine;t&&"ammoData"in t&&delete t.ammoData}function ue(e){if(e.docKind!=="Actor")throw new Error(`Expected Actor draft, received ${e.docKind}`);const a=e.document,t=Ue(a);for(const s of t.items)Se(s);if(t.type==="mook"||t.type==="character"){M(t);const s=t.prototypeToken??{},o=String(s.name??"").trim()||t.name;if(t.prototypeToken={name:o,disposition:s.disposition??(t.type==="mook"?-1:0),actorLink:s.actorLink??t.type==="character",sight:s.sight??{enabled:!0},bar1:s.bar1??{attribute:"derivedStats.hp"},bar2:s.bar2??{attribute:null},...s.texture?.src?{texture:{src:s.texture.src}}:{}},e.classification?.echoToNotes){const l=e.classification,n=`<p>[RED Forge] Faction: ${l.faction||"—"} | Role: ${l.role||"—"} | Rank: ${l.rank||"Mook"} | Tags: ${l.tags?.length?l.tags.join(", "):"none"}</p>`,c=String(t.system?.information?.notes??"").replace(/^<p>\[RED Forge\][^<]*<\/p>\s*/i,"");t.system.information.notes=c?`${n}
${c}`:n}}return t.folder=e.targetFolderId??t.folder??null,t.flags={...t.flags??{},[O]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:ge,cprVersion:fe,syncedAt:new Date().toISOString(),...e.classification?{classification:e.classification}:{},...e.skillMode?{skillMode:e.skillMode}:{},...e.combatNumbers?{combatNumbers:e.combatNumbers}:{}}},t}function me(e){if(e.docKind!=="Item")throw new Error(`Expected Item draft, received ${e.docKind}`);const a=ae(e.document);return te(a._id)||(a._id=v()),Se(a),a.folder=e.targetFolderId??a.folder??null,a.flags={...a.flags??{},[O]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:ge,cprVersion:fe,syncedAt:new Date().toISOString()}},a}function wt(e,a){const t=[];(!a.name||!String(a.name).trim())&&t.push({level:"error",path:"name",message:"Document name is required."});{const s=a;if(Ye.includes(s.type)||t.push({level:"error",path:"type",message:`Unsupported CPR Actor type "${s.type}".`}),s.type==="mook"||s.type==="character"){const o=new Set;for(const n of s.items??[])te(n._id)?o.has(n._id)?t.push({level:"error",path:`items.${n.name}._id`,message:`Duplicate embedded item ID "${n._id}".`}):o.add(n._id):t.push({level:"error",path:`items.${n.name}._id`,message:`Embedded item "${n.name}" has invalid 16-char Foundry ID "${n._id}".`});(s.items??[]).filter(n=>n.type==="skill").length===0&&t.push({level:"warning",path:"items",message:"Actor has no skills; CPR sheets expect core skills to be present."});for(const n of s.system?.installedItems?.list??[])o.has(n)||t.push({level:"error",path:"system.installedItems.list",message:`Actor references missing installed item ID "${n}".`});for(const n of s.items??[]){const u=n.system?.installedItems;if(u?.list)for(const c of u.list)o.has(c)||t.push({level:"error",path:`items.${n.name}.system.installedItems.list`,message:`"${n.name}" references missing child item ID "${c}".`})}}}return t}function pe(e,a={}){const t=a.mode??"copy",s=e.type==="character"?"character":"mook",o=je({name:e.name??"Imported Actor",actorType:s}),l=ae(e);if(o.name=l.name||o.name,o.img=l.img||o.img,o.folder=t==="edit"?l.folder??null:null,t==="edit"&&l._id&&(o._id=l._id),l.system){if(l.system.stats)for(const d of Object.keys(o.system.stats))l.system.stats[d]&&(o.system.stats[d]={...o.system.stats[d],...l.system.stats[d]});l.system.information&&(o.system.information={...o.system.information,...l.system.information}),l.system.derivedStats&&(o.system.derivedStats={...o.system.derivedStats,...l.system.derivedStats}),l.system.externalData&&(o.system.externalData={...o.system.externalData,...l.system.externalData}),l.system.installedItems&&(o.system.installedItems={...o.system.installedItems,...l.system.installedItems}),l.system.roleInfo&&(o.system.roleInfo={...o.system.roleInfo,...l.system.roleInfo})}Array.isArray(l.items)&&l.items.length>0&&(o.items=l.items),l.prototypeToken&&(o.prototypeToken={...o.prototypeToken,...l.prototypeToken});const n=Ue(o);M(n);const u=l.flags?.[O],c=ee({docKind:"Actor",document:n,targetFolderId:t==="edit"?l.folder??null:null,sourceUuid:a.sourceUuid??u?.sourceUuid??null,tags:u?.classification?.tags??[]});if(t==="edit"){if(c.foundryId=l._id??null,u?.forgeId){c.forgeId=u.forgeId;const d=c.document.flags[O];d&&(d.forgeId=u.forgeId)}c.syncStatus=l._id?"synced":"local"}else c.forgeId=He();return c.classification=u?.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!1},c.skillMode=u?.skillMode??"manual",c.combatNumbers=u?.combatNumbers??ht(n),c}function Ne(e,a={}){const t=a.mode??"copy",s=ae(e);te(s._id)||(s._id=v()),Se(s);const o=s.flags?.[O],l=ee({docKind:"Item",document:s,targetFolderId:t==="edit"?s.folder??null:null,sourceUuid:a.sourceUuid??o?.sourceUuid??null});return t==="edit"&&(l.foundryId=e._id??null,o?.forgeId&&(l.forgeId=o.forgeId),l.syncStatus=e._id?"synced":"local"),l}const Te=["Chromejaw","Vex","Razorback","Kestrel","NeonJack","ZeroCool","Sledge","Mantis","Brick","Ash","Wiretap","Glitch"],At=["Maelstrom","Tyger Claws","Arasaka","Militech","NCPD","Scavengers","6th Street","Valentinos"];function y(e,a,t,s={}){const o=a;return o.flags={...o.flags??{},_catalogId:e},{catalogId:e,item:o,packLabel:"CPR Core (Offline)",subtype:t,...s}}const It=[y("wpn-hpistol",A({name:"Heavy Pistol",weaponType:"heavyPistol",weaponSkill:"Handgun",damage:"3d6",rof:2,isRanged:!0,price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy Pistol"),y("wpn-vhpistol",A({name:"Very Heavy Pistol",weaponType:"vHeavyPistol",weaponSkill:"Handgun",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["vHeavyPistol"]}),"Very Heavy Pistol"),y("wpn-smg",A({name:"Submachinegun",weaponType:"smg",weaponSkill:"Handgun",damage:"2d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["medPistol"]}),"SMG"),y("wpn-hsmg",A({name:"Heavy SMG",weaponType:"heavySmg",weaponSkill:"Handgun",damage:"3d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy SMG"),y("wpn-ar",A({name:"Assault Rifle",weaponType:"assaultRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,fireModes:{autoFire:4,suppressiveFire:!0},price:{market:500},ammoVariety:["rifle"]}),"Assault Rifle"),y("wpn-shotgun",A({name:"Shotgun",weaponType:"shotgun",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["shotgunShell"]}),"Shotgun"),y("wpn-sniper",A({name:"Sniper Rifle",weaponType:"sniperRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rifle"]}),"Sniper Rifle"),y("wpn-bow",A({name:"Compound Bow",weaponType:"bow",weaponSkill:"Archery",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["arrow"]}),"Bow"),y("wpn-rocket",A({name:"Rocket Launcher",weaponType:"rocketLauncher",weaponSkill:"Heavy Weapons",damage:"8d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rocket"]}),"Heavy Weapons"),y("wpn-machete",A({name:"Heavy Melee (Machete)",weaponType:"heavyMelee",weaponSkill:"Melee Weapon",damage:"3d6",rof:2,isRanged:!1,price:{market:100},ammoVariety:[]}),"Heavy Melee"),y("wpn-kendachi",A({name:"Kendachi Mono-Three",weaponType:"vHeavyMelee",weaponSkill:"Melee Weapon",damage:"4d6",rof:2,isRanged:!1,price:{market:5e3},ammoVariety:[]}),"Exotic Melee"),y("arm-kevlar",P({name:"Kevlar (Body)",isBodyLocation:!0,bodyLocation:{sp:7,ablation:0},penalty:0,price:{market:50}}),"Body SP 7"),y("arm-laj-body",P({name:"Light Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Body SP 11"),y("arm-laj-head",P({name:"Light Armorjack (Head)",isBodyLocation:!1,isHeadLocation:!0,headLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Head SP 11"),y("arm-maj-body",P({name:"Medium Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:12,ablation:0},penalty:2,price:{market:100}}),"Body SP 12"),y("arm-flak",P({name:"Flak (Body)",isBodyLocation:!0,bodyLocation:{sp:15,ablation:0},penalty:4,price:{market:500}}),"Body SP 15"),y("arm-shield",P({name:"Bulletproof Shield",isBodyLocation:!1,isShield:!0,shieldHitPoints:{value:10,max:10},penalty:0,price:{market:100}}),"Shield HP 10"),y("cw-neurallink",S({name:"Neural Link",type:"neuralWare",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Neuralware",{foundationKey:"neural"}),y("cw-sandevistan",S({name:"Sandevistan",type:"neuralWare",isFoundational:!1,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),y("cw-kerenzikov",S({name:"Kerenzikov",type:"neuralWare",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),y("cw-cybereye",S({name:"Cybereye",type:"cyberEye",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:100}}),"Foundational Cybereye",{foundationKey:"eye"}),y("cw-lowlight",S({name:"Low Light / Infrared / UV",type:"cyberEye",isFoundational:!1,humanityLoss:{static:3,roll:"1d6"},price:{market:500}}),"Cybereye Option",{requiresFoundation:"eye"}),y("cw-cyberarm",S({name:"Cyberarm",type:"cyberArm",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Cyberarm",{foundationKey:"arm"}),y("cw-wolvers",S({name:"Wolvers",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),y("cw-popupsmg",S({name:"Popup SMG",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),y("cw-subdermal",S({name:"Subdermal Armor",type:"cyberwareExternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"External Cyberware"),y("cw-gmbl",S({name:"Grafted Muscle & Bone Lace",type:"cyberwareInternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Internal Cyberware"),y("cw-linear",S({name:"Linear Frame Sigma",type:"borgware",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Borgware"),y("upg-smartgun",re({name:"Smartgun Link",type:"weapon",price:{market:500}}),"Weapon Upgrade"),y("upg-extmag",re({name:"Extended Magazine",type:"weapon",price:{market:100}}),"Weapon Upgrade"),y("gear-agent",X({name:"Agent (Smartphone)",price:{market:100}}),"Electronics"),y("gear-grapple",X({name:"Grapple Gun",price:{market:100}}),"Utility"),y("gear-flashbang",X({name:"Flashbang Grenade",price:{market:100}}),"Grenade"),y("ammo-hp-basic",D({name:"Heavy Pistol (Basic)",variety:"heavyPistol",type:"basic",amount:10,price:{market:10}}),"Heavy Pistol"),y("ammo-hp-ap",D({name:"Heavy Pistol (Armor-Piercing)",variety:"heavyPistol",type:"armorPiercing",amount:10,price:{market:100}}),"Heavy Pistol"),y("ammo-vhp-basic",D({name:"Very Heavy Pistol (Basic)",variety:"vHeavyPistol",type:"basic",amount:10,price:{market:10}}),"Very Heavy Pistol"),y("ammo-mp-basic",D({name:"Medium Pistol (Basic)",variety:"medPistol",type:"basic",amount:10,price:{market:10}}),"Medium Pistol"),y("ammo-rifle-basic",D({name:"Rifle (Basic)",variety:"rifle",type:"basic",amount:10,price:{market:10}}),"Rifle"),y("ammo-shot-basic",D({name:"Shotgun Shell (Basic)",variety:"shotgunShell",type:"basic",amount:10,price:{market:10}}),"Shotgun Shell"),y("ammo-arrow-basic",D({name:"Arrow (Basic)",variety:"arrow",type:"basic",amount:10,price:{market:10}}),"Arrow"),y("ammo-rocket-basic",D({name:"Rocket (Armor-Piercing)",variety:"rocket",type:"armorPiercing",amount:2,price:{market:100}}),"Rocket"),y("net-deck-std",We({name:"Standard Cyberdeck",quality:"standard",price:{market:500}}),"Cyberdeck"),y("net-sword",de({name:"Sword",class:"antiprogramattacker",damage:{standard:"3d6",blackIce:""},price:{market:50}}),"Attacker Program"),y("net-armor",de({name:"Armor",class:"defender",def:4,price:{market:50}}),"Defender Program"),y("drug-synthcoke",ce({name:"Synthcoke",price:{market:20}}),"Street Drug"),y("drug-speedheal",ce({name:"Speedheal",price:{market:500}}),"Pharmaceutical")],se=[{id:"arch-booster",name:"Boosterganger",subtitle:"CN 10 • Kevlar • Heavy Pistol",isCustom:!1,stats:{int:4,ref:6,dex:6,tech:4,cool:5,will:5,luck:4,move:6,body:6,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},classification:{faction:"Maelstrom",role:"Ganger",rank:"Mook",tags:["street"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar"]},{id:"arch-corpsec",name:"Corp Sec Guard",subtitle:"CN 12 • LAJ • Assault Rifle",isCustom:!1,stats:{int:5,ref:7,dex:6,tech:5,cool:6,will:6,luck:5,move:6,body:6,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:12,evasion:12,autofire:10,socialAwareness:10,general:10},classification:{faction:"Arasaka",role:"Corp Sec",rank:"Mook",tags:["corporate","tactical"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","arm-laj-body","arm-laj-head"]},{id:"arch-maelstrom",name:"Maelstrom Heavy",subtitle:"CN 13 • Cyberware • Shotgun",isCustom:!1,stats:{int:4,ref:7,dex:7,tech:5,cool:5,will:7,luck:4,move:6,body:8,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:13,evasion:12,autofire:10,socialAwareness:9,general:9},classification:{faction:"Maelstrom",role:"Solo",rank:"Lieutenant",tags:["cyberpsycho","heavy"],echoToNotes:!0},loadoutCatalogIds:["wpn-shotgun","arm-laj-body","cw-neurallink","cw-sandevistan","cw-subdermal"]},{id:"arch-netrunner",name:"Street Netrunner",subtitle:"CN 10 • Cyberdeck + Programs",isCustom:!1,stats:{int:8,ref:6,dex:6,tech:7,cool:6,will:6,luck:6,move:6,body:4,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:11,autofire:8,socialAwareness:12,general:12},classification:{faction:"Tyger Claws",role:"Netrunner",rank:"Mook",tags:["netrunner"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar","net-deck-std","net-sword","net-armor"]},{id:"arch-hardened",name:"Hardened Solo",subtitle:"CN 15 • REF 8 / EVA 14",isCustom:!1,stats:{int:6,ref:8,dex:8,tech:5,cool:7,will:8,luck:6,move:8,body:8,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:15,evasion:14,autofire:14,socialAwareness:12,general:11},classification:{faction:"Militech",role:"Solo",rank:"Mini-Boss",tags:["hardened","elite"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","wpn-vhpistol","arm-laj-body","arm-laj-head","cw-neurallink","cw-kerenzikov"]}],$t="red-forge-db",xt=1,_="kv";function Ve(){return new Promise((e,a)=>{const t=indexedDB.open($t,xt);t.onupgradeneeded=()=>{const s=t.result;s.objectStoreNames.contains(_)||s.createObjectStore(_)},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error)})}async function Nt(e){try{const a=await Ve();return await new Promise((t,s)=>{const l=a.transaction(_,"readonly").objectStore(_).get(e);l.onsuccess=()=>t(l.result??null),l.onerror=()=>s(l.error)})}catch{return null}}async function Tt(e,a){try{const t=await Ve();await new Promise((s,o)=>{const l=t.transaction(_,"readwrite");l.objectStore(_).put(a,e),l.oncomplete=()=>s(),l.onerror=()=>o(l.error)})}catch{}}async function Ct(){return await Nt("catalog")??{systemMeta:null,packs:[],docsByPack:{}}}async function Dt(e){await Tt("catalog",e)}async function Mt(e){const a=await fetch(`${e}/api/status`);if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function Lt(e,a=!1){const t=await fetch(`${e}/api/sync/pull`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({forceFull:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Pull failed (${t.status})`);const n=(await(await fetch(`${e}/api/catalog/manifest`)).json()).manifest??{},u=n.packs??[],c={};for(const d of u){const r=await fetch(`${e}/api/catalog/pack/${encodeURIComponent(d.packId)}`);if(!r.ok)continue;const m=await r.json();c[d.packId]=Array.isArray(m.docs)?m.docs:[]}return{systemMeta:n.systemMeta??null,packs:u,docsByPack:c}}async function Pt(e,a){const t=await fetch(`${e}/api/sync/push`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({docs:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Push failed (${t.status})`);return s}async function qt(e){const a=await fetch(`${e}/api/outbox/flush`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),t=await a.json();if(!a.ok)throw new Error(t.error||`Flush failed (${a.status})`);return t}async function Ft(e){let a;if(e.name.endsWith(".gz")&&typeof DecompressionStream=="function"){const n=e.stream().pipeThrough(new DecompressionStream("gzip"));a=await new Response(n).text()}else a=await e.text();const t=JSON.parse(a),s=t.manifest??{},o=s.packs??[],l={};for(const[n,u]of Object.entries(t.packs??{})){const c=u;l[n]=Array.isArray(c?.docs)?c.docs:[]}return{systemMeta:s.systemMeta??null,packs:o,docsByPack:l}}function oe(e,a){const t=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),o=document.createElement("a");o.href=s,o.download=e,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3)}const Ce="red_forge_app_v2_state";class Bt{section="builds";mookTab="identity";actorDrafts=[];itemDrafts=[];activeActorId="";activeItemId="";customArchetypes=[];serverUrl=typeof window<"u"?window.location.origin:"http://localhost:3456";systemMeta=null;catalogPacks=[];docsByPack={};serverStatus=null;skillSearch="";trainedOnly=!1;openCategories={fightingSkills:!0,rangedweaponSkills:!0,awarenessSkills:!0};catalogFilter={tab:"all",search:"",sort:"name-asc",pack:"all"};lastAddedWeaponBanner=null;listeners=new Set;constructor(){this.loadPersisted()}subscribe(a){return this.listeners.add(a),()=>this.listeners.delete(a)}notify(){this.savePersisted();for(const a of this.listeners)a()}async initAsync(){const a=await Ct();this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack,this.refreshServerStatus().catch(()=>{}),this.notify()}async refreshServerStatus(){try{this.serverStatus=await Mt(this.serverUrl)}catch{this.serverStatus=null}this.notify()}async setCatalogData(a){this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack,await Dt(a),this.notify()}loadPersisted(){try{const a=localStorage.getItem(Ce);if(a){const t=JSON.parse(a);Array.isArray(t.actorDrafts)&&t.actorDrafts.length>0&&(this.actorDrafts=t.actorDrafts,this.activeActorId=t.activeActorId||t.actorDrafts[0].forgeId),Array.isArray(t.itemDrafts)&&(this.itemDrafts=t.itemDrafts,this.activeItemId=t.activeItemId||t.itemDrafts[0]?.forgeId||""),Array.isArray(t.customArchetypes)&&(this.customArchetypes=t.customArchetypes),t.serverUrl&&(this.serverUrl=t.serverUrl)}}catch{}if(this.actorDrafts.length===0){const a=this.createDraftFromArchetype(se[0],"Maelstrom Ganger #1");this.actorDrafts=[a],this.activeActorId=a.forgeId}}savePersisted(){try{const a={actorDrafts:this.actorDrafts,itemDrafts:this.itemDrafts,activeActorId:this.activeActorId,activeItemId:this.activeItemId,customArchetypes:this.customArchetypes,serverUrl:this.serverUrl};localStorage.setItem(Ce,JSON.stringify(a))}catch{}}getActiveActorDraft(){return this.actorDrafts.find(a=>a.forgeId===this.activeActorId)??this.actorDrafts[0]}getActiveItemDraft(){return this.itemDrafts.find(a=>a.forgeId===this.activeItemId)??this.itemDrafts[0]??null}createDraftFromArchetype(a,t){const s=je({name:t||a.name,actorType:"mook",systemMeta:this.systemMeta,stats:a.stats}),o=ee({docKind:"Actor",document:s,tags:a.classification.tags});if(o.classification=JSON.parse(JSON.stringify(a.classification)),o.skillMode=a.skillMode,o.combatNumbers=JSON.parse(JSON.stringify(a.combatNumbers)),a.skillMode==="combatNumbers")H(s,a.combatNumbers);else if(a.manualSkillLevels)for(const n of s.items)n.type==="skill"&&a.manualSkillLevels[n.name]!==void 0&&(n.system.level=a.manualSkillLevels[n.name]);const l=this.getMergedItemCatalog();for(const n of a.loadoutCatalogIds){const u=l.find(c=>c.catalogId===n);u&&this.addItemDocToActor(s,u.document)}return M(s,{resetHpToMax:!0,resetHumanityToMax:!0}),o}addItemDocToActor(a,t){const s=JSON.parse(JSON.stringify(t));if(s._id=v(),(s.type==="weapon"||s.type==="armor")&&(s.system.equipped="equipped"),a.items.push(s),s.type==="cyberware"){const o=s.system;if(o.isFoundational)$e(a,{kind:"actor"},s._id);else{const l=a.items.find(n=>n.type==="cyberware"&&n.system.isFoundational&&n.system.type===o.type);l&&$e(a,{kind:"item",item:l},s._id)}}M(a)}getMergedItemCatalog(){const a=[];for(const s of this.itemDrafts){const o=s.document,l=o.system;a.push({catalogId:s.forgeId,name:o.name,type:o.type,subtype:`Forged ${o.type}`,price:Number(l?.price?.market??0),packLabel:"My Forged Items",isMyForged:!0,document:o})}let t=!1;for(const s of this.catalogPacks){if(s.docType!=="Item"||s.isInternal)continue;const o=this.docsByPack[s.packId]??[];for(const l of o){if(!l||!l.type||l.type==="skill"||l.type==="criticalInjury")continue;t=!0;const n=l.system;a.push({catalogId:`${s.packId}:${l._id}`,name:l.name,type:l.type,subtype:String(n?.weaponType||n?.type||l.type),price:Number(n?.price?.market??0),packLabel:s.label,isMyForged:!1,document:l})}}if(!t)for(const s of It){const o=s.item.system;a.push({catalogId:s.catalogId,name:s.item.name,type:s.item.type,subtype:s.subtype,price:Number(o?.price?.market??0),packLabel:s.packLabel,isMyForged:!1,foundationKey:s.foundationKey,requiresFoundation:s.requiresFoundation,document:s.item})}return a}getSyncedActors(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Actor")continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}getSyncedItems(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Item"||t.isInternal)continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}createNewItemDraft(a,t){const s=St(a,t),o=ee({docKind:"Item",document:s});return this.itemDrafts.push(o),this.activeItemId=o.forgeId,this.notify(),o}async pushDraftsToFoundry(a){const t=a.map(o=>({forgeId:o.forgeId,docKind:o.docKind,foundryId:o.foundryId,targetFolderId:o.targetFolderId,targetFolderPath:o.targetFolderPath,revision:o.revision,pendingAssets:o.pendingAssets,document:o.docKind==="Actor"?ue(o):me(o)})),s=await Pt(this.serverUrl,t);if(s.mode==="live"&&s.result?.results)for(const o of s.result.results){if(!o.ok||!o.forgeId)continue;const l=this.actorDrafts.find(n=>n.forgeId===o.forgeId)??this.itemDrafts.find(n=>n.forgeId===o.forgeId);l&&(l.foundryId=o.foundryId??l.foundryId,l.syncStatus="synced",l.syncedAt=new Date().toISOString())}else for(const o of a)o.syncStatus="queued";return await this.refreshServerStatus(),{mode:s.mode,message:s.message}}exportSelectedDraftsAsPack(a){const t=new Date,s=t.toISOString(),o=`red-forge-pack_${we(t).file}.json`,l=a.map(c=>({forgeId:c.forgeId,docKind:c.docKind,foundryId:c.foundryId,targetFolderId:c.targetFolderId,targetFolderPath:c.targetFolderPath,revision:c.revision,pendingAssets:c.pendingAssets,document:c.docKind==="Actor"?ue(c):me(c)})),n=a.filter(c=>c.docKind==="Actor").length,u=a.filter(c=>c.docKind==="Item").length;oe(o,{format:"red-forge-export-pack",version:1,exportedAt:s,exportedAtLocal:t.toLocaleString(),counts:{actors:n,items:u,total:a.length},docs:l});for(const c of a)c.exportedAt=s,c.exportedHash=ze(c);return this.notify(),{filename:o,exportedAt:s,count:a.length}}}function we(e){const a=o=>String(o).padStart(2,"0"),t=`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}_${a(e.getHours())}-${a(e.getMinutes())}`,s=e.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return{file:t,display:s}}function ze(e){const a=JSON.stringify({name:e.name,doc:e.document,classification:e.classification,skillMode:e.skillMode,combatNumbers:e.combatNumbers,pendingAssets:e.pendingAssets});let t=2166136261;for(let s=0;s<a.length;s++)t^=a.charCodeAt(s),t=Math.imul(t,16777619);return(t>>>0).toString(16)}function z(e){if(!e.exportedAt)return{status:"never",exportedAt:null,label:"Not Exported"};const a=new Date(e.exportedAt),t=Number.isNaN(a.getTime())?e.exportedAt:we(a).display;return e.exportedHash&&ze(e)===e.exportedHash?{status:"exported",exportedAt:e.exportedAt,label:`Exported · ${t}`}:{status:"modified",exportedAt:e.exportedAt,label:`Edited · Last ${t}`}}const i=new Bt;let L=null,ne;function g(e){L||(L=document.createElement("div"),L.className="toast",document.body.appendChild(L)),L.textContent=e,L.classList.add("show"),ne&&window.clearTimeout(ne),ne=window.setTimeout(()=>L?.classList.remove("show"),2400)}let C=null,R=null;function Et(){C||(C=document.createElement("div"),C.className="modal-backdrop",C.addEventListener("click",e=>{e.target===C&&I()}),R=document.createElement("div"),R.className="modal-sheet",C.appendChild(R),document.body.appendChild(C))}function N(e,a){if(Et(),!R||!C)return;R.innerHTML="";const t=document.createElement("div");t.className="modal-head";const s=document.createElement("h3");s.textContent=e;const o=document.createElement("button");o.className="xs ghost",o.textContent="✕",o.onclick=I,t.append(s,o);const l=document.createElement("div");l.className="modal-body",a(l),R.append(t,l),C.classList.add("open")}function I(){C?.classList.remove("open")}function U(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ht(e){const a=z(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${U(a.label)}</span>`}function Ae(){const e=[...i.actorDrafts,...i.itemDrafts];if(e.length===0){g("Nothing to export yet");return}const a=new Set(e.filter(t=>z(t).status!=="exported").map(t=>t.forgeId));N("Export Pack for Foundry",t=>{const s=()=>{const o=i.actorDrafts.filter(d=>a.has(d.forgeId)),l=i.itemDrafts.filter(d=>a.has(d.forgeId)),n=o.length+l.length,u=`red-forge-pack_${we(new Date).file}.json`,c=(d,r)=>`
        <label class="item-row" style="cursor:pointer">
          <div class="row" style="flex:1;min-width:0">
            <input type="checkbox" data-exp-id="${U(d.forgeId)}" ${a.has(d.forgeId)?"checked":""} style="width:18px;height:18px;min-height:18px;flex-shrink:0" />
            <div class="item-info">
              <div class="item-name">${U(d.name)}</div>
              <div class="item-sub">${U(r)}</div>
            </div>
          </div>
          ${Ht(d)}
        </label>
      `;t.innerHTML=`
        <div class="row-wrap" style="justify-content:space-between">
          <div class="row">
            <button class="xs cyan" id="expSelPending">Unexported / Edited</button>
            <button class="xs" id="expSelAll">Select All</button>
            <button class="xs" id="expSelNone">Clear</button>
          </div>
        </div>

        ${i.actorDrafts.length?`<div style="display:flex;flex-direction:column;gap:6px">
                <span class="field-label" style="margin:0">Mooks &amp; NPCs (${i.actorDrafts.length})</span>
                ${i.actorDrafts.map(d=>c(d,`${d.classification?.faction||"No Faction"} • ${d.classification?.rank||"Mook"}`)).join("")}
              </div>`:""}

        ${i.itemDrafts.length?`<div style="display:flex;flex-direction:column;gap:6px">
                <span class="field-label" style="margin:0">Custom Items (${i.itemDrafts.length})</span>
                ${i.itemDrafts.map(d=>c(d,`Item • ${d.docType}`)).join("")}
              </div>`:""}

        <div class="card" style="background:var(--bg);padding:10px">
          <div class="hint" style="margin:0">
            Selected: <strong>${o.length} Mook(s), ${l.length} Item(s)</strong>
          </div>
          <div class="hint" style="margin:2px 0 8px;font-family:var(--mono)">${U(u)}</div>
          <button class="primary" id="expConfirmBtn" ${n===0?"disabled":""}>
            Confirm &amp; Export Pack (${n})
          </button>
        </div>
      `,t.querySelectorAll("[data-exp-id]").forEach(d=>{d.onchange=()=>{const r=d.dataset.expId;d.checked?a.add(r):a.delete(r),s()}}),t.querySelector("#expSelPending").onclick=()=>{a.clear();for(const d of e)z(d).status!=="exported"&&a.add(d.forgeId);s()},t.querySelector("#expSelAll").onclick=()=>{for(const d of e)a.add(d.forgeId);s()},t.querySelector("#expSelNone").onclick=()=>{a.clear(),s()},t.querySelector("#expConfirmBtn").onclick=()=>{const d=[...o,...l];if(d.length===0)return;const r=i.exportSelectedDraftsAsPack(d);I(),g(`Exported ${r.count} item(s) -> ${r.filename}`)}};s()})}function T(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function De(e){const a=z(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${T(a.label)}</span>`}function Rt(e){const t=[...i.actorDrafts,...i.itemDrafts].filter(s=>z(s).status!=="exported").length;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">My Builds</span>
        <span class="tag-badge ${t?"badge-pending":"badge-exported"}">
          ${t?`${t} Need Export`:"All Exported"}
        </span>
      </div>
      <div class="hint" style="margin:0">
        <strong>${i.actorDrafts.length}</strong> Mook(s) • <strong>${i.itemDrafts.length}</strong> Custom Item(s)
      </div>
      <button class="primary" id="btnOpenExportPack">Export Pack for Foundry...</button>
      <div class="grid-2">
        <button class="sm cyan" id="btnQuickNewMook">+ New Mook</button>
        <button class="sm cyan" id="btnQuickNewItem">+ New Item</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Mooks &amp; NPCs (${i.actorDrafts.length})</span></div>
      ${i.actorDrafts.length?i.actorDrafts.map(s=>{const o=[s.classification?.faction||"No Faction",s.classification?.rank||"Mook",s.skillMode==="combatNumbers"?`CN ${s.combatNumbers?.combat??10}`:"Manual Skills"].join(" • ");return`
                  <div class="item-row" style="flex-direction:column;align-items:stretch;gap:6px">
                    <div class="row" style="justify-content:space-between">
                      <div class="item-info">
                        <div class="item-name">${T(s.name)}</div>
                        <div class="item-sub">${T(o)}</div>
                      </div>
                      ${De(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-actor="${T(s.forgeId)}">Edit</button>
                      <button class="xs" data-dup-actor="${T(s.forgeId)}">Dup</button>
                      <button class="xs" data-del-actor="${T(s.forgeId)}" ${i.actorDrafts.length<=1?"disabled":""}>Del</button>
                    </div>
                  </div>
                `}).join(""):'<p class="hint">No mooks yet.</p>'}
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Custom Items (${i.itemDrafts.length})</span></div>
      ${i.itemDrafts.length?i.itemDrafts.map(s=>{const l=s.document.system?.price?.market??0;return`
                  <div class="item-row" style="flex-direction:column;align-items:stretch;gap:6px">
                    <div class="row" style="justify-content:space-between">
                      <div class="item-info">
                        <div class="item-name">${T(s.name)}</div>
                        <div class="item-sub">${T(s.docType)} • ${Number(l).toLocaleString()} eb</div>
                      </div>
                      ${De(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-item="${T(s.forgeId)}">Edit</button>
                      <button class="xs" data-del-item="${T(s.forgeId)}">Del</button>
                    </div>
                  </div>
                `}).join(""):'<p class="hint">No custom items yet. Tap <strong>+ New Item</strong> or open <strong>Items</strong> to forge weapons, cyberware, or gear.</p>'}
    </div>
  `,e.querySelector("#btnOpenExportPack").onclick=()=>Ae(),e.querySelector("#btnQuickNewMook").onclick=()=>{const s=i.createDraftFromArchetype(se[0],`New Mook #${i.actorDrafts.length+1}`);i.actorDrafts.push(s),i.activeActorId=s.forgeId,i.section="mooks",i.notify()},e.querySelector("#btnQuickNewItem").onclick=()=>{i.createNewItemDraft("weapon","New Custom Weapon"),i.section="items",i.notify()},e.querySelectorAll("[data-edit-actor]").forEach(s=>{s.onclick=()=>{i.activeActorId=s.dataset.editActor,i.section="mooks",i.notify()}}),e.querySelectorAll("[data-dup-actor]").forEach(s=>{s.onclick=()=>{const o=i.actorDrafts.find(n=>n.forgeId===s.dataset.dupActor);if(!o)return;const l=JSON.parse(JSON.stringify(o));l.forgeId="rf-"+Date.now().toString(36),l.foundryId=null,l.exportedAt=null,l.exportedHash=null,l.syncStatus="local",l.name=`${o.name} (Copy)`,l.document.name=l.name,i.actorDrafts.push(l),i.notify(),g(`Duplicated "${o.name}"`)}}),e.querySelectorAll("[data-del-actor]").forEach(s=>{s.onclick=()=>{i.actorDrafts.length<=1||(i.actorDrafts=i.actorDrafts.filter(o=>o.forgeId!==s.dataset.delActor),i.activeActorId===s.dataset.delActor&&(i.activeActorId=i.actorDrafts[0].forgeId),i.notify())}}),e.querySelectorAll("[data-edit-item]").forEach(s=>{s.onclick=()=>{i.activeItemId=s.dataset.editItem,i.section="items",i.notify()}}),e.querySelectorAll("[data-del-item]").forEach(s=>{s.onclick=()=>{i.itemDrafts=i.itemDrafts.filter(o=>o.forgeId!==s.dataset.delItem),i.activeItemId===s.dataset.delItem&&(i.activeItemId=i.itemDrafts[0]?.forgeId??""),i.notify()}})}async function ye(e,a){const t=await new Promise((m,p)=>{const f=new FileReader;f.onload=()=>m(String(f.result)),f.onerror=()=>p(new Error("Failed to read image file")),f.readAsDataURL(e)}),s=await new Promise((m,p)=>{const f=new Image;f.onload=()=>m(f),f.onerror=()=>p(new Error("Invalid image")),f.src=t}),o=Math.min(1,a/Math.max(s.width,s.height)),l=Math.max(1,Math.round(s.width*o)),n=Math.max(1,Math.round(s.height*o)),u=document.createElement("canvas");u.width=l,u.height=n;const c=u.getContext("2d");if(!c)throw new Error("Canvas 2D unavailable");c.drawImage(s,0,0,l,n);const d=u.toDataURL("image/webp",.86);return{filename:`${e.name.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/\.[^.]+$/,"")}_${Date.now().toString(36)}.webp`,mimeType:"image/webp",dataUrl:d}}function b(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ot(e,a){const t=a.document,s=a.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!0};a.classification=s;const o=a.pendingAssets??{usePortraitForToken:!0};a.pendingAssets=o;const l=o.usePortraitForToken!==!1,n=o.portrait?.dataUrl||t.img,u=l?n:o.token?.dataUrl||t.prototypeToken?.texture?.src||t.img,c=[...se,...i.customArchetypes];e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">Quick Archetypes</span>
        <div class="row">
          <button class="xs cyan" id="btnSaveArch">+ Save Current</button>
          <button class="xs" id="btnCloneNpc">Clone NPC</button>
          <button class="xs" id="btnManageArch">Manage</button>
        </div>
      </div>
      <div class="h-scroll" id="archStrip">
        ${c.map(r=>`
          <div class="arch-card" data-arch-id="${b(r.id)}">
            <div class="row" style="justify-content:space-between">
              <span class="name">${b(r.name)}</span>
              ${r.isCustom?'<span class="tag-badge tag-custom">CUSTOM</span>':""}
            </div>
            <div class="sub">${b(r.subtitle)}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Identity &amp; Classification</span></div>
      <div>
        <label class="field-label">Actor Name (GM Sidebar)</label>
        <div class="row">
          <input type="text" id="inpActorName" value="${b(t.name)}" />
          <button class="sm" id="btnRollName" title="Random Street Handle">🎲</button>
        </div>
      </div>
      <div>
        <label class="field-label">Token Name (Player-Facing / Alias)</label>
        <input type="text" id="inpTokenName" placeholder="e.g. Armed Ganger (leave blank to use Actor Name)" value="${b(t.prototypeToken?.name&&t.prototypeToken.name!==t.name?t.prototypeToken.name:"")}" />
        <div class="hint">Shown to players on the TV; falls back to Actor Name if blank.</div>
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Faction / Gang</label>
          <input type="text" id="inpFaction" value="${b(s.faction)}" placeholder="e.g. Maelstrom" />
        </div>
        <div>
          <label class="field-label">Role / Type</label>
          <input type="text" id="inpRole" value="${b(s.role)}" placeholder="e.g. Solo" />
        </div>
      </div>
      <div class="row-wrap" id="factionChips">
        ${At.map(r=>`<span class="chip ${s.faction===r?"active":""}" data-faction="${b(r)}">${b(r)}</span>`).join("")}
      </div>
      <div>
        <label class="field-label">Rank / Tier</label>
        <div class="segmented" id="rankSeg">
          ${["Mook","Lieutenant","Mini-Boss","Boss"].map(r=>`<button class="${s.rank===r?"active":""}" data-rank="${r}">${r}</button>`).join("")}
        </div>
      </div>
      <div>
        <label class="field-label">Tags</label>
        <div class="row">
          <input type="text" id="inpTag" placeholder="Add tag (e.g. heavy, stealth)..." />
          <button class="sm" id="btnAddTag">Add</button>
        </div>
        <div class="row-wrap" style="margin-top:6px" id="tagList">
          ${s.tags.map((r,m)=>`<span class="chip active" data-rm-tag="${m}">${b(r)} ×</span>`).join("")}
        </div>
      </div>
      <label class="row" style="font-size:12px; color:var(--muted); cursor:pointer">
        <input type="checkbox" id="chkEchoNotes" style="width:auto;min-height:auto" ${s.echoToNotes?"checked":""} />
        Echo classification block into Foundry Notes
      </label>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Portrait &amp; Token Images</span></div>
      <div class="grid-2">
        <div class="media-box">
          <span class="field-label">Portrait (actor.img)</span>
          <div class="media-preview">
            ${n&&(n.startsWith("data:")||n.startsWith("http"))?`<img src="${b(n)}" alt="Portrait" />`:`<span>${b(String(n||"").split("/").pop()||"Default")}</span>`}
          </div>
          <div class="row">
            <label class="sm" style="flex:1; background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:5px 8px; text-align:center; cursor:pointer; font-size:11px; font-weight:600">
              Pick File
              <input type="file" id="filePortrait" accept="image/*" style="display:none" />
            </label>
            <button class="xs" id="btnClearPortrait">Clear</button>
          </div>
          <input type="text" id="inpPortraitPath" style="font-size:11px; min-height:32px; padding:4px 6px" value="${b(t.img)}" placeholder="Foundry path..." />
          ${o.portrait?`<div class="hint" style="color:var(--cyan)">Staged WebP: ${b(o.portrait.filename)}</div>`:""}
        </div>

        <div class="media-box">
          <span class="field-label">Token (prototypeToken)</span>
          <div class="media-preview">
            ${u&&(u.startsWith("data:")||u.startsWith("http"))?`<img src="${b(u)}" alt="Token" />`:`<span>${b(String(u||"").split("/").pop()||"Default")}</span>`}
          </div>
          <div class="row">
            <label class="sm" style="flex:1; background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:5px 8px; text-align:center; cursor:pointer; font-size:11px; font-weight:600; ${l?"opacity:0.45;pointer-events:none":""}">
              Pick File
              <input type="file" id="fileToken" accept="image/*" style="display:none" ${l?"disabled":""} />
            </label>
            <button class="xs" id="btnClearToken" ${l?"disabled":""}>Clear</button>
          </div>
          <input type="text" id="inpTokenPath" ${l?"disabled":""} style="font-size:11px; min-height:32px; padding:4px 6px" value="${b(l?t.img:t.prototypeToken?.texture?.src||t.img)}" placeholder="Foundry path..." />
          ${o.token&&!l?`<div class="hint" style="color:var(--cyan)">Staged WebP: ${b(o.token.filename)}</div>`:""}
        </div>
      </div>
      <label class="row" style="font-size:12px; cursor:pointer">
        <input type="checkbox" id="chkUsePortrait" style="width:auto;min-height:auto" ${l?"checked":""} />
        Use Portrait for Token
      </label>
      <div class="grid-2">
        <div>
          <label class="field-label">Disposition</label>
          <div class="segmented" id="dispSeg">
            <button class="${t.prototypeToken?.disposition===-1?"active-red":""}" data-disp="-1">Hostile</button>
            <button class="${t.prototypeToken?.disposition===0?"active":""}" data-disp="0">Neutral</button>
            <button class="${t.prototypeToken?.disposition===1?"active":""}" data-disp="1">Friendly</button>
          </div>
        </div>
        <div>
          <label class="field-label">Token Link</label>
          <div class="segmented" id="linkSeg">
            <button class="${t.prototypeToken?.actorLink?"":"active"}" data-link="false">Unlinked</button>
            <button class="${t.prototypeToken?.actorLink?"active":""}" data-link="true">Linked</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">STATs</span>
        <button class="xs" id="btnNudgeStats">🎲 Nudge Stats (±1)</button>
      </div>
      <div class="stats-grid" id="statsGrid">
        ${V.map(r=>`
          <div class="stat-cell">
            <span class="stat-name">${r.toUpperCase()}</span>
            <div class="stepper">
              <button data-stat-step="${r}" data-delta="-1">−</button>
              <span class="num">${t.system.stats[r].value}</span>
              <button data-stat-step="${r}" data-delta="1">+</button>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `,e.querySelectorAll("[data-arch-id]").forEach(r=>{r.onclick=()=>{const m=c.find(h=>h.id===r.dataset.archId);if(!m)return;const p=i.createDraftFromArchetype(m,t.name);p.forgeId=a.forgeId,p.foundryId=a.foundryId;const f=i.actorDrafts.findIndex(h=>h.forgeId===a.forgeId);f>=0&&(i.actorDrafts[f]=p),i.notify(),g(`Applied archetype "${m.name}"`)}}),e.querySelector("#btnSaveArch").onclick=()=>{N("Save Current as Archetype",r=>{r.innerHTML=`
        <div><label class="field-label">Archetype Name</label><input type="text" id="archNameInp" placeholder="e.g. Voodoo Boys Netrunner" /></div>
        <div><label class="field-label">Subtitle</label><input type="text" id="archSubInp" placeholder="e.g. CN 12 • Cyberdeck" /></div>
        <button class="primary" id="archSaveConfirm">Save Archetype</button>
      `,r.querySelector("#archSaveConfirm").onclick=()=>{const m=(r.querySelector("#archNameInp")?.value||"").trim();if(!m)return g("Enter an archetype name");const p={};for(const k of V)p[k]=t.system.stats[k].value;const f={};for(const k of t.items)k.type==="skill"&&(f[k.name]=k.system.level);const h={id:"arch-custom-"+Date.now().toString(36),name:m,subtitle:(r.querySelector("#archSubInp")?.value||"").trim()||`CN ${a.combatNumbers?.combat??10} • Custom`,isCustom:!0,stats:p,skillMode:a.skillMode??"combatNumbers",combatNumbers:a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},manualSkillLevels:f,classification:JSON.parse(JSON.stringify(s)),loadoutCatalogIds:t.items.map(k=>k.flags?._catalogId).filter(k=>!!k)};i.customArchetypes.push(h),I(),i.notify(),g(`Saved "${m}"`)}})},e.querySelector("#btnCloneNpc").onclick=()=>{const r=i.getSyncedActors();N("Clone Synced Foundry NPC",m=>{if(r.length===0){m.innerHTML='<p class="hint">No Foundry Actors synced yet. Go to <strong>Sync</strong> to pull your World/Compendium catalog.</p>';return}m.innerHTML=`
        <input type="text" id="npcSearch" placeholder="Search synced actors..." />
        <div id="npcList" style="display:flex;flex-direction:column;gap:6px"></div>
      `;const p=f=>{const h=m.querySelector("#npcList"),k=r.filter($=>$.doc.name.toLowerCase().includes(f.toLowerCase())).slice(0,40);h.innerHTML=k.map(($,q)=>`
          <div class="item-row">
            <div class="item-info">
              <div class="item-name">${b($.doc.name)}</div>
              <div class="item-sub">${b($.packLabel)} • ${b($.doc.type)}</div>
            </div>
            <button class="xs cyan" data-pick-npc="${q}">Load Copy</button>
          </div>
        `).join(""),h.querySelectorAll("[data-pick-npc]").forEach($=>{$.onclick=()=>{const q=k[Number($.dataset.pickNpc)],K=pe(q.doc,{mode:"copy"});i.actorDrafts.push(K),i.activeActorId=K.forgeId,I(),i.notify(),g(`Cloned "${q.doc.name}"`)}})};p(""),m.querySelector("#npcSearch").oninput=f=>p(f.target.value)})},e.querySelector("#btnManageArch").onclick=()=>{N("Manage Custom Archetypes",r=>{if(i.customArchetypes.length===0){r.innerHTML='<p class="hint">No custom archetypes yet.</p>';return}r.innerHTML=i.customArchetypes.map((m,p)=>`
        <div class="item-row">
          <div class="item-info"><div class="item-name">${b(m.name)}</div><div class="item-sub">${b(m.subtitle)}</div></div>
          <button class="xs" data-del-arch="${p}">Delete</button>
        </div>
      `).join(""),r.querySelectorAll("[data-del-arch]").forEach(m=>{m.onclick=()=>{i.customArchetypes.splice(Number(m.dataset.delArch),1),I(),i.notify()}})})},e.querySelector("#inpActorName").oninput=r=>{t.name=r.target.value,a.name=t.name,i.notify()},e.querySelector("#btnRollName").onclick=()=>{t.name=Te[Math.floor(Math.random()*Te.length)],a.name=t.name,i.notify()},e.querySelector("#inpTokenName").oninput=r=>{t.prototypeToken={...t.prototypeToken??{},name:r.target.value},i.notify()},e.querySelector("#inpFaction").oninput=r=>{s.faction=r.target.value,i.notify()},e.querySelector("#inpRole").oninput=r=>{s.role=r.target.value,i.notify()},e.querySelectorAll("[data-faction]").forEach(r=>{r.onclick=()=>{s.faction=r.dataset.faction||"",i.notify()}}),e.querySelectorAll("[data-rank]").forEach(r=>{r.onclick=()=>{s.rank=r.dataset.rank||"Mook",i.notify()}});const d=()=>{const m=(e.querySelector("#inpTag")?.value||"").trim();m&&(s.tags.includes(m)||s.tags.push(m),a.tags=[...s.tags],i.notify())};e.querySelector("#btnAddTag").onclick=d,e.querySelector("#inpTag").onkeydown=r=>{r.key==="Enter"&&d()},e.querySelectorAll("[data-rm-tag]").forEach(r=>{r.onclick=()=>{s.tags.splice(Number(r.dataset.rmTag),1),a.tags=[...s.tags],i.notify()}}),e.querySelector("#chkEchoNotes").onchange=r=>{s.echoToNotes=r.target.checked,i.notify()},e.querySelector("#filePortrait").onchange=async r=>{const m=r.target.files?.[0];m&&(o.portrait=await ye(m,512),i.notify(),g("Staged portrait WebP for Foundry"))},e.querySelector("#btnClearPortrait").onclick=()=>{o.portrait=null,i.notify()},e.querySelector("#inpPortraitPath").oninput=r=>{t.img=r.target.value,i.notify()},e.querySelector("#fileToken").onchange=async r=>{const m=r.target.files?.[0];m&&(o.token=await ye(m,256),i.notify(),g("Staged token WebP for Foundry"))},e.querySelector("#btnClearToken").onclick=()=>{o.token=null,i.notify()},e.querySelector("#inpTokenPath").oninput=r=>{t.prototypeToken={...t.prototypeToken??{},texture:{src:r.target.value}},i.notify()},e.querySelector("#chkUsePortrait").onchange=r=>{o.usePortraitForToken=r.target.checked,i.notify()},e.querySelectorAll("[data-disp]").forEach(r=>{r.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},disposition:Number(r.dataset.disp)},i.notify()}}),e.querySelectorAll("[data-link]").forEach(r=>{r.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},actorLink:r.dataset.link==="true"},i.notify()}}),e.querySelectorAll("[data-stat-step]").forEach(r=>{r.onclick=()=>{const m=r.dataset.statStep,p=Number(r.dataset.delta),f=t.system.stats[m].value,h=Math.max(1,Math.min(12,f+p));t.system.stats[m].value=h,(m==="emp"||m==="luck")&&(t.system.stats[m].max=h),a.skillMode==="combatNumbers"&&a.combatNumbers&&H(t,a.combatNumbers),M(t,{resetHpToMax:!0,resetHumanityToMax:!0}),i.notify()}}),e.querySelector("#btnNudgeStats").onclick=()=>{for(const r of V){const m=Math.floor(Math.random()*3)-1,p=Math.max(2,Math.min(10,t.system.stats[r].value+m));t.system.stats[r].value=p,(r==="emp"||r==="luck")&&(t.system.stats[r].max=p)}a.skillMode==="combatNumbers"&&a.combatNumbers&&H(t,a.combatNumbers),M(t,{resetHpToMax:!0,resetHumanityToMax:!0}),i.notify(),g("Nudged STATs (±1)")}}function w(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _t(e,a){const t=a.document,s=_e(t),o=t.items.filter(n=>n.type!=="skill"&&n.type!=="role"&&n.type!=="criticalInjury"&&!(n.type==="cyberware"&&n.system.core)),l=[{label:"Weapons",items:o.filter(n=>n.type==="weapon")},{label:"Armor",items:o.filter(n=>n.type==="armor")},{label:"Cyberware",items:o.filter(n=>n.type==="cyberware")},{label:"Ammo",items:o.filter(n=>n.type==="ammo")},{label:"Gear, Netrunning & Other",items:o.filter(n=>!["weapon","armor","cyberware","ammo"].includes(n.type))}];e.innerHTML=`
    <div class="cost-bar">
      <div class="cost-box cw">
        <span class="lbl">Cyberware</span>
        <span class="val">${s.cyberwareEb.toLocaleString()} eb <span style="font-size:11px;color:var(--muted)">(HL -${s.cyberwareHl})</span></span>
      </div>
      <div class="cost-box">
        <span class="lbl">Gear &amp; Other</span>
        <span class="val">${s.otherEb.toLocaleString()} eb</span>
      </div>
    </div>

    ${i.lastAddedWeaponBanner?`
      <div class="card" style="border-color:var(--cyan); background:var(--cyan-dim)">
        <div class="row" style="justify-content:space-between">
          <div style="font-size:12px"><strong>${w(i.lastAddedWeaponBanner.name)}</strong> uses ${w(i.lastAddedWeaponBanner.ammoVariety)}.</div>
          <div class="row">
            <button class="xs cyan" id="btnAddBasicAmmo">+ 10x Basic Ammo</button>
            <button class="xs ghost" id="btnDismissAmmo">×</button>
          </div>
        </div>
      </div>
    `:""}

    <button class="primary" id="btnOpenCatalog">+ Add from Catalog</button>

    ${l.map(n=>n.items.length?`
        <div class="card">
          <div class="card-header"><span class="card-title">${n.label} (${n.items.length})</span></div>
          ${n.items.map(u=>{const c=u.system,d=Math.max(1,Number(c.amount??1)),r=Number(c.price?.market??0)*d,m=c.equipped==="equipped";return`
                <div class="item-row ${u.type==="cyberware"&&!c.isFoundational?"child":""}">
                  <div class="item-info">
                    <div class="item-name">${w(u.name)}</div>
                    <div class="item-sub">${w(u.type)} • ${r.toLocaleString()} eb ${c.humanityLoss?.static?`• HL ${c.humanityLoss.static}`:""}</div>
                  </div>
                  <div class="row">
                    ${u.type==="weapon"||u.type==="armor"?`<button class="xs ${m?"cyan":""}" data-eq="${u._id}">${m?"Equipped":"Carried"}</button>`:""}
                    ${["ammo","gear","drug"].includes(u.type)?`<div class="stepper">
                            <button data-qty="${u._id}" data-d="-1">−</button>
                            <span class="num">${d}</span>
                            <button data-qty="${u._id}" data-d="1">+</button>
                          </div>`:""}
                    <button class="xs" data-rm-item="${u._id}">×</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `:"").join("")}
  `,e.querySelector("#btnOpenCatalog").onclick=()=>Wt(a),e.querySelector("#btnDismissAmmo")?.addEventListener("click",()=>{i.lastAddedWeaponBanner=null,i.notify()}),e.querySelector("#btnAddBasicAmmo")?.addEventListener("click",()=>{const n=i.lastAddedWeaponBanner?.ammoVariety,c=i.getMergedItemCatalog().find(d=>d.type==="ammo"&&d.document.system.variety===n);c?(i.addItemDocToActor(t,c.document),g(`Added ${c.name}`)):g("No matching ammo found in catalog"),i.lastAddedWeaponBanner=null,i.notify()}),e.querySelectorAll("[data-eq]").forEach(n=>{n.onclick=()=>{const u=t.items.find(d=>d._id===n.dataset.eq);if(!u)return;const c=u.system;c.equipped=c.equipped==="equipped"?"carried":"equipped",M(t),i.notify()}}),e.querySelectorAll("[data-qty]").forEach(n=>{n.onclick=()=>{const u=t.items.find(d=>d._id===n.dataset.qty);if(!u)return;const c=u.system;c.amount=Math.max(1,Number(c.amount??1)+Number(n.dataset.d)),i.notify()}}),e.querySelectorAll("[data-rm-item]").forEach(n=>{n.onclick=()=>{t.items=t.items.filter(u=>u._id!==n.dataset.rmItem),M(t),i.notify()}})}function Wt(e){const a=e.document,t=i.getMergedItemCatalog();N("Browse Catalog",s=>{const o=()=>{const l=_e(a),n=i.catalogFilter,u=[{key:"all",label:"All"},{key:"myForged",label:"My Forged"},{key:"weapon",label:"Weapons"},{key:"armor",label:"Armor"},{key:"cyberware",label:"Cyberware"},{key:"itemUpgrade",label:"Upgrades"},{key:"gear",label:"Gear"},{key:"ammo",label:"Ammo"},{key:"netrunning",label:"Netrunning"},{key:"style",label:"Drugs & Style"}],c=Array.from(new Set(t.map(r=>r.packLabel))).sort(),d=t.filter(r=>{if(n.tab==="myForged"&&!r.isMyForged)return!1;if(n.tab==="netrunning"){if(!["cyberdeck","program"].includes(r.type))return!1}else if(n.tab==="style"){if(!["drug","clothing"].includes(r.type))return!1}else if(n.tab!=="all"&&n.tab!=="myForged"&&r.type!==n.tab)return!1;return!(n.pack!=="all"&&r.packLabel!==n.pack||n.search&&!r.name.toLowerCase().includes(n.search.toLowerCase()))});d.sort((r,m)=>n.sort==="name-asc"?r.name.localeCompare(m.name):n.sort==="name-desc"?m.name.localeCompare(r.name):n.sort==="price-asc"?r.price-m.price:n.sort==="price-desc"?m.price-r.price:n.sort==="subtype"?r.subtype.localeCompare(m.subtype):r.packLabel.localeCompare(m.packLabel)),s.innerHTML=`
        <div class="cost-bar" style="position:static">
          <div class="cost-box cw"><span class="lbl">Cyberware</span><span class="val">${l.cyberwareEb.toLocaleString()} eb (HL -${l.cyberwareHl})</span></div>
          <div class="cost-box"><span class="lbl">Gear &amp; Other</span><span class="val">${l.otherEb.toLocaleString()} eb</span></div>
        </div>
        <div class="h-scroll">
          ${u.map(r=>`<span class="chip ${n.tab===r.key?"active":""}" data-cat-tab="${r.key}">${r.label}</span>`).join("")}
        </div>
        <input type="text" id="catSearch" placeholder="Search catalog..." value="${w(n.search)}" />
        <div class="grid-2">
          <select id="catSort">
            <option value="name-asc" ${n.sort==="name-asc"?"selected":""}>Sort: Name A–Z</option>
            <option value="name-desc" ${n.sort==="name-desc"?"selected":""}>Sort: Name Z–A</option>
            <option value="price-asc" ${n.sort==="price-asc"?"selected":""}>Price: Low → High</option>
            <option value="price-desc" ${n.sort==="price-desc"?"selected":""}>Price: High → Low</option>
            <option value="subtype" ${n.sort==="subtype"?"selected":""}>Sort: Subtype</option>
            <option value="pack" ${n.sort==="pack"?"selected":""}>Sort: Source Pack</option>
          </select>
          <select id="catPack">
            <option value="all" ${n.pack==="all"?"selected":""}>All Packs</option>
            ${c.map(r=>`<option value="${w(r)}" ${n.pack===r?"selected":""}>${w(r)}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${d.slice(0,100).map(r=>`
            <div class="item-row">
              <div class="item-info">
                <div class="item-name">${w(r.name)} ${r.isMyForged?'<span class="tag-badge tag-custom">FORGED</span>':""}</div>
                <div class="item-sub">${w(r.subtype)} • ${r.price.toLocaleString()} eb • ${w(r.packLabel)}</div>
              </div>
              <button class="sm cyan" data-add-cat="${w(r.catalogId)}">+ Add</button>
            </div>
          `).join("")}
          ${d.length===0?'<p class="hint">No matching items.</p>':""}
        </div>
      `,s.querySelectorAll("[data-cat-tab]").forEach(r=>{r.onclick=()=>{n.tab=r.dataset.catTab,o()}}),s.querySelector("#catSearch").oninput=r=>{n.search=r.target.value,o()},s.querySelector("#catSort").onchange=r=>{n.sort=r.target.value,o()},s.querySelector("#catPack").onchange=r=>{n.pack=r.target.value,o()},s.querySelectorAll("[data-add-cat]").forEach(r=>{r.onclick=()=>{const m=t.find(p=>p.catalogId===r.dataset.addCat);m&&jt(a,m,t,o)}})};o()})}function jt(e,a,t,s){if(a.requiresFoundation&&!e.items.some(l=>l.type==="cyberware"&&l.system.isFoundational&&l.system.type===a.document.system.type)){const l=t.find(n=>n.foundationKey===a.requiresFoundation);if(l){N("Foundation Required",n=>{n.innerHTML=`
            <p style="margin:0;color:var(--muted)"><strong>${w(a.name)}</strong> requires <strong>${w(l.name)}</strong> (${l.price} eb). Install both?</p>
            <div class="row" style="justify-content:flex-end">
              <button id="cwOnly">Add Option Only</button>
              <button class="primary" id="cwBoth">Install Both</button>
            </div>
          `,n.querySelector("#cwOnly").onclick=()=>{i.addItemDocToActor(e,a.document),I(),i.notify()},n.querySelector("#cwBoth").onclick=()=>{i.addItemDocToActor(e,l.document),i.addItemDocToActor(e,a.document),I(),i.notify()}});return}}if(i.addItemDocToActor(e,a.document),a.type==="weapon"){const o=a.document.system;o.isRanged&&o.ammoVariety?.length&&(i.lastAddedWeaponBanner={name:a.name,ammoVariety:o.ammoVariety[0]})}i.notify(),s(),g(`Added ${a.name}`)}function j(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ut(e,a){const t=a.document,s=ue(a),o=wt("Actor",s),l=o.filter(n=>n.level==="error");e.innerHTML=`
    <div class="card">
      <div class="card-header"><span class="card-title">GM Notes</span></div>
      <textarea id="inpNotes" placeholder="Tactical notes, loot, behavior...">${j(t.system.information.notes)}</textarea>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Foundry v13 Export &amp; Sync</span>
        <span class="tag-badge ${l.length?"tag-x2":"tag-custom"}">${l.length?`${l.length} ERRORS`:"VALID CPR v0.93"}</span>
      </div>
      <div class="hint">
        Actor: <strong>${j(s.name)}</strong> • Token: <strong>${j(s.prototypeToken?.name)}</strong> • Items: <strong>${s.items.length}</strong>
      </div>
      ${o.length?`<div style="display:flex;flex-direction:column;gap:4px">
              ${o.map(n=>`<div class="hint" style="color:${n.level==="error"?"var(--red)":"var(--amber)"}">${n.level.toUpperCase()}: ${j(n.message)}</div>`).join("")}
            </div>`:""}
      <div class="grid-2">
        <button class="primary" id="btnPushActor" ${l.length?"disabled":""}>Push to Foundry</button>
        <button class="cyan" id="btnDownloadActor">Download .json</button>
      </div>
      <button id="btnPreviewExportPack">Export Pack for Foundry...</button>
      <details>
        <summary style="cursor:pointer;font-size:12px;color:var(--muted)">Inspect Foundry Actor JSON</summary>
        <pre class="json-box" style="margin-top:8px">${j(JSON.stringify(s,null,2))}</pre>
      </details>
    </div>
  `,e.querySelector("#inpNotes").oninput=n=>{t.system.information.notes=n.target.value,i.notify()},e.querySelector("#btnDownloadActor").onclick=()=>{const n=s.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"mook";oe(`${n}.foundry-actor.json`,s),g("Downloaded Foundry Actor JSON")},e.querySelector("#btnPreviewExportPack").onclick=()=>{Ae()},e.querySelector("#btnPushActor").onclick=async()=>{try{const n=await i.pushDraftsToFoundry([a]);g(n.mode==="live"?"Pushed to Foundry!":"Queued in LAN Outbox")}catch(n){g(`Push failed: ${n.message}`)}}}const G=[{key:"awarenessSkills",label:"Awareness"},{key:"bodySkills",label:"Body"},{key:"controlSkills",label:"Control"},{key:"educationSkills",label:"Education"},{key:"fightingSkills",label:"Fighting"},{key:"performanceSkills",label:"Performance"},{key:"rangedweaponSkills",label:"Ranged Weapon"},{key:"socialSkills",label:"Social"},{key:"techniqueSkills",label:"Technique"}],Vt={combat:"CN",evasion:"EVA",autofire:"AUTO",socialAwareness:"SOC/AWR",general:"GEN"};function Me(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function zt(e,a){const t=a.document,s=(a.skillMode??"combatNumbers")==="combatNumbers",o=a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8};a.combatNumbers=o;const l=i.skillSearch.trim().toLowerCase(),n=t.items.filter(c=>c.type==="skill"),u=()=>G.map(c=>{const d=n.filter(f=>f.system.category===c.key),r=d.filter(f=>!(i.trainedOnly&&f.system.level<=0||l&&!f.name.toLowerCase().includes(l)));if((l||i.trainedOnly)&&r.length===0)return"";const m=d.filter(f=>f.system.level>0).length,p=!!(l||i.trainedOnly||i.openCategories[c.key]);return`
        <div class="accordion">
          <button class="acc-head" data-toggle-cat="${c.key}">
            <span class="acc-title">${c.label}</span>
            <span class="acc-count">${m}/${d.length} ${p?"▾":"▸"}</span>
          </button>
          ${p?`<div class="acc-body">
                  ${r.map(f=>{const h=Number(t.system.stats[f.system.stat]?.value??0),k=h+Number(f.system.level??0),$=he(f),q=Number(o[$]??0),K=s&&h>q;return`
                        <div class="skill-row">
                          <div class="skill-meta">
                            <div class="skill-name">
                              ${Me(f.name)}
                              ${f.system.difficulty==="difficult"?'<span class="tag-badge tag-x2">x2</span>':""}
                              ${f.system.core?"":'<span class="tag-badge tag-custom">CUSTOM</span>'}
                              ${s?`<span class="tag-badge tag-drv">${Vt[$]}</span>`:""}
                            </div>
                            <div class="skill-sub">
                              ${f.system.stat.toUpperCase()} ${h} + Lvl ${f.system.level}
                              ${K?' • <span style="color:var(--amber)">STAT floor</span>':""}
                            </div>
                          </div>
                          ${s?"":`<div class="stepper">
                                  <button data-sk-step="${f._id}" data-delta="-1">−</button>
                                  <span class="num">${f.system.level}</span>
                                  <button data-sk-step="${f._id}" data-delta="1">+</button>
                                  ${f.system.core?"":`<button class="xs" data-sk-del="${f._id}">×</button>`}
                                </div>`}
                          <div class="skill-base">${k}</div>
                        </div>
                      `}).join("")}
                </div>`:""}
        </div>
      `}).join("");e.innerHTML=`
    <div class="card">
      <div class="segmented" id="skillModeSeg">
        <button class="${s?"active-red":""}" data-mode="combatNumbers">Combat Numbers Mode</button>
        <button class="${s?"":"active"}" data-mode="manual">Manual Skills Mode</button>
      </div>
      ${s?`
        <div class="cn-row">
          <div class="cn-info"><div class="title">Combat Number (CN)</div><div class="desc">Brawling, Melee, Archery, Handgun, Heavy, Shoulder Arms, Athletics</div></div>
          <div class="stepper"><button data-cn="combat" data-d="-1">−</button><span class="num">${o.combat}</span><button data-cn="combat" data-d="1">+</button></div>
        </div>
        <div class="cn-row">
          <div class="cn-info"><div class="title">Evasion Number</div><div class="desc">Sets Evasion Base</div></div>
          <div class="stepper"><button data-cn="evasion" data-d="-1">−</button><span class="num">${o.evasion}</span><button data-cn="evasion" data-d="1">+</button></div>
        </div>
        <div class="cn-row">
          <div class="cn-info"><div class="title">Autofire Number</div><div class="desc">Sets Autofire Base (x2)</div></div>
          <div class="stepper"><button data-cn="autofire" data-d="-1">−</button><span class="num">${o.autofire}</span><button data-cn="autofire" data-d="1">+</button></div>
        </div>
        <div class="cn-row">
          <div class="cn-info"><div class="title">Social &amp; Awareness</div><div class="desc">All Social &amp; Awareness skills</div></div>
          <div class="stepper"><button data-cn="socialAwareness" data-d="-1">−</button><span class="num">${o.socialAwareness}</span><button data-cn="socialAwareness" data-d="1">+</button></div>
        </div>
        <div class="cn-row">
          <div class="cn-info"><div class="title">General / Everything Else</div><div class="desc">Body (except Athletics), Control, Edu, Perf, Tech</div></div>
          <div class="stepper"><button data-cn="general" data-d="-1">−</button><span class="num">${o.general}</span><button data-cn="general" data-d="1">+</button></div>
        </div>
      `:'<div class="hint">Manual Mode active: edit individual skill levels below.</div>'}
    </div>

    <div class="card">
      <div class="row">
        <input type="text" id="inpSkillSearch" placeholder="Search skills..." value="${Me(i.skillSearch)}" />
        <button class="sm cyan" id="btnAddCustomSkill">+ Custom</button>
      </div>
      <div class="row" style="justify-content:space-between">
        <span class="chip ${i.trainedOnly?"active":""}" id="btnTrainedOnly">Trained Only (Lvl &gt; 0)</span>
        <div class="row">
          <button class="xs" id="btnExpandAll">Expand All</button>
          <button class="xs" id="btnCollapseAll">Collapse</button>
        </div>
      </div>
    </div>

    <div id="skillsAccordionHost" style="display:flex;flex-direction:column;gap:8px">
      ${u()}
    </div>
  `,e.querySelectorAll("[data-mode]").forEach(c=>{c.onclick=()=>{const d=c.dataset.mode;d!==a.skillMode&&(d==="combatNumbers"?N("Switch to Combat Numbers?",r=>{r.innerHTML=`
            <p style="margin:0;color:var(--muted)">Switching to <strong>Combat Numbers Mode</strong> will overwrite manual skill edits with the 5 numbers. Continue?</p>
            <div class="row" style="justify-content:flex-end">
              <button id="cnCancel">Cancel</button>
              <button class="primary" id="cnConfirm">Switch &amp; Apply</button>
            </div>
          `,r.querySelector("#cnCancel").onclick=I,r.querySelector("#cnConfirm").onclick=()=>{a.skillMode="combatNumbers",H(t,o),I(),i.notify()}}):(a.skillMode="manual",i.notify()))}}),e.querySelectorAll("[data-cn]").forEach(c=>{c.onclick=()=>{const d=c.dataset.cn,r=Number(c.dataset.d);o[d]=Math.max(0,Math.min(24,Number(o[d])+r)),H(t,o),i.notify()}}),e.querySelector("#inpSkillSearch").oninput=c=>{i.skillSearch=c.target.value,i.notify()},e.querySelector("#btnTrainedOnly").onclick=()=>{i.trainedOnly=!i.trainedOnly,i.notify()},e.querySelector("#btnExpandAll").onclick=()=>{for(const c of G)i.openCategories[c.key]=!0;i.notify()},e.querySelector("#btnCollapseAll").onclick=()=>{for(const c of G)i.openCategories[c.key]=!1;i.notify()},e.querySelectorAll("[data-toggle-cat]").forEach(c=>{c.onclick=()=>{const d=c.dataset.toggleCat;i.openCategories[d]=!i.openCategories[d],i.notify()}}),e.querySelectorAll("[data-sk-step]").forEach(c=>{c.onclick=()=>{const d=t.items.find(m=>m._id===c.dataset.skStep);if(!d)return;const r=d.system;r.level=Math.max(0,Math.min(10,Number(r.level??0)+Number(c.dataset.delta))),i.notify()}}),e.querySelectorAll("[data-sk-del]").forEach(c=>{c.onclick=()=>{t.items=t.items.filter(d=>d._id!==c.dataset.skDel),i.notify()}}),e.querySelector("#btnAddCustomSkill").onclick=()=>{N("Add Custom Skill",c=>{c.innerHTML=`
        <div><label class="field-label">Skill Name</label><input type="text" id="csName" placeholder="e.g. Martial Arts (Arasaka-do)" /></div>
        <div class="grid-2">
          <div><label class="field-label">Category</label>
            <select id="csCat">${G.map(d=>`<option value="${d.key}">${d.label}</option>`).join("")}</select>
          </div>
          <div><label class="field-label">Governing STAT</label>
            <select id="csStat">${V.map(d=>`<option value="${d}">${d.toUpperCase()}</option>`).join("")}</select>
          </div>
        </div>
        <div class="grid-2">
          <div><label class="field-label">Difficulty</label>
            <select id="csDiff"><option value="typical">Typical (x1)</option><option value="difficult">Difficult (x2)</option></select>
          </div>
          <div><label class="field-label">Skill Type</label>
            <select id="csType">
              <option value="generic">Generic</option>
              <option value="martialArt">Martial Art</option>
              <option value="language">Language</option>
              <option value="localExpert">Local Expert</option>
              <option value="science">Science</option>
              <option value="playInstrument">Play Instrument</option>
            </select>
          </div>
        </div>
        <button class="primary" id="csSave">Add Skill</button>
      `,c.querySelector("#csSave").onclick=()=>{const d=(c.querySelector("#csName")?.value||"").trim();if(!d)return g("Enter a skill name");const r=ke({name:d,category:c.querySelector("#csCat").value,stat:c.querySelector("#csStat").value,difficulty:c.querySelector("#csDiff").value,skillType:c.querySelector("#csType").value,core:!1,basic:!1,level:0});t.items.push(r),a.skillMode==="combatNumbers"&&H(t,o),I(),i.notify(),g(`Added custom skill "${d}"`)}})}}function Le(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Kt(e,a,t,s){const o=i.getActiveActorDraft(),l=o.document,n=Oe(l);e.style.display="flex",a.style.display="flex",s.style.display="grid",e.innerHTML=`
    <select id="draftSelect" style="flex:1;min-width:0;min-height:34px;padding:4px 8px;font-size:13px;font-weight:600">
      ${i.actorDrafts.map(u=>`<option value="${u.forgeId}" ${u.forgeId===o.forgeId?"selected":""}>${Le(u.name)}</option>`).join("")}
    </select>
    <button class="sm primary" id="btnNewMook">+ New</button>
    <button class="sm" id="btnDupMook">Dup</button>
  `,e.querySelector("#draftSelect").onchange=u=>{i.activeActorId=u.target.value,i.lastAddedWeaponBanner=null,i.notify()},e.querySelector("#btnNewMook").onclick=()=>{const u=i.createDraftFromArchetype(se[0],`New Mook #${i.actorDrafts.length+1}`);i.actorDrafts.push(u),i.activeActorId=u.forgeId,i.notify(),g("Created new mook draft")},e.querySelector("#btnDupMook").onclick=()=>{const u=JSON.parse(JSON.stringify(o));u.forgeId="rf-"+Date.now().toString(36),u.foundryId=null,u.syncStatus="local",u.name=`${o.name} (Copy)`,u.document.name=u.name,i.actorDrafts.push(u),i.activeActorId=u.forgeId,i.notify(),g(`Duplicated "${o.name}"`)},a.innerHTML=`
    <div class="vital-pill"><span class="lbl">HP / SW</span><span class="val">${n.maxHp} / ${n.seriouslyWounded}</span></div>
    <div class="vital-pill"><span class="lbl">SP H/B</span><span class="val">${n.armor.headSp}/${n.armor.bodySp}</span></div>
    <div class="vital-pill"><span class="lbl">HUM (EMP)</span><span class="val">${n.currentHumanity}/${n.maxHumanity} (${n.empValue})</span></div>
    <div class="vital-pill"><span class="lbl">MOVE W/R</span><span class="val">${n.walk}/${n.run}m</span></div>
    <button class="hardened-btn ${n.hardened.value?"active":"clear"}" id="btnHardened">
      ${n.hardened.value?"HARDENED":"STANDARD"}
    </button>
  `,a.querySelector("#btnHardened").onclick=()=>{N("Hardened Evaluation (CPR Core)",u=>{u.innerHTML=`
        <p style="margin:0;color:var(--muted);font-size:12px">A Mook/NPC is <strong>Hardened</strong> if any of the 7 official criteria are met:</p>
        ${n.hardened.reasons.length?n.hardened.reasons.map(c=>`<div class="item-row" style="border-color:var(--red)"><span style="color:#ff7a8f;font-weight:700">⚠ ${Le(c)}</span></div>`).join(""):'<div class="item-row"><span style="color:var(--green)">✓ Standard Mook — 0 Hardened criteria triggered.</span></div>'}
      `})},s.innerHTML=`
    <button class="nav-btn ${i.mookTab==="identity"?"active":""}" data-mtab="identity">Identity</button>
    <button class="nav-btn ${i.mookTab==="skills"?"active":""}" data-mtab="skills">Skills</button>
    <button class="nav-btn ${i.mookTab==="loadout"?"active":""}" data-mtab="loadout">Loadout</button>
    <button class="nav-btn ${i.mookTab==="preview"?"active":""}" data-mtab="preview">Preview</button>
  `,s.querySelectorAll("[data-mtab]").forEach(u=>{u.onclick=()=>{i.mookTab=u.dataset.mtab,i.notify()}}),t.innerHTML="",i.mookTab==="identity"?Ot(t,o):i.mookTab==="skills"?zt(t,o):i.mookTab==="loadout"?_t(t,o):Ut(t,o)}const Pe=[{type:"weapon",label:"Weapon"},{type:"armor",label:"Armor"},{type:"cyberware",label:"Cyberware"},{type:"itemUpgrade",label:"Upgrade"},{type:"ammo",label:"Ammo"},{type:"gear",label:"Gear"},{type:"drug",label:"Drug"},{type:"cyberdeck",label:"Cyberdeck"},{type:"program",label:"Program"},{type:"skill",label:"Skill"},{type:"role",label:"Role"}];function x(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Gt(e){const a=i.getActiveItemDraft();if(!a){e.innerHTML=`
      <div class="card">
        <div class="card-header"><span class="card-title">Item Forge</span></div>
        <p class="hint">Create custom Cyberpunk RED weapons, armor, cyberware, upgrades, programs, or skills. Every item you forge here is automatically available in your Mook Loadout Catalog (<strong>My Forged</strong> tab) and can be pushed to Foundry.</p>
        <div class="row-wrap">
          ${Pe.map(n=>`<button class="sm cyan" data-new-itype="${n.type}">+ ${n.label}</button>`).join("")}
        </div>
      </div>
    `,e.querySelectorAll("[data-new-itype]").forEach(n=>{n.onclick=()=>i.createNewItemDraft(n.dataset.newItype)});return}const t=a.document,s=t.system,o=s.price?.market??0,l=a.pendingAssets?.icon?.dataUrl||t.img;e.innerHTML=`
    <div class="card">
      <div class="row">
        <select id="itemDraftSel" style="flex:1">
          ${i.itemDrafts.map(n=>`<option value="${n.forgeId}" ${n.forgeId===a.forgeId?"selected":""}>${x(n.name)} (${n.docType})</option>`).join("")}
        </select>
        <button class="sm primary" id="btnNewItemModal">+ New</button>
        <button class="sm" id="btnDelItem">Del</button>
      </div>
      <div class="hint" style="color:var(--cyan)">✓ Automatically available in Mook Loadout Catalog → "My Forged"</div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">${x(t.type)} Details</span>
        <span class="tag-badge tag-custom">${x(a.syncStatus.toUpperCase())}</span>
      </div>
      <div>
        <label class="field-label">Item Name</label>
        <input type="text" id="itName" value="${x(t.name)}" />
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Market Price (eb)</label>
          <input type="number" id="itPrice" value="${o}" />
        </div>
        <div>
          <label class="field-label">Brand</label>
          <input type="text" id="itBrand" value="${x(s.brand??"")}" placeholder="e.g. Militech" />
        </div>
      </div>
      <div class="row">
        <div class="media-preview" style="width:64px;height:64px;flex-shrink:0">
          ${l&&(l.startsWith("data:")||l.startsWith("http"))?`<img src="${x(l)}" alt="Icon" />`:'<span style="font-size:10px">Icon</span>'}
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:6px">
          <input type="text" id="itImgPath" style="font-size:11px;min-height:32px;padding:4px 8px" value="${x(t.img)}" />
          <label class="sm" style="background:var(--panel-2);border:1px solid var(--border);border-radius:6px;padding:4px 8px;text-align:center;cursor:pointer;font-size:11px">
            Upload Icon Image (WebP)
            <input type="file" id="itIconFile" accept="image/*" style="display:none" />
          </label>
        </div>
      </div>
      <div>
        <label class="field-label">Description</label>
        <textarea id="itDesc">${x(s.description?.value??"")}</textarea>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Type-Specific Stats</span></div>
      ${Jt(t)}
    </div>

    <div class="card">
      <div class="grid-2">
        <button class="primary" id="btnPushItem">Push to Foundry</button>
        <button class="cyan" id="btnDownloadItem">Download .json</button>
      </div>
      <button id="btnItemExportPack">Export Pack for Foundry...</button>
    </div>
  `,e.querySelector("#itemDraftSel").onchange=n=>{i.activeItemId=n.target.value,i.notify()},e.querySelector("#btnNewItemModal").onclick=()=>{N("Create New Item",n=>{n.innerHTML=`<div class="row-wrap">${Pe.map(u=>`<button class="sm cyan" data-pick-it="${u.type}">${u.label}</button>`).join("")}</div>`,n.querySelectorAll("[data-pick-it]").forEach(u=>{u.onclick=()=>{I(),i.createNewItemDraft(u.dataset.pickIt)}})})},e.querySelector("#btnDelItem").onclick=()=>{i.itemDrafts=i.itemDrafts.filter(n=>n.forgeId!==a.forgeId),i.activeItemId=i.itemDrafts[0]?.forgeId??"",i.notify()},e.querySelector("#itName").oninput=n=>{t.name=n.target.value,a.name=t.name,i.notify()},e.querySelector("#itPrice").oninput=n=>{s.price={market:Math.max(0,Number(n.target.value)||0)},i.notify()},e.querySelector("#itBrand").oninput=n=>{s.brand=n.target.value,i.notify()},e.querySelector("#itImgPath").oninput=n=>{t.img=n.target.value,i.notify()},e.querySelector("#itIconFile").onchange=async n=>{const u=n.target.files?.[0];u&&(a.pendingAssets={...a.pendingAssets??{},icon:await ye(u,256)},i.notify(),g("Staged icon WebP"))},e.querySelector("#itDesc").oninput=n=>{s.description={value:n.target.value},i.notify()},Yt(e,t),e.querySelector("#btnDownloadItem").onclick=()=>{const n=me(a),u=n.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"item";oe(`${u}.foundry-item.json`,n),g("Downloaded Foundry Item JSON")},e.querySelector("#btnItemExportPack").onclick=()=>{Ae()},e.querySelector("#btnPushItem").onclick=async()=>{try{const n=await i.pushDraftsToFoundry([a]);g(n.mode==="live"?"Pushed Item to Foundry!":"Queued in LAN Outbox")}catch(n){g(`Push failed: ${n.message}`)}}}function Jt(e){const a=e.system;if(e.type==="weapon")return`
      <div class="grid-2">
        <div><label class="field-label">Weapon Type</label>
          <select id="tsWpnType">${et.map(t=>`<option value="${t}" ${a.weaponType===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Weapon Skill</label>
          <input type="text" id="tsWpnSkill" value="${x(a.weaponSkill??"Handgun")}" />
        </div>
      </div>
      <div class="grid-2">
        <div><label class="field-label">Damage</label><input type="text" id="tsWpnDmg" value="${x(a.damage??"3d6")}" /></div>
        <div><label class="field-label">ROF</label><input type="number" id="tsWpnRof" value="${Number(a.rof??2)}" /></div>
      </div>
      <div class="grid-2">
        <div><label class="field-label">Quality</label>
          <select id="tsQuality">${Xe.map(t=>`<option value="${t}" ${a.quality===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Attack Mod</label><input type="number" id="tsAtkMod" value="${Number(a.attackmod??0)}" /></div>
      </div>
    `;if(e.type==="armor"){const t=a.bodyLocation?.sp??0,s=a.headLocation?.sp??0;return`
      <div class="grid-2">
        <div><label class="field-label">Body SP</label><input type="number" id="tsArmBody" value="${t}" /></div>
        <div><label class="field-label">Head SP</label><input type="number" id="tsArmHead" value="${s}" /></div>
      </div>
      <div><label class="field-label">Armor Penalty</label><input type="number" id="tsArmPen" value="${Number(a.penalty??0)}" /></div>
    `}if(e.type==="cyberware"){const t=a.humanityLoss?.static??7;return`
      <div class="grid-2">
        <div><label class="field-label">Cyberware Type</label>
          <select id="tsCwType">${tt.map(s=>`<option value="${s}" ${a.type===s?"selected":""}>${s}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Humanity Loss (Static)</label><input type="number" id="tsCwHl" value="${t}" /></div>
      </div>
      <label class="row" style="font-size:12px;cursor:pointer">
        <input type="checkbox" id="tsCwFound" style="width:auto;min-height:auto" ${a.isFoundational?"checked":""} /> Foundational Cyberware
      </label>
    `}return e.type==="skill"?`
      <div class="grid-2">
        <div><label class="field-label">Category</label>
          <select id="tsSkCat">${at.map(t=>`<option value="${t}" ${a.category===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Stat</label>
          <select id="tsSkStat">${V.map(t=>`<option value="${t}" ${a.stat===t?"selected":""}>${t.toUpperCase()}</option>`).join("")}</select>
        </div>
      </div>
    `:`<div class="hint">Standard ${x(e.type)} fields configured. Ready to use in Mook Loadouts or push to Foundry.</div>`}function Yt(e,a){const t=a.system;a.type==="weapon"?(e.querySelector("#tsWpnType").onchange=s=>{t.weaponType=s.target.value,i.notify()},e.querySelector("#tsWpnSkill").oninput=s=>{t.weaponSkill=s.target.value,i.notify()},e.querySelector("#tsWpnDmg").oninput=s=>{t.damage=s.target.value,i.notify()},e.querySelector("#tsWpnRof").oninput=s=>{t.rof=Number(s.target.value)||1,i.notify()},e.querySelector("#tsQuality").onchange=s=>{t.quality=s.target.value,i.notify()},e.querySelector("#tsAtkMod").oninput=s=>{t.attackmod=Number(s.target.value)||0,i.notify()}):a.type==="armor"?(e.querySelector("#tsArmBody").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isBodyLocation=o>0,t.bodyLocation={sp:o,ablation:0},i.notify()},e.querySelector("#tsArmHead").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isHeadLocation=o>0,t.headLocation={sp:o,ablation:0},i.notify()},e.querySelector("#tsArmPen").oninput=s=>{t.penalty=Math.max(0,Number(s.target.value)||0),i.notify()}):a.type==="cyberware"?(e.querySelector("#tsCwType").onchange=s=>{t.type=s.target.value,i.notify()},e.querySelector("#tsCwHl").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.humanityLoss={static:o,roll:"2d6"},i.notify()},e.querySelector("#tsCwFound").onchange=s=>{t.isFoundational=s.target.checked,i.notify()}):a.type==="skill"&&(e.querySelector("#tsSkCat").onchange=s=>{t.category=s.target.value,i.notify()},e.querySelector("#tsSkStat").onchange=s=>{t.stat=s.target.value,i.notify()})}function J(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let F="Actor",Y=!0,Q="";function Qt(e){const a=i.getSyncedActors(),t=i.getSyncedItems(),s=F==="Actor"?a:t,o=s.filter(n=>(!Y||n.isWorld)&&(!Q||n.doc.name.toLowerCase().includes(Q.toLowerCase()))).slice(0,60);e.innerHTML=`
    <div class="card">
      <div class="card-header"><span class="card-title">Local File Importer</span></div>
      <p class="hint" style="margin:0">Import a Foundry Actor/Item <code>.json</code> export directly into Forge, or load an offline <code>.redforge.gz</code> catalog bundle.</p>
      <div class="grid-2">
        <label class="sm cyan" style="border:1px solid var(--cyan);border-radius:8px;padding:8px;text-align:center;cursor:pointer;font-weight:600">
          Import Foundry .json
          <input type="file" id="impJsonFile" accept=".json" style="display:none" />
        </label>
        <label class="sm" style="background:var(--panel-2);border:1px solid var(--border);border-radius:8px;padding:8px;text-align:center;cursor:pointer;font-weight:600">
          Load .redforge.gz
          <input type="file" id="impBundleFile" accept=".gz,.redforge.gz,.json" style="display:none" />
        </label>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Foundry World &amp; Compendium Importer</span></div>
      <div class="segmented">
        <button class="${F==="Actor"?"active-red":""}" id="impKindActor">Actors (${a.length})</button>
        <button class="${F==="Item"?"active-red":""}" id="impKindItem">Items (${t.length})</button>
      </div>
      <div class="row">
        <input type="text" id="impSearchInp" placeholder="Search synced Foundry docs..." value="${J(Q)}" />
        <span class="chip ${Y?"active":""}" id="impWorldToggle">World Only</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${o.length?o.map((n,u)=>`
            <div class="item-row">
              <div class="item-info">
                <div class="item-name">${J(n.doc.name)}</div>
                <div class="item-sub">${J(n.packLabel)} • ${J(n.doc.type)}</div>
              </div>
              <div class="row">
                ${n.isWorld?`<button class="xs cyan" data-imp-edit="${u}">Edit</button>`:""}
                <button class="xs" data-imp-copy="${u}">Clone</button>
              </div>
            </div>
          `).join(""):`<p class="hint">${s.length===0?"No Foundry docs loaded yet. In Foundry, open [GEM] RED Forge Bridge → Offline Export (.redforge.gz), send that file to your phone, then tap Load .redforge.gz above. (At home on the LAN server page you can also use the Sync tab.)":"No matching documents."}</p>`}
      </div>
    </div>
  `,e.querySelector("#impJsonFile").onchange=async n=>{const u=n.target.files?.[0];if(u)try{const c=JSON.parse(await u.text());if(c.items!==void 0||c.type==="mook"||c.type==="character"){const d=pe(c,{mode:"copy"});i.actorDrafts.push(d),i.activeActorId=d.forgeId,i.section="mooks",i.notify(),g(`Imported Actor "${d.name}"`)}else{const d=Ne(c,{mode:"copy"});i.itemDrafts.push(d),i.activeItemId=d.forgeId,i.section="items",i.notify(),g(`Imported Item "${d.name}"`)}}catch(c){g(`Invalid JSON: ${c.message}`)}},e.querySelector("#impBundleFile").onchange=async n=>{const u=n.target.files?.[0];if(u)try{const c=await Ft(u);await i.setCatalogData(c),g(`Loaded ${c.packs.length} pack(s) offline`)}catch(c){g(`Bundle error: ${c.message}`)}},e.querySelector("#impKindActor").onclick=()=>{F="Actor",i.notify()},e.querySelector("#impKindItem").onclick=()=>{F="Item",i.notify()},e.querySelector("#impSearchInp").oninput=n=>{Q=n.target.value,i.notify()},e.querySelector("#impWorldToggle").onclick=()=>{Y=!Y,i.notify()};const l=(n,u)=>{const c=o[n];if(c)if(F==="Actor"){const d=pe(c.doc,{mode:u});i.actorDrafts.push(d),i.activeActorId=d.forgeId,i.section="mooks",i.notify(),g(`${u==="edit"?"Editing":"Cloned"} "${d.name}"`)}else{const d=Ne(c.doc,{mode:u});i.itemDrafts.push(d),i.activeItemId=d.forgeId,i.section="items",i.notify(),g(`${u==="edit"?"Editing":"Cloned"} "${d.name}"`)}};e.querySelectorAll("[data-imp-edit]").forEach(n=>{n.onclick=()=>l(Number(n.dataset.impEdit),"edit")}),e.querySelectorAll("[data-imp-copy]").forEach(n=>{n.onclick=()=>l(Number(n.dataset.impCopy),"copy")})}function qe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Zt(e){const a=i.serverStatus;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">LAN Sync Server</span>
        <span class="tag-badge ${a?.foundryOnline?"tag-custom":"tag-x2"}">${a?.foundryOnline?"FOUNDRY ONLINE":"FOUNDRY OFFLINE"}</span>
      </div>
      <div>
        <label class="field-label">Server URL</label>
        <div class="row">
          <input type="url" id="syncUrlInp" value="${qe(i.serverUrl)}" />
          <button class="sm" id="btnPingServer">Check</button>
        </div>
      </div>
      <div class="hint">
        Cached Packs: <strong>${i.catalogPacks.length}</strong> • Outbox Pending: <strong>${a?.outboxCount??0}</strong>
        ${a?.foundryInfo?.worldTitle?` • World: <strong>${qe(a.foundryInfo.worldTitle)}</strong>`:""}
      </div>
      <div class="grid-2">
        <button class="cyan" id="btnPullDelta">Pull Catalog (Delta)</button>
        <button id="btnPullFull">Full Catalog Pull</button>
      </div>
      <div class="grid-2">
        <button class="primary" id="btnPushAll">Push All Drafts (${i.actorDrafts.length+i.itemDrafts.length})</button>
        <button id="btnFlushOutbox">Flush Outbox (${a?.outboxCount??0})</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Backup &amp; Restore</span></div>
      <p class="hint" style="margin:0">Export or restore all Mook drafts, Item Forge drafts, and Custom Archetypes as a single JSON file.</p>
      <div class="grid-2">
        <button class="cyan" id="btnBackupJson">Download Backup</button>
        <button id="btnRestoreJson">Restore from JSON</button>
      </div>
    </div>
  `,e.querySelector("#syncUrlInp").oninput=s=>{i.serverUrl=s.target.value.replace(/\/+$/,"")},e.querySelector("#btnPingServer").onclick=async()=>{await i.refreshServerStatus(),g(i.serverStatus?"Server reachable":"Server unreachable")};const t=async s=>{try{g(s?"Pulling full catalog...":"Pulling delta catalog...");const o=await Lt(i.serverUrl,s);await i.setCatalogData(o),g(`Synced ${o.packs.length} pack(s)!`)}catch(o){g(`Pull failed: ${o.message}`)}};e.querySelector("#btnPullDelta").onclick=()=>t(!1),e.querySelector("#btnPullFull").onclick=()=>t(!0),e.querySelector("#btnPushAll").onclick=async()=>{try{const s=[...i.itemDrafts,...i.actorDrafts],o=await i.pushDraftsToFoundry(s);g(o.mode==="live"?`Pushed ${s.length} docs to Foundry!`:`Queued ${s.length} docs in Outbox`)}catch(s){g(`Push failed: ${s.message}`)}},e.querySelector("#btnFlushOutbox").onclick=async()=>{try{await qt(i.serverUrl),await i.refreshServerStatus(),g("Flushed Outbox to Foundry!")}catch(s){g(`Flush failed: ${s.message}`)}},e.querySelector("#btnBackupJson").onclick=()=>{oe("red-forge-backup.json",{actorDrafts:i.actorDrafts,itemDrafts:i.itemDrafts,customArchetypes:i.customArchetypes}),g("Downloaded backup JSON")},e.querySelector("#btnRestoreJson").onclick=()=>{N("Restore Backup JSON",s=>{s.innerHTML=`
        <textarea id="rstBox" style="min-height:160px;font-family:var(--mono);font-size:11px" placeholder="Paste red-forge-backup.json contents..."></textarea>
        <button class="primary" id="rstBtn">Restore</button>
      `,s.querySelector("#rstBtn").onclick=()=>{try{const o=JSON.parse(s.querySelector("#rstBox").value);Array.isArray(o.actorDrafts)&&o.actorDrafts.length&&(i.actorDrafts=o.actorDrafts,i.activeActorId=o.actorDrafts[0].forgeId),Array.isArray(o.itemDrafts)&&(i.itemDrafts=o.itemDrafts,i.activeItemId=o.itemDrafts[0]?.forgeId??""),Array.isArray(o.customArchetypes)&&(i.customArchetypes=o.customArchetypes),i.notify(),g("Backup restored")}catch{g("Invalid JSON")}}})}}const Ke=document.getElementById("app");Ke.innerHTML=`
  <div class="app-shell">
    <header class="top-shell-bar">
      <div class="shell-nav-row">
        <div class="brand-logo">RED<span>FORGE</span></div>
        <button class="xs cyan" id="btnInstallPwa" style="display:none">Install App</button>
      </div>
      <div class="mode-pills" id="modePills">
        <button data-sec="builds">Builds</button>
        <button data-sec="mooks">Mooks</button>
        <button data-sec="items">Items</button>
        <button data-sec="import">Import</button>
        <button data-sec="sync"><span class="status-dot" id="syncDot"></span>Sync</button>
      </div>
      <div class="sub-bar" id="subBar"></div>
      <div class="vitals-strip" id="vitalsStrip"></div>
    </header>
    <main class="main-scroll" id="mainScroll"></main>
    <nav class="bottom-nav" id="bottomNav"></nav>
  </div>
`;const Ge=document.getElementById("modePills"),Fe=document.getElementById("subBar"),Be=document.getElementById("vitalsStrip"),B=document.getElementById("mainScroll"),Ee=document.getElementById("bottomNav"),Xt=document.getElementById("syncDot");Ge.querySelectorAll("[data-sec]").forEach(e=>{e.onclick=()=>{i.section=e.dataset.sec,i.notify()}});function Je(){Ge.querySelectorAll("[data-sec]").forEach(a=>{a.classList.toggle("active",a.dataset.sec===i.section)}),Xt.classList.toggle("online",!!i.serverStatus?.foundryOnline),i.section==="mooks"?Kt(Fe,Be,B,Ee):(Fe.style.display="none",Be.style.display="none",Ee.style.display="none",B.innerHTML="",i.section==="builds"?Rt(B):i.section==="items"?Gt(B):i.section==="import"?Qt(B):Zt(B));const e=Ke.querySelector(".top-shell-bar");e&&document.documentElement.style.setProperty("--header-h",`${e.offsetHeight}px`)}i.subscribe(Je);Je();i.initAsync();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});const W=document.getElementById("btnInstallPwa");let E=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),E=e,W&&(W.style.display="inline-flex")});window.addEventListener("appinstalled",()=>{E=null,W&&(W.style.display="none")});W?.addEventListener("click",async()=>{E&&(await E.prompt(),await E.userChoice,E=null,W.style.display="none")});
