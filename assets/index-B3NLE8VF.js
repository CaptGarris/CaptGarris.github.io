(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();const oe="gem-red-forge-bridge",_e="0.93.0",je=1,ne=["int","ref","dex","tech","cool","will","luck","move","body","emp"],Mt=["mook","character","blackIce","demon","container"],qt=["armor","clothing","cyberdeck","cyberware","gear","itemUpgrade","vehicle","weapon"],Ft=["ammo","cyberdeck","cyberware","itemUpgrade","program"],Pt=["poor","standard","excellent"],Et=["assaultRifle","bow","grenadeLauncher","heavyMelee","heavyPistol","heavySmg","lightMelee","martialArts","medMelee","medPistol","rocketLauncher","shotgun","smg","sniperRifle","thrownWeapon","unarmed","vHeavyMelee","vHeavyPistol"],Ht=["cyberAudioSuite","cyberEye","cyberArm","cyberLeg","neuralWare","cyberwareInternal","cyberwareExternal","fashionware","borgware"],Bt=["awarenessSkills","bodySkills","controlSkills","educationSkills","fightingSkills","performanceSkills","rangedweaponSkills","socialSkills","techniqueSkills"],Rt=["archery","athletics","autofire","brawling","handgun","heavyweapons","meleeweapon","shoulderarms"],Ot=[{name:"Accounting",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Acting",stat:"cool",category:"performanceSkills",difficulty:"typical",basic:!1},{name:"Air Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Animal Handling",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Archery",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Athletics",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Autofire",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Basic Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Brawling",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"Bribery",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Bureaucracy",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Business",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Composition",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Conceal/Reveal Object",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Concentration",stat:"will",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Contortionist",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Conversation",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Criminology",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cryptography",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cybertech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Dance",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Deduction",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Demolitions",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Drive Land Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Education",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Electronics/Security Tech",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Endurance",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Evasion",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"First Aid",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!0},{name:"Forgery",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Gamble",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Handgun",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Heavy Weapons",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Human Perception",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Interrogation",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Land Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Language (Streetslang)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Library Search",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Lip Reading",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Local Expert (Your Home)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Melee Weapon",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!1},{name:"Paint/Draw/Sculpt",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Paramedic",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Perception",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Personal Grooming",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Persuasion",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Photography/Film",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Lock",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Pocket",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pilot Air Vehicle",stat:"ref",category:"controlSkills",difficulty:"difficult",basic:!1},{name:"Pilot Sea Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Resist Torture/Drugs",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Riding",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Sea Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Shoulder Arms",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Stealth",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Streetwise",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Tactics",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Tracking",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Trading",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Wardrobe & Style",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Weaponstech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Wilderness Survival",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1}],_t=[{name:"Internal Body Cyberware",cyberwareType:"cyberwareInternal",slots:7},{name:"External Body Cyberware",cyberwareType:"cyberwareExternal",slots:7},{name:"Fashionware",cyberwareType:"fashionware",slots:7},{name:"Borgware",cyberwareType:"borgware",slots:7}],Qe="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",jt=/^[A-Za-z0-9]{16}$/;function xe(e){return typeof e=="string"&&jt.test(e)}function N(e=16){const a=new Uint8Array(e);if(typeof globalThis.crypto<"u"&&globalThis.crypto.getRandomValues)globalThis.crypto.getRandomValues(a);else for(let s=0;s<e;s++)a[s]=Math.floor(Math.random()*256);let t="";for(let s=0;s<e;s++)t+=Qe[a[s]%Qe.length];return t}function bt(){return typeof globalThis.crypto<"u"&&globalThis.crypto.randomUUID?globalThis.crypto.randomUUID():`rf-${N(16)}`}function Se(e){return String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"")}new Set(qt);const Ut=new Set(Ft);function Wt(e){return Ut.has(e.type)}function qe(e){const a=e.system;return Array.isArray(a?.installedItems?.list)?a.installedItems.list:[]}function Vt(e,a){if(e.system.installedItems?.list?.includes(a))return{kind:"actor",actor:e};for(const t of e.items)if(qe(t).includes(a))return{kind:"item",item:t};return null}function Ue(e,a,t=new Set){if(t.has(a))return!1;if(t.add(a),e.system.installedItems?.list?.includes(a))return!0;const s=Vt(e,a);return s?s.kind==="actor"?!0:Ue(e,s.item._id,t):!1}function vt(e,a){const t=a.system.installedItems;if(!t)return{total:0,used:0,available:0};let s=Number(t.slots??0),o=null,l=0;for(const r of t.list??[]){const c=e.items.find(u=>u._id===r);if(!c)continue;const d=Number(c.system?.size??0);if(Number.isFinite(d)&&d>0&&(l+=d),c.type==="itemUpgrade"){const u=c.system.modifiers?.slots;if(u&&u.value!==""&&u.value!==void 0){const p=Number(u.value);Number.isFinite(p)&&(u.type==="override"?o=o===null?p:Math.max(o,p):s+=p)}}}const i=o!==null?o:s;return{total:i,used:l,available:Math.max(0,i-l)}}function We(e){for(const a of e.items){const t=a.system.installedItems;if(!t||typeof t.slots!="number")continue;const{used:s}=vt(e,a);t.usedSlots=s}}function zt(e,a){const t=[...qe(a.item)],s=new Set,o=[];for(;t.length>0;){const l=t.shift();if(s.has(l))continue;s.add(l);const i=e.items.find(r=>r._id===l);if(i){o.push(i);for(const r of qe(i))s.has(r)||t.push(r)}}return o}function Gt(e,a,t){if(!Wt(t))return{ok:!1,reason:`Item type "${t.type}" is not installable.`};if(a.kind==="actor"){const c=e.system.installedItems;return c?.allowed?c.allowedTypes.includes(t.type)?t.type==="cyberware"&&!t.system.isFoundational?{ok:!1,reason:"Non-foundational cyberware must be installed inside compatible foundational cyberware."}:{ok:!0}:{ok:!1,reason:`Actor only accepts ${c.allowedTypes.join(", ")}.`}:{ok:!1,reason:"Actor does not allow installed items."}}const s=a.item;if(s._id===t._id)return{ok:!1,reason:"Cannot install an item into itself."};if(zt(e,{item:t}).some(c=>c._id===s._id))return{ok:!1,reason:"Circular installation is not allowed."};const l=s.system.installedItems;if(!l?.allowed)return{ok:!1,reason:`${s.name} does not accept installed items.`};if(!l.allowedTypes.includes(t.type))return{ok:!1,reason:`${s.name} does not accept "${t.type}" items.`};if(t.type==="itemUpgrade"){const c=t.system.type;if(c&&c!==s.type)return{ok:!1,reason:`Upgrade targets "${c}", not "${s.type}".`}}if(t.type==="cyberware"&&s.type==="cyberware"){const c=t.system,d=s.system;if(c.isFoundational)return{ok:!1,reason:"Foundational cyberware installs directly into the actor."};if(c.type&&d.type&&c.type!==d.type)return{ok:!1,reason:`Cyberware type "${c.type}" does not match "${d.type}".`}}const i=Number(t.system?.size??0),{available:r}=vt(e,s);return!l.list.includes(t._id)&&i>r?{ok:!1,reason:`Not enough slots in ${s.name} (needs ${i}, ${r} free).`}:{ok:!0}}function Te(e,a,t){const s=e.items.find(l=>l._id===t);if(!s)return{ok:!1,reason:`Item ${t} not found on actor.`};const o=Gt(e,a,s);if(!o.ok)return o;if(s.type!=="ammo"&&Kt(e,t),a.kind==="actor")e.system.installedItems.list.includes(t)||e.system.installedItems.list.push(t);else{const l=a.item.system.installedItems;l.list.includes(t)||l.list.push(t)}return We(e),{ok:!0}}function Kt(e,a){e.system.installedItems?.list&&(e.system.installedItems.list=e.system.installedItems.list.filter(t=>t!==a));for(const t of e.items){const s=t.system.installedItems;s?.list?.includes(a)&&(s.list=s.list.filter(o=>o!==a))}We(e)}function Jt(e,a,t=0){return Math.max(0,10+5*Math.ceil((e+a)/2)+t)}function Yt(e){return Math.ceil(Math.max(0,e)/2)}function Ze(e,a,t){const s=Number(t==="body"?a.system.bodyLocation?.sp??0:a.system.headLocation?.sp??0),o=Number(t==="body"?a.system.bodyLocation?.ablation??0:a.system.headLocation?.ablation??0),l=t==="body"?"bodySp":"headSp";let i=0,r=null;for(const d of a.system.installedItems?.list??[]){const u=e.items.find(g=>g._id===d);if(!u||u.type!=="itemUpgrade")continue;const p=u.system.modifiers?.[l];if(!p||p.value===void 0||p.value==="")continue;const y=Number(p.value);Number.isFinite(y)&&(p.type==="override"?r=r===null?y:Math.max(r,y):i+=y)}const c=r!==null?r:s+i;return Math.max(0,c-o)}function Qt(e){const a=e.items.filter(d=>d.type==="armor"&&d.system.equipped==="equipped");let t=0,s="",o=0,l="",i=0,r="",c=0;for(const d of a){const u=d.system,p=Math.abs(Number(u.penalty??0));if(u.isBodyLocation){const y=Ze(e,d,"body");y>=t&&(t=y,s=d._id),c=Math.max(c,p)}if(u.isHeadLocation){const y=Ze(e,d,"head");y>=o&&(o=y,l=d._id),c=Math.max(c,p)}if(u.isShield){const y=Number(u.shieldHitPoints?.value??0);y>=i&&(i=y,r=d._id)}}return{bodySp:t,headSp:o,shieldHp:i,penalty:c,trackedBodyId:s,trackedHeadId:l,trackedShieldId:r}}function Zt(e,a=0){const t=Number(e.system.stats.emp?.max??e.system.stats.emp?.value??0);let s=0;for(const o of e.items){if(o.type!=="cyberware"||!Ue(e,o._id))continue;const l=o.system;l.core||(l.type==="borgware"?s+=4:parseInt(String(l.humanityLoss?.static??0),10)>0&&(s+=2))}return Math.max(0,10*t-s+a)}function Xt(e){const a=[],{stats:t}=e.system,s=new Map;for(const d of e.items){if(d.type!=="skill")continue;const u=d.system,p=Number(t[u.stat]?.value??0);s.set(Se(d.name),{name:d.name,level:Number(u.level??0),stat:p,skillType:u.skillType??"generic"})}const o=s.get("evasion");t.ref.value>=8&&o&&o.level>=6&&a.push("REF 8+ & Evasion 6+ (bullet dodging)");const l=new Set(Rt),i=new Set;for(const[d,u]of s.entries())u.skillType==="martialArt"&&(l.add(d),i.add(d));const r=e.items.filter(d=>d.type==="weapon"?d.system.equipped==="equipped":d.type==="cyberware"?d.system.isWeapon&&Ue(e,d._id):!1);for(const d of r){const u=d.system.weaponSkill;u&&l.add(Se(u))}for(const d of l){const u=s.get(d);u&&u.stat+u.level>=15&&a.push(`Attack Base 15+ (${u.name}: ${u.stat+u.level})`)}t.will.value+t.body.value>=16&&a.push(`WILL + BODY >= 16 (${t.will.value+t.body.value})`);for(const d of r){const u=Number(d.system.price?.market??0);u>=5e3&&a.push(`Weapon >= 5,000eb (${d.name}: ${u}eb)`)}t.dex.value>=8&&t.move.value>=8&&a.push("DEX 8+ & MOVE 8+");const c=s.get("autofire");c&&c.level>=6&&a.push(`Autofire 6+ (${c.level})`);for(const d of i){const u=s.get(d);u&&u.level>=6&&a.push(`Martial Arts 6+ (${u.name}: ${u.level})`)}for(const d of e.items){if(d.type!=="role")continue;const u=d.system;Se(d.name)==="solo"&&Number(u.rank??0)>=4&&a.push(`Solo Rank 4+ (Rank ${u.rank})`)}return{value:a.length>0,reasons:a}}function ht(e){const{stats:a,derivedStats:t}=e.system,s=Jt(a.will.value,a.body.value),o=Yt(s),l=Qt(e),i=Math.max(0,a.move.value-l.penalty),r=i*2,c=i*4,d=Zt(e),u=Math.min(Number(t.humanity?.value??d),d),p=Math.floor(Math.min(u,d)/10),y=Xt(e);return{maxHp:s,seriouslyWounded:o,walk:r,run:c,maxHumanity:d,currentHumanity:u,empValue:p,armor:l,hardened:y}}function U(e,a={}){We(e);const t=ht(e);return e.system.derivedStats.hp.max=t.maxHp,(a.resetHpToMax||e.system.derivedStats.hp.value>t.maxHp)&&(e.system.derivedStats.hp.value=t.maxHp),e.system.derivedStats.seriouslyWounded=t.seriouslyWounded,e.system.derivedStats.walk.value=t.walk,e.system.derivedStats.run.value=t.run,e.system.derivedStats.deathSave.value=e.system.stats.body.value,e.system.derivedStats.humanity.max=t.maxHumanity,(a.resetHumanityToMax||e.system.derivedStats.humanity.value>t.maxHumanity)&&(e.system.derivedStats.humanity.value=t.maxHumanity),e.system.stats.emp.value=Math.floor(Math.min(e.system.derivedStats.humanity.value,t.maxHumanity)/10),e.system.externalData.currentArmorBody={id:t.armor.trackedBodyId,value:t.armor.bodySp,max:t.armor.bodySp},e.system.externalData.currentArmorHead={id:t.armor.trackedHeadId,value:t.armor.headSp,max:t.armor.headSp},e.system.externalData.currentArmorShield={id:t.armor.trackedShieldId,value:t.armor.shieldHp,max:t.armor.shieldHp},t}const ea=new Set(["brawling","meleeweapon","archery","handgun","heavyweapons","shoulderarms","athletics"]);function Ve(e){const a=Se(e.name);if(ea.has(a))return"combat";if(a==="evasion")return"evasion";if(a==="autofire")return"autofire";const t=e.system?.category;return t==="socialSkills"||t==="awarenessSkills"?"socialAwareness":"general"}function se(e,a){const t=e.system?.stats;if(t)for(const s of e.items??[]){if(s.type!=="skill")continue;const o=s,l=Ve(o),i=Number(a[l]??0),r=Number(t[o.system.stat]?.value??0);o.system.level=Math.max(0,i-r)}}function ta(e){const a=e.system?.stats,t={combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},s={combat:[],evasion:[],autofire:[],socialAwareness:[],general:[]};for(const o of e.items??[]){if(o.type!=="skill")continue;const l=o,i=Number(l.system?.level??0);if(i<=0)continue;const c=Number(a?.[l.system.stat]?.value??0)+i;s[Ve(l)].push(c)}for(const o of Object.keys(s))s[o].length>0&&(t[o]=Math.max(...s[o]));return t}function kt(e){let a=0,t=0,s=0;for(const o of e.items??[]){if(o.type==="skill"||o.type==="role"||o.type==="criticalInjury")continue;const l=o.system;if(o.type==="cyberware"&&l?.core)continue;const i=Math.max(1,Number(l?.amount??1)),r=Number(l?.price?.market??0),c=(Number.isFinite(r)?r:0)*i;if(o.type==="cyberware"){a+=c;const d=Number(l?.humanityLoss?.static??0);Number.isFinite(d)&&d>0&&(t+=d*i)}else s+=c}return{cyberwareEb:a,cyberwareHl:t,otherEb:s,totalEb:a+s}}function Fe(e){return JSON.parse(JSON.stringify(e))}function ze(e){return{_id:e._id??N(),name:e.name,type:"skill",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Skill.svg",system:{description:{value:e.description?.value??""},favorite:e.favorite??!1,ignoredByBrowser:e.ignoredByBrowser??!1,sources:e.sources??[],level:e.level??0,stat:e.stat??"int",category:e.category??"awarenessSkills",difficulty:e.difficulty??"typical",skillType:e.skillType??"generic",core:e.core??!1,basic:e.basic??!1},effects:[],flags:{}}}function E(e={}){return{_id:N(),name:e.name??"New Weapon",type:"weapon",img:e.img??"systems/cyberpunk-red-core/icons/compendium/weapons/HeavyPistol.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],weaponType:e.weaponType??"heavyPistol",weaponSkill:e.weaponSkill??"Handgun",fireModes:e.fireModes??{autoFire:0,suppressiveFire:!1},damage:e.damage??"3d6",damageCrit:e.damageCrit??{threshold:0,count:2,bonus:5},rof:e.rof??2,dvTable:e.dvTable??"DV Pistol",isRanged:e.isRanged??!0,unarmedAutomaticCalculation:e.unarmedAutomaticCalculation??!1,attackmod:e.attackmod??0,critFailEffect:e.critFailEffect??"jammed",canIgnoreArmor:e.canIgnoreArmor??!1,ignoreArmorPercent:e.ignoreArmorPercent??0,ignoreBelowSP:e.ignoreBelowSP??0,handsReq:e.handsReq??1,equipped:e.equipped??"equipped",quality:e.quality??"standard",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!0,isConcealed:!1},brand:e.brand??"",usesType:"magazine",magazine:e.magazine??{value:8,max:8},ammoVariety:e.ammoVariety??["heavyPistol"],installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade","ammo"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function Z(e={}){return{_id:N(),name:e.name??"New Armor",type:"armor",img:e.img??"systems/cyberpunk-red-core/icons/compendium/armor/light_armor_jack.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],isBodyLocation:e.isBodyLocation??!0,isHeadLocation:e.isHeadLocation??!1,isShield:e.isShield??!1,bodyLocation:e.bodyLocation??{sp:11,ablation:0},headLocation:e.headLocation??{sp:0,ablation:0},shieldHitPoints:e.shieldHitPoints??{value:10,max:10},penalty:e.penalty??0,equipped:e.equipped??"equipped",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function F(e={}){return{_id:N(),name:e.name??"New Cyberware",type:"cyberware",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberware.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"cyberwareInternal",isWeapon:e.isWeapon??!1,isFoundational:e.isFoundational??!1,core:e.core??!1,humanityLoss:e.humanityLoss??{static:7,roll:"2d6"},installLocation:e.installLocation??"clinic",size:e.size??1,price:{market:e.price?.market??500},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!0,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["cyberware","itemUpgrade"],list:[],slots:e.isFoundational?4:0,usedSlots:0},revealed:!0,usage:"installed"},effects:[],flags:{}}}function Pe(e={}){return{_id:N(),name:e.name??"New Upgrade",type:"itemUpgrade",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Upgrade.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"weapon",handsReq:e.handsReq??0,size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??100},concealable:{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:0,usedSlots:0},modifiers:e.modifiers??{},revealed:!0,usage:"installed"},effects:[],flags:{}}}function z(e={}){return{_id:N(),name:e.name??"Heavy Pistol (Basic)",type:"ammo",img:e.img??"systems/cyberpunk-red-core/icons/compendium/ammo/pistolheavy_basic.png",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"basic",variety:e.variety??"heavyPistol",ablationValue:e.ablationValue??1,amount:e.amount??10,size:0,installLocation:"notApplicable",price:{market:e.price?.market??10},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",overrides:e.overrides??{autofire:{minimum:3,mode:"none",value:-1},damage:{minimum:"1d6",mode:"none",value:"3d6"},crit:{override:!1,threshold:0,count:2,bonus:5}}},effects:[],flags:{}}}function we(e={}){return{_id:N(),name:e.name??"New Gear",type:"gear",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Gear.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"toggled"},effects:[],flags:{}}}function Ee(e={}){return{_id:N(),name:e.name??"New Drug",type:"drug",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Drug.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],consumed:e.consumed??"None",amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",revealed:!0,usage:"snorted"},effects:[],flags:{}}}function St(e={}){return{_id:N(),name:e.name??"New Cyberdeck",type:"cyberdeck",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberdeck.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],equipped:e.equipped??"equipped",quality:e.quality??"standard",size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??500},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:!0,providesHardening:!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade","program"],list:[],slots:7,usedSlots:0}},effects:[],flags:{}}}function He(e={}){return{_id:N(),name:e.name??"New Program",type:"program",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Program.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],class:e.class??"defender",blackIceType:e.blackIceType??"antipersonnel",prototypeActor:e.prototypeActor??"",interface:e.interface??0,isRezzed:!1,damage:e.damage??{standard:"1d6",blackIce:""},per:e.per??0,spd:e.spd??0,atk:e.atk??0,def:e.def??0,rez:e.rez??{value:7,max:7,transactions:[]},size:e.size??1,installLocation:"notApplicable",price:{market:e.price?.market??100},revealed:!0,usage:"rezzed"},effects:[],flags:{}}}function aa(e={}){return{_id:N(),name:e.name??"Solo",type:"role",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Role.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],rank:e.rank??4,mainRoleAbility:e.mainRoleAbility??"combatAwareness",hasRoll:e.hasRoll??!1,addRoleAbilityRank:e.addRoleAbilityRank??!1,stat:e.stat??"--",skill:e.skill??"--",bonuses:e.bonuses??[],universalBonuses:e.universalBonuses??[],bonusRatio:e.bonusRatio??1,abilities:e.abilities??[],isSituational:e.isSituational??!1,onByDefault:e.onByDefault??!1},effects:[],flags:{}}}function sa(e,a){switch(e){case"weapon":return E({name:a});case"armor":return Z({name:a});case"cyberware":return F({name:a});case"itemUpgrade":return Pe({name:a});case"ammo":return z({name:a});case"gear":return we({name:a});case"drug":return Ee({name:a});case"cyberdeck":return St({name:a});case"program":return He({name:a});case"role":return aa({name:a});case"skill":return ze({name:a??"New Skill"});default:return{_id:N(),name:a??`New ${e}`,type:e,img:"icons/svg/item-bag.svg",system:{description:{value:""},favorite:!1,ignoredByBrowser:!1,sources:[]},effects:[],flags:{}}}}function wt(e={}){const a=e.actorType??"mook",t=e.stats??{},s=t.emp??6,o=t.luck??6,l=e.systemMeta?.coreSkills?.length?e.systemMeta.coreSkills.map(p=>{const y=Fe(p);return y._id=N(),y}):Ot.map(p=>ze({name:p.name,stat:p.stat,category:p.category,difficulty:p.difficulty,basic:p.basic,core:!0,level:0})),i=e.systemMeta?.coreCyberware?.length?e.systemMeta.coreCyberware.map(p=>{const y=Fe(p);return y._id=N(),y.system.core=!0,y.system.isFoundational=!0,y.system.installedItems={allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:7,usedSlots:0},y}):_t.map(p=>F({name:p.name,type:p.cyberwareType,isFoundational:!0,core:!0,humanityLoss:{static:0,roll:"0"},installLocation:"notApplicable",size:0,price:{market:0},installedItems:{allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:p.slots,usedSlots:0}})),r=i.map(p=>p._id),c={stats:{int:{value:t.int??6},ref:{value:t.ref??6},dex:{value:t.dex??6},tech:{value:t.tech??6},cool:{value:t.cool??6},will:{value:t.will??6},luck:{value:o,max:o},move:{value:t.move??6},body:{value:t.body??6},emp:{value:s,max:s}},externalData:{currentArmorBody:{id:"",value:0,max:0},currentArmorHead:{id:"",value:0,max:0},currentArmorShield:{id:"",value:0,max:0},currentWeapon:{id:"",value:0,max:0}},derivedStats:{deathSave:{basePenalty:0,penalty:0,value:t.body??6},hp:{value:40,max:40,transactions:[]},humanity:{value:s*10,max:s*10,transactions:[]},run:{value:(t.move??6)*4},seriouslyWounded:20,walk:{value:(t.move??6)*2}},information:{alias:"",description:"",history:"",notes:""},reputation:{value:0,transactions:[]},roleInfo:{activeNetRole:"",activeRole:""},installedItems:{allowed:!0,allowedTypes:["cyberware"],list:r}},d=a==="character"?{...c,wealth:{value:0,transactions:[]},improvementPoints:{value:0,transactions:[]},lifepath:{},lifestyle:{fashion:{desription:""},housing:{cost:1e3,description:"Cargo Container"},lifeStyle:{cost:100,description:"Kibble"},traumaTeam:{cost:0,description:""}}}:c,u={name:e.name??(a==="mook"?"New Mook":"New NPC"),type:a,img:"systems/cyberpunk-red-core/icons/compendium/default/Default_Mook.svg",folder:e.folderId??null,system:d,items:[...l,...i],effects:[],prototypeToken:{name:e.name??(a==="mook"?"New Mook":"New NPC"),disposition:a==="mook"?-1:0,actorLink:a==="character",sight:{enabled:!0},bar1:{attribute:"derivedStats.hp"},bar2:{attribute:null}},flags:{}};return U(u,{resetHpToMax:!0,resetHumanityToMax:!0}),u}function Ae(e){const a=bt(),t=new Date().toISOString(),s=Fe(e.document);return s.flags={...s.flags??{},[oe]:{forgeId:a,revision:1,schemaVersion:je,cprVersion:_e,sourceUuid:e.sourceUuid??null,syncedAt:null}},{forgeId:a,docKind:e.docKind,docType:s.type,name:s.name,targetFolderId:e.targetFolderId??s.folder??null,targetFolderPath:e.targetFolderPath??null,foundryId:null,revision:1,syncStatus:"local",lastError:null,tags:e.tags??[],updatedAt:t,syncedAt:null,document:s}}function Ce(e){return JSON.parse(JSON.stringify(e))}function At(e){const a=Ce(e),t=new Map,s=new Set;for(const r of a.items??[]){const c=r._id;let d=c;if(!xe(d)||s.has(d))do d=N();while(s.has(d));s.add(d),c&&t.set(c,d),r._id=d}const o=r=>t.get(r)??r,l=new Set(a.items.map(r=>r._id));a.system?.installedItems?.list&&(a.system.installedItems.list=Array.from(new Set(a.system.installedItems.list.map(o).filter(r=>l.has(r)))));for(const r of a.items??[]){const c=r.system?.installedItems;c&&Array.isArray(c.list)&&(c.list=Array.from(new Set(c.list.map(o).filter(d=>l.has(d)))))}const i=a.system?.externalData;if(i)for(const r of["currentArmorBody","currentArmorHead","currentArmorShield","currentWeapon"]){const c=i[r]?.id;if(c){const d=o(c);i[r].id=l.has(d)?d:""}}if(a.system?.roleInfo?.activeNetRole){const r=o(a.system.roleInfo.activeNetRole);a.system.roleInfo.activeNetRole=l.has(r)?r:""}return a}function Ge(e){const a=e.system;if(!a)return;if("source"in a){const s=a.source;s&&(s.book||s.page)&&(!Array.isArray(a.sources)||a.sources.length===0)&&(a.sources=[{book:s.book??"",page:Number(s.page??0)}]),delete a.source}const t=a.magazine;t&&"ammoData"in t&&delete t.ammoData}function Ie(e){if(e.docKind!=="Actor")throw new Error(`Expected Actor draft, received ${e.docKind}`);const a=e.document,t=At(a);for(const s of t.items)Ge(s);if(t.type==="mook"||t.type==="character"){U(t);const s=t.prototypeToken??{},o=String(s.name??"").trim()||t.name;if(t.prototypeToken={name:o,disposition:s.disposition??(t.type==="mook"?-1:0),actorLink:s.actorLink??t.type==="character",sight:s.sight??{enabled:!0},bar1:s.bar1??{attribute:"derivedStats.hp"},bar2:s.bar2??{attribute:null},...s.texture?.src?{texture:{src:s.texture.src}}:{}},e.classification?.echoToNotes){const l=e.classification,i=`<p>[RED Forge] Faction: ${l.faction||"—"} | Role: ${l.role||"—"} | Rank: ${l.rank||"Mook"} | Tags: ${l.tags?.length?l.tags.join(", "):"none"}</p>`,c=String(t.system?.information?.notes??"").replace(/^<p>\[RED Forge\][^<]*<\/p>\s*/i,"");t.system.information.notes=c?`${i}
${c}`:i}}return t.folder=e.targetFolderId??t.folder??null,t.flags={...t.flags??{},[oe]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:je,cprVersion:_e,syncedAt:new Date().toISOString(),...e.classification?{classification:e.classification}:{},...e.skillMode?{skillMode:e.skillMode}:{},...e.combatNumbers?{combatNumbers:e.combatNumbers}:{}}},t}function Be(e){if(e.docKind!=="Item")throw new Error(`Expected Item draft, received ${e.docKind}`);const a=Ce(e.document);return xe(a._id)||(a._id=N()),Ge(a),a.folder=e.targetFolderId??a.folder??null,a.flags={...a.flags??{},[oe]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:je,cprVersion:_e,syncedAt:new Date().toISOString()}},a}function oa(e,a){const t=[];(!a.name||!String(a.name).trim())&&t.push({level:"error",path:"name",message:"Document name is required."});{const s=a;if(Mt.includes(s.type)||t.push({level:"error",path:"type",message:`Unsupported CPR Actor type "${s.type}".`}),s.type==="mook"||s.type==="character"){const o=new Set;for(const i of s.items??[])xe(i._id)?o.has(i._id)?t.push({level:"error",path:`items.${i.name}._id`,message:`Duplicate embedded item ID "${i._id}".`}):o.add(i._id):t.push({level:"error",path:`items.${i.name}._id`,message:`Embedded item "${i.name}" has invalid 16-char Foundry ID "${i._id}".`});(s.items??[]).filter(i=>i.type==="skill").length===0&&t.push({level:"warning",path:"items",message:"Actor has no skills; CPR sheets expect core skills to be present."});for(const i of s.system?.installedItems?.list??[])o.has(i)||t.push({level:"error",path:"system.installedItems.list",message:`Actor references missing installed item ID "${i}".`});for(const i of s.items??[]){const r=i.system?.installedItems;if(r?.list)for(const c of r.list)o.has(c)||t.push({level:"error",path:`items.${i.name}.system.installedItems.list`,message:`"${i.name}" references missing child item ID "${c}".`})}}}return t}function Re(e,a={}){const t=a.mode??"copy",s=e.type==="character"?"character":"mook",o=wt({name:e.name??"Imported Actor",actorType:s}),l=Ce(e);if(o.name=l.name||o.name,o.img=l.img||o.img,o.folder=t==="edit"?l.folder??null:null,t==="edit"&&l._id&&(o._id=l._id),l.system){if(l.system.stats)for(const d of Object.keys(o.system.stats))l.system.stats[d]&&(o.system.stats[d]={...o.system.stats[d],...l.system.stats[d]});l.system.information&&(o.system.information={...o.system.information,...l.system.information}),l.system.derivedStats&&(o.system.derivedStats={...o.system.derivedStats,...l.system.derivedStats}),l.system.externalData&&(o.system.externalData={...o.system.externalData,...l.system.externalData}),l.system.installedItems&&(o.system.installedItems={...o.system.installedItems,...l.system.installedItems}),l.system.roleInfo&&(o.system.roleInfo={...o.system.roleInfo,...l.system.roleInfo})}Array.isArray(l.items)&&l.items.length>0&&(o.items=l.items),l.prototypeToken&&(o.prototypeToken={...o.prototypeToken,...l.prototypeToken});const i=At(o);U(i);const r=l.flags?.[oe],c=Ae({docKind:"Actor",document:i,targetFolderId:t==="edit"?l.folder??null:null,sourceUuid:a.sourceUuid??r?.sourceUuid??null,tags:r?.classification?.tags??[]});if(t==="edit"){if(c.foundryId=l._id??null,r?.forgeId){c.forgeId=r.forgeId;const d=c.document.flags[oe];d&&(d.forgeId=r.forgeId)}c.syncStatus=l._id?"synced":"local"}else c.forgeId=bt();return c.classification=r?.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!1},c.skillMode=r?.skillMode??"manual",c.combatNumbers=r?.combatNumbers??ta(i),c}function Xe(e,a={}){const t=a.mode??"copy",s=Ce(e);xe(s._id)||(s._id=N()),Ge(s);const o=s.flags?.[oe],l=Ae({docKind:"Item",document:s,targetFolderId:t==="edit"?s.folder??null:null,sourceUuid:a.sourceUuid??o?.sourceUuid??null});return t==="edit"&&(l.foundryId=e._id??null,o?.forgeId&&(l.forgeId=o.forgeId),l.syncStatus=e._id?"synced":"local"),l}const et=["Chromejaw","Vex","Razorback","Kestrel","NeonJack","ZeroCool","Sledge","Mantis","Brick","Ash","Wiretap","Glitch"],ge=["Maelstrom","Tyger Claws","Arasaka","Militech","NCPD","Scavengers","6th Street","Valentinos"];function v(e,a,t,s={}){const o=a;return o.flags={...o.flags??{},_catalogId:e},{catalogId:e,item:o,packLabel:"CPR Core (Offline)",subtype:t,...s}}const Le=[v("wpn-hpistol",E({name:"Heavy Pistol",weaponType:"heavyPistol",weaponSkill:"Handgun",damage:"3d6",rof:2,isRanged:!0,price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy Pistol"),v("wpn-vhpistol",E({name:"Very Heavy Pistol",weaponType:"vHeavyPistol",weaponSkill:"Handgun",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["vHeavyPistol"]}),"Very Heavy Pistol"),v("wpn-smg",E({name:"Submachinegun",weaponType:"smg",weaponSkill:"Handgun",damage:"2d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["medPistol"]}),"SMG"),v("wpn-hsmg",E({name:"Heavy SMG",weaponType:"heavySmg",weaponSkill:"Handgun",damage:"3d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy SMG"),v("wpn-ar",E({name:"Assault Rifle",weaponType:"assaultRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,fireModes:{autoFire:4,suppressiveFire:!0},price:{market:500},ammoVariety:["rifle"]}),"Assault Rifle"),v("wpn-shotgun",E({name:"Shotgun",weaponType:"shotgun",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["shotgunShell"]}),"Shotgun"),v("wpn-sniper",E({name:"Sniper Rifle",weaponType:"sniperRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rifle"]}),"Sniper Rifle"),v("wpn-bow",E({name:"Compound Bow",weaponType:"bow",weaponSkill:"Archery",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["arrow"]}),"Bow"),v("wpn-rocket",E({name:"Rocket Launcher",weaponType:"rocketLauncher",weaponSkill:"Heavy Weapons",damage:"8d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rocket"]}),"Heavy Weapons"),v("wpn-machete",E({name:"Heavy Melee (Machete)",weaponType:"heavyMelee",weaponSkill:"Melee Weapon",damage:"3d6",rof:2,isRanged:!1,price:{market:100},ammoVariety:[]}),"Heavy Melee"),v("wpn-kendachi",E({name:"Kendachi Mono-Three",weaponType:"vHeavyMelee",weaponSkill:"Melee Weapon",damage:"4d6",rof:2,isRanged:!1,price:{market:5e3},ammoVariety:[]}),"Exotic Melee"),v("arm-kevlar",Z({name:"Kevlar (Body)",isBodyLocation:!0,bodyLocation:{sp:7,ablation:0},penalty:0,price:{market:50}}),"Body SP 7"),v("arm-laj-body",Z({name:"Light Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Body SP 11"),v("arm-laj-head",Z({name:"Light Armorjack (Head)",isBodyLocation:!1,isHeadLocation:!0,headLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Head SP 11"),v("arm-maj-body",Z({name:"Medium Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:12,ablation:0},penalty:2,price:{market:100}}),"Body SP 12"),v("arm-flak",Z({name:"Flak (Body)",isBodyLocation:!0,bodyLocation:{sp:15,ablation:0},penalty:4,price:{market:500}}),"Body SP 15"),v("arm-shield",Z({name:"Bulletproof Shield",isBodyLocation:!1,isShield:!0,shieldHitPoints:{value:10,max:10},penalty:0,price:{market:100}}),"Shield HP 10"),v("cw-neurallink",F({name:"Neural Link",type:"neuralWare",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Neuralware",{foundationKey:"neural"}),v("cw-sandevistan",F({name:"Sandevistan",type:"neuralWare",isFoundational:!1,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),v("cw-kerenzikov",F({name:"Kerenzikov",type:"neuralWare",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),v("cw-cybereye",F({name:"Cybereye",type:"cyberEye",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:100}}),"Foundational Cybereye",{foundationKey:"eye"}),v("cw-lowlight",F({name:"Low Light / Infrared / UV",type:"cyberEye",isFoundational:!1,humanityLoss:{static:3,roll:"1d6"},price:{market:500}}),"Cybereye Option",{requiresFoundation:"eye"}),v("cw-cyberarm",F({name:"Cyberarm",type:"cyberArm",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Cyberarm",{foundationKey:"arm"}),v("cw-wolvers",F({name:"Wolvers",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),v("cw-popupsmg",F({name:"Popup SMG",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),v("cw-subdermal",F({name:"Subdermal Armor",type:"cyberwareExternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"External Cyberware"),v("cw-gmbl",F({name:"Grafted Muscle & Bone Lace",type:"cyberwareInternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Internal Cyberware"),v("cw-linear",F({name:"Linear Frame Sigma",type:"borgware",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Borgware"),v("upg-smartgun",Pe({name:"Smartgun Link",type:"weapon",price:{market:500}}),"Weapon Upgrade"),v("upg-extmag",Pe({name:"Extended Magazine",type:"weapon",price:{market:100}}),"Weapon Upgrade"),v("gear-agent",we({name:"Agent (Smartphone)",price:{market:100}}),"Electronics"),v("gear-grapple",we({name:"Grapple Gun",price:{market:100}}),"Utility"),v("gear-flashbang",we({name:"Flashbang Grenade",price:{market:100}}),"Grenade"),v("ammo-hp-basic",z({name:"Heavy Pistol (Basic)",variety:"heavyPistol",type:"basic",amount:10,price:{market:10}}),"Heavy Pistol"),v("ammo-hp-ap",z({name:"Heavy Pistol (Armor-Piercing)",variety:"heavyPistol",type:"armorPiercing",amount:10,price:{market:100}}),"Heavy Pistol"),v("ammo-vhp-basic",z({name:"Very Heavy Pistol (Basic)",variety:"vHeavyPistol",type:"basic",amount:10,price:{market:10}}),"Very Heavy Pistol"),v("ammo-mp-basic",z({name:"Medium Pistol (Basic)",variety:"medPistol",type:"basic",amount:10,price:{market:10}}),"Medium Pistol"),v("ammo-rifle-basic",z({name:"Rifle (Basic)",variety:"rifle",type:"basic",amount:10,price:{market:10}}),"Rifle"),v("ammo-shot-basic",z({name:"Shotgun Shell (Basic)",variety:"shotgunShell",type:"basic",amount:10,price:{market:10}}),"Shotgun Shell"),v("ammo-arrow-basic",z({name:"Arrow (Basic)",variety:"arrow",type:"basic",amount:10,price:{market:10}}),"Arrow"),v("ammo-rocket-basic",z({name:"Rocket (Armor-Piercing)",variety:"rocket",type:"armorPiercing",amount:2,price:{market:100}}),"Rocket"),v("net-deck-std",St({name:"Standard Cyberdeck",quality:"standard",price:{market:500}}),"Cyberdeck"),v("net-sword",He({name:"Sword",class:"antiprogramattacker",damage:{standard:"3d6",blackIce:""},price:{market:50}}),"Attacker Program"),v("net-armor",He({name:"Armor",class:"defender",def:4,price:{market:50}}),"Defender Program"),v("drug-synthcoke",Ee({name:"Synthcoke",price:{market:20}}),"Street Drug"),v("drug-speedheal",Ee({name:"Speedheal",price:{market:500}}),"Pharmaceutical")],G=[{id:"arch-booster",name:"Boosterganger",subtitle:"CN 10 • Kevlar • Heavy Pistol",isCustom:!1,stats:{int:4,ref:6,dex:6,tech:4,cool:5,will:5,luck:4,move:6,body:6,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},classification:{faction:"Maelstrom",role:"Ganger",rank:"Mook",tags:["street"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar"]},{id:"arch-corpsec",name:"Corp Sec Guard",subtitle:"CN 12 • LAJ • Assault Rifle",isCustom:!1,stats:{int:5,ref:7,dex:6,tech:5,cool:6,will:6,luck:5,move:6,body:6,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:12,evasion:12,autofire:10,socialAwareness:10,general:10},classification:{faction:"Arasaka",role:"Corp Sec",rank:"Mook",tags:["corporate","tactical"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","arm-laj-body","arm-laj-head"]},{id:"arch-maelstrom",name:"Maelstrom Heavy",subtitle:"CN 13 • Cyberware • Shotgun",isCustom:!1,stats:{int:4,ref:7,dex:7,tech:5,cool:5,will:7,luck:4,move:6,body:8,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:13,evasion:12,autofire:10,socialAwareness:9,general:9},classification:{faction:"Maelstrom",role:"Solo",rank:"Lieutenant",tags:["cyberpsycho","heavy"],echoToNotes:!0},loadoutCatalogIds:["wpn-shotgun","arm-laj-body","cw-neurallink","cw-sandevistan","cw-subdermal"]},{id:"arch-netrunner",name:"Street Netrunner",subtitle:"CN 10 • Cyberdeck + Programs",isCustom:!1,stats:{int:8,ref:6,dex:6,tech:7,cool:6,will:6,luck:6,move:6,body:4,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:11,autofire:8,socialAwareness:12,general:12},classification:{faction:"Tyger Claws",role:"Netrunner",rank:"Mook",tags:["netrunner"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar","net-deck-std","net-sword","net-armor"]},{id:"arch-hardened",name:"Hardened Solo",subtitle:"CN 15 • REF 8 / EVA 14",isCustom:!1,stats:{int:6,ref:8,dex:8,tech:5,cool:7,will:8,luck:6,move:8,body:8,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:15,evasion:14,autofire:14,socialAwareness:12,general:11},classification:{faction:"Militech",role:"Solo",rank:"Mini-Boss",tags:["hardened","elite"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","wpn-vhpistol","arm-laj-body","arm-laj-head","cw-neurallink","cw-kerenzikov"]}],na="red-forge-db",ia=1,ie="kv";function It(){return new Promise((e,a)=>{const t=indexedDB.open(na,ia);t.onupgradeneeded=()=>{const s=t.result;s.objectStoreNames.contains(ie)||s.createObjectStore(ie)},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error)})}async function la(e){try{const a=await It();return await new Promise((t,s)=>{const o=a.transaction(ie,"readonly"),l=o.objectStore(ie).get(e);let i=null;l.onsuccess=()=>{i=l.result??null},o.oncomplete=()=>{a.close(),t(i)},o.onerror=()=>{a.close(),s(o.error??l.error)},o.onabort=()=>{a.close(),s(o.error??new Error("IndexedDB read aborted"))}})}catch{return null}}async function ra(e,a){try{const t=await It();return await new Promise((s,o)=>{const l=t.transaction(ie,"readwrite");l.objectStore(ie).put(a,e),l.oncomplete=()=>{t.close(),s()},l.onerror=()=>{t.close(),o(l.error??new Error("IndexedDB write failed"))},l.onabort=()=>{t.close(),o(l.error??new Error("IndexedDB write aborted"))}}),{ok:!0}}catch(t){return{ok:!1,error:t instanceof Error?t.message:String(t)}}}async function ca(){return await la("catalog")??{systemMeta:null,packs:[],docsByPack:{}}}async function da(e){return ra("catalog",e)}async function ua(e){const a=await fetch(`${e}/api/status`);if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function pa(e,a=!1){const t=await fetch(`${e}/api/sync/pull`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({forceFull:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Pull failed (${t.status})`);const i=(await(await fetch(`${e}/api/catalog/manifest`)).json()).manifest??{},r=i.packs??[],c={};for(const d of r){const u=await fetch(`${e}/api/catalog/pack/${encodeURIComponent(d.packId)}`);if(!u.ok)continue;const p=await u.json();c[d.packId]=Array.isArray(p.docs)?p.docs:[]}return{systemMeta:i.systemMeta??null,packs:r,docsByPack:c}}async function ma(e,a){const t=await fetch(`${e}/api/sync/push`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({docs:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Push failed (${t.status})`);return s}async function ya(e){const a=await fetch(`${e}/api/outbox/flush`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),t=await a.json();if(!a.ok)throw new Error(t.error||`Flush failed (${a.status})`);return t}function $t(e,a){let t=0,s=0,o=0,l=0;for(const i of e){const r=Array.isArray(a[i.packId])?a[i.packId]:[];if(i.docType==="Actor")s++,l+=r.length;else if(i.docType==="Item"&&!i.isInternal){t++;for(const c of r){const d=c;!d||!d.type||d.type==="skill"||d.type==="criticalInjury"||o++}}}return{packCount:e.length,itemPackCount:t,actorPackCount:s,itemCount:o,actorCount:l}}async function fa(e){const a=await e.arrayBuffer(),t=new Uint8Array(a),s=t.length>=2&&t[0]===31&&t[1]===139;let o;if(s){if(typeof DecompressionStream!="function")throw new Error("This browser does not support gzip decompression (DecompressionStream).");const u=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"));o=await new Response(u).text()}else o=new TextDecoder().decode(a);const l=JSON.parse(o),i=l.manifest??{},r=Array.isArray(i.packs)?[...i.packs]:[],c=new Set(r.map(u=>u.packId)),d={};for(const[u,p]of Object.entries(l.packs??{})){const y=Array.isArray(p)?p:Array.isArray(p?.docs)?p.docs:[];d[u]=y,!c.has(u)&&p&&!Array.isArray(p)&&p.packMeta&&(r.push(p.packMeta),c.add(u))}return{systemMeta:i.systemMeta??null,packs:r,docsByPack:d}}function Ne(e,a){const t=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),o=document.createElement("a");o.href=s,o.download=e,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3)}const ga=new Set(["builds","mooks","catalog","items","import","sync"]),ba=new Set(["identity","skills","loadout","preview"]),tt="red_forge_app_v2_state";function B(e){return JSON.parse(JSON.stringify(e))}function at(e){return!(e.type==="skill"||e.type==="role"||e.type==="criticalInjury"||e.type==="cyberware"&&e.system?.core)}function va(e,a){return e.packId==="world.items"?"World Items":a.has(e.label)?e.packId.startsWith("world.")?`${e.label} (World)`:e.packId.includes(".core_")?`${e.label} (Core)`:e.packId.includes(".black-chrome_")?`${e.label} (Black Chrome)`:e.packId.includes(".elflines_")?`${e.label} (Elflines)`:e.packId.includes(".dlc_")?`${e.label} (DLC)`:`${e.label} (${e.sourceModule})`:e.label}class ha{section="builds";mookTab="identity";actorDrafts=[];itemDrafts=[];activeActorId="";activeItemId="";archetypes=[];factions=[];favoriteCatalogIds=[];serverUrl=typeof window<"u"?window.location.origin:"http://localhost:3456";editingArchetypeId=null;editingArchetypeDraft=null;editingArchetypeReturnActorId=null;systemMeta=null;catalogPacks=[];docsByPack={};serverStatus=null;archetypesOpen=!1;catalogFiltersOpen=!1;skillSearch="";trainedOnly=!1;openCategories={fightingSkills:!0,rangedweaponSkills:!0,awarenessSkills:!0};catalogFilter={tab:"all",search:"",sort:"name-asc",pack:"all"};lastAddedWeaponBanner=null;listeners=new Set;constructor(){this.loadPersisted()}subscribe(a){return this.listeners.add(a),()=>this.listeners.delete(a)}saveOnly(){this.savePersisted()}notify(){this.savePersisted();for(const a of this.listeners)a()}async initAsync(){const a=await ca();this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack,this.refreshServerStatus().catch(()=>{}),this.notify()}async refreshServerStatus(){try{this.serverStatus=await ua(this.serverUrl)}catch{this.serverStatus=null}this.notify()}async setCatalogData(a){this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack;const t=await da(a);return this.notify(),t}loadPersisted(){try{const a=localStorage.getItem(tt);if(a){const t=JSON.parse(a);if(t.section&&ga.has(t.section)&&(this.section=t.section),t.mookTab&&ba.has(t.mookTab)&&(this.mookTab=t.mookTab),Array.isArray(t.archetypes))this.archetypes=t.archetypes;else{const s=Array.isArray(t.customArchetypes)?t.customArchetypes:[];this.archetypes=[...B(G),...s]}if(Array.isArray(t.factions)?this.factions=t.factions:this.factions=[...ge],Array.isArray(t.favoriteCatalogIds)&&(this.favoriteCatalogIds=t.favoriteCatalogIds),Array.isArray(t.actorDrafts)&&t.actorDrafts.length>0){this.actorDrafts=t.actorDrafts;const s=t.activeActorId||"";this.activeActorId=this.actorDrafts.some(o=>o.forgeId===s)?s:this.actorDrafts[0].forgeId}if(Array.isArray(t.itemDrafts)){this.itemDrafts=t.itemDrafts;const s=t.activeItemId||"";this.activeItemId=this.itemDrafts.some(o=>o.forgeId===s)?s:this.itemDrafts[0]?.forgeId||""}t.serverUrl&&(this.serverUrl=t.serverUrl)}else this.archetypes=B(G),this.factions=[...ge]}catch{this.archetypes=B(G),this.factions=[...ge]}if(this.actorDrafts.length===0){const a=this.archetypes[0]??G[0],t=this.createDraftFromArchetype(a,"Maelstrom Ganger #1");this.actorDrafts=[t],this.activeActorId=t.forgeId}}savePersisted(){try{const a={section:this.section,mookTab:this.mookTab,actorDrafts:this.actorDrafts,itemDrafts:this.itemDrafts,activeActorId:this.activeActorId,activeItemId:this.activeItemId,archetypes:this.archetypes,factions:this.factions,favoriteCatalogIds:this.favoriteCatalogIds,serverUrl:this.serverUrl};localStorage.setItem(tt,JSON.stringify(a))}catch{}}resetDefaultArchetypes(){this.archetypes=B(G),this.editingArchetypeId=null,this.editingArchetypeDraft=null,this.notify()}resetDefaultFactions(){this.factions=[...ge],this.notify()}isCatalogFavorite(a){return this.favoriteCatalogIds.includes(a)}toggleCatalogFavorite(a){const t=this.favoriteCatalogIds.indexOf(a);let s;return t>=0?(this.favoriteCatalogIds.splice(t,1),s=!1):(this.favoriteCatalogIds.push(a),s=!0),this.saveOnly(),s}getActiveActorDraft(){return this.editingArchetypeId&&this.editingArchetypeDraft?this.editingArchetypeDraft:this.actorDrafts.find(a=>a.forgeId===this.activeActorId)??this.actorDrafts[0]}getActiveItemDraft(){return this.itemDrafts.find(a=>a.forgeId===this.activeItemId)??this.itemDrafts[0]??null}extractArchetypeFromDraft(a,t){const s=a.document,o={};for(const d of Object.keys(s.system.stats))o[d]=Number(s.system.stats[d]?.value??5);const l={};for(const d of s.items)d.type==="skill"&&(l[d.name]=d.system.level);const i=a.classification?B(a.classification):{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!0},r=B(s.items.filter(at)),c=s.items.filter(at).map(d=>d.flags?._catalogId).filter(d=>!!d);return{id:t.id||"arch-custom-"+Date.now().toString(36),name:t.name,subtitle:t.subtitle,isCustom:t.isCustom??!0,stats:o,skillMode:a.skillMode??"combatNumbers",combatNumbers:B(a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8}),manualSkillLevels:l,classification:i,loadoutCatalogIds:c,loadoutItems:r}}startEditingArchetypeInFullEditor(a){const t=this.archetypes.find(o=>o.id===a);if(!t)return;this.editingArchetypeId||(this.editingArchetypeReturnActorId=this.activeActorId),this.editingArchetypeId=t.id;const s=this.createDraftFromArchetype(t,t.name);s.forgeId=`rf-arch-edit-${t.id}`,this.editingArchetypeDraft=s,this.lastAddedWeaponBanner=null,this.section="mooks",this.mookTab="identity",this.notify()}saveActiveEditedArchetype(){if(!this.editingArchetypeId||!this.editingArchetypeDraft)return null;const a=this.archetypes.findIndex(r=>r.id===this.editingArchetypeId);if(a<0)return null;const t=this.archetypes[a],s=this.editingArchetypeDraft,o=(s.name||t.name).trim()||t.name,l=`CN ${s.combatNumbers?.combat??10} • ${s.classification?.role||"Custom"}`,i=this.extractArchetypeFromDraft(s,{id:t.id,name:o,subtitle:t.subtitle||l,isCustom:t.isCustom});return this.archetypes[a]=i,this.notify(),i}exitArchetypeFullEditor(){this.editingArchetypeId=null,this.editingArchetypeDraft=null,this.lastAddedWeaponBanner=null,this.editingArchetypeReturnActorId&&this.actorDrafts.some(a=>a.forgeId===this.editingArchetypeReturnActorId)&&(this.activeActorId=this.editingArchetypeReturnActorId),this.editingArchetypeReturnActorId=null,this.notify()}createDraftFromArchetype(a,t){const s=wt({name:t||a.name,actorType:"mook",systemMeta:this.systemMeta,stats:a.stats}),o=Ae({docKind:"Actor",document:s,tags:a.classification.tags});if(o.classification=B(a.classification),o.skillMode=a.skillMode,o.combatNumbers=B(a.combatNumbers),a.skillMode==="combatNumbers")se(s,a.combatNumbers);else if(a.manualSkillLevels)for(const l of s.items)l.type==="skill"&&a.manualSkillLevels[l.name]!==void 0&&(l.system.level=a.manualSkillLevels[l.name]);if(Array.isArray(a.loadoutItems)&&a.loadoutItems.length>0){const l=B(a.loadoutItems),i=new Map;for(const r of l){const c=N();i.set(r._id,c),r._id=c}for(const r of l){const c=r.system?.installedItems;c&&Array.isArray(c.list)&&(c.list=c.list.map(d=>i.get(d)).filter(d=>!!d)),s.items.push(r)}for(const r of l)r.type==="cyberware"&&r.system?.isFoundational&&(s.system.installedItems.list.includes(r._id)||Te(s,{kind:"actor"},r._id))}else{const l=this.getMergedItemCatalog();for(const i of a.loadoutCatalogIds){const r=l.find(c=>c.catalogId===i);if(r)this.addItemDocToActor(s,r.document,i);else{const c=Le.find(d=>d.catalogId===i);c&&this.addItemDocToActor(s,c.item,c.catalogId)}}}return U(s,{resetHpToMax:!0,resetHumanityToMax:!0}),o}addItemDocToActor(a,t,s){const o=B(t);if(o._id=N(),s&&(o.flags={...o.flags??{},_catalogId:s}),(o.type==="weapon"||o.type==="armor")&&(o.system.equipped="equipped"),a.items.push(o),o.type==="cyberware"){const l=o.system;if(l.isFoundational)Te(a,{kind:"actor"},o._id);else{const i=a.items.find(r=>r.type==="cyberware"&&r.system.isFoundational&&r.system.type===l.type);i&&Te(a,{kind:"item",item:i},o._id)}}U(a)}getMergedItemCatalog(){const a=[];for(const i of this.itemDrafts){const r=i.document,c=r.system;a.push({catalogId:i.forgeId,name:r.name,type:r.type,subtype:`Forged ${r.type}`,price:Number(c?.price?.market??0),packId:"my-forged",packLabel:"My Forged Items",isMyForged:!0,document:r})}const t=this.catalogPacks.filter(i=>i.docType==="Item"&&!i.isInternal),s=new Map;for(const i of t)s.set(i.label,(s.get(i.label)??0)+1);const o=new Set;for(const[i,r]of s)r>1&&o.add(i);let l=!1;for(const i of t){const r=this.docsByPack[i.packId]??[],c=va(i,o);for(const d of r){if(!d||!d.type||d.type==="skill"||d.type==="criticalInjury")continue;l=!0;const u=d.system;a.push({catalogId:`${i.packId}:${d._id}`,name:d.name,type:d.type,subtype:String(u?.weaponType||u?.type||d.type),price:Number(u?.price?.market??0),packId:i.packId,packLabel:c,isMyForged:!1,document:d})}}if(!l)for(const i of Le){const r=i.item.system;a.push({catalogId:i.catalogId,name:i.item.name,type:i.item.type,subtype:i.subtype,price:Number(r?.price?.market??0),packId:"offline-fallback",packLabel:i.packLabel,isMyForged:!1,foundationKey:i.foundationKey,requiresFoundation:i.requiresFoundation,document:i.item})}return a}getCatalogStats(){const a=this.getMergedItemCatalog(),s=this.catalogPacks.filter(l=>l.docType==="Item"&&!l.isInternal).some(l=>(this.docsByPack[l.packId]??[]).some(r=>r&&r.type&&r.type!=="skill"&&r.type!=="criticalInjury")),o=this.getSyncedActors().length;return{isSynced:s,totalCatalogItems:a.length,syncedPackCount:this.catalogPacks.length,syncedActorCount:o,myForgedCount:this.itemDrafts.length,fallbackCount:Le.length}}getSyncedActors(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Actor")continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}getSyncedItems(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Item"||t.isInternal)continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}createNewItemDraft(a,t){const s=sa(a,t),o=Ae({docKind:"Item",document:s});return this.itemDrafts.push(o),this.activeItemId=o.forgeId,this.notify(),o}async pushDraftsToFoundry(a){const t=a.map(o=>({forgeId:o.forgeId,docKind:o.docKind,foundryId:o.foundryId,targetFolderId:o.targetFolderId,targetFolderPath:o.targetFolderPath,revision:o.revision,pendingAssets:o.pendingAssets,document:o.docKind==="Actor"?Ie(o):Be(o)})),s=await ma(this.serverUrl,t);if(s.mode==="live"&&s.result?.results)for(const o of s.result.results){if(!o.ok||!o.forgeId)continue;const l=this.actorDrafts.find(i=>i.forgeId===o.forgeId)??this.itemDrafts.find(i=>i.forgeId===o.forgeId);l&&(l.foundryId=o.foundryId??l.foundryId,l.syncStatus="synced",l.syncedAt=new Date().toISOString())}else for(const o of a)o.syncStatus="queued";return await this.refreshServerStatus(),{mode:s.mode,message:s.message}}exportSelectedDraftsAsPack(a){const t=new Date,s=t.toISOString(),o=`red-forge-pack_${Ke(t).file}.json`,l=a.map(c=>({forgeId:c.forgeId,docKind:c.docKind,foundryId:c.foundryId,targetFolderId:c.targetFolderId,targetFolderPath:c.targetFolderPath,revision:c.revision,pendingAssets:c.pendingAssets,document:c.docKind==="Actor"?Ie(c):Be(c)})),i=a.filter(c=>c.docKind==="Actor").length,r=a.filter(c=>c.docKind==="Item").length;Ne(o,{format:"red-forge-export-pack",version:1,exportedAt:s,exportedAtLocal:t.toLocaleString(),counts:{actors:i,items:r,total:a.length},docs:l});for(const c of a)c.exportedAt=s,c.exportedHash=xt(c);return this.notify(),{filename:o,exportedAt:s,count:a.length}}}function Ke(e){const a=o=>String(o).padStart(2,"0"),t=`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}_${a(e.getHours())}-${a(e.getMinutes())}`,s=e.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return{file:t,display:s}}function xt(e){const a=JSON.stringify({name:e.name,doc:e.document,classification:e.classification,skillMode:e.skillMode,combatNumbers:e.combatNumbers,pendingAssets:e.pendingAssets});let t=2166136261;for(let s=0;s<a.length;s++)t^=a.charCodeAt(s),t=Math.imul(t,16777619);return(t>>>0).toString(16)}function fe(e){if(!e.exportedAt)return{status:"never",exportedAt:null,label:"Not Exported"};const a=new Date(e.exportedAt),t=Number.isNaN(a.getTime())?e.exportedAt:Ke(a).display;return e.exportedHash&&xt(e)===e.exportedHash?{status:"exported",exportedAt:e.exportedAt,label:`Exported · ${t}`}:{status:"modified",exportedAt:e.exportedAt,label:`Edited · Last ${t}`}}const n=new ha;let _=null,ue;function f(e,a){_||(_=document.createElement("div"),_.className="toast",document.body.appendChild(_)),ue&&window.clearTimeout(ue),_.innerHTML="";const t=document.createElement("span");if(t.className="toast-msg",t.textContent=e,_.appendChild(t),a?.onUndo){const o=document.createElement("button");o.type="button",o.className="toast-undo-btn",o.textContent=a.undoLabel||"Undo",o.onclick=()=>{ue&&window.clearTimeout(ue),_?.classList.remove("show"),a.onUndo?.()},_.appendChild(o)}_.classList.add("show");const s=a?.durationMs??(a?.onUndo?4e3:2400);ue=window.setTimeout(()=>_?.classList.remove("show"),s)}const K=[];let st=!1;function ka(){st||(st=!0,document.addEventListener("keydown",e=>{e.key==="Escape"&&K.length>0&&ee()}))}function T(e,a){ka();const t=document.createElement("div");t.className="modal-backdrop open",t.style.zIndex=String(100+K.length*10);const s=document.createElement("div");s.className="modal-sheet";const o=document.createElement("div");o.className="modal-head";const l=document.createElement("h3");l.textContent=e;const i=document.createElement("button");i.type="button",i.className="xs ghost",i.textContent="✕";const r=document.createElement("div");r.className="modal-body";const c={backdrop:t,body:r},d=()=>{const u=K.indexOf(c);u<0||(K.splice(u,1),t.remove())};return i.onclick=d,t.addEventListener("click",u=>{u.target===t&&d()}),o.append(l,i),s.append(o,r),t.appendChild(s),document.body.appendChild(t),K.push(c),a(r),{close:d,body:r}}function ee(){K.pop()?.backdrop.remove()}function Sa(){for(;K.length>0;)K.pop()?.backdrop.remove()}function Ct(e,a){const t=e.scrollTop;a(),e.scrollTop=t}function ye(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function wa(e){const a=fe(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${ye(a.label)}</span>`}function Je(){const e=[...n.actorDrafts,...n.itemDrafts];if(e.length===0){f("Nothing to export yet");return}const a=new Set(e.filter(t=>fe(t).status!=="exported").map(t=>t.forgeId));T("Export Pack for Foundry",t=>{const s=()=>{const o=n.actorDrafts.filter(d=>a.has(d.forgeId)),l=n.itemDrafts.filter(d=>a.has(d.forgeId)),i=o.length+l.length,r=`red-forge-pack_${Ke(new Date).file}.json`,c=(d,u)=>`
        <label class="item-row" style="cursor:pointer">
          <div class="row" style="flex:1;min-width:0">
            <input type="checkbox" data-exp-id="${ye(d.forgeId)}" ${a.has(d.forgeId)?"checked":""} style="width:18px;height:18px;min-height:18px;flex-shrink:0" />
            <div class="item-info">
              <div class="item-name">${ye(d.name)}</div>
              <div class="item-sub">${ye(u)}</div>
            </div>
          </div>
          ${wa(d)}
        </label>
      `;t.innerHTML=`
        <div class="row-wrap" style="justify-content:space-between">
          <div class="row">
            <button class="xs cyan" id="expSelPending">Unexported / Edited</button>
            <button class="xs" id="expSelAll">Select All</button>
            <button class="xs" id="expSelNone">Clear</button>
          </div>
        </div>

        ${n.actorDrafts.length?`<div style="display:flex;flex-direction:column;gap:6px">
                <span class="field-label" style="margin:0">Mooks &amp; NPCs (${n.actorDrafts.length})</span>
                ${n.actorDrafts.map(d=>c(d,`${d.classification?.faction||"No Faction"} • ${d.classification?.rank||"Mook"}`)).join("")}
              </div>`:""}

        ${n.itemDrafts.length?`<div style="display:flex;flex-direction:column;gap:6px">
                <span class="field-label" style="margin:0">Custom Items (${n.itemDrafts.length})</span>
                ${n.itemDrafts.map(d=>c(d,`Item • ${d.docType}`)).join("")}
              </div>`:""}

        <div class="card" style="background:var(--bg);padding:10px">
          <div class="hint" style="margin:0">
            Selected: <strong>${o.length} Mook(s), ${l.length} Item(s)</strong>
          </div>
          <div class="hint" style="margin:2px 0 8px;font-family:var(--mono)">${ye(r)}</div>
          <button class="primary" id="expConfirmBtn" ${i===0?"disabled":""}>
            Confirm &amp; Export Pack (${i})
          </button>
        </div>
      `,t.querySelectorAll("[data-exp-id]").forEach(d=>{d.onchange=()=>{const u=d.dataset.expId;d.checked?a.add(u):a.delete(u),s()}}),t.querySelector("#expSelPending").onclick=()=>{a.clear();for(const d of e)fe(d).status!=="exported"&&a.add(d.forgeId);s()},t.querySelector("#expSelAll").onclick=()=>{for(const d of e)a.add(d.forgeId);s()},t.querySelector("#expSelNone").onclick=()=>{a.clear(),s()},t.querySelector("#expConfirmBtn").onclick=()=>{const d=[...o,...l];if(d.length===0)return;const u=n.exportSelectedDraftsAsPack(d);ee(),f(`Exported ${u.count} item(s) -> ${u.filename}`)}};s()})}function j(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ot(e){const a=fe(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${j(a.label)}</span>`}function Aa(e){const t=[...n.actorDrafts,...n.itemDrafts].filter(s=>fe(s).status!=="exported").length;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">My Builds</span>
        <span class="tag-badge ${t?"badge-pending":"badge-exported"}">
          ${t?`${t} Need Export`:"All Exported"}
        </span>
      </div>
      <div class="hint" style="margin:0">
        <strong>${n.actorDrafts.length}</strong> Mook(s) • <strong>${n.itemDrafts.length}</strong> Custom Item(s)
      </div>
      <button class="primary" id="btnOpenExportPack">Export Pack for Foundry...</button>
      <div class="grid-2">
        <button class="sm cyan" id="btnQuickNewMook">+ New Mook</button>
        <button class="sm cyan" id="btnQuickNewItem">+ New Item</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Mooks &amp; NPCs (${n.actorDrafts.length})</span></div>
      ${n.actorDrafts.length?n.actorDrafts.map(s=>{const o=[s.classification?.faction||"No Faction",s.classification?.rank||"Mook",s.skillMode==="combatNumbers"?`CN ${s.combatNumbers?.combat??10}`:"Manual Skills"].join(" • ");return`
                  <div class="item-row" style="flex-direction:column;align-items:stretch;gap:6px">
                    <div class="row" style="justify-content:space-between">
                      <div class="item-info">
                        <div class="item-name">${j(s.name)}</div>
                        <div class="item-sub">${j(o)}</div>
                      </div>
                      ${ot(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-actor="${j(s.forgeId)}">Edit</button>
                      <button class="xs" data-dup-actor="${j(s.forgeId)}">Dup</button>
                      <button class="xs" data-del-actor="${j(s.forgeId)}" ${n.actorDrafts.length<=1?"disabled":""}>Del</button>
                    </div>
                  </div>
                `}).join(""):'<p class="hint">No mooks yet.</p>'}
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Custom Items (${n.itemDrafts.length})</span></div>
      ${n.itemDrafts.length?n.itemDrafts.map(s=>{const l=s.document.system?.price?.market??0;return`
                  <div class="item-row" style="flex-direction:column;align-items:stretch;gap:6px">
                    <div class="row" style="justify-content:space-between">
                      <div class="item-info">
                        <div class="item-name">${j(s.name)}</div>
                        <div class="item-sub">${j(s.docType)} • ${Number(l).toLocaleString()} eb</div>
                      </div>
                      ${ot(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-item="${j(s.forgeId)}">Edit</button>
                      <button class="xs" data-del-item="${j(s.forgeId)}">Del</button>
                    </div>
                  </div>
                `}).join(""):'<p class="hint">No custom items yet. Tap <strong>+ New Item</strong> or open <strong>Items</strong> to forge weapons, cyberware, or gear.</p>'}
    </div>
  `,e.querySelector("#btnOpenExportPack").onclick=()=>Je(),e.querySelector("#btnQuickNewMook").onclick=()=>{n.editingArchetypeId=null,n.editingArchetypeDraft=null;const s=n.archetypes[0]??G[0],o=n.createDraftFromArchetype(s,`New Mook #${n.actorDrafts.length+1}`);n.actorDrafts.push(o),n.activeActorId=o.forgeId,n.section="mooks",n.notify()},e.querySelector("#btnQuickNewItem").onclick=()=>{n.createNewItemDraft("weapon","New Custom Weapon"),n.section="items",n.notify()},e.querySelectorAll("[data-edit-actor]").forEach(s=>{s.onclick=()=>{n.editingArchetypeId=null,n.editingArchetypeDraft=null,n.activeActorId=s.dataset.editActor,n.section="mooks",n.notify()}}),e.querySelectorAll("[data-dup-actor]").forEach(s=>{s.onclick=()=>{const o=n.actorDrafts.find(i=>i.forgeId===s.dataset.dupActor);if(!o)return;const l=JSON.parse(JSON.stringify(o));l.forgeId="rf-"+Date.now().toString(36),l.foundryId=null,l.exportedAt=null,l.exportedHash=null,l.syncStatus="local",l.name=`${o.name} (Copy)`,l.document.name=l.name,n.actorDrafts.push(l),n.notify(),f(`Duplicated "${o.name}"`)}}),e.querySelectorAll("[data-del-actor]").forEach(s=>{s.onclick=()=>{if(n.actorDrafts.length<=1)return;const o=s.dataset.delActor,l=n.actorDrafts.findIndex(c=>c.forgeId===o);if(l<0)return;const i=n.actorDrafts[l],r=n.activeActorId;n.actorDrafts.splice(l,1),n.activeActorId===o&&(n.activeActorId=n.actorDrafts[0].forgeId),n.notify(),f(`Deleted "${i.name}"`,{onUndo:()=>{n.actorDrafts.splice(Math.min(l,n.actorDrafts.length),0,i),n.activeActorId=r,n.notify()}})}}),e.querySelectorAll("[data-edit-item]").forEach(s=>{s.onclick=()=>{n.activeItemId=s.dataset.editItem,n.section="items",n.notify()}}),e.querySelectorAll("[data-del-item]").forEach(s=>{s.onclick=()=>{const o=s.dataset.delItem,l=n.itemDrafts.findIndex(c=>c.forgeId===o);if(l<0)return;const i=n.itemDrafts[l],r=n.activeItemId;n.itemDrafts.splice(l,1),n.activeItemId===o&&(n.activeItemId=n.itemDrafts[0]?.forgeId??""),n.notify(),f(`Deleted "${i.name}"`,{onUndo:()=>{n.itemDrafts.splice(Math.min(l,n.itemDrafts.length),0,i),n.activeItemId=r,n.notify()}})}})}async function Oe(e,a){const t=await new Promise((p,y)=>{const g=new FileReader;g.onload=()=>p(String(g.result)),g.onerror=()=>y(new Error("Failed to read image file")),g.readAsDataURL(e)}),s=await new Promise((p,y)=>{const g=new Image;g.onload=()=>p(g),g.onerror=()=>y(new Error("Invalid image")),g.src=t}),o=Math.min(1,a/Math.max(s.width,s.height)),l=Math.max(1,Math.round(s.width*o)),i=Math.max(1,Math.round(s.height*o)),r=document.createElement("canvas");r.width=l,r.height=i;const c=r.getContext("2d");if(!c)throw new Error("Canvas 2D unavailable");c.drawImage(s,0,0,l,i);const d=r.toDataURL("image/webp",.86);return{filename:`${e.name.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/\.[^.]+$/,"")}_${Date.now().toString(36)}.webp`,mimeType:"image/webp",dataUrl:d}}const be=50;function k(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Nt(e){return JSON.parse(JSON.stringify(e))}function nt(e,a){const t=!e,s=e?Nt(e):{id:"arch-custom-"+Date.now().toString(36),name:"",subtitle:"",isCustom:!0,stats:{int:5,ref:6,dex:6,tech:5,cool:5,will:5,luck:4,move:6,body:6,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},classification:{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!0},loadoutCatalogIds:[],loadoutItems:[]},o=T(t?"Create Archetype":`Edit Archetype: ${e.name}`,l=>{const i=n.factions.includes(s.classification.faction)?s.classification.faction:"";l.innerHTML=`
      <div>
        <label class="field-label">Archetype Name</label>
        <input type="text" id="qeName" value="${k(s.name)}" placeholder="e.g. Voodoo Boys Netrunner" />
      </div>
      <div>
        <label class="field-label">Subtitle</label>
        <input type="text" id="qeSub" value="${k(s.subtitle)}" placeholder="e.g. CN 12 • Cyberdeck • LAJ" />
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Faction Preset</label>
          <select id="qeFactionSel">
            <option value="">-- Custom / None --</option>
            ${n.factions.map(d=>`<option value="${k(d)}" ${i===d?"selected":""}>${k(d)}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="field-label">Faction Text</label>
          <input type="text" id="qeFactionInp" value="${k(s.classification.faction)}" placeholder="Custom faction..." />
        </div>
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Role</label>
          <input type="text" id="qeRole" value="${k(s.classification.role)}" placeholder="e.g. Solo" />
        </div>
        <div>
          <label class="field-label">Rank / Tier</label>
          <select id="qeRank">
            ${["Mook","Lieutenant","Mini-Boss","Boss"].map(d=>`<option value="${d}" ${s.classification.rank===d?"selected":""}>${d}</option>`).join("")}
          </select>
        </div>
      </div>
      <div>
        <label class="field-label">Tags (comma-separated)</label>
        <input type="text" id="qeTags" value="${k(s.classification.tags.join(", "))}" placeholder="street, heavy, tactical" />
      </div>
      <div>
        <label class="field-label">Skill Mode</label>
        <select id="qeSkillMode">
          <option value="combatNumbers" ${s.skillMode==="combatNumbers"?"selected":""}>Combat Numbers</option>
          <option value="manual" ${s.skillMode==="manual"?"selected":""}>Manual Skills</option>
        </select>
      </div>
      <div class="grid-2">
        <div><label class="field-label">Combat (CN)</label><input type="number" id="qeCnCombat" min="0" max="24" value="${s.combatNumbers.combat}" /></div>
        <div><label class="field-label">Evasion</label><input type="number" id="qeCnEva" min="0" max="24" value="${s.combatNumbers.evasion}" /></div>
        <div><label class="field-label">Autofire</label><input type="number" id="qeCnAuto" min="0" max="24" value="${s.combatNumbers.autofire}" /></div>
        <div><label class="field-label">Social/Aware</label><input type="number" id="qeCnSoc" min="0" max="24" value="${s.combatNumbers.socialAwareness}" /></div>
        <div><label class="field-label">General</label><input type="number" id="qeCnGen" min="0" max="24" value="${s.combatNumbers.general}" /></div>
      </div>
      <div>
        <label class="field-label">STATs (1–12)</label>
        <div class="grid-2">
          ${ne.map(d=>`
              <div class="row" style="justify-content:space-between">
                <span class="stat-name" style="min-width:44px">${d.toUpperCase()}</span>
                <input type="number" data-qe-stat="${d}" min="1" max="12" value="${s.stats[d]}" style="max-width:86px;min-height:34px;padding:4px 8px" />
              </div>`).join("")}
        </div>
      </div>
      <div class="row" style="justify-content:flex-end">
        <button type="button" id="qeCancel">Cancel</button>
        <button type="button" class="primary" id="qeSave">${t?"Create Archetype":"Save Changes"}</button>
      </div>
    `;const r=l.querySelector("#qeFactionSel"),c=l.querySelector("#qeFactionInp");r.onchange=()=>{c.value=r.value},c.oninput=()=>{r.value=n.factions.includes(c.value)?c.value:""},l.querySelector("#qeCancel").onclick=o.close,l.querySelector("#qeSave").onclick=()=>{const d=l.querySelector("#qeName").value.trim();if(!d)return f("Enter an archetype name");const u=(b,A,L)=>Math.max(A,Math.min(L,Number.isFinite(b)?b:A)),p={combat:u(Number(l.querySelector("#qeCnCombat").value),0,24),evasion:u(Number(l.querySelector("#qeCnEva").value),0,24),autofire:u(Number(l.querySelector("#qeCnAuto").value),0,24),socialAwareness:u(Number(l.querySelector("#qeCnSoc").value),0,24),general:u(Number(l.querySelector("#qeCnGen").value),0,24)},y={};for(const b of ne){const A=l.querySelector(`[data-qe-stat="${b}"]`);y[b]=u(Number(A.value),1,12)}const g=l.querySelector("#qeTags").value.split(",").map(b=>b.trim()).filter(Boolean),x=l.querySelector("#qeRole").value.trim()||"Ganger",S=l.querySelector("#qeSub").value.trim()||`CN ${p.combat} • ${x}`,m={...s,name:d,subtitle:S,stats:y,skillMode:l.querySelector("#qeSkillMode").value,combatNumbers:p,classification:{...s.classification,faction:c.value.trim(),role:x,rank:l.querySelector("#qeRank").value,tags:g}};if(t)n.archetypes.push(m);else{const b=n.archetypes.findIndex(A=>A.id===e.id);b>=0&&(n.archetypes[b]=m)}o.close(),n.notify(),a(),f(t?`Created archetype "${d}"`:`Saved "${d}"`)}})}function Tt(e,a){const t=e.document,s=T("Save Current as Archetype",o=>{o.innerHTML=`
      <div><label class="field-label">Archetype Name</label><input type="text" id="archNameInp" value="${k(t.name)}" placeholder="e.g. Voodoo Boys Netrunner" /></div>
      <div><label class="field-label">Subtitle</label><input type="text" id="archSubInp" placeholder="e.g. CN ${e.combatNumbers?.combat??10} • ${k(e.classification?.role||"Custom")}" /></div>
      <div class="row" style="justify-content:flex-end">
        <button type="button" id="archSaveCancel">Cancel</button>
        <button type="button" class="primary" id="archSaveConfirm">Save Archetype</button>
      </div>
    `,o.querySelector("#archSaveCancel").onclick=s.close,o.querySelector("#archSaveConfirm").onclick=()=>{const l=(o.querySelector("#archNameInp")?.value||"").trim();if(!l)return f("Enter an archetype name");const i=(o.querySelector("#archSubInp")?.value||"").trim()||`CN ${e.combatNumbers?.combat??10} • ${e.classification?.role||"Custom"}`,r=n.extractArchetypeFromDraft(e,{name:l,subtitle:i,isCustom:!0});n.archetypes.push(r),s.close(),n.notify(),a?.(),f(`Saved archetype "${l}"`)}})}function Ia(e){const a=T("Manage Archetypes",t=>{const s=()=>{Ct(t,()=>{t.innerHTML=`
          <div class="row-wrap" style="justify-content:space-between">
            <div class="row-wrap">
              <button type="button" class="xs cyan" id="maSaveCurrent">+ Save Current Mook</button>
              <button type="button" class="xs primary" id="maCreateNew">+ Create New</button>
            </div>
            <button type="button" class="xs amber" id="maResetDefaults">Reset Defaults</button>
          </div>
          <div class="arch-list" id="maList">
            ${n.archetypes.length===0?'<p class="hint">No archetypes left. Create one or tap <strong>Reset Defaults</strong>.</p>':n.archetypes.map((o,l)=>{const i=Array.isArray(o.loadoutItems)&&o.loadoutItems.length>0?o.loadoutItems.length:o.loadoutCatalogIds.length,r=[o.classification.faction||"No Faction",o.classification.role||"No Role",o.classification.rank||"Mook",`CN ${o.combatNumbers.combat}`,`${i} item${i===1?"":"s"}`].join(" • ");return`
                        <div class="item-row" style="flex-direction:column;align-items:stretch;gap:6px">
                          <div class="item-info">
                            <div class="item-name">
                              ${k(o.name)}
                              ${o.isCustom?'<span class="tag-badge tag-custom">CUSTOM</span>':""}
                            </div>
                            <div class="item-sub">${k(o.subtitle)}</div>
                            <div class="hint" style="margin-top:2px">${k(r)}</div>
                          </div>
                          <div class="row-wrap" style="justify-content:flex-end">
                            <button type="button" class="xs cyan" data-ma-qedit="${l}">Quick Edit</button>
                            <button type="button" class="xs primary" data-ma-full="${k(o.id)}">Full Editor</button>
                            <button type="button" class="xs" data-ma-dup="${l}">Dup</button>
                            <button type="button" class="xs" data-ma-del="${l}">Del</button>
                          </div>
                        </div>
                      `}).join("")}
          </div>
        `,t.querySelector("#maSaveCurrent").onclick=()=>{Tt(e,s)},t.querySelector("#maCreateNew").onclick=()=>{nt(null,s)},t.querySelector("#maResetDefaults").onclick=()=>{const o=T("Reset Default Archetypes?",l=>{l.innerHTML=`
              <p style="margin:0;color:var(--muted)">
                This replaces your entire archetype list with the original <strong>${G.length} prebaked archetypes</strong>. Any custom or edited archetypes will be removed.
              </p>
              <div class="row" style="justify-content:flex-end">
                <button type="button" id="rstArchCancel">Cancel</button>
                <button type="button" class="primary" id="rstArchConfirm">Reset Defaults</button>
              </div>
            `,l.querySelector("#rstArchCancel").onclick=o.close,l.querySelector("#rstArchConfirm").onclick=()=>{n.resetDefaultArchetypes(),o.close(),t.isConnected&&s(),f("Reset archetypes to defaults")}})},t.querySelectorAll("[data-ma-qedit]").forEach(o=>{o.onclick=()=>{const l=n.archetypes[Number(o.dataset.maQedit)];l&&nt(l,s)}}),t.querySelectorAll("[data-ma-full]").forEach(o=>{o.onclick=()=>{const l=o.dataset.maFull,i=n.archetypes.find(r=>r.id===l);i&&(Sa(),n.startEditingArchetypeInFullEditor(l),f(`Editing archetype "${i.name}"`))}}),t.querySelectorAll("[data-ma-dup]").forEach(o=>{o.onclick=()=>{const l=Number(o.dataset.maDup),i=n.archetypes[l];if(!i)return;const r=Nt(i);r.id="arch-custom-"+Date.now().toString(36),r.name=`${i.name} (Copy)`,r.isCustom=!0,n.archetypes.splice(l+1,0,r),n.notify(),s(),f(`Duplicated "${i.name}"`)}}),t.querySelectorAll("[data-ma-del]").forEach(o=>{o.onclick=()=>{const l=Number(o.dataset.maDel),i=n.archetypes[l];i&&(n.archetypes.splice(l,1),n.notify(),s(),f(`Deleted archetype "${i.name}"`,{onUndo:()=>{n.archetypes.splice(Math.min(l,n.archetypes.length),0,i),n.notify(),t.isConnected&&s()}}))}})})};return s(),a})}function $a(){T("Manage Factions / Gangs",e=>{e.innerHTML=`
      <div class="row">
        <input type="text" id="inpNewFaction" placeholder="Add new faction or gang..." />
        <button type="button" class="sm cyan" id="btnAddFaction" style="flex-shrink:0">+ Add</button>
      </div>
      <div id="factionListHost" style="display:flex;flex-direction:column;gap:6px"></div>
      <div class="row" style="justify-content:flex-end;padding-top:4px;border-top:1px solid var(--border)">
        <button type="button" class="xs amber" id="btnResetFactions">Reset Defaults</button>
      </div>
    `;const a=e.querySelector("#inpNewFaction"),t=e.querySelector("#btnAddFaction"),s=e.querySelector("#factionListHost"),o=()=>{Ct(e,()=>{s.innerHTML=n.factions.length?n.factions.map((i,r)=>`
                  <div class="item-row">
                    <div class="item-info"><div class="item-name">${k(i)}</div></div>
                    <div class="row" style="flex-shrink:0">
                      <button type="button" class="xs cyan" data-fac-ren="${r}">Rename</button>
                      <button type="button" class="xs" data-fac-del="${r}">Del</button>
                    </div>
                  </div>
                `).join(""):'<p class="hint">No factions left. Add one above or tap <strong>Reset Defaults</strong>.</p>',s.querySelectorAll("[data-fac-ren]").forEach(i=>{i.onclick=()=>{const r=Number(i.dataset.facRen),c=n.factions[r];if(c===void 0)return;const d=T(`Rename "${c}"`,u=>{u.innerHTML=`
                <input type="text" id="facRenInp" value="${k(c)}" />
                <div class="row" style="justify-content:flex-end">
                  <button type="button" id="facRenCancel">Cancel</button>
                  <button type="button" class="primary" id="facRenSave">Save</button>
                </div>
              `,u.querySelector("#facRenCancel").onclick=d.close,u.querySelector("#facRenSave").onclick=()=>{const p=u.querySelector("#facRenInp").value.trim();if(!p)return f("Enter a faction name");if(n.factions.some((g,x)=>x!==r&&g.toLowerCase()===p.toLowerCase()))return f("Faction already exists");n.factions[r]=p;for(const g of n.actorDrafts)g.classification?.faction===c&&(g.classification.faction=p);for(const g of n.archetypes)g.classification.faction===c&&(g.classification.faction=p);n.editingArchetypeDraft?.classification?.faction===c&&(n.editingArchetypeDraft.classification.faction=p),d.close(),n.notify(),e.isConnected&&o(),f(`Renamed to "${p}"`)}})}}),s.querySelectorAll("[data-fac-del]").forEach(i=>{i.onclick=()=>{const r=Number(i.dataset.facDel),c=n.factions[r];c!==void 0&&(n.factions.splice(r,1),n.notify(),o(),f(`Deleted faction "${c}"`,{onUndo:()=>{n.factions.splice(Math.min(r,n.factions.length),0,c),n.notify(),e.isConnected&&o()}}))}})})},l=()=>{const i=a.value.trim();if(i){if(n.factions.some(r=>r.toLowerCase()===i.toLowerCase())){f("Faction already exists");return}n.factions.push(i),a.value="",n.notify(),o(),f(`Added faction "${i}"`)}};t.onclick=l,a.onkeydown=i=>{i.key==="Enter"&&l()},e.querySelector("#btnResetFactions").onclick=()=>{const i=T("Reset Default Factions?",r=>{r.innerHTML=`
          <p style="margin:0;color:var(--muted)">Restore the original premade faction list?</p>
          <div class="row" style="justify-content:flex-end">
            <button type="button" id="rstFacCancel">Cancel</button>
            <button type="button" class="primary" id="rstFacConfirm">Reset Defaults</button>
          </div>
        `,r.querySelector("#rstFacCancel").onclick=i.close,r.querySelector("#rstFacConfirm").onclick=()=>{n.resetDefaultFactions(),i.close(),e.isConnected&&o(),f("Reset factions to defaults")}})},o()})}function xa(e,a){const t=a.document,s=a.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!0};a.classification=s;const o=a.pendingAssets??{usePortraitForToken:!0};a.pendingAssets=o;const l=o.usePortraitForToken!==!1,i=o.portrait?.dataUrl||t.img,r=l?i:o.token?.dataUrl||t.prototypeToken?.texture?.src||t.img,c=!!n.editingArchetypeId,d=n.factions.includes(s.faction)?s.faction:"";e.innerHTML=`
    ${c?"":`
      <div class="card">
        <button type="button" class="collapsible-toggle" id="btnToggleArchList">
          <span>Quick Archetypes (${n.archetypes.length}) ${n.archetypesOpen?"▾":"▸"}</span>
          <span class="collapsible-meta">${n.archetypesOpen?"Tap to apply":"Expand"}</span>
        </button>
        <div class="row-wrap">
          <button type="button" class="xs cyan" id="btnSaveArch">+ Save Current</button>
          <button type="button" class="xs" id="btnCloneNpc">Clone NPC</button>
          <button type="button" class="xs" id="btnManageArch">Manage</button>
        </div>
        <div class="arch-list" id="archListHost" style="${n.archetypesOpen?"":"display:none"}">
          ${n.archetypes.length?n.archetypes.map(m=>`
                  <button type="button" class="arch-list-row" data-arch-id="${k(m.id)}">
                    <div class="info">
                      <div class="name">
                        ${k(m.name)}
                        ${m.isCustom?'<span class="tag-badge tag-custom">CUSTOM</span>':""}
                      </div>
                      <div class="sub">${k(m.subtitle)}</div>
                    </div>
                    <span class="collapsible-meta">Apply</span>
                  </button>
                `).join(""):'<p class="hint">No archetypes. Tap <strong>Manage</strong> to create or reset defaults.</p>'}
        </div>
      </div>
    `}

    <div class="card">
      <div class="card-header"><span class="card-title">Identity &amp; Classification</span></div>
      <div>
        <label class="field-label">${c?"Archetype Name":"Actor Name (GM Sidebar)"}</label>
        <div class="row">
          <input type="text" id="inpActorName" value="${k(t.name)}" />
          <button type="button" class="sm" id="btnRollName" title="Random Street Handle">🎲</button>
        </div>
      </div>
      <div>
        <label class="field-label">Token Name (Player-Facing / Alias)</label>
        <input type="text" id="inpTokenName" placeholder="e.g. Armed Ganger (leave blank to use Actor Name)" value="${k(t.prototypeToken?.name&&t.prototypeToken.name!==t.name?t.prototypeToken.name:"")}" />
        <div class="hint">Shown to players on the TV; falls back to Actor Name if blank.</div>
      </div>
      <div>
        <div class="row" style="justify-content:space-between;margin-bottom:4px">
          <label class="field-label" style="margin:0">Faction / Gang</label>
          <button type="button" class="xs" id="btnManageFactions">Manage</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <select id="selFaction">
            <option value="">-- Custom / None --</option>
            ${n.factions.map(m=>`<option value="${k(m)}" ${d===m?"selected":""}>${k(m)}</option>`).join("")}
          </select>
          <input type="text" id="inpFaction" value="${k(s.faction)}" placeholder="Or type custom faction..." />
        </div>
      </div>
      <div>
        <label class="field-label">Role / Type</label>
        <input type="text" id="inpRole" value="${k(s.role)}" placeholder="e.g. Solo" />
      </div>
      <div>
        <label class="field-label">Rank / Tier</label>
        <div class="segmented" id="rankSeg">
          ${["Mook","Lieutenant","Mini-Boss","Boss"].map(m=>`<button type="button" class="${s.rank===m?"active":""}" data-rank="${m}">${m}</button>`).join("")}
        </div>
      </div>
      <div>
        <label class="field-label">Tags</label>
        <div class="row">
          <input type="text" id="inpTag" placeholder="Add tag (e.g. heavy, stealth)..." />
          <button type="button" class="sm" id="btnAddTag">Add</button>
        </div>
        <div class="row-wrap" style="margin-top:6px" id="tagList">
          ${s.tags.map((m,b)=>`<span class="chip active" data-rm-tag="${b}">${k(m)} ×</span>`).join("")}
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
            ${i&&(i.startsWith("data:")||i.startsWith("http"))?`<img src="${k(i)}" alt="Portrait" />`:`<span>${k(String(i||"").split("/").pop()||"Default")}</span>`}
          </div>
          <div class="row">
            <label class="sm" style="flex:1; background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:5px 8px; text-align:center; cursor:pointer; font-size:11px; font-weight:600">
              Pick File
              <input type="file" id="filePortrait" accept="image/*" style="display:none" />
            </label>
            <button type="button" class="xs" id="btnClearPortrait">Clear</button>
          </div>
          <input type="text" id="inpPortraitPath" style="font-size:11px; min-height:32px; padding:4px 6px" value="${k(t.img)}" placeholder="Foundry path..." />
          ${o.portrait?`<div class="hint" style="color:var(--cyan)">Staged WebP: ${k(o.portrait.filename)}</div>`:""}
        </div>

        <div class="media-box">
          <span class="field-label">Token (prototypeToken)</span>
          <div class="media-preview">
            ${r&&(r.startsWith("data:")||r.startsWith("http"))?`<img src="${k(r)}" alt="Token" />`:`<span>${k(String(r||"").split("/").pop()||"Default")}</span>`}
          </div>
          <div class="row">
            <label class="sm" style="flex:1; background:var(--panel-2); border:1px solid var(--border); border-radius:6px; padding:5px 8px; text-align:center; cursor:pointer; font-size:11px; font-weight:600; ${l?"opacity:0.45;pointer-events:none":""}">
              Pick File
              <input type="file" id="fileToken" accept="image/*" style="display:none" ${l?"disabled":""} />
            </label>
            <button type="button" class="xs" id="btnClearToken" ${l?"disabled":""}>Clear</button>
          </div>
          <input type="text" id="inpTokenPath" ${l?"disabled":""} style="font-size:11px; min-height:32px; padding:4px 6px" value="${k(l?t.img:t.prototypeToken?.texture?.src||t.img)}" placeholder="Foundry path..." />
          ${o.token&&!l?`<div class="hint" style="color:var(--cyan)">Staged WebP: ${k(o.token.filename)}</div>`:""}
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
            <button type="button" class="${t.prototypeToken?.disposition===-1?"active-red":""}" data-disp="-1">Hostile</button>
            <button type="button" class="${t.prototypeToken?.disposition===0?"active":""}" data-disp="0">Neutral</button>
            <button type="button" class="${t.prototypeToken?.disposition===1?"active":""}" data-disp="1">Friendly</button>
          </div>
        </div>
        <div>
          <label class="field-label">Token Link</label>
          <div class="segmented" id="linkSeg">
            <button type="button" class="${t.prototypeToken?.actorLink?"":"active"}" data-link="false">Unlinked</button>
            <button type="button" class="${t.prototypeToken?.actorLink?"active":""}" data-link="true">Linked</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">STATs</span>
        <button type="button" class="xs" id="btnNudgeStats">🎲 Nudge Stats (±1)</button>
      </div>
      <div class="stats-grid" id="statsGrid">
        ${ne.map(m=>`
          <div class="stat-cell">
            <span class="stat-name">${m.toUpperCase()}</span>
            <div class="stepper">
              <button type="button" data-stat-step="${m}" data-delta="-1">−</button>
              <span class="num">${t.system.stats[m].value}</span>
              <button type="button" data-stat-step="${m}" data-delta="1">+</button>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;const u=e.querySelector("#btnToggleArchList"),p=e.querySelector("#archListHost");u&&p&&(u.onclick=()=>{n.archetypesOpen=!n.archetypesOpen,p.style.display=n.archetypesOpen?"":"none",u.innerHTML=`
        <span>Quick Archetypes (${n.archetypes.length}) ${n.archetypesOpen?"▾":"▸"}</span>
        <span class="collapsible-meta">${n.archetypesOpen?"Tap to apply":"Expand"}</span>
      `}),e.querySelectorAll("[data-arch-id]").forEach(m=>{m.onclick=()=>{const b=n.archetypes.find(q=>q.id===m.dataset.archId);if(!b)return;const A=n.createDraftFromArchetype(b,t.name);A.forgeId=a.forgeId,A.foundryId=a.foundryId;const L=n.actorDrafts.findIndex(q=>q.forgeId===a.forgeId);L>=0&&(n.actorDrafts[L]=A),n.notify(),f(`Applied archetype "${b.name}"`)}}),e.querySelector("#btnSaveArch")?.addEventListener("click",()=>{Tt(a)}),e.querySelector("#btnCloneNpc")?.addEventListener("click",()=>{const m=n.getSyncedActors(),b=T("Clone Synced Foundry NPC",A=>{if(m.length===0){A.innerHTML='<p class="hint">No Foundry Actors loaded yet. Go to <strong>Import</strong> to load your <code>.redforge.gz</code> bundle (or use <strong>Sync</strong> on your LAN server).</p>';return}A.innerHTML=`
        <input type="text" id="npcSearch" placeholder="Search synced actors..." />
        <div class="hint" id="npcCountHint" style="margin:0"></div>
        <div id="npcList" style="display:flex;flex-direction:column;gap:6px"></div>
      `;let L=be;const q=A.querySelector("#npcCountHint"),re=A.querySelector("#npcList"),H=J=>{const ce=J.trim().toLowerCase(),de=ce?m.filter($=>$.doc.name.toLowerCase().includes(ce)):m,D=de.slice(0,L),h=Math.max(0,de.length-D.length);q.textContent=`Showing ${D.length.toLocaleString()} of ${de.length.toLocaleString()} actor(s)`,re.innerHTML=`
          ${D.map(($,w)=>`
            <div class="item-row">
              <div class="item-info">
                <div class="item-name">${k($.doc.name)}</div>
                <div class="item-sub">${k($.packLabel)} • ${k($.doc.type)}</div>
              </div>
              <button type="button" class="xs cyan" data-pick-npc="${w}">Load Copy</button>
            </div>
          `).join("")}
          ${h>0?`<button type="button" id="btnNpcMore">Show ${Math.min(be,h)} more (${h.toLocaleString()} remaining)</button>`:""}
          ${D.length===0?'<p class="hint">No matching actors.</p>':""}
        `,re.querySelectorAll("[data-pick-npc]").forEach($=>{$.onclick=()=>{const w=D[Number($.dataset.pickNpc)];if(!w)return;const M=Re(w.doc,{mode:"copy"});n.actorDrafts.push(M),n.activeActorId=M.forgeId,b.close(),n.notify(),f(`Cloned "${w.doc.name}"`)}}),re.querySelector("#btnNpcMore")?.addEventListener("click",()=>{L+=be,H(J)})};H(""),A.querySelector("#npcSearch").oninput=J=>{L=be,H(J.target.value)}})}),e.querySelector("#btnManageArch")?.addEventListener("click",()=>{Ia(a)});const y=m=>{if(n.editingArchetypeId){const b=document.getElementById("archEditBannerName");b&&(b.textContent=m||"Archetype")}else{const b=document.querySelector(`#draftSelect option[value="${CSS.escape(a.forgeId)}"]`);b&&(b.textContent=m)}};e.querySelector("#inpActorName").oninput=m=>{t.name=m.target.value,a.name=t.name,y(t.name),n.saveOnly()},e.querySelector("#btnRollName").onclick=()=>{t.name=et[Math.floor(Math.random()*et.length)],a.name=t.name,n.notify()},e.querySelector("#inpTokenName").oninput=m=>{t.prototypeToken={...t.prototypeToken??{},name:m.target.value},n.saveOnly()};const g=e.querySelector("#selFaction"),x=e.querySelector("#inpFaction");g.onchange=()=>{s.faction=g.value,x.value=g.value,n.saveOnly()},x.oninput=()=>{s.faction=x.value,g.value=n.factions.includes(s.faction)?s.faction:"",n.saveOnly()},e.querySelector("#btnManageFactions").onclick=()=>{$a()},e.querySelector("#inpRole").oninput=m=>{s.role=m.target.value,n.saveOnly()},e.querySelectorAll("[data-rank]").forEach(m=>{m.onclick=()=>{s.rank=m.dataset.rank||"Mook",n.notify()}});const S=()=>{const b=(e.querySelector("#inpTag")?.value||"").trim();b&&(s.tags.includes(b)||s.tags.push(b),a.tags=[...s.tags],n.notify())};e.querySelector("#btnAddTag").onclick=S,e.querySelector("#inpTag").onkeydown=m=>{m.key==="Enter"&&S()},e.querySelectorAll("[data-rm-tag]").forEach(m=>{m.onclick=()=>{s.tags.splice(Number(m.dataset.rmTag),1),a.tags=[...s.tags],n.notify()}}),e.querySelector("#chkEchoNotes").onchange=m=>{s.echoToNotes=m.target.checked,n.notify()},e.querySelector("#filePortrait").onchange=async m=>{const b=m.target.files?.[0];b&&(o.portrait=await Oe(b,512),n.notify(),f("Staged portrait WebP for Foundry"))},e.querySelector("#btnClearPortrait").onclick=()=>{o.portrait=null,n.notify()},e.querySelector("#inpPortraitPath").oninput=m=>{t.img=m.target.value,n.saveOnly()},e.querySelector("#fileToken").onchange=async m=>{const b=m.target.files?.[0];b&&(o.token=await Oe(b,256),n.notify(),f("Staged token WebP for Foundry"))},e.querySelector("#btnClearToken").onclick=()=>{o.token=null,n.notify()},e.querySelector("#inpTokenPath").oninput=m=>{t.prototypeToken={...t.prototypeToken??{},texture:{src:m.target.value}},n.saveOnly()},e.querySelector("#chkUsePortrait").onchange=m=>{o.usePortraitForToken=m.target.checked,n.notify()},e.querySelectorAll("[data-disp]").forEach(m=>{m.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},disposition:Number(m.dataset.disp)},n.notify()}}),e.querySelectorAll("[data-link]").forEach(m=>{m.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},actorLink:m.dataset.link==="true"},n.notify()}}),e.querySelectorAll("[data-stat-step]").forEach(m=>{m.onclick=()=>{const b=m.dataset.statStep,A=Number(m.dataset.delta),L=t.system.stats[b].value,q=Math.max(1,Math.min(12,L+A));t.system.stats[b].value=q,(b==="emp"||b==="luck")&&(t.system.stats[b].max=q),a.skillMode==="combatNumbers"&&a.combatNumbers&&se(t,a.combatNumbers),U(t,{resetHpToMax:!0,resetHumanityToMax:!0}),n.notify()}}),e.querySelector("#btnNudgeStats").onclick=()=>{for(const m of ne){const b=Math.floor(Math.random()*3)-1,A=Math.max(2,Math.min(10,t.system.stats[m].value+b));t.system.stats[m].value=A,(m==="emp"||m==="luck")&&(t.system.stats[m].max=A)}a.skillMode==="combatNumbers"&&a.combatNumbers&&se(t,a.combatNumbers),U(t,{resetHpToMax:!0,resetHumanityToMax:!0}),n.notify(),f("Nudged STATs (±1)")}}const V=50,it=[{key:"all",label:"All Categories"},{key:"favorites",label:"★ Favorites"},{key:"myForged",label:"My Forged"},{key:"weapon",label:"Weapons"},{key:"armor",label:"Armor"},{key:"cyberware",label:"Cyberware"},{key:"itemUpgrade",label:"Upgrades"},{key:"gear",label:"Gear & Vehicles"},{key:"ammo",label:"Ammo"},{key:"netrunning",label:"Netrunning"},{key:"style",label:"Drugs & Style"}],Ca=new Set(["neuralWare","cyberEye","cyberArm","cyberLeg","cyberAudioSuite"]),Na=new Set(["p","br","strong","b","em","i","u","s","ul","ol","li","blockquote","h1","h2","h3","h4","table","thead","tbody","tr","th","td","code","pre","span","div","hr"]);function I(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ta(e){if(!e||!e.trim())return"";const a=e.replace(/@(?:UUID|Compendium|JournalEntry|Actor|Item)\[[^\]]*\]\{([^}]*)\}/g,"$1").replace(/@(?:UUID|Compendium|JournalEntry|Actor|Item)\[[^\]]*\]/g,""),s=new DOMParser().parseFromString(a,"text/html"),o=l=>{if(l.nodeType===Node.TEXT_NODE)return I(l.textContent??"");if(l.nodeType!==Node.ELEMENT_NODE)return"";const i=l,r=i.tagName.toLowerCase();if(r==="script"||r==="style"||r==="iframe"||r==="object")return"";if(r==="br"||r==="hr")return`<${r}>`;const c=Array.from(i.childNodes).map(o).join("");return Na.has(r)?`<${r}>${c}</${r}>`:c};return Array.from(s.body.childNodes).map(o).join("").trim()}function La(e){const a=e.document.system??{},t=[],s=(o,l)=>{l==null||l===""||l===!1||t.push({label:o,value:String(l)})};if(e.type==="weapon"){s("Damage",a.damage),s("ROF",a.rof),s("Weapon Skill",a.weaponSkill),s("Weapon Type",a.weaponType||e.subtype);const o=a.ammoVariety;Array.isArray(o)&&o.length>0&&s("Ammo Variety",o.join(", "));const l=a.fireModes;l?.autoFire&&s("Autofire",l.autoFire),l?.suppressiveFire&&s("Suppressive","Yes"),s("Quality",a.quality),s("Hands",a.handsReq)}else if(e.type==="armor"){const o=a.bodyLocation?.sp,l=a.headLocation?.sp,i=a.shieldHitPoints?.max;(a.isBodyLocation||o)&&s("Body SP",o??0),(a.isHeadLocation||l)&&s("Head SP",l??0),(a.isShield||i)&&s("Shield HP",i??0),a.penalty&&s("Armor Penalty",`-${a.penalty}`)}else if(e.type==="cyberware"){s("Cyberware Type",a.type||e.subtype);const o=a.humanityLoss;o&&(o.static||o.roll)&&s("Humanity Loss",`${o.static??0} (${o.roll||"static"})`),s("Install",a.installLocation);const l=a.installedItems?.slots;l&&s("Option Slots",l),a.isFoundational&&s("Foundational","Yes"),a.size&&s("Size",a.size),a.isWeapon&&a.damage&&s("Weapon Damage",a.damage)}else if(e.type==="program"){s("Class",a.class),s("ATK",a.atk),s("DEF",a.def),s("SPD",a.spd),s("PER",a.per);const o=a.rez?.max;o&&s("REZ",o);const l=a.damage;l?.standard&&s("Damage",l.standard),l?.blackIce&&s("vs Black ICE",l.blackIce)}else if(e.type==="cyberdeck"){s("Quality",a.quality);const o=a.installedItems?.slots;o&&s("Slots",o),s("Install",a.installLocation)}else e.type==="ammo"?(s("Variety",a.variety),s("Ammo Type",a.type),s("Amount",a.amount),s("Ablation",a.ablationValue)):e.type==="itemUpgrade"?(s("Upgrade For",a.type),s("Slots Used",a.size),s("Install",a.installLocation)):e.type==="vehicle"?(s("SDP",a.sdp),s("Seats",a.seats),s("Combat Speed",a.speedCombat),s("Narrative Speed",a.speedNarrative)):e.type==="clothing"?(s("Style",a.style),s("Slot",a.type)):e.type==="drug"?s("Amount",a.amount):(s("Type",e.subtype),a.amount&&s("Amount",a.amount));return t}function Da(e,a,t,s){const o=l=>{if(n.addItemDocToActor(e,a.document,a.catalogId),a.type==="weapon"){const i=a.document.system;i.isRanged&&i.ammoVariety?.length&&(n.lastAddedWeaponBanner={name:a.name,ammoVariety:i.ammoVariety[0]})}n.notify(),s?.onAdded?.(),f(l||(s?.targetName?`Added ${a.name} to ${s.targetName}`:`Added ${a.name}`))};if(a.type==="cyberware"){const l=a.document.system;if((!!a.requiresFoundation||!l.isFoundational&&!l.core&&!!(l.type&&Ca.has(l.type)))&&l.type&&!e.items.some(c=>c.type==="cyberware"&&c.system.isFoundational&&c.system.type===l.type)){const c=a.requiresFoundation?t.find(d=>d.foundationKey===a.requiresFoundation):t.find(d=>d.type==="cyberware"&&!!d.document.system?.isFoundational&&d.document.system?.type===l.type);if(c){const d=T("Foundation Required",u=>{u.innerHTML=`
              <p style="margin:0;color:var(--muted)">
                <strong>${I(a.name)}</strong> requires <strong>${I(c.name)}</strong> (${c.price.toLocaleString()} eb). Install both?
              </p>
              <div class="row" style="justify-content:flex-end;flex-wrap:wrap">
                <button id="cwOnly">Add Option Only</button>
                <button class="primary" id="cwBoth">Install Both</button>
              </div>
            `,u.querySelector("#cwOnly").onclick=()=>{d.close(),o()},u.querySelector("#cwBoth").onclick=()=>{n.addItemDocToActor(e,c.document,c.catalogId),d.close(),o(s?.targetName?`Installed ${c.name} + ${a.name} on ${s.targetName}`:`Installed ${c.name} + ${a.name}`)}});return}}}o()}function Ma(e,a={}){const t=e.document.system??{},s=String(t.brand??"").trim(),o=Ta(String(t.description?.value??"")),l=La(e),i=Array.isArray(t.sources)&&t.sources.length?t.sources.map(u=>`${u.book||"Source"}${u.page?` p.${u.page}`:""}`).join(" • "):"",r=e.document.img&&(e.document.img.startsWith("data:")||e.document.img.startsWith("http"))?e.document.img:"",c=a.targetDraft?.name||"",d=T("Item Details",u=>{const p=n.isCatalogFavorite(e.catalogId);u.innerHTML=`
      <div class="detail-header">
        <div class="detail-icon">
          ${r?`<img src="${I(r)}" alt="${I(e.name)}" />`:`<span>${I(e.type.slice(0,3))}</span>`}
        </div>
        <div style="flex:1;min-width:0">
          <div style="font-size:15px;font-weight:800;line-height:1.25">
            ${I(e.name)}
            ${e.isMyForged?'<span class="tag-badge tag-custom">FORGED</span>':""}
          </div>
          <div class="hint" style="margin-top:2px">
            ${I(e.subtype)} • <strong>${e.price.toLocaleString()} eb</strong>
          </div>
          <div class="hint" style="margin-top:2px">
            Pack: ${I(e.packLabel)}${s?` • Brand: ${I(s)}`:""}
          </div>
        </div>
      </div>

      ${l.length?`<div class="detail-stats-grid">
              ${l.map(x=>`
                <div class="detail-stat-pill">
                  <span class="lbl">${I(x.label)}</span>
                  <span class="val">${I(x.value)}</span>
                </div>`).join("")}
            </div>`:""}

      ${o?`<div class="item-desc-box">${o}</div>`:'<div class="hint">No description available for this item.</div>'}

      ${i?`<div class="hint">Ref: ${I(i)}</div>`:""}

      <div class="grid-2">
        <button id="detFavBtn" class="${p?"amber":""}">
          ${p?"★ Favorited":"☆ Favorite"}
        </button>
        <button id="detAddBtn" class="primary">
          ${c?`+ Add to ${I(c)}`:"+ Add to Mook"}
        </button>
      </div>
    `;const y=u.querySelector("#detFavBtn");y.onclick=()=>{const x=n.toggleCatalogFavorite(e.catalogId);y.className=x?"amber":"",y.textContent=x?"★ Favorited":"☆ Favorite",a.onFavoriteToggled?.(x)};const g=u.querySelector("#detAddBtn");a.onAddRequested?g.onclick=()=>{d.close(),a.onAddRequested?.()}:g.disabled=!0})}function Lt(e,a){const t=n.getMergedItemCatalog(),s=n.getCatalogStats(),o=n.catalogFilter,l=a.targetDraft??null,i=l?l.document:null;let r=V;const c=new Map;for(const h of t){const $=c.get(h.packId);$?$.count++:c.set(h.packId,{packId:h.packId,label:h.packLabel,count:1})}const d=Array.from(c.values()).sort((h,$)=>h.label.localeCompare($.label));o.pack!=="all"&&!c.has(o.pack)&&(o.pack="all"),e.innerHTML=`
    ${a.mode==="loadout-modal"&&i?'<div id="catCostBarHost"></div>':""}
    <div id="catStatusBanner" class="catalog-status-banner ${s.isSynced?"":"fallback"}"></div>
    <div class="row">
      <input type="text" id="catSearch" placeholder="Search items, subtypes, brands..." value="${I(o.search)}" />
      <button type="button" class="sm" id="catSearchClear" title="Clear search" style="${o.search?"":"display:none"}">✕</button>
    </div>
    <button type="button" class="collapsible-toggle" id="btnToggleCatFilters">
      <span id="catFiltersToggleLbl"></span>
      <span class="collapsible-meta" id="catFiltersMeta"></span>
    </button>
    <div id="catFiltersPanel" class="cat-filters-panel" style="${n.catalogFiltersOpen?"":"display:none"}">
      <div>
        <label class="field-label">Category</label>
        <select id="catCategory">
          ${it.map(h=>`<option value="${I(h.key)}" ${o.tab===h.key?"selected":""}>${I(h.label)}</option>`).join("")}
        </select>
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Sort</label>
          <select id="catSort">
            <option value="name-asc" ${o.sort==="name-asc"?"selected":""}>Name A–Z</option>
            <option value="name-desc" ${o.sort==="name-desc"?"selected":""}>Name Z–A</option>
            <option value="price-asc" ${o.sort==="price-asc"?"selected":""}>Price Low→High</option>
            <option value="price-desc" ${o.sort==="price-desc"?"selected":""}>Price High→Low</option>
            <option value="subtype" ${o.sort==="subtype"?"selected":""}>Subtype</option>
            <option value="pack" ${o.sort==="pack"?"selected":""}>Source Pack</option>
          </select>
        </div>
        <div>
          <label class="field-label">Source Pack</label>
          <select id="catPack">
            <option value="all" ${o.pack==="all"?"selected":""}>All Packs (${t.length.toLocaleString()})</option>
            ${d.map(h=>`<option value="${I(h.packId)}" ${o.pack===h.packId?"selected":""}>${I(h.label)} (${h.count})</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="row" style="justify-content:flex-end">
        <button type="button" class="xs" id="btnResetCatFilters">Reset Filters</button>
      </div>
    </div>
    <div id="catResultsHost" style="display:flex;flex-direction:column;gap:6px"></div>
  `;const u=e.querySelector("#catCostBarHost"),p=e.querySelector("#catStatusBanner"),y=e.querySelector("#catSearch"),g=e.querySelector("#catSearchClear"),x=e.querySelector("#btnToggleCatFilters"),S=e.querySelector("#catFiltersToggleLbl"),m=e.querySelector("#catFiltersMeta"),b=e.querySelector("#catFiltersPanel"),A=e.querySelector("#catCategory"),L=e.querySelector("#catSort"),q=e.querySelector("#catPack"),re=e.querySelector("#btnResetCatFilters"),H=e.querySelector("#catResultsHost"),J=()=>{if(!u||!i)return;const h=kt(i);u.innerHTML=`
      <div class="cost-bar" style="position:sticky;top:0;z-index:5">
        <div class="cost-box cw"><span class="lbl">Cyberware</span><span class="val">${h.cyberwareEb.toLocaleString()} eb <span style="font-size:11px;color:var(--muted)">(HL -${h.cyberwareHl})</span></span></div>
        <div class="cost-box"><span class="lbl">Gear &amp; Other</span><span class="val">${h.otherEb.toLocaleString()} eb</span></div>
      </div>
    `},ce=()=>{S.textContent=`Filters ${n.catalogFiltersOpen?"▾":"▸"}`;const h=[];if(o.tab!=="all"){const $=it.find(w=>w.key===o.tab)?.label??o.tab;h.push($)}if(o.pack!=="all"){const $=c.get(o.pack)?.label??o.pack;h.push($)}o.sort!=="name-asc"&&h.push("Sorted"),m.textContent=h.length?h.join(" • "):"All • A–Z"},de=()=>{const h=o.search.trim().toLowerCase(),$=t.filter(w=>{if(o.tab==="favorites"){if(!n.isCatalogFavorite(w.catalogId))return!1}else if(o.tab==="myForged"){if(!w.isMyForged)return!1}else if(o.tab==="gear"){if(!["gear","vehicle"].includes(w.type))return!1}else if(o.tab==="netrunning"){if(!["cyberdeck","program","netarch"].includes(w.type))return!1}else if(o.tab==="style"){if(!["drug","clothing"].includes(w.type))return!1}else if(o.tab!=="all"&&w.type!==o.tab)return!1;if(o.pack!=="all"&&w.packId!==o.pack)return!1;if(h){const M=String(w.document.system?.brand??"").toLowerCase();if(!w.name.toLowerCase().includes(h)&&!w.subtype.toLowerCase().includes(h)&&!w.packLabel.toLowerCase().includes(h)&&!M.includes(h))return!1}return!0});return $.sort((w,M)=>o.sort==="name-asc"?w.name.localeCompare(M.name):o.sort==="name-desc"?M.name.localeCompare(w.name):o.sort==="price-asc"?w.price-M.price:o.sort==="price-desc"?M.price-w.price:o.sort==="subtype"?w.subtype.localeCompare(M.subtype)||w.name.localeCompare(M.name):w.packLabel.localeCompare(M.packLabel)||w.name.localeCompare(M.name)),$},D=()=>{ce();const h=de(),$=h.slice(0,r),w=Math.max(0,h.length-$.length);if(s.isSynced?p.innerHTML=`
        <span>Showing <strong>${$.length.toLocaleString()}</strong> of <strong>${h.length.toLocaleString()}</strong> matching (${t.length.toLocaleString()} items across <strong>${d.length}</strong> packs)</span>
      `:(p.innerHTML=`
        <span>Offline fallback: <strong>${s.fallbackCount} items</strong> — load <code>.redforge.gz</code> in Import</span>
        ${a.mode==="standalone"?'<button type="button" class="xs amber" id="btnGoImportFromCat">Open Import</button>':""}
      `,p.querySelector("#btnGoImportFromCat")?.addEventListener("click",()=>{a.onGoToImport?a.onGoToImport():(n.section="import",n.notify())})),$.length===0){H.innerHTML=`<p class="hint" style="margin:6px 0">${o.tab==="favorites"?"No favorite items yet. Tap ☆ on any item to save it here.":"No matching items."}</p>`;return}const M=$.map(C=>{const P=n.isCatalogFavorite(C.catalogId);return`
          <div class="cat-row" data-cat-row="${I(C.catalogId)}">
            <button type="button" class="fav-btn ${P?"active":""}" data-fav-cat="${I(C.catalogId)}" title="${P?"Remove favorite":"Add favorite"}">${P?"★":"☆"}</button>
            <div class="item-info" data-inspect-cat="${I(C.catalogId)}">
              <div class="item-name">${I(C.name)} ${C.isMyForged?'<span class="tag-badge tag-custom">FORGED</span>':""}</div>
              <div class="item-sub">${I(C.subtype)} • ${C.price.toLocaleString()} eb • ${I(C.packLabel)}</div>
            </div>
            ${i?`<button type="button" class="sm cyan" data-add-cat="${I(C.catalogId)}" style="flex-shrink:0">+ Add</button>`:""}
          </div>
        `}).join("");H.innerHTML=`
      ${M}
      ${w>0?`<button type="button" id="btnCatLoadMore">Show ${Math.min(V,w)} more (${w.toLocaleString()} remaining)</button>`:""}
    `;const Ye=C=>{!i||!l||Da(i,C,t,{targetName:a.mode==="standalone"?l.name:void 0,onAdded:()=>{J()}})};H.querySelectorAll("[data-fav-cat]").forEach(C=>{C.onclick=P=>{P.stopPropagation();const W=C.dataset.favCat,O=n.toggleCatalogFavorite(W);C.classList.toggle("active",O),C.textContent=O?"★":"☆",C.title=O?"Remove favorite":"Add favorite",o.tab==="favorites"&&!O&&D()}}),H.querySelectorAll("[data-inspect-cat]").forEach(C=>{C.onclick=()=>{const P=t.find(W=>W.catalogId===C.dataset.inspectCat);P&&Ma(P,{targetDraft:l,onFavoriteToggled:W=>{const O=H.querySelector(`[data-fav-cat="${CSS.escape(P.catalogId)}"]`);O&&(O.classList.toggle("active",W),O.textContent=W?"★":"☆"),o.tab==="favorites"&&D()},onAddRequested:i?()=>Ye(P):void 0})}}),H.querySelectorAll("[data-add-cat]").forEach(C=>{C.onclick=P=>{P.stopPropagation();const W=t.find(O=>O.catalogId===C.dataset.addCat);W&&Ye(W)}}),H.querySelector("#btnCatLoadMore")?.addEventListener("click",()=>{r+=V,D()})};y.oninput=h=>{o.search=h.target.value,g.style.display=o.search?"":"none",r=V,D()},g.onclick=()=>{o.search="",y.value="",g.style.display="none",r=V,D(),y.focus()},x.onclick=()=>{n.catalogFiltersOpen=!n.catalogFiltersOpen,b.style.display=n.catalogFiltersOpen?"":"none",ce()},A.onchange=()=>{o.tab=A.value,r=V,D()},L.onchange=()=>{o.sort=L.value,r=V,D()},q.onchange=()=>{o.pack=q.value,r=V,D()},re.onclick=()=>{o.tab="all",o.sort="name-asc",o.pack="all",o.search="",A.value="all",L.value="name-asc",q.value="all",y.value="",g.style.display="none",r=V,D()},J(),D()}function qa(e){const a=n.getActiveActorDraft();e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">Catalog Browser</span>
        <span class="hint" style="margin:0">Quick Add → <strong>${I(a?.name||"Active Mook")}</strong></span>
      </div>
      <div id="standaloneCatalogHost" style="display:flex;flex-direction:column;gap:8px"></div>
    </div>
  `;const t=e.querySelector("#standaloneCatalogHost");Lt(t,{mode:"standalone",targetDraft:a,onGoToImport:()=>{n.section="import",n.notify()}})}function ve(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fa(e,a){const t=a.document,s=kt(t),o=t.items.filter(i=>i.type!=="skill"&&i.type!=="role"&&i.type!=="criticalInjury"&&!(i.type==="cyberware"&&i.system.core)),l=[{label:"Weapons",items:o.filter(i=>i.type==="weapon")},{label:"Armor",items:o.filter(i=>i.type==="armor")},{label:"Cyberware",items:o.filter(i=>i.type==="cyberware")},{label:"Ammo",items:o.filter(i=>i.type==="ammo")},{label:"Gear, Netrunning & Other",items:o.filter(i=>!["weapon","armor","cyberware","ammo"].includes(i.type))}];e.innerHTML=`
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

    ${n.lastAddedWeaponBanner?`
      <div class="card" style="border-color:var(--cyan); background:var(--cyan-dim)">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap">
          <div style="font-size:12px"><strong>${ve(n.lastAddedWeaponBanner.name)}</strong> uses ${ve(n.lastAddedWeaponBanner.ammoVariety)}.</div>
          <div class="row">
            <button class="xs cyan" id="btnAddBasicAmmo">+ 10x Basic Ammo</button>
            <button class="xs ghost" id="btnDismissAmmo">×</button>
          </div>
        </div>
      </div>
    `:""}

    <button class="primary" id="btnOpenCatalog">+ Add from Catalog</button>

    ${l.map(i=>i.items.length?`
        <div class="card">
          <div class="card-header"><span class="card-title">${i.label} (${i.items.length})</span></div>
          ${i.items.map(r=>{const c=r.system,d=Math.max(1,Number(c.amount??1)),u=Number(c.price?.market??0)*d,p=c.equipped==="equipped";return`
                <div class="item-row ${r.type==="cyberware"&&!c.isFoundational?"child":""}">
                  <div class="item-info">
                    <div class="item-name">${ve(r.name)}</div>
                    <div class="item-sub">${ve(r.type)} • ${u.toLocaleString()} eb ${c.humanityLoss?.static?`• HL ${c.humanityLoss.static}`:""}</div>
                  </div>
                  <div class="row" style="flex-shrink:0">
                    ${r.type==="weapon"||r.type==="armor"?`<button class="xs ${p?"cyan":""}" data-eq="${r._id}">${p?"Equipped":"Carried"}</button>`:""}
                    ${["ammo","gear","drug"].includes(r.type)?`<div class="stepper">
                            <button data-qty="${r._id}" data-d="-1">−</button>
                            <span class="num">${d}</span>
                            <button data-qty="${r._id}" data-d="1">+</button>
                          </div>`:""}
                    <button class="xs" data-rm-item="${r._id}">×</button>
                  </div>
                </div>
              `}).join("")}
        </div>
      `:"").join("")}
  `,e.querySelector("#btnOpenCatalog").onclick=()=>{T("Browse Catalog",i=>{Lt(i,{mode:"loadout-modal",targetDraft:a})})},e.querySelector("#btnDismissAmmo")?.addEventListener("click",()=>{n.lastAddedWeaponBanner=null,n.notify()}),e.querySelector("#btnAddBasicAmmo")?.addEventListener("click",()=>{const i=n.lastAddedWeaponBanner?.ammoVariety,c=n.getMergedItemCatalog().find(d=>d.type==="ammo"&&d.document.system.variety===i);c?(n.addItemDocToActor(t,c.document,c.catalogId),f(`Added ${c.name}`)):f("No matching ammo found in catalog"),n.lastAddedWeaponBanner=null,n.notify()}),e.querySelectorAll("[data-eq]").forEach(i=>{i.onclick=()=>{const r=t.items.find(d=>d._id===i.dataset.eq);if(!r)return;const c=r.system;c.equipped=c.equipped==="equipped"?"carried":"equipped",U(t),n.notify()}}),e.querySelectorAll("[data-qty]").forEach(i=>{i.onclick=()=>{const r=t.items.find(d=>d._id===i.dataset.qty);if(!r)return;const c=r.system;c.amount=Math.max(1,Number(c.amount??1)+Number(i.dataset.d)),n.notify()}}),e.querySelectorAll("[data-rm-item]").forEach(i=>{i.onclick=()=>{const r=i.dataset.rmItem,c=t.items.find(p=>p._id===r);if(!c)return;const d=JSON.parse(JSON.stringify(t.items)),u=[...t.system.installedItems.list];t.items=t.items.filter(p=>p._id!==r),t.system.installedItems.list=t.system.installedItems.list.filter(p=>p!==r);for(const p of t.items){const y=p.system?.installedItems;y&&Array.isArray(y.list)&&(y.list=y.list.filter(g=>g!==r))}U(t),n.notify(),f(`Removed "${c.name}"`,{onUndo:()=>{t.items=d,t.system.installedItems.list=u,U(t),n.notify()}})}})}function pe(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Pa(e,a){const t=a.document,s=Ie(a),o=oa("Actor",s),l=o.filter(i=>i.level==="error");e.innerHTML=`
    <div class="card">
      <div class="card-header"><span class="card-title">GM Notes</span></div>
      <textarea id="inpNotes" placeholder="Tactical notes, loot, behavior...">${pe(t.system.information.notes)}</textarea>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Foundry v13 Export &amp; Sync</span>
        <span class="tag-badge ${l.length?"tag-x2":"tag-custom"}">${l.length?`${l.length} ERRORS`:"VALID CPR v0.93"}</span>
      </div>
      <div class="hint">
        Actor: <strong>${pe(s.name)}</strong> • Token: <strong>${pe(s.prototypeToken?.name)}</strong> • Items: <strong>${s.items.length}</strong>
      </div>
      ${o.length?`<div style="display:flex;flex-direction:column;gap:4px">
              ${o.map(i=>`<div class="hint" style="color:${i.level==="error"?"var(--red)":"var(--amber)"}">${i.level.toUpperCase()}: ${pe(i.message)}</div>`).join("")}
            </div>`:""}
      <div class="grid-2">
        <button class="primary" id="btnPushActor" ${l.length?"disabled":""}>Push to Foundry</button>
        <button class="cyan" id="btnDownloadActor">Download .json</button>
      </div>
      <button id="btnPreviewExportPack">Export Pack for Foundry...</button>
      <details id="jsonPreviewDetails">
        <summary style="cursor:pointer;font-size:12px;color:var(--muted)">Inspect Foundry Actor JSON</summary>
        <pre class="json-box" id="jsonPreviewPre" style="margin-top:8px">${pe(JSON.stringify(s,null,2))}</pre>
      </details>
    </div>
  `,e.querySelector("#inpNotes").oninput=i=>{t.system.information.notes=i.target.value,n.saveOnly()},e.querySelector("#jsonPreviewDetails").addEventListener("toggle",i=>{if(i.target.open){const r=e.querySelector("#jsonPreviewPre");r&&(r.textContent=JSON.stringify(Ie(a),null,2))}}),e.querySelector("#btnDownloadActor").onclick=()=>{const i=s.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"mook";Ne(`${i}.foundry-actor.json`,s),f("Downloaded Foundry Actor JSON")},e.querySelector("#btnPreviewExportPack").onclick=()=>{Je()},e.querySelector("#btnPushActor").onclick=async()=>{try{const i=await n.pushDraftsToFoundry([a]);f(i.mode==="live"?"Pushed to Foundry!":"Queued in LAN Outbox")}catch(i){f(`Push failed: ${i.message}`)}}}const he=[{key:"awarenessSkills",label:"Awareness"},{key:"bodySkills",label:"Body"},{key:"controlSkills",label:"Control"},{key:"educationSkills",label:"Education"},{key:"fightingSkills",label:"Fighting"},{key:"performanceSkills",label:"Performance"},{key:"rangedweaponSkills",label:"Ranged Weapon"},{key:"socialSkills",label:"Social"},{key:"techniqueSkills",label:"Technique"}],Ea={combat:"CN",evasion:"EVA",autofire:"AUTO",socialAwareness:"SOC/AWR",general:"GEN"};function lt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ha(e,a){const t=a.document,s=(a.skillMode??"combatNumbers")==="combatNumbers",o=a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8};a.combatNumbers=o;const l=r=>{const c=n.skillSearch.trim().toLowerCase(),d=t.items.filter(u=>u.type==="skill");r.innerHTML=he.map(u=>{const p=d.filter(S=>S.system.category===u.key),y=p.filter(S=>!(n.trainedOnly&&S.system.level<=0||c&&!S.name.toLowerCase().includes(c)));if((c||n.trainedOnly)&&y.length===0)return"";const g=p.filter(S=>S.system.level>0).length,x=!!(c||n.trainedOnly||n.openCategories[u.key]);return`
        <div class="accordion">
          <button class="acc-head" data-toggle-cat="${u.key}">
            <span class="acc-title">${u.label}</span>
            <span class="acc-count">${g}/${p.length} ${x?"▾":"▸"}</span>
          </button>
          ${x?`<div class="acc-body">
                  ${y.map(S=>{const m=Number(t.system.stats[S.system.stat]?.value??0),b=m+Number(S.system.level??0),A=Ve(S),L=Number(o[A]??0),q=s&&m>L;return`
                        <div class="skill-row">
                          <div class="skill-meta">
                            <div class="skill-name">
                              ${lt(S.name)}
                              ${S.system.difficulty==="difficult"?'<span class="tag-badge tag-x2">x2</span>':""}
                              ${S.system.core?"":'<span class="tag-badge tag-custom">CUSTOM</span>'}
                              ${s?`<span class="tag-badge tag-drv">${Ea[A]}</span>`:""}
                            </div>
                            <div class="skill-sub">
                              ${S.system.stat.toUpperCase()} ${m} + Lvl ${S.system.level}
                              ${q?' • <span style="color:var(--amber)">STAT floor</span>':""}
                            </div>
                          </div>
                          ${s?"":`<div class="stepper">
                                  <button data-sk-step="${S._id}" data-delta="-1">−</button>
                                  <span class="num">${S.system.level}</span>
                                  <button data-sk-step="${S._id}" data-delta="1">+</button>
                                  ${S.system.core?"":`<button class="xs" data-sk-del="${S._id}">×</button>`}
                                </div>`}
                          <div class="skill-base">${b}</div>
                        </div>
                      `}).join("")}
                </div>`:""}
        </div>
      `}).join(""),r.querySelectorAll("[data-toggle-cat]").forEach(u=>{u.onclick=()=>{const p=u.dataset.toggleCat;n.openCategories[p]=!n.openCategories[p],l(r)}}),r.querySelectorAll("[data-sk-step]").forEach(u=>{u.onclick=()=>{const p=t.items.find(g=>g._id===u.dataset.skStep);if(!p)return;const y=p.system;y.level=Math.max(0,Math.min(10,Number(y.level??0)+Number(u.dataset.delta))),n.notify()}}),r.querySelectorAll("[data-sk-del]").forEach(u=>{u.onclick=()=>{t.items=t.items.filter(p=>p._id!==u.dataset.skDel),n.notify()}})};e.innerHTML=`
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
        <input type="text" id="inpSkillSearch" placeholder="Search skills..." value="${lt(n.skillSearch)}" />
        <button class="sm cyan" id="btnAddCustomSkill">+ Custom</button>
      </div>
      <div class="row" style="justify-content:space-between;flex-wrap:wrap">
        <span class="chip ${n.trainedOnly?"active":""}" id="btnTrainedOnly">Trained Only (Lvl &gt; 0)</span>
        <div class="row">
          <button class="xs" id="btnExpandAll">Expand All</button>
          <button class="xs" id="btnCollapseAll">Collapse</button>
        </div>
      </div>
    </div>

    <div id="skillsAccordionHost" style="display:flex;flex-direction:column;gap:8px"></div>
  `;const i=e.querySelector("#skillsAccordionHost");l(i),e.querySelectorAll("[data-mode]").forEach(r=>{r.onclick=()=>{const c=r.dataset.mode;c!==a.skillMode&&(c==="combatNumbers"?T("Switch to Combat Numbers?",d=>{d.innerHTML=`
            <p style="margin:0;color:var(--muted)">Switching to <strong>Combat Numbers Mode</strong> will overwrite manual skill edits with the 5 numbers. Continue?</p>
            <div class="row" style="justify-content:flex-end">
              <button id="cnCancel">Cancel</button>
              <button class="primary" id="cnConfirm">Switch &amp; Apply</button>
            </div>
          `,d.querySelector("#cnCancel").onclick=ee,d.querySelector("#cnConfirm").onclick=()=>{a.skillMode="combatNumbers",se(t,o),ee(),n.notify()}}):(a.skillMode="manual",n.notify()))}}),e.querySelectorAll("[data-cn]").forEach(r=>{r.onclick=()=>{const c=r.dataset.cn,d=Number(r.dataset.d);o[c]=Math.max(0,Math.min(24,Number(o[c])+d)),se(t,o),n.notify()}}),e.querySelector("#inpSkillSearch").oninput=r=>{n.skillSearch=r.target.value,l(i)},e.querySelector("#btnTrainedOnly").onclick=()=>{n.trainedOnly=!n.trainedOnly,e.querySelector("#btnTrainedOnly").classList.toggle("active",n.trainedOnly),l(i)},e.querySelector("#btnExpandAll").onclick=()=>{for(const r of he)n.openCategories[r.key]=!0;l(i)},e.querySelector("#btnCollapseAll").onclick=()=>{for(const r of he)n.openCategories[r.key]=!1;l(i)},e.querySelector("#btnAddCustomSkill").onclick=()=>{T("Add Custom Skill",r=>{r.innerHTML=`
        <div><label class="field-label">Skill Name</label><input type="text" id="csName" placeholder="e.g. Martial Arts (Arasaka-do)" /></div>
        <div class="grid-2">
          <div><label class="field-label">Category</label>
            <select id="csCat">${he.map(c=>`<option value="${c.key}">${c.label}</option>`).join("")}</select>
          </div>
          <div><label class="field-label">Governing STAT</label>
            <select id="csStat">${ne.map(c=>`<option value="${c}">${c.toUpperCase()}</option>`).join("")}</select>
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
      `,r.querySelector("#csSave").onclick=()=>{const c=(r.querySelector("#csName")?.value||"").trim();if(!c)return f("Enter a skill name");const d=ze({name:c,category:r.querySelector("#csCat").value,stat:r.querySelector("#csStat").value,difficulty:r.querySelector("#csDiff").value,skillType:r.querySelector("#csType").value,core:!1,basic:!1,level:0});t.items.push(d),a.skillMode==="combatNumbers"&&se(t,o),ee(),n.notify(),f(`Added custom skill "${c}"`)}})}}function De(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ba(e,a,t,s){const o=n.getActiveActorDraft(),l=o.document,i=ht(l);if(e.style.display="flex",a.style.display="",s.style.display="grid",n.editingArchetypeId){const r=n.archetypes.find(d=>d.id===n.editingArchetypeId),c=o.name||r?.name||"Archetype";e.innerHTML=`
      <div class="arch-edit-banner">
        <span class="lbl">Editing Archetype: <strong id="archEditBannerName">${De(c)}</strong></span>
        <div class="row" style="gap:6px">
          <button class="xs primary" id="btnSaveOverArch">Save Over Archetype</button>
          <button class="xs" id="btnDoneArchEdit">Done</button>
        </div>
      </div>
    `,e.querySelector("#btnSaveOverArch").onclick=()=>{const d=n.saveActiveEditedArchetype();d&&f(`Saved changes to archetype "${d.name}"`)},e.querySelector("#btnDoneArchEdit").onclick=()=>{n.exitArchetypeFullEditor()}}else e.innerHTML=`
      <select id="draftSelect" style="flex:1;min-width:0;min-height:34px;padding:4px 8px;font-size:13px;font-weight:600">
        ${n.actorDrafts.map(r=>`<option value="${r.forgeId}" ${r.forgeId===o.forgeId?"selected":""}>${De(r.name)}</option>`).join("")}
      </select>
      <button class="sm primary" id="btnNewMook">+ New</button>
      <button class="sm" id="btnDupMook">Dup</button>
    `,e.querySelector("#draftSelect").onchange=r=>{n.activeActorId=r.target.value,n.lastAddedWeaponBanner=null,n.notify()},e.querySelector("#btnNewMook").onclick=()=>{const r=n.archetypes[0]??G[0],c=n.createDraftFromArchetype(r,`New Mook #${n.actorDrafts.length+1}`);n.actorDrafts.push(c),n.activeActorId=c.forgeId,n.notify(),f("Created new mook draft")},e.querySelector("#btnDupMook").onclick=()=>{const r=JSON.parse(JSON.stringify(o));r.forgeId="rf-"+Date.now().toString(36),r.foundryId=null,r.exportedAt=null,r.exportedHash=null,r.syncStatus="local",r.name=`${o.name} (Copy)`,r.document.name=r.name,n.actorDrafts.push(r),n.activeActorId=r.forgeId,n.notify(),f(`Duplicated "${o.name}"`)};a.innerHTML=`
    <div class="vital-pill"><span class="lbl">HP / SW</span><span class="val">${i.maxHp} / ${i.seriouslyWounded}</span></div>
    <div class="vital-pill"><span class="lbl">SP H/B</span><span class="val">${i.armor.headSp}/${i.armor.bodySp}</span></div>
    <div class="vital-pill"><span class="lbl">MOVE W/R</span><span class="val">${i.walk}/${i.run}m</span></div>
    <div class="vital-pill span-2"><span class="lbl">HUM (EMP)</span><span class="val">${i.currentHumanity}/${i.maxHumanity} (${i.empValue})</span></div>
    <button class="hardened-btn ${i.hardened.value?"active":"clear"}" id="btnHardened">
      ${i.hardened.value?"HARDENED":"STANDARD"}
    </button>
  `,a.querySelector("#btnHardened").onclick=()=>{T("Hardened Evaluation (CPR Core)",r=>{r.innerHTML=`
        <p style="margin:0;color:var(--muted);font-size:12px">A Mook/NPC is <strong>Hardened</strong> if any of the 7 official criteria are met:</p>
        ${i.hardened.reasons.length?i.hardened.reasons.map(c=>`<div class="item-row" style="border-color:var(--red)"><span style="color:#ff7a8f;font-weight:700">⚠ ${De(c)}</span></div>`).join(""):'<div class="item-row"><span style="color:var(--green)">✓ Standard Mook — 0 Hardened criteria triggered.</span></div>'}
      `})},s.innerHTML=`
    <button class="nav-btn ${n.mookTab==="identity"?"active":""}" data-mtab="identity">Identity</button>
    <button class="nav-btn ${n.mookTab==="skills"?"active":""}" data-mtab="skills">Skills</button>
    <button class="nav-btn ${n.mookTab==="loadout"?"active":""}" data-mtab="loadout">Loadout</button>
    <button class="nav-btn ${n.mookTab==="preview"?"active":""}" data-mtab="preview">Preview</button>
  `,s.querySelectorAll("[data-mtab]").forEach(r=>{r.onclick=()=>{n.mookTab=r.dataset.mtab,n.notify()}}),t.innerHTML="",n.mookTab==="identity"?xa(t,o):n.mookTab==="skills"?Ha(t,o):n.mookTab==="loadout"?Fa(t,o):Pa(t,o)}const rt=[{type:"weapon",label:"Weapon"},{type:"armor",label:"Armor"},{type:"cyberware",label:"Cyberware"},{type:"itemUpgrade",label:"Upgrade"},{type:"ammo",label:"Ammo"},{type:"gear",label:"Gear"},{type:"drug",label:"Drug"},{type:"cyberdeck",label:"Cyberdeck"},{type:"program",label:"Program"},{type:"skill",label:"Skill"},{type:"role",label:"Role"}];function R(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ra(e){const a=n.getActiveItemDraft();if(!a){e.innerHTML=`
      <div class="card">
        <div class="card-header"><span class="card-title">Item Forge</span></div>
        <p class="hint">Create custom Cyberpunk RED weapons, armor, cyberware, upgrades, programs, or skills. Every item you forge here is automatically available in your Mook Loadout Catalog (<strong>My Forged</strong> tab) and can be pushed to Foundry.</p>
        <div class="row-wrap">
          ${rt.map(i=>`<button class="sm cyan" data-new-itype="${i.type}">+ ${i.label}</button>`).join("")}
        </div>
      </div>
    `,e.querySelectorAll("[data-new-itype]").forEach(i=>{i.onclick=()=>n.createNewItemDraft(i.dataset.newItype)});return}const t=a.document,s=t.system,o=s.price?.market??0,l=a.pendingAssets?.icon?.dataUrl||t.img;e.innerHTML=`
    <div class="card">
      <div class="row">
        <select id="itemDraftSel" style="flex:1">
          ${n.itemDrafts.map(i=>`<option value="${i.forgeId}" ${i.forgeId===a.forgeId?"selected":""}>${R(i.name)} (${i.docType})</option>`).join("")}
        </select>
        <button class="sm primary" id="btnNewItemModal">+ New</button>
        <button class="sm" id="btnDelItem">Del</button>
      </div>
      <div class="hint" style="color:var(--cyan)">✓ Automatically available in Mook Loadout Catalog → "My Forged"</div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">${R(t.type)} Details</span>
        <span class="tag-badge tag-custom">${R(a.syncStatus.toUpperCase())}</span>
      </div>
      <div>
        <label class="field-label">Item Name</label>
        <input type="text" id="itName" value="${R(t.name)}" />
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Market Price (eb)</label>
          <input type="number" id="itPrice" value="${o}" />
        </div>
        <div>
          <label class="field-label">Brand</label>
          <input type="text" id="itBrand" value="${R(s.brand??"")}" placeholder="e.g. Militech" />
        </div>
      </div>
      <div class="row">
        <div class="media-preview" style="width:64px;height:64px;flex-shrink:0">
          ${l&&(l.startsWith("data:")||l.startsWith("http"))?`<img src="${R(l)}" alt="Icon" />`:'<span style="font-size:10px">Icon</span>'}
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:6px">
          <input type="text" id="itImgPath" style="font-size:11px;min-height:32px;padding:4px 8px" value="${R(t.img)}" />
          <label class="sm" style="background:var(--panel-2);border:1px solid var(--border);border-radius:6px;padding:4px 8px;text-align:center;cursor:pointer;font-size:11px">
            Upload Icon Image (WebP)
            <input type="file" id="itIconFile" accept="image/*" style="display:none" />
          </label>
        </div>
      </div>
      <div>
        <label class="field-label">Description</label>
        <textarea id="itDesc">${R(s.description?.value??"")}</textarea>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Type-Specific Stats</span></div>
      ${Oa(t)}
    </div>

    <div class="card">
      <div class="grid-2">
        <button class="primary" id="btnPushItem">Push to Foundry</button>
        <button class="cyan" id="btnDownloadItem">Download .json</button>
      </div>
      <button id="btnItemExportPack">Export Pack for Foundry...</button>
    </div>
  `,e.querySelector("#itemDraftSel").onchange=i=>{n.activeItemId=i.target.value,n.notify()},e.querySelector("#btnNewItemModal").onclick=()=>{T("Create New Item",i=>{i.innerHTML=`<div class="row-wrap">${rt.map(r=>`<button class="sm cyan" data-pick-it="${r.type}">${r.label}</button>`).join("")}</div>`,i.querySelectorAll("[data-pick-it]").forEach(r=>{r.onclick=()=>{ee(),n.createNewItemDraft(r.dataset.pickIt)}})})},e.querySelector("#btnDelItem").onclick=()=>{const i=n.itemDrafts.findIndex(d=>d.forgeId===a.forgeId);if(i<0)return;const r=n.itemDrafts[i],c=n.activeItemId;n.itemDrafts.splice(i,1),n.activeItemId=n.itemDrafts[0]?.forgeId??"",n.notify(),f(`Deleted "${r.name}"`,{onUndo:()=>{n.itemDrafts.splice(Math.min(i,n.itemDrafts.length),0,r),n.activeItemId=c,n.notify()}})},e.querySelector("#itName").oninput=i=>{t.name=i.target.value,a.name=t.name;const r=e.querySelector(`#itemDraftSel option[value="${CSS.escape(a.forgeId)}"]`);r&&(r.textContent=`${t.name} (${a.docType})`),n.saveOnly()},e.querySelector("#itPrice").oninput=i=>{s.price={market:Math.max(0,Number(i.target.value)||0)},n.saveOnly()},e.querySelector("#itBrand").oninput=i=>{s.brand=i.target.value,n.saveOnly()},e.querySelector("#itImgPath").oninput=i=>{t.img=i.target.value,n.saveOnly()},e.querySelector("#itIconFile").onchange=async i=>{const r=i.target.files?.[0];r&&(a.pendingAssets={...a.pendingAssets??{},icon:await Oe(r,256)},n.notify(),f("Staged icon WebP"))},e.querySelector("#itDesc").oninput=i=>{s.description={value:i.target.value},n.saveOnly()},_a(e,t),e.querySelector("#btnDownloadItem").onclick=()=>{const i=Be(a),r=i.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"item";Ne(`${r}.foundry-item.json`,i),f("Downloaded Foundry Item JSON")},e.querySelector("#btnItemExportPack").onclick=()=>{Je()},e.querySelector("#btnPushItem").onclick=async()=>{try{const i=await n.pushDraftsToFoundry([a]);f(i.mode==="live"?"Pushed Item to Foundry!":"Queued in LAN Outbox")}catch(i){f(`Push failed: ${i.message}`)}}}function Oa(e){const a=e.system;if(e.type==="weapon")return`
      <div class="grid-2">
        <div><label class="field-label">Weapon Type</label>
          <select id="tsWpnType">${Et.map(t=>`<option value="${t}" ${a.weaponType===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Weapon Skill</label>
          <input type="text" id="tsWpnSkill" value="${R(a.weaponSkill??"Handgun")}" />
        </div>
      </div>
      <div class="grid-2">
        <div><label class="field-label">Damage</label><input type="text" id="tsWpnDmg" value="${R(a.damage??"3d6")}" /></div>
        <div><label class="field-label">ROF</label><input type="number" id="tsWpnRof" value="${Number(a.rof??2)}" /></div>
      </div>
      <div class="grid-2">
        <div><label class="field-label">Quality</label>
          <select id="tsQuality">${Pt.map(t=>`<option value="${t}" ${a.quality===t?"selected":""}>${t}</option>`).join("")}</select>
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
          <select id="tsCwType">${Ht.map(s=>`<option value="${s}" ${a.type===s?"selected":""}>${s}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Humanity Loss (Static)</label><input type="number" id="tsCwHl" value="${t}" /></div>
      </div>
      <label class="row" style="font-size:12px;cursor:pointer">
        <input type="checkbox" id="tsCwFound" style="width:auto;min-height:auto" ${a.isFoundational?"checked":""} /> Foundational Cyberware
      </label>
    `}return e.type==="skill"?`
      <div class="grid-2">
        <div><label class="field-label">Category</label>
          <select id="tsSkCat">${Bt.map(t=>`<option value="${t}" ${a.category===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Stat</label>
          <select id="tsSkStat">${ne.map(t=>`<option value="${t}" ${a.stat===t?"selected":""}>${t.toUpperCase()}</option>`).join("")}</select>
        </div>
      </div>
    `:`<div class="hint">Standard ${R(e.type)} fields configured. Ready to use in Mook Loadouts or push to Foundry.</div>`}function _a(e,a){const t=a.system;a.type==="weapon"?(e.querySelector("#tsWpnType").onchange=s=>{t.weaponType=s.target.value,n.notify()},e.querySelector("#tsWpnSkill").oninput=s=>{t.weaponSkill=s.target.value,n.saveOnly()},e.querySelector("#tsWpnDmg").oninput=s=>{t.damage=s.target.value,n.saveOnly()},e.querySelector("#tsWpnRof").oninput=s=>{t.rof=Number(s.target.value)||1,n.saveOnly()},e.querySelector("#tsQuality").onchange=s=>{t.quality=s.target.value,n.notify()},e.querySelector("#tsAtkMod").oninput=s=>{t.attackmod=Number(s.target.value)||0,n.saveOnly()}):a.type==="armor"?(e.querySelector("#tsArmBody").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isBodyLocation=o>0,t.bodyLocation={sp:o,ablation:0},n.saveOnly()},e.querySelector("#tsArmHead").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isHeadLocation=o>0,t.headLocation={sp:o,ablation:0},n.saveOnly()},e.querySelector("#tsArmPen").oninput=s=>{t.penalty=Math.max(0,Number(s.target.value)||0),n.saveOnly()}):a.type==="cyberware"?(e.querySelector("#tsCwType").onchange=s=>{t.type=s.target.value,n.notify()},e.querySelector("#tsCwHl").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.humanityLoss={static:o,roll:"2d6"},n.saveOnly()},e.querySelector("#tsCwFound").onchange=s=>{t.isFoundational=s.target.checked,n.notify()}):a.type==="skill"&&(e.querySelector("#tsSkCat").onchange=s=>{t.category=s.target.value,n.notify()},e.querySelector("#tsSkStat").onchange=s=>{t.stat=s.target.value,n.notify()})}const X=50;function ke(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let Y="Actor",me=!0,Me="",te=X;function ja(e){const a=n.getSyncedActors(),t=n.getSyncedItems();e.innerHTML=`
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
        <button type="button" class="${Y==="Actor"?"active-red":""}" id="impKindActor">Actors (${a.length.toLocaleString()})</button>
        <button type="button" class="${Y==="Item"?"active-red":""}" id="impKindItem">Items (${t.length.toLocaleString()})</button>
      </div>
      <div class="row">
        <input type="text" id="impSearchInp" placeholder="Search synced Foundry docs..." value="${ke(Me)}" />
        <span class="chip ${me?"active":""}" id="impWorldToggle">World Only</span>
      </div>
      <div class="hint" id="impStatusLine" style="margin:0"></div>
      <div id="impResultsHost" style="display:flex;flex-direction:column;gap:6px"></div>
    </div>
  `;const s=e.querySelector("#impStatusLine"),o=e.querySelector("#impResultsHost"),l=()=>{const i=Y==="Actor"?a:t,r=Me.trim().toLowerCase(),c=i.filter(y=>(!me||y.isWorld)&&(!r||y.doc.name.toLowerCase().includes(r))),d=c.slice(0,te),u=Math.max(0,c.length-d.length);if(s.textContent=i.length?`Showing ${d.length.toLocaleString()} of ${c.length.toLocaleString()} matching (${i.length.toLocaleString()} total ${Y.toLowerCase()}s)`:"",d.length===0){o.innerHTML=`<p class="hint">${i.length===0?"No Foundry docs loaded yet. In Foundry, open [GEM] RED Forge Bridge → Offline Export (.redforge.gz), send that file to your phone, then tap Load .redforge.gz above. (At home on the LAN server page you can also use the Sync tab.)":"No matching documents."}</p>`;return}o.innerHTML=`
      ${d.map((y,g)=>`
        <div class="item-row">
          <div class="item-info">
            <div class="item-name">${ke(y.doc.name)}</div>
            <div class="item-sub">${ke(y.packLabel)} • ${ke(y.doc.type)}</div>
          </div>
          <div class="row" style="flex-shrink:0">
            ${y.isWorld?`<button type="button" class="xs cyan" data-imp-edit="${g}">Edit</button>`:""}
            <button type="button" class="xs" data-imp-copy="${g}">Clone</button>
          </div>
        </div>
      `).join("")}
      ${u>0?`<button type="button" id="btnImpMore">Show ${Math.min(X,u)} more (${u.toLocaleString()} remaining)</button>`:""}
    `;const p=(y,g)=>{const x=d[y];if(x)if(Y==="Actor"){n.editingArchetypeId=null,n.editingArchetypeDraft=null;const S=Re(x.doc,{mode:g});n.actorDrafts.push(S),n.activeActorId=S.forgeId,n.section="mooks",n.notify(),f(`${g==="edit"?"Editing":"Cloned"} "${S.name}"`)}else{const S=Xe(x.doc,{mode:g});n.itemDrafts.push(S),n.activeItemId=S.forgeId,n.section="items",n.notify(),f(`${g==="edit"?"Editing":"Cloned"} "${S.name}"`)}};o.querySelectorAll("[data-imp-edit]").forEach(y=>{y.onclick=()=>p(Number(y.dataset.impEdit),"edit")}),o.querySelectorAll("[data-imp-copy]").forEach(y=>{y.onclick=()=>p(Number(y.dataset.impCopy),"copy")}),o.querySelector("#btnImpMore")?.addEventListener("click",()=>{te+=X,l()})};l(),e.querySelector("#impJsonFile").onchange=async i=>{const r=i.target.files?.[0];if(r)try{const c=JSON.parse(await r.text());if(c.items!==void 0||c.type==="mook"||c.type==="character"){n.editingArchetypeId=null,n.editingArchetypeDraft=null;const d=Re(c,{mode:"copy"});n.actorDrafts.push(d),n.activeActorId=d.forgeId,n.section="mooks",n.notify(),f(`Imported Actor "${d.name}"`)}else{const d=Xe(c,{mode:"copy"});n.itemDrafts.push(d),n.activeItemId=d.forgeId,n.section="items",n.notify(),f(`Imported Item "${d.name}"`)}}catch(c){f(`Invalid JSON: ${c.message}`)}},e.querySelector("#impBundleFile").onchange=async i=>{const r=i.target.files?.[0];if(r)try{const c=await fa(r),d=await n.setCatalogData(c),u=$t(c.packs,c.docsByPack),p=`Loaded ${u.packCount} packs: ${u.itemCount.toLocaleString()} items, ${u.actorCount.toLocaleString()} actors`;f(d.ok?p:`${p} (not saved: ${d.error||"storage full"})`)}catch(c){f(`Bundle error: ${c.message}`)}},e.querySelector("#impKindActor").onclick=()=>{Y="Actor",te=X,e.querySelector("#impKindActor").classList.add("active-red"),e.querySelector("#impKindItem").classList.remove("active-red"),l()},e.querySelector("#impKindItem").onclick=()=>{Y="Item",te=X,e.querySelector("#impKindItem").classList.add("active-red"),e.querySelector("#impKindActor").classList.remove("active-red"),l()},e.querySelector("#impSearchInp").oninput=i=>{Me=i.target.value,te=X,l()},e.querySelector("#impWorldToggle").onclick=()=>{me=!me,te=X,e.querySelector("#impWorldToggle").classList.toggle("active",me),l()}}function ct(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ua(e){const a=n.serverStatus;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">LAN Sync Server</span>
        <span class="tag-badge ${a?.foundryOnline?"tag-custom":"tag-x2"}">${a?.foundryOnline?"FOUNDRY ONLINE":"FOUNDRY OFFLINE"}</span>
      </div>
      <div>
        <label class="field-label">Server URL</label>
        <div class="row">
          <input type="url" id="syncUrlInp" value="${ct(n.serverUrl)}" />
          <button class="sm" id="btnPingServer">Check</button>
        </div>
      </div>
      <div class="hint">
        Cached Packs: <strong>${n.catalogPacks.length}</strong> • Outbox Pending: <strong>${a?.outboxCount??0}</strong>
        ${a?.foundryInfo?.worldTitle?` • World: <strong>${ct(a.foundryInfo.worldTitle)}</strong>`:""}
      </div>
      <div class="grid-2">
        <button class="cyan" id="btnPullDelta">Pull Catalog (Delta)</button>
        <button id="btnPullFull">Full Catalog Pull</button>
      </div>
      <div class="grid-2">
        <button class="primary" id="btnPushAll">Push All Drafts (${n.actorDrafts.length+n.itemDrafts.length})</button>
        <button id="btnFlushOutbox">Flush Outbox (${a?.outboxCount??0})</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Backup &amp; Restore</span></div>
      <p class="hint" style="margin:0">Export or restore all Mook drafts, Item Forge drafts, Archetypes, Factions, and Catalog Favorites as a single JSON file.</p>
      <div class="grid-2">
        <button class="cyan" id="btnBackupJson">Download Backup</button>
        <button id="btnRestoreJson">Restore from JSON</button>
      </div>
    </div>
  `,e.querySelector("#syncUrlInp").oninput=s=>{n.serverUrl=s.target.value.replace(/\/+$/,""),n.saveOnly()},e.querySelector("#btnPingServer").onclick=async()=>{await n.refreshServerStatus(),f(n.serverStatus?"Server reachable":"Server unreachable")};const t=async s=>{try{f(s?"Pulling full catalog...":"Pulling delta catalog...");const o=await pa(n.serverUrl,s),l=await n.setCatalogData(o),i=$t(o.packs,o.docsByPack),r=`Loaded ${i.packCount} packs: ${i.itemCount.toLocaleString()} items, ${i.actorCount.toLocaleString()} actors`;f(l.ok?r:`${r} (not saved: ${l.error||"storage full"})`)}catch(o){f(`Pull failed: ${o.message}`)}};e.querySelector("#btnPullDelta").onclick=()=>t(!1),e.querySelector("#btnPullFull").onclick=()=>t(!0),e.querySelector("#btnPushAll").onclick=async()=>{try{const s=[...n.itemDrafts,...n.actorDrafts],o=await n.pushDraftsToFoundry(s);f(o.mode==="live"?`Pushed ${s.length} docs to Foundry!`:`Queued ${s.length} docs in Outbox`)}catch(s){f(`Push failed: ${s.message}`)}},e.querySelector("#btnFlushOutbox").onclick=async()=>{try{await ya(n.serverUrl),await n.refreshServerStatus(),f("Flushed Outbox to Foundry!")}catch(s){f(`Flush failed: ${s.message}`)}},e.querySelector("#btnBackupJson").onclick=()=>{Ne("red-forge-backup.json",{version:2,exportedAt:new Date().toISOString(),actorDrafts:n.actorDrafts,itemDrafts:n.itemDrafts,archetypes:n.archetypes,factions:n.factions,favoriteCatalogIds:n.favoriteCatalogIds}),f("Downloaded backup JSON")},e.querySelector("#btnRestoreJson").onclick=()=>{T("Restore Backup JSON",s=>{s.innerHTML=`
        <textarea id="rstBox" style="min-height:160px;font-family:var(--mono);font-size:11px" placeholder="Paste red-forge-backup.json contents..."></textarea>
        <button class="primary" id="rstBtn">Restore</button>
      `,s.querySelector("#rstBtn").onclick=()=>{try{const o=JSON.parse(s.querySelector("#rstBox").value);Array.isArray(o.actorDrafts)&&o.actorDrafts.length&&(n.actorDrafts=o.actorDrafts,n.activeActorId=o.actorDrafts[0].forgeId,n.editingArchetypeId=null,n.editingArchetypeDraft=null),Array.isArray(o.itemDrafts)&&(n.itemDrafts=o.itemDrafts,n.activeItemId=o.itemDrafts[0]?.forgeId??""),Array.isArray(o.archetypes)?n.archetypes=o.archetypes:Array.isArray(o.customArchetypes)&&(n.archetypes=[...JSON.parse(JSON.stringify(G)),...o.customArchetypes]),Array.isArray(o.factions)&&(n.factions=o.factions),Array.isArray(o.favoriteCatalogIds)&&(n.favoriteCatalogIds=o.favoriteCatalogIds),ee(),n.notify(),f("Backup restored")}catch{f("Invalid JSON")}}})}}const $e=document.getElementById("app");$e.innerHTML=`
  <div class="app-shell">
    <header class="top-shell-bar">
      <div class="shell-nav-row">
        <div class="brand-logo">RED<span>FORGE</span></div>
        <div class="shell-nav-actions">
          <button class="xs sync-pill-btn" id="btnTopSync" data-sec="sync"><span class="status-dot" id="syncDot"></span>Sync</button>
          <button class="xs cyan" id="btnInstallPwa" style="display:none">Install App</button>
        </div>
      </div>
      <div class="mode-pills" id="modePills">
        <button data-sec="builds">Builds</button>
        <button data-sec="mooks">Mooks</button>
        <button data-sec="catalog">Catalog</button>
        <button data-sec="items">Items</button>
        <button data-sec="import">Import</button>
      </div>
      <div class="sub-bar" id="subBar"></div>
      <div class="vitals-strip" id="vitalsStrip"></div>
    </header>
    <main class="main-scroll" id="mainScroll"></main>
    <nav class="bottom-nav" id="bottomNav"></nav>
  </div>
`;const dt=document.getElementById("subBar"),ut=document.getElementById("vitalsStrip"),Q=document.getElementById("mainScroll"),pt=document.getElementById("bottomNav"),Wa=document.getElementById("syncDot");$e.querySelectorAll("[data-sec]").forEach(e=>{e.onclick=()=>{n.section=e.dataset.sec,n.notify()}});let mt=n.section,yt=n.mookTab,ft=n.activeActorId,gt=n.editingArchetypeId;function Dt(){const e=window.scrollY,a=n.section!==mt||n.section==="mooks"&&(n.mookTab!==yt||n.activeActorId!==ft||n.editingArchetypeId!==gt);$e.querySelectorAll("[data-sec]").forEach(s=>{s.classList.toggle("active",s.dataset.sec===n.section)}),Wa.classList.toggle("online",!!n.serverStatus?.foundryOnline),n.section==="mooks"?Ba(dt,ut,Q,pt):(dt.style.display="none",ut.style.display="none",pt.style.display="none",Q.innerHTML="",n.section==="builds"?Aa(Q):n.section==="catalog"?qa(Q):n.section==="items"?Ra(Q):n.section==="import"?ja(Q):Ua(Q));const t=$e.querySelector(".top-shell-bar");t&&document.documentElement.style.setProperty("--header-h",`${t.offsetHeight}px`),a?window.scrollTo(0,0):window.scrollTo(0,e),mt=n.section,yt=n.mookTab,ft=n.activeActorId,gt=n.editingArchetypeId}n.subscribe(Dt);Dt();n.initAsync();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});const le=document.getElementById("btnInstallPwa");let ae=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ae=e,le&&(le.style.display="inline-flex")});window.addEventListener("appinstalled",()=>{ae=null,le&&(le.style.display="none")});le?.addEventListener("click",async()=>{ae&&(await ae.prompt(),await ae.userChoice,ae=null,le.style.display="none")});
