(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();const R="gem-red-forge-bridge",pe="0.93.0",ye=1,j=["int","ref","dex","tech","cool","will","luck","move","body","emp"],Ke=["mook","character","blackIce","demon","container"],Ge=["armor","clothing","cyberdeck","cyberware","gear","itemUpgrade","vehicle","weapon"],Je=["ammo","cyberdeck","cyberware","itemUpgrade","program"],Ye=["poor","standard","excellent"],Qe=["assaultRifle","bow","grenadeLauncher","heavyMelee","heavyPistol","heavySmg","lightMelee","martialArts","medMelee","medPistol","rocketLauncher","shotgun","smg","sniperRifle","thrownWeapon","unarmed","vHeavyMelee","vHeavyPistol"],Ze=["cyberAudioSuite","cyberEye","cyberArm","cyberLeg","neuralWare","cyberwareInternal","cyberwareExternal","fashionware","borgware"],Xe=["awarenessSkills","bodySkills","controlSkills","educationSkills","fightingSkills","performanceSkills","rangedweaponSkills","socialSkills","techniqueSkills"],et=["archery","athletics","autofire","brawling","handgun","heavyweapons","meleeweapon","shoulderarms"],tt=[{name:"Accounting",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Acting",stat:"cool",category:"performanceSkills",difficulty:"typical",basic:!1},{name:"Air Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Animal Handling",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Archery",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Athletics",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Autofire",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Basic Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Brawling",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"Bribery",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Bureaucracy",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Business",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Composition",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Conceal/Reveal Object",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Concentration",stat:"will",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Contortionist",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Conversation",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Criminology",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cryptography",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Cybertech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Dance",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Deduction",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Demolitions",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Drive Land Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Education",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Electronics/Security Tech",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Endurance",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Evasion",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!0},{name:"First Aid",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!0},{name:"Forgery",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Gamble",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Handgun",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Heavy Weapons",stat:"ref",category:"rangedweaponSkills",difficulty:"difficult",basic:!1},{name:"Human Perception",stat:"emp",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Interrogation",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Land Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Language (Streetslang)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Library Search",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Lip Reading",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Local Expert (Your Home)",stat:"int",category:"educationSkills",difficulty:"typical",basic:!0},{name:"Melee Weapon",stat:"dex",category:"fightingSkills",difficulty:"typical",basic:!1},{name:"Paint/Draw/Sculpt",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Paramedic",stat:"tech",category:"techniqueSkills",difficulty:"difficult",basic:!1},{name:"Perception",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!0},{name:"Personal Grooming",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Persuasion",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!0},{name:"Photography/Film",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Lock",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pick Pocket",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Pilot Air Vehicle",stat:"ref",category:"controlSkills",difficulty:"difficult",basic:!1},{name:"Pilot Sea Vehicle",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Resist Torture/Drugs",stat:"will",category:"bodySkills",difficulty:"typical",basic:!1},{name:"Riding",stat:"ref",category:"controlSkills",difficulty:"typical",basic:!1},{name:"Sea Vehicle Tech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Shoulder Arms",stat:"ref",category:"rangedweaponSkills",difficulty:"typical",basic:!1},{name:"Stealth",stat:"dex",category:"bodySkills",difficulty:"typical",basic:!0},{name:"Streetwise",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Tactics",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1},{name:"Tracking",stat:"int",category:"awarenessSkills",difficulty:"typical",basic:!1},{name:"Trading",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Wardrobe & Style",stat:"cool",category:"socialSkills",difficulty:"typical",basic:!1},{name:"Weaponstech",stat:"tech",category:"techniqueSkills",difficulty:"typical",basic:!1},{name:"Wilderness Survival",stat:"int",category:"educationSkills",difficulty:"typical",basic:!1}],at=[{name:"Internal Body Cyberware",cyberwareType:"cyberwareInternal",slots:7},{name:"External Body Cyberware",cyberwareType:"cyberwareExternal",slots:7},{name:"Fashionware",cyberwareType:"fashionware",slots:7},{name:"Borgware",cyberwareType:"borgware",slots:7}],we="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",st=/^[A-Za-z0-9]{16}$/;function X(e){return typeof e=="string"&&st.test(e)}function v(e=16){const a=new Uint8Array(e);if(typeof globalThis.crypto<"u"&&globalThis.crypto.getRandomValues)globalThis.crypto.getRandomValues(a);else for(let s=0;s<e;s++)a[s]=Math.floor(Math.random()*256);let t="";for(let s=0;s<e;s++)t+=we[a[s]%we.length];return t}function Be(){return typeof globalThis.crypto<"u"&&globalThis.crypto.randomUUID?globalThis.crypto.randomUUID():`rf-${v(16)}`}function Y(e){return String(e??"").toLowerCase().replace(/[^a-z0-9]/g,"")}new Set(Ge);const ot=new Set(Je);function it(e){return ot.has(e.type)}function oe(e){const a=e.system;return Array.isArray(a?.installedItems?.list)?a.installedItems.list:[]}function nt(e,a){if(e.system.installedItems?.list?.includes(a))return{kind:"actor",actor:e};for(const t of e.items)if(oe(t).includes(a))return{kind:"item",item:t};return null}function fe(e,a,t=new Set){if(t.has(a))return!1;if(t.add(a),e.system.installedItems?.list?.includes(a))return!0;const s=nt(e,a);return s?s.kind==="actor"?!0:fe(e,s.item._id,t):!1}function He(e,a){const t=a.system.installedItems;if(!t)return{total:0,used:0,available:0};let s=Number(t.slots??0),o=null,l=0;for(const u of t.list??[]){const c=e.items.find(r=>r._id===u);if(!c)continue;const d=Number(c.system?.size??0);if(Number.isFinite(d)&&d>0&&(l+=d),c.type==="itemUpgrade"){const r=c.system.modifiers?.slots;if(r&&r.value!==""&&r.value!==void 0){const m=Number(r.value);Number.isFinite(m)&&(r.type==="override"?o=o===null?m:Math.max(o,m):s+=m)}}}const i=o!==null?o:s;return{total:i,used:l,available:Math.max(0,i-l)}}function ge(e){for(const a of e.items){const t=a.system.installedItems;if(!t||typeof t.slots!="number")continue;const{used:s}=He(e,a);t.usedSlots=s}}function lt(e,a){const t=[...oe(a.item)],s=new Set,o=[];for(;t.length>0;){const l=t.shift();if(s.has(l))continue;s.add(l);const i=e.items.find(u=>u._id===l);if(i){o.push(i);for(const u of oe(i))s.has(u)||t.push(u)}}return o}function rt(e,a,t){if(!it(t))return{ok:!1,reason:`Item type "${t.type}" is not installable.`};if(a.kind==="actor"){const c=e.system.installedItems;return c?.allowed?c.allowedTypes.includes(t.type)?t.type==="cyberware"&&!t.system.isFoundational?{ok:!1,reason:"Non-foundational cyberware must be installed inside compatible foundational cyberware."}:{ok:!0}:{ok:!1,reason:`Actor only accepts ${c.allowedTypes.join(", ")}.`}:{ok:!1,reason:"Actor does not allow installed items."}}const s=a.item;if(s._id===t._id)return{ok:!1,reason:"Cannot install an item into itself."};if(lt(e,{item:t}).some(c=>c._id===s._id))return{ok:!1,reason:"Circular installation is not allowed."};const l=s.system.installedItems;if(!l?.allowed)return{ok:!1,reason:`${s.name} does not accept installed items.`};if(!l.allowedTypes.includes(t.type))return{ok:!1,reason:`${s.name} does not accept "${t.type}" items.`};if(t.type==="itemUpgrade"){const c=t.system.type;if(c&&c!==s.type)return{ok:!1,reason:`Upgrade targets "${c}", not "${s.type}".`}}if(t.type==="cyberware"&&s.type==="cyberware"){const c=t.system,d=s.system;if(c.isFoundational)return{ok:!1,reason:"Foundational cyberware installs directly into the actor."};if(c.type&&d.type&&c.type!==d.type)return{ok:!1,reason:`Cyberware type "${c.type}" does not match "${d.type}".`}}const i=Number(t.system?.size??0),{available:u}=He(e,s);return!l.list.includes(t._id)&&i>u?{ok:!1,reason:`Not enough slots in ${s.name} (needs ${i}, ${u} free).`}:{ok:!0}}function Ae(e,a,t){const s=e.items.find(l=>l._id===t);if(!s)return{ok:!1,reason:`Item ${t} not found on actor.`};const o=rt(e,a,s);if(!o.ok)return o;if(s.type!=="ammo"&&ct(e,t),a.kind==="actor")e.system.installedItems.list.includes(t)||e.system.installedItems.list.push(t);else{const l=a.item.system.installedItems;l.list.includes(t)||l.list.push(t)}return ge(e),{ok:!0}}function ct(e,a){e.system.installedItems?.list&&(e.system.installedItems.list=e.system.installedItems.list.filter(t=>t!==a));for(const t of e.items){const s=t.system.installedItems;s?.list?.includes(a)&&(s.list=s.list.filter(o=>o!==a))}ge(e)}function dt(e,a,t=0){return Math.max(0,10+5*Math.ceil((e+a)/2)+t)}function ut(e){return Math.ceil(Math.max(0,e)/2)}function Ie(e,a,t){const s=Number(t==="body"?a.system.bodyLocation?.sp??0:a.system.headLocation?.sp??0),o=Number(t==="body"?a.system.bodyLocation?.ablation??0:a.system.headLocation?.ablation??0),l=t==="body"?"bodySp":"headSp";let i=0,u=null;for(const d of a.system.installedItems?.list??[]){const r=e.items.find(f=>f._id===d);if(!r||r.type!=="itemUpgrade")continue;const m=r.system.modifiers?.[l];if(!m||m.value===void 0||m.value==="")continue;const p=Number(m.value);Number.isFinite(p)&&(m.type==="override"?u=u===null?p:Math.max(u,p):i+=p)}const c=u!==null?u:s+i;return Math.max(0,c-o)}function mt(e){const a=e.items.filter(d=>d.type==="armor"&&d.system.equipped==="equipped");let t=0,s="",o=0,l="",i=0,u="",c=0;for(const d of a){const r=d.system,m=Math.abs(Number(r.penalty??0));if(r.isBodyLocation){const p=Ie(e,d,"body");p>=t&&(t=p,s=d._id),c=Math.max(c,m)}if(r.isHeadLocation){const p=Ie(e,d,"head");p>=o&&(o=p,l=d._id),c=Math.max(c,m)}if(r.isShield){const p=Number(r.shieldHitPoints?.value??0);p>=i&&(i=p,u=d._id)}}return{bodySp:t,headSp:o,shieldHp:i,penalty:c,trackedBodyId:s,trackedHeadId:l,trackedShieldId:u}}function pt(e,a=0){const t=Number(e.system.stats.emp?.max??e.system.stats.emp?.value??0);let s=0;for(const o of e.items){if(o.type!=="cyberware"||!fe(e,o._id))continue;const l=o.system;l.core||(l.type==="borgware"?s+=4:parseInt(String(l.humanityLoss?.static??0),10)>0&&(s+=2))}return Math.max(0,10*t-s+a)}function yt(e){const a=[],{stats:t}=e.system,s=new Map;for(const d of e.items){if(d.type!=="skill")continue;const r=d.system,m=Number(t[r.stat]?.value??0);s.set(Y(d.name),{name:d.name,level:Number(r.level??0),stat:m,skillType:r.skillType??"generic"})}const o=s.get("evasion");t.ref.value>=8&&o&&o.level>=6&&a.push("REF 8+ & Evasion 6+ (bullet dodging)");const l=new Set(et),i=new Set;for(const[d,r]of s.entries())r.skillType==="martialArt"&&(l.add(d),i.add(d));const u=e.items.filter(d=>d.type==="weapon"?d.system.equipped==="equipped":d.type==="cyberware"?d.system.isWeapon&&fe(e,d._id):!1);for(const d of u){const r=d.system.weaponSkill;r&&l.add(Y(r))}for(const d of l){const r=s.get(d);r&&r.stat+r.level>=15&&a.push(`Attack Base 15+ (${r.name}: ${r.stat+r.level})`)}t.will.value+t.body.value>=16&&a.push(`WILL + BODY >= 16 (${t.will.value+t.body.value})`);for(const d of u){const r=Number(d.system.price?.market??0);r>=5e3&&a.push(`Weapon >= 5,000eb (${d.name}: ${r}eb)`)}t.dex.value>=8&&t.move.value>=8&&a.push("DEX 8+ & MOVE 8+");const c=s.get("autofire");c&&c.level>=6&&a.push(`Autofire 6+ (${c.level})`);for(const d of i){const r=s.get(d);r&&r.level>=6&&a.push(`Martial Arts 6+ (${r.name}: ${r.level})`)}for(const d of e.items){if(d.type!=="role")continue;const r=d.system;Y(d.name)==="solo"&&Number(r.rank??0)>=4&&a.push(`Solo Rank 4+ (Rank ${r.rank})`)}return{value:a.length>0,reasons:a}}function Ee(e){const{stats:a,derivedStats:t}=e.system,s=dt(a.will.value,a.body.value),o=ut(s),l=mt(e),i=Math.max(0,a.move.value-l.penalty),u=i*2,c=i*4,d=pt(e),r=Math.min(Number(t.humanity?.value??d),d),m=Math.floor(Math.min(r,d)/10),p=yt(e);return{maxHp:s,seriouslyWounded:o,walk:u,run:c,maxHumanity:d,currentHumanity:r,empValue:m,armor:l,hardened:p}}function M(e,a={}){ge(e);const t=Ee(e);return e.system.derivedStats.hp.max=t.maxHp,(a.resetHpToMax||e.system.derivedStats.hp.value>t.maxHp)&&(e.system.derivedStats.hp.value=t.maxHp),e.system.derivedStats.seriouslyWounded=t.seriouslyWounded,e.system.derivedStats.walk.value=t.walk,e.system.derivedStats.run.value=t.run,e.system.derivedStats.deathSave.value=e.system.stats.body.value,e.system.derivedStats.humanity.max=t.maxHumanity,(a.resetHumanityToMax||e.system.derivedStats.humanity.value>t.maxHumanity)&&(e.system.derivedStats.humanity.value=t.maxHumanity),e.system.stats.emp.value=Math.floor(Math.min(e.system.derivedStats.humanity.value,t.maxHumanity)/10),e.system.externalData.currentArmorBody={id:t.armor.trackedBodyId,value:t.armor.bodySp,max:t.armor.bodySp},e.system.externalData.currentArmorHead={id:t.armor.trackedHeadId,value:t.armor.headSp,max:t.armor.headSp},e.system.externalData.currentArmorShield={id:t.armor.trackedShieldId,value:t.armor.shieldHp,max:t.armor.shieldHp},t}const ft=new Set(["brawling","meleeweapon","archery","handgun","heavyweapons","shoulderarms","athletics"]);function be(e){const a=Y(e.name);if(ft.has(a))return"combat";if(a==="evasion")return"evasion";if(a==="autofire")return"autofire";const t=e.system?.category;return t==="socialSkills"||t==="awarenessSkills"?"socialAwareness":"general"}function H(e,a){const t=e.system?.stats;if(t)for(const s of e.items??[]){if(s.type!=="skill")continue;const o=s,l=be(o),i=Number(a[l]??0),u=Number(t[o.system.stat]?.value??0);o.system.level=Math.max(0,i-u)}}function gt(e){const a=e.system?.stats,t={combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},s={combat:[],evasion:[],autofire:[],socialAwareness:[],general:[]};for(const o of e.items??[]){if(o.type!=="skill")continue;const l=o,i=Number(l.system?.level??0);if(i<=0)continue;const c=Number(a?.[l.system.stat]?.value??0)+i;s[be(l)].push(c)}for(const o of Object.keys(s))s[o].length>0&&(t[o]=Math.max(...s[o]));return t}function Re(e){let a=0,t=0,s=0;for(const o of e.items??[]){if(o.type==="skill"||o.type==="role"||o.type==="criticalInjury")continue;const l=o.system;if(o.type==="cyberware"&&l?.core)continue;const i=Math.max(1,Number(l?.amount??1)),u=Number(l?.price?.market??0),c=(Number.isFinite(u)?u:0)*i;if(o.type==="cyberware"){a+=c;const d=Number(l?.humanityLoss?.static??0);Number.isFinite(d)&&d>0&&(t+=d*i)}else s+=c}return{cyberwareEb:a,cyberwareHl:t,otherEb:s,totalEb:a+s}}function ie(e){return JSON.parse(JSON.stringify(e))}function ve(e){return{_id:e._id??v(),name:e.name,type:"skill",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Skill.svg",system:{description:{value:e.description?.value??""},favorite:e.favorite??!1,ignoredByBrowser:e.ignoredByBrowser??!1,sources:e.sources??[],level:e.level??0,stat:e.stat??"int",category:e.category??"awarenessSkills",difficulty:e.difficulty??"typical",skillType:e.skillType??"generic",core:e.core??!1,basic:e.basic??!1},effects:[],flags:{}}}function A(e={}){return{_id:v(),name:e.name??"New Weapon",type:"weapon",img:e.img??"systems/cyberpunk-red-core/icons/compendium/weapons/HeavyPistol.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],weaponType:e.weaponType??"heavyPistol",weaponSkill:e.weaponSkill??"Handgun",fireModes:e.fireModes??{autoFire:0,suppressiveFire:!1},damage:e.damage??"3d6",damageCrit:e.damageCrit??{threshold:0,count:2,bonus:5},rof:e.rof??2,dvTable:e.dvTable??"DV Pistol",isRanged:e.isRanged??!0,unarmedAutomaticCalculation:e.unarmedAutomaticCalculation??!1,attackmod:e.attackmod??0,critFailEffect:e.critFailEffect??"jammed",canIgnoreArmor:e.canIgnoreArmor??!1,ignoreArmorPercent:e.ignoreArmorPercent??0,ignoreBelowSP:e.ignoreBelowSP??0,handsReq:e.handsReq??1,equipped:e.equipped??"equipped",quality:e.quality??"standard",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!0,isConcealed:!1},brand:e.brand??"",usesType:"magazine",magazine:e.magazine??{value:8,max:8},ammoVariety:e.ammoVariety??["heavyPistol"],installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade","ammo"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function P(e={}){return{_id:v(),name:e.name??"New Armor",type:"armor",img:e.img??"systems/cyberpunk-red-core/icons/compendium/armor/light_armor_jack.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],isBodyLocation:e.isBodyLocation??!0,isHeadLocation:e.isHeadLocation??!1,isShield:e.isShield??!1,bodyLocation:e.bodyLocation??{sp:11,ablation:0},headLocation:e.headLocation??{sp:0,ablation:0},shieldHitPoints:e.shieldHitPoints??{value:10,max:10},penalty:e.penalty??0,equipped:e.equipped??"equipped",price:{market:e.price?.market??100},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"equipped"},effects:[],flags:{}}}function S(e={}){return{_id:v(),name:e.name??"New Cyberware",type:"cyberware",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberware.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"cyberwareInternal",isWeapon:e.isWeapon??!1,isFoundational:e.isFoundational??!1,core:e.core??!1,humanityLoss:e.humanityLoss??{static:7,roll:"2d6"},installLocation:e.installLocation??"clinic",size:e.size??1,price:{market:e.price?.market??500},concealable:e.concealable??{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!0,providesHardening:e.providesHardening??!1,installedItems:e.installedItems??{allowed:!0,allowedTypes:["cyberware","itemUpgrade"],list:[],slots:e.isFoundational?4:0,usedSlots:0},revealed:!0,usage:"installed"},effects:[],flags:{}}}function ne(e={}){return{_id:v(),name:e.name??"New Upgrade",type:"itemUpgrade",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Upgrade.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"weapon",handsReq:e.handsReq??0,size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??100},concealable:{concealable:!1,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:0,usedSlots:0},modifiers:e.modifiers??{},revealed:!0,usage:"installed"},effects:[],flags:{}}}function D(e={}){return{_id:v(),name:e.name??"Heavy Pistol (Basic)",type:"ammo",img:e.img??"systems/cyberpunk-red-core/icons/compendium/ammo/pistolheavy_basic.png",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],type:e.type??"basic",variety:e.variety??"heavyPistol",ablationValue:e.ablationValue??1,amount:e.amount??10,size:0,installLocation:"notApplicable",price:{market:e.price?.market??10},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",overrides:e.overrides??{autofire:{minimum:3,mode:"none",value:-1},damage:{minimum:"1d6",mode:"none",value:"3d6"},crit:{override:!1,threshold:0,count:2,bonus:5}}},effects:[],flags:{}}}function Q(e={}){return{_id:v(),name:e.name??"New Gear",type:"gear",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Gear.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:e.isElectronic??!1,providesHardening:e.providesHardening??!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade"],list:[],slots:3,usedSlots:0},revealed:!0,usage:"toggled"},effects:[],flags:{}}}function le(e={}){return{_id:v(),name:e.name??"New Drug",type:"drug",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Drug.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],consumed:e.consumed??"None",amount:e.amount??1,equipped:e.equipped??"carried",price:{market:e.price?.market??50},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",revealed:!0,usage:"snorted"},effects:[],flags:{}}}function Oe(e={}){return{_id:v(),name:e.name??"New Cyberdeck",type:"cyberdeck",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Cyberdeck.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],equipped:e.equipped??"equipped",quality:e.quality??"standard",size:e.size??1,installLocation:e.installLocation??"mall",price:{market:e.price?.market??500},concealable:{concealable:!0,isConcealed:!1},brand:e.brand??"",isElectronic:!0,providesHardening:!1,installedItems:{allowed:!0,allowedTypes:["itemUpgrade","program"],list:[],slots:7,usedSlots:0}},effects:[],flags:{}}}function re(e={}){return{_id:v(),name:e.name??"New Program",type:"program",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Program.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],class:e.class??"defender",blackIceType:e.blackIceType??"antipersonnel",prototypeActor:e.prototypeActor??"",interface:e.interface??0,isRezzed:!1,damage:e.damage??{standard:"1d6",blackIce:""},per:e.per??0,spd:e.spd??0,atk:e.atk??0,def:e.def??0,rez:e.rez??{value:7,max:7,transactions:[]},size:e.size??1,installLocation:"notApplicable",price:{market:e.price?.market??100},revealed:!0,usage:"rezzed"},effects:[],flags:{}}}function bt(e={}){return{_id:v(),name:e.name??"Solo",type:"role",img:e.img??"systems/cyberpunk-red-core/icons/compendium/default/Default_Role.svg",system:{description:{value:e.description?.value??""},favorite:!1,ignoredByBrowser:!1,sources:e.sources??[],rank:e.rank??4,mainRoleAbility:e.mainRoleAbility??"combatAwareness",hasRoll:e.hasRoll??!1,addRoleAbilityRank:e.addRoleAbilityRank??!1,stat:e.stat??"--",skill:e.skill??"--",bonuses:e.bonuses??[],universalBonuses:e.universalBonuses??[],bonusRatio:e.bonusRatio??1,abilities:e.abilities??[],isSituational:e.isSituational??!1,onByDefault:e.onByDefault??!1},effects:[],flags:{}}}function vt(e,a){switch(e){case"weapon":return A({name:a});case"armor":return P({name:a});case"cyberware":return S({name:a});case"itemUpgrade":return ne({name:a});case"ammo":return D({name:a});case"gear":return Q({name:a});case"drug":return le({name:a});case"cyberdeck":return Oe({name:a});case"program":return re({name:a});case"role":return bt({name:a});case"skill":return ve({name:a??"New Skill"});default:return{_id:v(),name:a??`New ${e}`,type:e,img:"icons/svg/item-bag.svg",system:{description:{value:""},favorite:!1,ignoredByBrowser:!1,sources:[]},effects:[],flags:{}}}}function _e(e={}){const a=e.actorType??"mook",t=e.stats??{},s=t.emp??6,o=t.luck??6,l=e.systemMeta?.coreSkills?.length?e.systemMeta.coreSkills.map(m=>{const p=ie(m);return p._id=v(),p}):tt.map(m=>ve({name:m.name,stat:m.stat,category:m.category,difficulty:m.difficulty,basic:m.basic,core:!0,level:0})),i=e.systemMeta?.coreCyberware?.length?e.systemMeta.coreCyberware.map(m=>{const p=ie(m);return p._id=v(),p.system.core=!0,p.system.isFoundational=!0,p.system.installedItems={allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:7,usedSlots:0},p}):at.map(m=>S({name:m.name,type:m.cyberwareType,isFoundational:!0,core:!0,humanityLoss:{static:0,roll:"0"},installLocation:"notApplicable",size:0,price:{market:0},installedItems:{allowed:!0,allowedTypes:["itemUpgrade","cyberware"],list:[],slots:m.slots,usedSlots:0}})),u=i.map(m=>m._id),c={stats:{int:{value:t.int??6},ref:{value:t.ref??6},dex:{value:t.dex??6},tech:{value:t.tech??6},cool:{value:t.cool??6},will:{value:t.will??6},luck:{value:o,max:o},move:{value:t.move??6},body:{value:t.body??6},emp:{value:s,max:s}},externalData:{currentArmorBody:{id:"",value:0,max:0},currentArmorHead:{id:"",value:0,max:0},currentArmorShield:{id:"",value:0,max:0},currentWeapon:{id:"",value:0,max:0}},derivedStats:{deathSave:{basePenalty:0,penalty:0,value:t.body??6},hp:{value:40,max:40,transactions:[]},humanity:{value:s*10,max:s*10,transactions:[]},run:{value:(t.move??6)*4},seriouslyWounded:20,walk:{value:(t.move??6)*2}},information:{alias:"",description:"",history:"",notes:""},reputation:{value:0,transactions:[]},roleInfo:{activeNetRole:"",activeRole:""},installedItems:{allowed:!0,allowedTypes:["cyberware"],list:u}},d=a==="character"?{...c,wealth:{value:0,transactions:[]},improvementPoints:{value:0,transactions:[]},lifepath:{},lifestyle:{fashion:{desription:""},housing:{cost:1e3,description:"Cargo Container"},lifeStyle:{cost:100,description:"Kibble"},traumaTeam:{cost:0,description:""}}}:c,r={name:e.name??(a==="mook"?"New Mook":"New NPC"),type:a,img:"systems/cyberpunk-red-core/icons/compendium/default/Default_Mook.svg",folder:e.folderId??null,system:d,items:[...l,...i],effects:[],prototypeToken:{name:e.name??(a==="mook"?"New Mook":"New NPC"),disposition:a==="mook"?-1:0,actorLink:a==="character",sight:{enabled:!0},bar1:{attribute:"derivedStats.hp"},bar2:{attribute:null}},flags:{}};return M(r,{resetHpToMax:!0,resetHumanityToMax:!0}),r}function Z(e){const a=Be(),t=new Date().toISOString(),s=ie(e.document);return s.flags={...s.flags??{},[R]:{forgeId:a,revision:1,schemaVersion:ye,cprVersion:pe,sourceUuid:e.sourceUuid??null,syncedAt:null}},{forgeId:a,docKind:e.docKind,docType:s.type,name:s.name,targetFolderId:e.targetFolderId??s.folder??null,targetFolderPath:e.targetFolderPath??null,foundryId:null,revision:1,syncStatus:"local",lastError:null,tags:e.tags??[],updatedAt:t,syncedAt:null,document:s}}function ee(e){return JSON.parse(JSON.stringify(e))}function We(e){const a=ee(e),t=new Map,s=new Set;for(const u of a.items??[]){const c=u._id;let d=c;if(!X(d)||s.has(d))do d=v();while(s.has(d));s.add(d),c&&t.set(c,d),u._id=d}const o=u=>t.get(u)??u,l=new Set(a.items.map(u=>u._id));a.system?.installedItems?.list&&(a.system.installedItems.list=Array.from(new Set(a.system.installedItems.list.map(o).filter(u=>l.has(u)))));for(const u of a.items??[]){const c=u.system?.installedItems;c&&Array.isArray(c.list)&&(c.list=Array.from(new Set(c.list.map(o).filter(d=>l.has(d)))))}const i=a.system?.externalData;if(i)for(const u of["currentArmorBody","currentArmorHead","currentArmorShield","currentWeapon"]){const c=i[u]?.id;if(c){const d=o(c);i[u].id=l.has(d)?d:""}}if(a.system?.roleInfo?.activeNetRole){const u=o(a.system.roleInfo.activeNetRole);a.system.roleInfo.activeNetRole=l.has(u)?u:""}return a}function he(e){const a=e.system;if(!a)return;if("source"in a){const s=a.source;s&&(s.book||s.page)&&(!Array.isArray(a.sources)||a.sources.length===0)&&(a.sources=[{book:s.book??"",page:Number(s.page??0)}]),delete a.source}const t=a.magazine;t&&"ammoData"in t&&delete t.ammoData}function ce(e){if(e.docKind!=="Actor")throw new Error(`Expected Actor draft, received ${e.docKind}`);const a=e.document,t=We(a);for(const s of t.items)he(s);if(t.type==="mook"||t.type==="character"){M(t);const s=t.prototypeToken??{},o=String(s.name??"").trim()||t.name;if(t.prototypeToken={name:o,disposition:s.disposition??(t.type==="mook"?-1:0),actorLink:s.actorLink??t.type==="character",sight:s.sight??{enabled:!0},bar1:s.bar1??{attribute:"derivedStats.hp"},bar2:s.bar2??{attribute:null},...s.texture?.src?{texture:{src:s.texture.src}}:{}},e.classification?.echoToNotes){const l=e.classification,i=`<p>[RED Forge] Faction: ${l.faction||"—"} | Role: ${l.role||"—"} | Rank: ${l.rank||"Mook"} | Tags: ${l.tags?.length?l.tags.join(", "):"none"}</p>`,c=String(t.system?.information?.notes??"").replace(/^<p>\[RED Forge\][^<]*<\/p>\s*/i,"");t.system.information.notes=c?`${i}
${c}`:i}}return t.folder=e.targetFolderId??t.folder??null,t.flags={...t.flags??{},[R]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:ye,cprVersion:pe,syncedAt:new Date().toISOString(),...e.classification?{classification:e.classification}:{},...e.skillMode?{skillMode:e.skillMode}:{},...e.combatNumbers?{combatNumbers:e.combatNumbers}:{}}},t}function de(e){if(e.docKind!=="Item")throw new Error(`Expected Item draft, received ${e.docKind}`);const a=ee(e.document);return X(a._id)||(a._id=v()),he(a),a.folder=e.targetFolderId??a.folder??null,a.flags={...a.flags??{},[R]:{forgeId:e.forgeId,revision:e.revision,schemaVersion:ye,cprVersion:pe,syncedAt:new Date().toISOString()}},a}function ht(e,a){const t=[];(!a.name||!String(a.name).trim())&&t.push({level:"error",path:"name",message:"Document name is required."});{const s=a;if(Ke.includes(s.type)||t.push({level:"error",path:"type",message:`Unsupported CPR Actor type "${s.type}".`}),s.type==="mook"||s.type==="character"){const o=new Set;for(const i of s.items??[])X(i._id)?o.has(i._id)?t.push({level:"error",path:`items.${i.name}._id`,message:`Duplicate embedded item ID "${i._id}".`}):o.add(i._id):t.push({level:"error",path:`items.${i.name}._id`,message:`Embedded item "${i.name}" has invalid 16-char Foundry ID "${i._id}".`});(s.items??[]).filter(i=>i.type==="skill").length===0&&t.push({level:"warning",path:"items",message:"Actor has no skills; CPR sheets expect core skills to be present."});for(const i of s.system?.installedItems?.list??[])o.has(i)||t.push({level:"error",path:"system.installedItems.list",message:`Actor references missing installed item ID "${i}".`});for(const i of s.items??[]){const u=i.system?.installedItems;if(u?.list)for(const c of u.list)o.has(c)||t.push({level:"error",path:`items.${i.name}.system.installedItems.list`,message:`"${i.name}" references missing child item ID "${c}".`})}}}return t}function ue(e,a={}){const t=a.mode??"copy",s=e.type==="character"?"character":"mook",o=_e({name:e.name??"Imported Actor",actorType:s}),l=ee(e);if(o.name=l.name||o.name,o.img=l.img||o.img,o.folder=t==="edit"?l.folder??null:null,t==="edit"&&l._id&&(o._id=l._id),l.system){if(l.system.stats)for(const d of Object.keys(o.system.stats))l.system.stats[d]&&(o.system.stats[d]={...o.system.stats[d],...l.system.stats[d]});l.system.information&&(o.system.information={...o.system.information,...l.system.information}),l.system.derivedStats&&(o.system.derivedStats={...o.system.derivedStats,...l.system.derivedStats}),l.system.externalData&&(o.system.externalData={...o.system.externalData,...l.system.externalData}),l.system.installedItems&&(o.system.installedItems={...o.system.installedItems,...l.system.installedItems}),l.system.roleInfo&&(o.system.roleInfo={...o.system.roleInfo,...l.system.roleInfo})}Array.isArray(l.items)&&l.items.length>0&&(o.items=l.items),l.prototypeToken&&(o.prototypeToken={...o.prototypeToken,...l.prototypeToken});const i=We(o);M(i);const u=l.flags?.[R],c=Z({docKind:"Actor",document:i,targetFolderId:t==="edit"?l.folder??null:null,sourceUuid:a.sourceUuid??u?.sourceUuid??null,tags:u?.classification?.tags??[]});if(t==="edit"){if(c.foundryId=l._id??null,u?.forgeId){c.forgeId=u.forgeId;const d=c.document.flags[R];d&&(d.forgeId=u.forgeId)}c.syncStatus=l._id?"synced":"local"}else c.forgeId=Be();return c.classification=u?.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!1},c.skillMode=u?.skillMode??"manual",c.combatNumbers=u?.combatNumbers??gt(i),c}function $e(e,a={}){const t=a.mode??"copy",s=ee(e);X(s._id)||(s._id=v()),he(s);const o=s.flags?.[R],l=Z({docKind:"Item",document:s,targetFolderId:t==="edit"?s.folder??null:null,sourceUuid:a.sourceUuid??o?.sourceUuid??null});return t==="edit"&&(l.foundryId=e._id??null,o?.forgeId&&(l.forgeId=o.forgeId),l.syncStatus=e._id?"synced":"local"),l}const xe=["Chromejaw","Vex","Razorback","Kestrel","NeonJack","ZeroCool","Sledge","Mantis","Brick","Ash","Wiretap","Glitch"],kt=["Maelstrom","Tyger Claws","Arasaka","Militech","NCPD","Scavengers","6th Street","Valentinos"];function y(e,a,t,s={}){const o=a;return o.flags={...o.flags??{},_catalogId:e},{catalogId:e,item:o,packLabel:"CPR Core (Offline)",subtype:t,...s}}const St=[y("wpn-hpistol",A({name:"Heavy Pistol",weaponType:"heavyPistol",weaponSkill:"Handgun",damage:"3d6",rof:2,isRanged:!0,price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy Pistol"),y("wpn-vhpistol",A({name:"Very Heavy Pistol",weaponType:"vHeavyPistol",weaponSkill:"Handgun",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["vHeavyPistol"]}),"Very Heavy Pistol"),y("wpn-smg",A({name:"Submachinegun",weaponType:"smg",weaponSkill:"Handgun",damage:"2d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["medPistol"]}),"SMG"),y("wpn-hsmg",A({name:"Heavy SMG",weaponType:"heavySmg",weaponSkill:"Handgun",damage:"3d6",rof:1,isRanged:!0,fireModes:{autoFire:3,suppressiveFire:!0},price:{market:100},ammoVariety:["heavyPistol"]}),"Heavy SMG"),y("wpn-ar",A({name:"Assault Rifle",weaponType:"assaultRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,fireModes:{autoFire:4,suppressiveFire:!0},price:{market:500},ammoVariety:["rifle"]}),"Assault Rifle"),y("wpn-shotgun",A({name:"Shotgun",weaponType:"shotgun",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["shotgunShell"]}),"Shotgun"),y("wpn-sniper",A({name:"Sniper Rifle",weaponType:"sniperRifle",weaponSkill:"Shoulder Arms",damage:"5d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rifle"]}),"Sniper Rifle"),y("wpn-bow",A({name:"Compound Bow",weaponType:"bow",weaponSkill:"Archery",damage:"4d6",rof:1,isRanged:!0,price:{market:100},ammoVariety:["arrow"]}),"Bow"),y("wpn-rocket",A({name:"Rocket Launcher",weaponType:"rocketLauncher",weaponSkill:"Heavy Weapons",damage:"8d6",rof:1,isRanged:!0,price:{market:500},ammoVariety:["rocket"]}),"Heavy Weapons"),y("wpn-machete",A({name:"Heavy Melee (Machete)",weaponType:"heavyMelee",weaponSkill:"Melee Weapon",damage:"3d6",rof:2,isRanged:!1,price:{market:100},ammoVariety:[]}),"Heavy Melee"),y("wpn-kendachi",A({name:"Kendachi Mono-Three",weaponType:"vHeavyMelee",weaponSkill:"Melee Weapon",damage:"4d6",rof:2,isRanged:!1,price:{market:5e3},ammoVariety:[]}),"Exotic Melee"),y("arm-kevlar",P({name:"Kevlar (Body)",isBodyLocation:!0,bodyLocation:{sp:7,ablation:0},penalty:0,price:{market:50}}),"Body SP 7"),y("arm-laj-body",P({name:"Light Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Body SP 11"),y("arm-laj-head",P({name:"Light Armorjack (Head)",isBodyLocation:!1,isHeadLocation:!0,headLocation:{sp:11,ablation:0},penalty:0,price:{market:100}}),"Head SP 11"),y("arm-maj-body",P({name:"Medium Armorjack (Body)",isBodyLocation:!0,bodyLocation:{sp:12,ablation:0},penalty:2,price:{market:100}}),"Body SP 12"),y("arm-flak",P({name:"Flak (Body)",isBodyLocation:!0,bodyLocation:{sp:15,ablation:0},penalty:4,price:{market:500}}),"Body SP 15"),y("arm-shield",P({name:"Bulletproof Shield",isBodyLocation:!1,isShield:!0,shieldHitPoints:{value:10,max:10},penalty:0,price:{market:100}}),"Shield HP 10"),y("cw-neurallink",S({name:"Neural Link",type:"neuralWare",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Neuralware",{foundationKey:"neural"}),y("cw-sandevistan",S({name:"Sandevistan",type:"neuralWare",isFoundational:!1,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),y("cw-kerenzikov",S({name:"Kerenzikov",type:"neuralWare",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:500}}),"Neuralware Option",{requiresFoundation:"neural"}),y("cw-cybereye",S({name:"Cybereye",type:"cyberEye",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:100}}),"Foundational Cybereye",{foundationKey:"eye"}),y("cw-lowlight",S({name:"Low Light / Infrared / UV",type:"cyberEye",isFoundational:!1,humanityLoss:{static:3,roll:"1d6"},price:{market:500}}),"Cybereye Option",{requiresFoundation:"eye"}),y("cw-cyberarm",S({name:"Cyberarm",type:"cyberArm",isFoundational:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Foundational Cyberarm",{foundationKey:"arm"}),y("cw-wolvers",S({name:"Wolvers",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),y("cw-popupsmg",S({name:"Popup SMG",type:"cyberArm",isFoundational:!1,isWeapon:!0,humanityLoss:{static:7,roll:"2d6"},price:{market:500}}),"Cyberarm Weapon",{requiresFoundation:"arm"}),y("cw-subdermal",S({name:"Subdermal Armor",type:"cyberwareExternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"External Cyberware"),y("cw-gmbl",S({name:"Grafted Muscle & Bone Lace",type:"cyberwareInternal",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Internal Cyberware"),y("cw-linear",S({name:"Linear Frame Sigma",type:"borgware",isFoundational:!1,humanityLoss:{static:14,roll:"4d6"},price:{market:1e3}}),"Borgware"),y("upg-smartgun",ne({name:"Smartgun Link",type:"weapon",price:{market:500}}),"Weapon Upgrade"),y("upg-extmag",ne({name:"Extended Magazine",type:"weapon",price:{market:100}}),"Weapon Upgrade"),y("gear-agent",Q({name:"Agent (Smartphone)",price:{market:100}}),"Electronics"),y("gear-grapple",Q({name:"Grapple Gun",price:{market:100}}),"Utility"),y("gear-flashbang",Q({name:"Flashbang Grenade",price:{market:100}}),"Grenade"),y("ammo-hp-basic",D({name:"Heavy Pistol (Basic)",variety:"heavyPistol",type:"basic",amount:10,price:{market:10}}),"Heavy Pistol"),y("ammo-hp-ap",D({name:"Heavy Pistol (Armor-Piercing)",variety:"heavyPistol",type:"armorPiercing",amount:10,price:{market:100}}),"Heavy Pistol"),y("ammo-vhp-basic",D({name:"Very Heavy Pistol (Basic)",variety:"vHeavyPistol",type:"basic",amount:10,price:{market:10}}),"Very Heavy Pistol"),y("ammo-mp-basic",D({name:"Medium Pistol (Basic)",variety:"medPistol",type:"basic",amount:10,price:{market:10}}),"Medium Pistol"),y("ammo-rifle-basic",D({name:"Rifle (Basic)",variety:"rifle",type:"basic",amount:10,price:{market:10}}),"Rifle"),y("ammo-shot-basic",D({name:"Shotgun Shell (Basic)",variety:"shotgunShell",type:"basic",amount:10,price:{market:10}}),"Shotgun Shell"),y("ammo-arrow-basic",D({name:"Arrow (Basic)",variety:"arrow",type:"basic",amount:10,price:{market:10}}),"Arrow"),y("ammo-rocket-basic",D({name:"Rocket (Armor-Piercing)",variety:"rocket",type:"armorPiercing",amount:2,price:{market:100}}),"Rocket"),y("net-deck-std",Oe({name:"Standard Cyberdeck",quality:"standard",price:{market:500}}),"Cyberdeck"),y("net-sword",re({name:"Sword",class:"antiprogramattacker",damage:{standard:"3d6",blackIce:""},price:{market:50}}),"Attacker Program"),y("net-armor",re({name:"Armor",class:"defender",def:4,price:{market:50}}),"Defender Program"),y("drug-synthcoke",le({name:"Synthcoke",price:{market:20}}),"Street Drug"),y("drug-speedheal",le({name:"Speedheal",price:{market:500}}),"Pharmaceutical")],te=[{id:"arch-booster",name:"Boosterganger",subtitle:"CN 10 • Kevlar • Heavy Pistol",isCustom:!1,stats:{int:4,ref:6,dex:6,tech:4,cool:5,will:5,luck:4,move:6,body:6,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},classification:{faction:"Maelstrom",role:"Ganger",rank:"Mook",tags:["street"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar"]},{id:"arch-corpsec",name:"Corp Sec Guard",subtitle:"CN 12 • LAJ • Assault Rifle",isCustom:!1,stats:{int:5,ref:7,dex:6,tech:5,cool:6,will:6,luck:5,move:6,body:6,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:12,evasion:12,autofire:10,socialAwareness:10,general:10},classification:{faction:"Arasaka",role:"Corp Sec",rank:"Mook",tags:["corporate","tactical"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","arm-laj-body","arm-laj-head"]},{id:"arch-maelstrom",name:"Maelstrom Heavy",subtitle:"CN 13 • Cyberware • Shotgun",isCustom:!1,stats:{int:4,ref:7,dex:7,tech:5,cool:5,will:7,luck:4,move:6,body:8,emp:5},skillMode:"combatNumbers",combatNumbers:{combat:13,evasion:12,autofire:10,socialAwareness:9,general:9},classification:{faction:"Maelstrom",role:"Solo",rank:"Lieutenant",tags:["cyberpsycho","heavy"],echoToNotes:!0},loadoutCatalogIds:["wpn-shotgun","arm-laj-body","cw-neurallink","cw-sandevistan","cw-subdermal"]},{id:"arch-netrunner",name:"Street Netrunner",subtitle:"CN 10 • Cyberdeck + Programs",isCustom:!1,stats:{int:8,ref:6,dex:6,tech:7,cool:6,will:6,luck:6,move:6,body:4,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:10,evasion:11,autofire:8,socialAwareness:12,general:12},classification:{faction:"Tyger Claws",role:"Netrunner",rank:"Mook",tags:["netrunner"],echoToNotes:!0},loadoutCatalogIds:["wpn-hpistol","arm-kevlar","net-deck-std","net-sword","net-armor"]},{id:"arch-hardened",name:"Hardened Solo",subtitle:"CN 15 • REF 8 / EVA 14",isCustom:!1,stats:{int:6,ref:8,dex:8,tech:5,cool:7,will:8,luck:6,move:8,body:8,emp:6},skillMode:"combatNumbers",combatNumbers:{combat:15,evasion:14,autofire:14,socialAwareness:12,general:11},classification:{faction:"Militech",role:"Solo",rank:"Mini-Boss",tags:["hardened","elite"],echoToNotes:!0},loadoutCatalogIds:["wpn-ar","wpn-vhpistol","arm-laj-body","arm-laj-head","cw-neurallink","cw-kerenzikov"]}],wt="red-forge-db",At=1,O="kv";function je(){return new Promise((e,a)=>{const t=indexedDB.open(wt,At);t.onupgradeneeded=()=>{const s=t.result;s.objectStoreNames.contains(O)||s.createObjectStore(O)},t.onsuccess=()=>e(t.result),t.onerror=()=>a(t.error)})}async function It(e){try{const a=await je();return await new Promise((t,s)=>{const l=a.transaction(O,"readonly").objectStore(O).get(e);l.onsuccess=()=>t(l.result??null),l.onerror=()=>s(l.error)})}catch{return null}}async function $t(e,a){try{const t=await je();await new Promise((s,o)=>{const l=t.transaction(O,"readwrite");l.objectStore(O).put(a,e),l.oncomplete=()=>s(),l.onerror=()=>o(l.error)})}catch{}}async function xt(){return await It("catalog")??{systemMeta:null,packs:[],docsByPack:{}}}async function Nt(e){await $t("catalog",e)}async function Tt(e){const a=await fetch(`${e}/api/status`);if(!a.ok)throw new Error(`HTTP ${a.status}`);return a.json()}async function Ct(e,a=!1){const t=await fetch(`${e}/api/sync/pull`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({forceFull:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Pull failed (${t.status})`);const i=(await(await fetch(`${e}/api/catalog/manifest`)).json()).manifest??{},u=i.packs??[],c={};for(const d of u){const r=await fetch(`${e}/api/catalog/pack/${encodeURIComponent(d.packId)}`);if(!r.ok)continue;const m=await r.json();c[d.packId]=Array.isArray(m.docs)?m.docs:[]}return{systemMeta:i.systemMeta??null,packs:u,docsByPack:c}}async function Dt(e,a){const t=await fetch(`${e}/api/sync/push`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({docs:a})}),s=await t.json();if(!t.ok)throw new Error(s.error||`Push failed (${t.status})`);return s}async function Mt(e){const a=await fetch(`${e}/api/outbox/flush`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),t=await a.json();if(!a.ok)throw new Error(t.error||`Flush failed (${a.status})`);return t}async function Lt(e){let a;if(e.name.endsWith(".gz")&&typeof DecompressionStream=="function"){const i=e.stream().pipeThrough(new DecompressionStream("gzip"));a=await new Response(i).text()}else a=await e.text();const t=JSON.parse(a),s=t.manifest??{},o=s.packs??[],l={};for(const[i,u]of Object.entries(t.packs??{})){const c=u;l[i]=Array.isArray(c?.docs)?c.docs:[]}return{systemMeta:s.systemMeta??null,packs:o,docsByPack:l}}function ae(e,a){const t=new Blob([JSON.stringify(a,null,2)],{type:"application/json"}),s=URL.createObjectURL(t),o=document.createElement("a");o.href=s,o.download=e,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),4e3)}const Ne="red_forge_app_v2_state";class Pt{section="builds";mookTab="identity";actorDrafts=[];itemDrafts=[];activeActorId="";activeItemId="";customArchetypes=[];serverUrl=typeof window<"u"?window.location.origin:"http://localhost:3456";systemMeta=null;catalogPacks=[];docsByPack={};serverStatus=null;skillSearch="";trainedOnly=!1;openCategories={fightingSkills:!0,rangedweaponSkills:!0,awarenessSkills:!0};catalogFilter={tab:"all",search:"",sort:"name-asc",pack:"all"};lastAddedWeaponBanner=null;listeners=new Set;constructor(){this.loadPersisted()}subscribe(a){return this.listeners.add(a),()=>this.listeners.delete(a)}notify(){this.savePersisted();for(const a of this.listeners)a()}async initAsync(){const a=await xt();this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack,this.refreshServerStatus().catch(()=>{}),this.notify()}async refreshServerStatus(){try{this.serverStatus=await Tt(this.serverUrl)}catch{this.serverStatus=null}this.notify()}async setCatalogData(a){this.systemMeta=a.systemMeta,this.catalogPacks=a.packs,this.docsByPack=a.docsByPack,await Nt(a),this.notify()}loadPersisted(){try{const a=localStorage.getItem(Ne);if(a){const t=JSON.parse(a);Array.isArray(t.actorDrafts)&&t.actorDrafts.length>0&&(this.actorDrafts=t.actorDrafts,this.activeActorId=t.activeActorId||t.actorDrafts[0].forgeId),Array.isArray(t.itemDrafts)&&(this.itemDrafts=t.itemDrafts,this.activeItemId=t.activeItemId||t.itemDrafts[0]?.forgeId||""),Array.isArray(t.customArchetypes)&&(this.customArchetypes=t.customArchetypes),t.serverUrl&&(this.serverUrl=t.serverUrl)}}catch{}if(this.actorDrafts.length===0){const a=this.createDraftFromArchetype(te[0],"Maelstrom Ganger #1");this.actorDrafts=[a],this.activeActorId=a.forgeId}}savePersisted(){try{const a={actorDrafts:this.actorDrafts,itemDrafts:this.itemDrafts,activeActorId:this.activeActorId,activeItemId:this.activeItemId,customArchetypes:this.customArchetypes,serverUrl:this.serverUrl};localStorage.setItem(Ne,JSON.stringify(a))}catch{}}getActiveActorDraft(){return this.actorDrafts.find(a=>a.forgeId===this.activeActorId)??this.actorDrafts[0]}getActiveItemDraft(){return this.itemDrafts.find(a=>a.forgeId===this.activeItemId)??this.itemDrafts[0]??null}createDraftFromArchetype(a,t){const s=_e({name:t||a.name,actorType:"mook",systemMeta:this.systemMeta,stats:a.stats}),o=Z({docKind:"Actor",document:s,tags:a.classification.tags});if(o.classification=JSON.parse(JSON.stringify(a.classification)),o.skillMode=a.skillMode,o.combatNumbers=JSON.parse(JSON.stringify(a.combatNumbers)),a.skillMode==="combatNumbers")H(s,a.combatNumbers);else if(a.manualSkillLevels)for(const i of s.items)i.type==="skill"&&a.manualSkillLevels[i.name]!==void 0&&(i.system.level=a.manualSkillLevels[i.name]);const l=this.getMergedItemCatalog();for(const i of a.loadoutCatalogIds){const u=l.find(c=>c.catalogId===i);u&&this.addItemDocToActor(s,u.document)}return M(s,{resetHpToMax:!0,resetHumanityToMax:!0}),o}addItemDocToActor(a,t){const s=JSON.parse(JSON.stringify(t));if(s._id=v(),(s.type==="weapon"||s.type==="armor")&&(s.system.equipped="equipped"),a.items.push(s),s.type==="cyberware"){const o=s.system;if(o.isFoundational)Ae(a,{kind:"actor"},s._id);else{const l=a.items.find(i=>i.type==="cyberware"&&i.system.isFoundational&&i.system.type===o.type);l&&Ae(a,{kind:"item",item:l},s._id)}}M(a)}getMergedItemCatalog(){const a=[];for(const s of this.itemDrafts){const o=s.document,l=o.system;a.push({catalogId:s.forgeId,name:o.name,type:o.type,subtype:`Forged ${o.type}`,price:Number(l?.price?.market??0),packLabel:"My Forged Items",isMyForged:!0,document:o})}let t=!1;for(const s of this.catalogPacks){if(s.docType!=="Item"||s.isInternal)continue;const o=this.docsByPack[s.packId]??[];for(const l of o){if(!l||!l.type||l.type==="skill"||l.type==="criticalInjury")continue;t=!0;const i=l.system;a.push({catalogId:`${s.packId}:${l._id}`,name:l.name,type:l.type,subtype:String(i?.weaponType||i?.type||l.type),price:Number(i?.price?.market??0),packLabel:s.label,isMyForged:!1,document:l})}}if(!t)for(const s of St){const o=s.item.system;a.push({catalogId:s.catalogId,name:s.item.name,type:s.item.type,subtype:s.subtype,price:Number(o?.price?.market??0),packLabel:s.packLabel,isMyForged:!1,foundationKey:s.foundationKey,requiresFoundation:s.requiresFoundation,document:s.item})}return a}getSyncedActors(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Actor")continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}getSyncedItems(){const a=[];for(const t of this.catalogPacks){if(t.docType!=="Item"||t.isInternal)continue;const s=this.docsByPack[t.packId]??[];for(const o of s)a.push({packId:t.packId,packLabel:t.label,isWorld:t.isWorld,doc:o})}return a}createNewItemDraft(a,t){const s=vt(a,t),o=Z({docKind:"Item",document:s});return this.itemDrafts.push(o),this.activeItemId=o.forgeId,this.notify(),o}async pushDraftsToFoundry(a){const t=a.map(o=>({forgeId:o.forgeId,docKind:o.docKind,foundryId:o.foundryId,targetFolderId:o.targetFolderId,targetFolderPath:o.targetFolderPath,revision:o.revision,pendingAssets:o.pendingAssets,document:o.docKind==="Actor"?ce(o):de(o)})),s=await Dt(this.serverUrl,t);if(s.mode==="live"&&s.result?.results)for(const o of s.result.results){if(!o.ok||!o.forgeId)continue;const l=this.actorDrafts.find(i=>i.forgeId===o.forgeId)??this.itemDrafts.find(i=>i.forgeId===o.forgeId);l&&(l.foundryId=o.foundryId??l.foundryId,l.syncStatus="synced",l.syncedAt=new Date().toISOString())}else for(const o of a)o.syncStatus="queued";return await this.refreshServerStatus(),{mode:s.mode,message:s.message}}exportSelectedDraftsAsPack(a){const t=new Date,s=t.toISOString(),o=`red-forge-pack_${ke(t).file}.json`,l=a.map(c=>({forgeId:c.forgeId,docKind:c.docKind,foundryId:c.foundryId,targetFolderId:c.targetFolderId,targetFolderPath:c.targetFolderPath,revision:c.revision,pendingAssets:c.pendingAssets,document:c.docKind==="Actor"?ce(c):de(c)})),i=a.filter(c=>c.docKind==="Actor").length,u=a.filter(c=>c.docKind==="Item").length;ae(o,{format:"red-forge-export-pack",version:1,exportedAt:s,exportedAtLocal:t.toLocaleString(),counts:{actors:i,items:u,total:a.length},docs:l});for(const c of a)c.exportedAt=s,c.exportedHash=Ue(c);return this.notify(),{filename:o,exportedAt:s,count:a.length}}}function ke(e){const a=o=>String(o).padStart(2,"0"),t=`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}_${a(e.getHours())}-${a(e.getMinutes())}`,s=e.toLocaleString([],{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});return{file:t,display:s}}function Ue(e){const a=JSON.stringify({name:e.name,doc:e.document,classification:e.classification,skillMode:e.skillMode,combatNumbers:e.combatNumbers,pendingAssets:e.pendingAssets});let t=2166136261;for(let s=0;s<a.length;s++)t^=a.charCodeAt(s),t=Math.imul(t,16777619);return(t>>>0).toString(16)}function U(e){if(!e.exportedAt)return{status:"never",exportedAt:null,label:"Not Exported"};const a=new Date(e.exportedAt),t=Number.isNaN(a.getTime())?e.exportedAt:ke(a).display;return e.exportedHash&&Ue(e)===e.exportedHash?{status:"exported",exportedAt:e.exportedAt,label:`Exported · ${t}`}:{status:"modified",exportedAt:e.exportedAt,label:`Edited · Last ${t}`}}const n=new Pt;let L=null,se;function g(e){L||(L=document.createElement("div"),L.className="toast",document.body.appendChild(L)),L.textContent=e,L.classList.add("show"),se&&window.clearTimeout(se),se=window.setTimeout(()=>L?.classList.remove("show"),2400)}let C=null,E=null;function qt(){C||(C=document.createElement("div"),C.className="modal-backdrop",C.addEventListener("click",e=>{e.target===C&&I()}),E=document.createElement("div"),E.className="modal-sheet",C.appendChild(E),document.body.appendChild(C))}function N(e,a){if(qt(),!E||!C)return;E.innerHTML="";const t=document.createElement("div");t.className="modal-head";const s=document.createElement("h3");s.textContent=e;const o=document.createElement("button");o.className="xs ghost",o.textContent="✕",o.onclick=I,t.append(s,o);const l=document.createElement("div");l.className="modal-body",a(l),E.append(t,l),C.classList.add("open")}function I(){C?.classList.remove("open")}function W(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ft(e){const a=U(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${W(a.label)}</span>`}function Se(){const e=[...n.actorDrafts,...n.itemDrafts];if(e.length===0){g("Nothing to export yet");return}const a=new Set(e.filter(t=>U(t).status!=="exported").map(t=>t.forgeId));N("Export Pack for Foundry",t=>{const s=()=>{const o=n.actorDrafts.filter(d=>a.has(d.forgeId)),l=n.itemDrafts.filter(d=>a.has(d.forgeId)),i=o.length+l.length,u=`red-forge-pack_${ke(new Date).file}.json`,c=(d,r)=>`
        <label class="item-row" style="cursor:pointer">
          <div class="row" style="flex:1;min-width:0">
            <input type="checkbox" data-exp-id="${W(d.forgeId)}" ${a.has(d.forgeId)?"checked":""} style="width:18px;height:18px;min-height:18px;flex-shrink:0" />
            <div class="item-info">
              <div class="item-name">${W(d.name)}</div>
              <div class="item-sub">${W(r)}</div>
            </div>
          </div>
          ${Ft(d)}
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
          <div class="hint" style="margin:2px 0 8px;font-family:var(--mono)">${W(u)}</div>
          <button class="primary" id="expConfirmBtn" ${i===0?"disabled":""}>
            Confirm &amp; Export Pack (${i})
          </button>
        </div>
      `,t.querySelectorAll("[data-exp-id]").forEach(d=>{d.onchange=()=>{const r=d.dataset.expId;d.checked?a.add(r):a.delete(r),s()}}),t.querySelector("#expSelPending").onclick=()=>{a.clear();for(const d of e)U(d).status!=="exported"&&a.add(d.forgeId);s()},t.querySelector("#expSelAll").onclick=()=>{for(const d of e)a.add(d.forgeId);s()},t.querySelector("#expSelNone").onclick=()=>{a.clear(),s()},t.querySelector("#expConfirmBtn").onclick=()=>{const d=[...o,...l];if(d.length===0)return;const r=n.exportSelectedDraftsAsPack(d);I(),g(`Exported ${r.count} item(s) -> ${r.filename}`)}};s()})}function T(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Te(e){const a=U(e);return`<span class="tag-badge ${a.status==="exported"?"badge-exported":a.status==="modified"?"badge-edited":"badge-pending"}">${T(a.label)}</span>`}function Bt(e){const t=[...n.actorDrafts,...n.itemDrafts].filter(s=>U(s).status!=="exported").length;e.innerHTML=`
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
                        <div class="item-name">${T(s.name)}</div>
                        <div class="item-sub">${T(o)}</div>
                      </div>
                      ${Te(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-actor="${T(s.forgeId)}">Edit</button>
                      <button class="xs" data-dup-actor="${T(s.forgeId)}">Dup</button>
                      <button class="xs" data-del-actor="${T(s.forgeId)}" ${n.actorDrafts.length<=1?"disabled":""}>Del</button>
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
                        <div class="item-name">${T(s.name)}</div>
                        <div class="item-sub">${T(s.docType)} • ${Number(l).toLocaleString()} eb</div>
                      </div>
                      ${Te(s)}
                    </div>
                    <div class="row" style="justify-content:flex-end">
                      <button class="xs cyan" data-edit-item="${T(s.forgeId)}">Edit</button>
                      <button class="xs" data-del-item="${T(s.forgeId)}">Del</button>
                    </div>
                  </div>
                `}).join(""):'<p class="hint">No custom items yet. Tap <strong>+ New Item</strong> or open <strong>Items</strong> to forge weapons, cyberware, or gear.</p>'}
    </div>
  `,e.querySelector("#btnOpenExportPack").onclick=()=>Se(),e.querySelector("#btnQuickNewMook").onclick=()=>{const s=n.createDraftFromArchetype(te[0],`New Mook #${n.actorDrafts.length+1}`);n.actorDrafts.push(s),n.activeActorId=s.forgeId,n.section="mooks",n.notify()},e.querySelector("#btnQuickNewItem").onclick=()=>{n.createNewItemDraft("weapon","New Custom Weapon"),n.section="items",n.notify()},e.querySelectorAll("[data-edit-actor]").forEach(s=>{s.onclick=()=>{n.activeActorId=s.dataset.editActor,n.section="mooks",n.notify()}}),e.querySelectorAll("[data-dup-actor]").forEach(s=>{s.onclick=()=>{const o=n.actorDrafts.find(i=>i.forgeId===s.dataset.dupActor);if(!o)return;const l=JSON.parse(JSON.stringify(o));l.forgeId="rf-"+Date.now().toString(36),l.foundryId=null,l.exportedAt=null,l.exportedHash=null,l.syncStatus="local",l.name=`${o.name} (Copy)`,l.document.name=l.name,n.actorDrafts.push(l),n.notify(),g(`Duplicated "${o.name}"`)}}),e.querySelectorAll("[data-del-actor]").forEach(s=>{s.onclick=()=>{n.actorDrafts.length<=1||(n.actorDrafts=n.actorDrafts.filter(o=>o.forgeId!==s.dataset.delActor),n.activeActorId===s.dataset.delActor&&(n.activeActorId=n.actorDrafts[0].forgeId),n.notify())}}),e.querySelectorAll("[data-edit-item]").forEach(s=>{s.onclick=()=>{n.activeItemId=s.dataset.editItem,n.section="items",n.notify()}}),e.querySelectorAll("[data-del-item]").forEach(s=>{s.onclick=()=>{n.itemDrafts=n.itemDrafts.filter(o=>o.forgeId!==s.dataset.delItem),n.activeItemId===s.dataset.delItem&&(n.activeItemId=n.itemDrafts[0]?.forgeId??""),n.notify()}})}async function me(e,a){const t=await new Promise((m,p)=>{const f=new FileReader;f.onload=()=>m(String(f.result)),f.onerror=()=>p(new Error("Failed to read image file")),f.readAsDataURL(e)}),s=await new Promise((m,p)=>{const f=new Image;f.onload=()=>m(f),f.onerror=()=>p(new Error("Invalid image")),f.src=t}),o=Math.min(1,a/Math.max(s.width,s.height)),l=Math.max(1,Math.round(s.width*o)),i=Math.max(1,Math.round(s.height*o)),u=document.createElement("canvas");u.width=l,u.height=i;const c=u.getContext("2d");if(!c)throw new Error("Canvas 2D unavailable");c.drawImage(s,0,0,l,i);const d=u.toDataURL("image/webp",.86);return{filename:`${e.name.replace(/[^a-zA-Z0-9._-]/g,"_").replace(/\.[^.]+$/,"")}_${Date.now().toString(36)}.webp`,mimeType:"image/webp",dataUrl:d}}function b(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ht(e,a){const t=a.document,s=a.classification??{faction:"",role:"Ganger",rank:"Mook",tags:[],echoToNotes:!0};a.classification=s;const o=a.pendingAssets??{usePortraitForToken:!0};a.pendingAssets=o;const l=o.usePortraitForToken!==!1,i=o.portrait?.dataUrl||t.img,u=l?i:o.token?.dataUrl||t.prototypeToken?.texture?.src||t.img,c=[...te,...n.customArchetypes];e.innerHTML=`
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
        ${kt.map(r=>`<span class="chip ${s.faction===r?"active":""}" data-faction="${b(r)}">${b(r)}</span>`).join("")}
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
            ${i&&(i.startsWith("data:")||i.startsWith("http"))?`<img src="${b(i)}" alt="Portrait" />`:`<span>${b(String(i||"").split("/").pop()||"Default")}</span>`}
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
        ${j.map(r=>`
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
  `,e.querySelectorAll("[data-arch-id]").forEach(r=>{r.onclick=()=>{const m=c.find(h=>h.id===r.dataset.archId);if(!m)return;const p=n.createDraftFromArchetype(m,t.name);p.forgeId=a.forgeId,p.foundryId=a.foundryId;const f=n.actorDrafts.findIndex(h=>h.forgeId===a.forgeId);f>=0&&(n.actorDrafts[f]=p),n.notify(),g(`Applied archetype "${m.name}"`)}}),e.querySelector("#btnSaveArch").onclick=()=>{N("Save Current as Archetype",r=>{r.innerHTML=`
        <div><label class="field-label">Archetype Name</label><input type="text" id="archNameInp" placeholder="e.g. Voodoo Boys Netrunner" /></div>
        <div><label class="field-label">Subtitle</label><input type="text" id="archSubInp" placeholder="e.g. CN 12 • Cyberdeck" /></div>
        <button class="primary" id="archSaveConfirm">Save Archetype</button>
      `,r.querySelector("#archSaveConfirm").onclick=()=>{const m=(r.querySelector("#archNameInp")?.value||"").trim();if(!m)return g("Enter an archetype name");const p={};for(const k of j)p[k]=t.system.stats[k].value;const f={};for(const k of t.items)k.type==="skill"&&(f[k.name]=k.system.level);const h={id:"arch-custom-"+Date.now().toString(36),name:m,subtitle:(r.querySelector("#archSubInp")?.value||"").trim()||`CN ${a.combatNumbers?.combat??10} • Custom`,isCustom:!0,stats:p,skillMode:a.skillMode??"combatNumbers",combatNumbers:a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8},manualSkillLevels:f,classification:JSON.parse(JSON.stringify(s)),loadoutCatalogIds:t.items.map(k=>k.flags?._catalogId).filter(k=>!!k)};n.customArchetypes.push(h),I(),n.notify(),g(`Saved "${m}"`)}})},e.querySelector("#btnCloneNpc").onclick=()=>{const r=n.getSyncedActors();N("Clone Synced Foundry NPC",m=>{if(r.length===0){m.innerHTML='<p class="hint">No Foundry Actors synced yet. Go to <strong>Sync</strong> to pull your World/Compendium catalog.</p>';return}m.innerHTML=`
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
        `).join(""),h.querySelectorAll("[data-pick-npc]").forEach($=>{$.onclick=()=>{const q=k[Number($.dataset.pickNpc)],V=ue(q.doc,{mode:"copy"});n.actorDrafts.push(V),n.activeActorId=V.forgeId,I(),n.notify(),g(`Cloned "${q.doc.name}"`)}})};p(""),m.querySelector("#npcSearch").oninput=f=>p(f.target.value)})},e.querySelector("#btnManageArch").onclick=()=>{N("Manage Custom Archetypes",r=>{if(n.customArchetypes.length===0){r.innerHTML='<p class="hint">No custom archetypes yet.</p>';return}r.innerHTML=n.customArchetypes.map((m,p)=>`
        <div class="item-row">
          <div class="item-info"><div class="item-name">${b(m.name)}</div><div class="item-sub">${b(m.subtitle)}</div></div>
          <button class="xs" data-del-arch="${p}">Delete</button>
        </div>
      `).join(""),r.querySelectorAll("[data-del-arch]").forEach(m=>{m.onclick=()=>{n.customArchetypes.splice(Number(m.dataset.delArch),1),I(),n.notify()}})})},e.querySelector("#inpActorName").oninput=r=>{t.name=r.target.value,a.name=t.name,n.notify()},e.querySelector("#btnRollName").onclick=()=>{t.name=xe[Math.floor(Math.random()*xe.length)],a.name=t.name,n.notify()},e.querySelector("#inpTokenName").oninput=r=>{t.prototypeToken={...t.prototypeToken??{},name:r.target.value},n.notify()},e.querySelector("#inpFaction").oninput=r=>{s.faction=r.target.value,n.notify()},e.querySelector("#inpRole").oninput=r=>{s.role=r.target.value,n.notify()},e.querySelectorAll("[data-faction]").forEach(r=>{r.onclick=()=>{s.faction=r.dataset.faction||"",n.notify()}}),e.querySelectorAll("[data-rank]").forEach(r=>{r.onclick=()=>{s.rank=r.dataset.rank||"Mook",n.notify()}});const d=()=>{const m=(e.querySelector("#inpTag")?.value||"").trim();m&&(s.tags.includes(m)||s.tags.push(m),a.tags=[...s.tags],n.notify())};e.querySelector("#btnAddTag").onclick=d,e.querySelector("#inpTag").onkeydown=r=>{r.key==="Enter"&&d()},e.querySelectorAll("[data-rm-tag]").forEach(r=>{r.onclick=()=>{s.tags.splice(Number(r.dataset.rmTag),1),a.tags=[...s.tags],n.notify()}}),e.querySelector("#chkEchoNotes").onchange=r=>{s.echoToNotes=r.target.checked,n.notify()},e.querySelector("#filePortrait").onchange=async r=>{const m=r.target.files?.[0];m&&(o.portrait=await me(m,512),n.notify(),g("Staged portrait WebP for Foundry"))},e.querySelector("#btnClearPortrait").onclick=()=>{o.portrait=null,n.notify()},e.querySelector("#inpPortraitPath").oninput=r=>{t.img=r.target.value,n.notify()},e.querySelector("#fileToken").onchange=async r=>{const m=r.target.files?.[0];m&&(o.token=await me(m,256),n.notify(),g("Staged token WebP for Foundry"))},e.querySelector("#btnClearToken").onclick=()=>{o.token=null,n.notify()},e.querySelector("#inpTokenPath").oninput=r=>{t.prototypeToken={...t.prototypeToken??{},texture:{src:r.target.value}},n.notify()},e.querySelector("#chkUsePortrait").onchange=r=>{o.usePortraitForToken=r.target.checked,n.notify()},e.querySelectorAll("[data-disp]").forEach(r=>{r.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},disposition:Number(r.dataset.disp)},n.notify()}}),e.querySelectorAll("[data-link]").forEach(r=>{r.onclick=()=>{t.prototypeToken={...t.prototypeToken??{},actorLink:r.dataset.link==="true"},n.notify()}}),e.querySelectorAll("[data-stat-step]").forEach(r=>{r.onclick=()=>{const m=r.dataset.statStep,p=Number(r.dataset.delta),f=t.system.stats[m].value,h=Math.max(1,Math.min(12,f+p));t.system.stats[m].value=h,(m==="emp"||m==="luck")&&(t.system.stats[m].max=h),a.skillMode==="combatNumbers"&&a.combatNumbers&&H(t,a.combatNumbers),M(t,{resetHpToMax:!0,resetHumanityToMax:!0}),n.notify()}}),e.querySelector("#btnNudgeStats").onclick=()=>{for(const r of j){const m=Math.floor(Math.random()*3)-1,p=Math.max(2,Math.min(10,t.system.stats[r].value+m));t.system.stats[r].value=p,(r==="emp"||r==="luck")&&(t.system.stats[r].max=p)}a.skillMode==="combatNumbers"&&a.combatNumbers&&H(t,a.combatNumbers),M(t,{resetHpToMax:!0,resetHumanityToMax:!0}),n.notify(),g("Nudged STATs (±1)")}}function w(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Et(e,a){const t=a.document,s=Re(t),o=t.items.filter(i=>i.type!=="skill"&&i.type!=="role"&&i.type!=="criticalInjury"&&!(i.type==="cyberware"&&i.system.core)),l=[{label:"Weapons",items:o.filter(i=>i.type==="weapon")},{label:"Armor",items:o.filter(i=>i.type==="armor")},{label:"Cyberware",items:o.filter(i=>i.type==="cyberware")},{label:"Ammo",items:o.filter(i=>i.type==="ammo")},{label:"Gear, Netrunning & Other",items:o.filter(i=>!["weapon","armor","cyberware","ammo"].includes(i.type))}];e.innerHTML=`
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
        <div class="row" style="justify-content:space-between">
          <div style="font-size:12px"><strong>${w(n.lastAddedWeaponBanner.name)}</strong> uses ${w(n.lastAddedWeaponBanner.ammoVariety)}.</div>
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
          ${i.items.map(u=>{const c=u.system,d=Math.max(1,Number(c.amount??1)),r=Number(c.price?.market??0)*d,m=c.equipped==="equipped";return`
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
  `,e.querySelector("#btnOpenCatalog").onclick=()=>Rt(a),e.querySelector("#btnDismissAmmo")?.addEventListener("click",()=>{n.lastAddedWeaponBanner=null,n.notify()}),e.querySelector("#btnAddBasicAmmo")?.addEventListener("click",()=>{const i=n.lastAddedWeaponBanner?.ammoVariety,c=n.getMergedItemCatalog().find(d=>d.type==="ammo"&&d.document.system.variety===i);c?(n.addItemDocToActor(t,c.document),g(`Added ${c.name}`)):g("No matching ammo found in catalog"),n.lastAddedWeaponBanner=null,n.notify()}),e.querySelectorAll("[data-eq]").forEach(i=>{i.onclick=()=>{const u=t.items.find(d=>d._id===i.dataset.eq);if(!u)return;const c=u.system;c.equipped=c.equipped==="equipped"?"carried":"equipped",M(t),n.notify()}}),e.querySelectorAll("[data-qty]").forEach(i=>{i.onclick=()=>{const u=t.items.find(d=>d._id===i.dataset.qty);if(!u)return;const c=u.system;c.amount=Math.max(1,Number(c.amount??1)+Number(i.dataset.d)),n.notify()}}),e.querySelectorAll("[data-rm-item]").forEach(i=>{i.onclick=()=>{t.items=t.items.filter(u=>u._id!==i.dataset.rmItem),M(t),n.notify()}})}function Rt(e){const a=e.document,t=n.getMergedItemCatalog();N("Browse Catalog",s=>{const o=()=>{const l=Re(a),i=n.catalogFilter,u=[{key:"all",label:"All"},{key:"myForged",label:"My Forged"},{key:"weapon",label:"Weapons"},{key:"armor",label:"Armor"},{key:"cyberware",label:"Cyberware"},{key:"itemUpgrade",label:"Upgrades"},{key:"gear",label:"Gear"},{key:"ammo",label:"Ammo"},{key:"netrunning",label:"Netrunning"},{key:"style",label:"Drugs & Style"}],c=Array.from(new Set(t.map(r=>r.packLabel))).sort(),d=t.filter(r=>{if(i.tab==="myForged"&&!r.isMyForged)return!1;if(i.tab==="netrunning"){if(!["cyberdeck","program"].includes(r.type))return!1}else if(i.tab==="style"){if(!["drug","clothing"].includes(r.type))return!1}else if(i.tab!=="all"&&i.tab!=="myForged"&&r.type!==i.tab)return!1;return!(i.pack!=="all"&&r.packLabel!==i.pack||i.search&&!r.name.toLowerCase().includes(i.search.toLowerCase()))});d.sort((r,m)=>i.sort==="name-asc"?r.name.localeCompare(m.name):i.sort==="name-desc"?m.name.localeCompare(r.name):i.sort==="price-asc"?r.price-m.price:i.sort==="price-desc"?m.price-r.price:i.sort==="subtype"?r.subtype.localeCompare(m.subtype):r.packLabel.localeCompare(m.packLabel)),s.innerHTML=`
        <div class="cost-bar" style="position:static">
          <div class="cost-box cw"><span class="lbl">Cyberware</span><span class="val">${l.cyberwareEb.toLocaleString()} eb (HL -${l.cyberwareHl})</span></div>
          <div class="cost-box"><span class="lbl">Gear &amp; Other</span><span class="val">${l.otherEb.toLocaleString()} eb</span></div>
        </div>
        <div class="h-scroll">
          ${u.map(r=>`<span class="chip ${i.tab===r.key?"active":""}" data-cat-tab="${r.key}">${r.label}</span>`).join("")}
        </div>
        <input type="text" id="catSearch" placeholder="Search catalog..." value="${w(i.search)}" />
        <div class="grid-2">
          <select id="catSort">
            <option value="name-asc" ${i.sort==="name-asc"?"selected":""}>Sort: Name A–Z</option>
            <option value="name-desc" ${i.sort==="name-desc"?"selected":""}>Sort: Name Z–A</option>
            <option value="price-asc" ${i.sort==="price-asc"?"selected":""}>Price: Low → High</option>
            <option value="price-desc" ${i.sort==="price-desc"?"selected":""}>Price: High → Low</option>
            <option value="subtype" ${i.sort==="subtype"?"selected":""}>Sort: Subtype</option>
            <option value="pack" ${i.sort==="pack"?"selected":""}>Sort: Source Pack</option>
          </select>
          <select id="catPack">
            <option value="all" ${i.pack==="all"?"selected":""}>All Packs</option>
            ${c.map(r=>`<option value="${w(r)}" ${i.pack===r?"selected":""}>${w(r)}</option>`).join("")}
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
      `,s.querySelectorAll("[data-cat-tab]").forEach(r=>{r.onclick=()=>{i.tab=r.dataset.catTab,o()}}),s.querySelector("#catSearch").oninput=r=>{i.search=r.target.value,o()},s.querySelector("#catSort").onchange=r=>{i.sort=r.target.value,o()},s.querySelector("#catPack").onchange=r=>{i.pack=r.target.value,o()},s.querySelectorAll("[data-add-cat]").forEach(r=>{r.onclick=()=>{const m=t.find(p=>p.catalogId===r.dataset.addCat);m&&Ot(a,m,t,o)}})};o()})}function Ot(e,a,t,s){if(a.requiresFoundation&&!e.items.some(l=>l.type==="cyberware"&&l.system.isFoundational&&l.system.type===a.document.system.type)){const l=t.find(i=>i.foundationKey===a.requiresFoundation);if(l){N("Foundation Required",i=>{i.innerHTML=`
            <p style="margin:0;color:var(--muted)"><strong>${w(a.name)}</strong> requires <strong>${w(l.name)}</strong> (${l.price} eb). Install both?</p>
            <div class="row" style="justify-content:flex-end">
              <button id="cwOnly">Add Option Only</button>
              <button class="primary" id="cwBoth">Install Both</button>
            </div>
          `,i.querySelector("#cwOnly").onclick=()=>{n.addItemDocToActor(e,a.document),I(),n.notify()},i.querySelector("#cwBoth").onclick=()=>{n.addItemDocToActor(e,l.document),n.addItemDocToActor(e,a.document),I(),n.notify()}});return}}if(n.addItemDocToActor(e,a.document),a.type==="weapon"){const o=a.document.system;o.isRanged&&o.ammoVariety?.length&&(n.lastAddedWeaponBanner={name:a.name,ammoVariety:o.ammoVariety[0]})}n.notify(),s(),g(`Added ${a.name}`)}function _(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function _t(e,a){const t=a.document,s=ce(a),o=ht("Actor",s),l=o.filter(i=>i.level==="error");e.innerHTML=`
    <div class="card">
      <div class="card-header"><span class="card-title">GM Notes</span></div>
      <textarea id="inpNotes" placeholder="Tactical notes, loot, behavior...">${_(t.system.information.notes)}</textarea>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Foundry v13 Export &amp; Sync</span>
        <span class="tag-badge ${l.length?"tag-x2":"tag-custom"}">${l.length?`${l.length} ERRORS`:"VALID CPR v0.93"}</span>
      </div>
      <div class="hint">
        Actor: <strong>${_(s.name)}</strong> • Token: <strong>${_(s.prototypeToken?.name)}</strong> • Items: <strong>${s.items.length}</strong>
      </div>
      ${o.length?`<div style="display:flex;flex-direction:column;gap:4px">
              ${o.map(i=>`<div class="hint" style="color:${i.level==="error"?"var(--red)":"var(--amber)"}">${i.level.toUpperCase()}: ${_(i.message)}</div>`).join("")}
            </div>`:""}
      <div class="grid-2">
        <button class="primary" id="btnPushActor" ${l.length?"disabled":""}>Push to Foundry</button>
        <button class="cyan" id="btnDownloadActor">Download .json</button>
      </div>
      <button id="btnPreviewExportPack">Export Pack for Foundry...</button>
      <details>
        <summary style="cursor:pointer;font-size:12px;color:var(--muted)">Inspect Foundry Actor JSON</summary>
        <pre class="json-box" style="margin-top:8px">${_(JSON.stringify(s,null,2))}</pre>
      </details>
    </div>
  `,e.querySelector("#inpNotes").oninput=i=>{t.system.information.notes=i.target.value,n.notify()},e.querySelector("#btnDownloadActor").onclick=()=>{const i=s.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"mook";ae(`${i}.foundry-actor.json`,s),g("Downloaded Foundry Actor JSON")},e.querySelector("#btnPreviewExportPack").onclick=()=>{Se()},e.querySelector("#btnPushActor").onclick=async()=>{try{const i=await n.pushDraftsToFoundry([a]);g(i.mode==="live"?"Pushed to Foundry!":"Queued in LAN Outbox")}catch(i){g(`Push failed: ${i.message}`)}}}const z=[{key:"awarenessSkills",label:"Awareness"},{key:"bodySkills",label:"Body"},{key:"controlSkills",label:"Control"},{key:"educationSkills",label:"Education"},{key:"fightingSkills",label:"Fighting"},{key:"performanceSkills",label:"Performance"},{key:"rangedweaponSkills",label:"Ranged Weapon"},{key:"socialSkills",label:"Social"},{key:"techniqueSkills",label:"Technique"}],Wt={combat:"CN",evasion:"EVA",autofire:"AUTO",socialAwareness:"SOC/AWR",general:"GEN"};function Ce(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function jt(e,a){const t=a.document,s=(a.skillMode??"combatNumbers")==="combatNumbers",o=a.combatNumbers??{combat:10,evasion:10,autofire:8,socialAwareness:8,general:8};a.combatNumbers=o;const l=n.skillSearch.trim().toLowerCase(),i=t.items.filter(c=>c.type==="skill"),u=()=>z.map(c=>{const d=i.filter(f=>f.system.category===c.key),r=d.filter(f=>!(n.trainedOnly&&f.system.level<=0||l&&!f.name.toLowerCase().includes(l)));if((l||n.trainedOnly)&&r.length===0)return"";const m=d.filter(f=>f.system.level>0).length,p=!!(l||n.trainedOnly||n.openCategories[c.key]);return`
        <div class="accordion">
          <button class="acc-head" data-toggle-cat="${c.key}">
            <span class="acc-title">${c.label}</span>
            <span class="acc-count">${m}/${d.length} ${p?"▾":"▸"}</span>
          </button>
          ${p?`<div class="acc-body">
                  ${r.map(f=>{const h=Number(t.system.stats[f.system.stat]?.value??0),k=h+Number(f.system.level??0),$=be(f),q=Number(o[$]??0),V=s&&h>q;return`
                        <div class="skill-row">
                          <div class="skill-meta">
                            <div class="skill-name">
                              ${Ce(f.name)}
                              ${f.system.difficulty==="difficult"?'<span class="tag-badge tag-x2">x2</span>':""}
                              ${f.system.core?"":'<span class="tag-badge tag-custom">CUSTOM</span>'}
                              ${s?`<span class="tag-badge tag-drv">${Wt[$]}</span>`:""}
                            </div>
                            <div class="skill-sub">
                              ${f.system.stat.toUpperCase()} ${h} + Lvl ${f.system.level}
                              ${V?' • <span style="color:var(--amber)">STAT floor</span>':""}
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
        <input type="text" id="inpSkillSearch" placeholder="Search skills..." value="${Ce(n.skillSearch)}" />
        <button class="sm cyan" id="btnAddCustomSkill">+ Custom</button>
      </div>
      <div class="row" style="justify-content:space-between">
        <span class="chip ${n.trainedOnly?"active":""}" id="btnTrainedOnly">Trained Only (Lvl &gt; 0)</span>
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
          `,r.querySelector("#cnCancel").onclick=I,r.querySelector("#cnConfirm").onclick=()=>{a.skillMode="combatNumbers",H(t,o),I(),n.notify()}}):(a.skillMode="manual",n.notify()))}}),e.querySelectorAll("[data-cn]").forEach(c=>{c.onclick=()=>{const d=c.dataset.cn,r=Number(c.dataset.d);o[d]=Math.max(0,Math.min(24,Number(o[d])+r)),H(t,o),n.notify()}}),e.querySelector("#inpSkillSearch").oninput=c=>{n.skillSearch=c.target.value,n.notify()},e.querySelector("#btnTrainedOnly").onclick=()=>{n.trainedOnly=!n.trainedOnly,n.notify()},e.querySelector("#btnExpandAll").onclick=()=>{for(const c of z)n.openCategories[c.key]=!0;n.notify()},e.querySelector("#btnCollapseAll").onclick=()=>{for(const c of z)n.openCategories[c.key]=!1;n.notify()},e.querySelectorAll("[data-toggle-cat]").forEach(c=>{c.onclick=()=>{const d=c.dataset.toggleCat;n.openCategories[d]=!n.openCategories[d],n.notify()}}),e.querySelectorAll("[data-sk-step]").forEach(c=>{c.onclick=()=>{const d=t.items.find(m=>m._id===c.dataset.skStep);if(!d)return;const r=d.system;r.level=Math.max(0,Math.min(10,Number(r.level??0)+Number(c.dataset.delta))),n.notify()}}),e.querySelectorAll("[data-sk-del]").forEach(c=>{c.onclick=()=>{t.items=t.items.filter(d=>d._id!==c.dataset.skDel),n.notify()}}),e.querySelector("#btnAddCustomSkill").onclick=()=>{N("Add Custom Skill",c=>{c.innerHTML=`
        <div><label class="field-label">Skill Name</label><input type="text" id="csName" placeholder="e.g. Martial Arts (Arasaka-do)" /></div>
        <div class="grid-2">
          <div><label class="field-label">Category</label>
            <select id="csCat">${z.map(d=>`<option value="${d.key}">${d.label}</option>`).join("")}</select>
          </div>
          <div><label class="field-label">Governing STAT</label>
            <select id="csStat">${j.map(d=>`<option value="${d}">${d.toUpperCase()}</option>`).join("")}</select>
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
      `,c.querySelector("#csSave").onclick=()=>{const d=(c.querySelector("#csName")?.value||"").trim();if(!d)return g("Enter a skill name");const r=ve({name:d,category:c.querySelector("#csCat").value,stat:c.querySelector("#csStat").value,difficulty:c.querySelector("#csDiff").value,skillType:c.querySelector("#csType").value,core:!1,basic:!1,level:0});t.items.push(r),a.skillMode==="combatNumbers"&&H(t,o),I(),n.notify(),g(`Added custom skill "${d}"`)}})}}function De(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ut(e,a,t,s){const o=n.getActiveActorDraft(),l=o.document,i=Ee(l);e.style.display="flex",a.style.display="flex",s.style.display="grid",e.innerHTML=`
    <select id="draftSelect" style="flex:1;min-width:0;min-height:34px;padding:4px 8px;font-size:13px;font-weight:600">
      ${n.actorDrafts.map(u=>`<option value="${u.forgeId}" ${u.forgeId===o.forgeId?"selected":""}>${De(u.name)}</option>`).join("")}
    </select>
    <button class="sm primary" id="btnNewMook">+ New</button>
    <button class="sm" id="btnDupMook">Dup</button>
  `,e.querySelector("#draftSelect").onchange=u=>{n.activeActorId=u.target.value,n.lastAddedWeaponBanner=null,n.notify()},e.querySelector("#btnNewMook").onclick=()=>{const u=n.createDraftFromArchetype(te[0],`New Mook #${n.actorDrafts.length+1}`);n.actorDrafts.push(u),n.activeActorId=u.forgeId,n.notify(),g("Created new mook draft")},e.querySelector("#btnDupMook").onclick=()=>{const u=JSON.parse(JSON.stringify(o));u.forgeId="rf-"+Date.now().toString(36),u.foundryId=null,u.syncStatus="local",u.name=`${o.name} (Copy)`,u.document.name=u.name,n.actorDrafts.push(u),n.activeActorId=u.forgeId,n.notify(),g(`Duplicated "${o.name}"`)},a.innerHTML=`
    <div class="vital-pill"><span class="lbl">HP / SW</span><span class="val">${i.maxHp} / ${i.seriouslyWounded}</span></div>
    <div class="vital-pill"><span class="lbl">SP H/B</span><span class="val">${i.armor.headSp}/${i.armor.bodySp}</span></div>
    <div class="vital-pill"><span class="lbl">HUM (EMP)</span><span class="val">${i.currentHumanity}/${i.maxHumanity} (${i.empValue})</span></div>
    <div class="vital-pill"><span class="lbl">MOVE W/R</span><span class="val">${i.walk}/${i.run}m</span></div>
    <button class="hardened-btn ${i.hardened.value?"active":"clear"}" id="btnHardened">
      ${i.hardened.value?"HARDENED":"STANDARD"}
    </button>
  `,a.querySelector("#btnHardened").onclick=()=>{N("Hardened Evaluation (CPR Core)",u=>{u.innerHTML=`
        <p style="margin:0;color:var(--muted);font-size:12px">A Mook/NPC is <strong>Hardened</strong> if any of the 7 official criteria are met:</p>
        ${i.hardened.reasons.length?i.hardened.reasons.map(c=>`<div class="item-row" style="border-color:var(--red)"><span style="color:#ff7a8f;font-weight:700">⚠ ${De(c)}</span></div>`).join(""):'<div class="item-row"><span style="color:var(--green)">✓ Standard Mook — 0 Hardened criteria triggered.</span></div>'}
      `})},s.innerHTML=`
    <button class="nav-btn ${n.mookTab==="identity"?"active":""}" data-mtab="identity">Identity</button>
    <button class="nav-btn ${n.mookTab==="skills"?"active":""}" data-mtab="skills">Skills</button>
    <button class="nav-btn ${n.mookTab==="loadout"?"active":""}" data-mtab="loadout">Loadout</button>
    <button class="nav-btn ${n.mookTab==="preview"?"active":""}" data-mtab="preview">Preview</button>
  `,s.querySelectorAll("[data-mtab]").forEach(u=>{u.onclick=()=>{n.mookTab=u.dataset.mtab,n.notify()}}),t.innerHTML="",n.mookTab==="identity"?Ht(t,o):n.mookTab==="skills"?jt(t,o):n.mookTab==="loadout"?Et(t,o):_t(t,o)}const Me=[{type:"weapon",label:"Weapon"},{type:"armor",label:"Armor"},{type:"cyberware",label:"Cyberware"},{type:"itemUpgrade",label:"Upgrade"},{type:"ammo",label:"Ammo"},{type:"gear",label:"Gear"},{type:"drug",label:"Drug"},{type:"cyberdeck",label:"Cyberdeck"},{type:"program",label:"Program"},{type:"skill",label:"Skill"},{type:"role",label:"Role"}];function x(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Vt(e){const a=n.getActiveItemDraft();if(!a){e.innerHTML=`
      <div class="card">
        <div class="card-header"><span class="card-title">Item Forge</span></div>
        <p class="hint">Create custom Cyberpunk RED weapons, armor, cyberware, upgrades, programs, or skills. Every item you forge here is automatically available in your Mook Loadout Catalog (<strong>My Forged</strong> tab) and can be pushed to Foundry.</p>
        <div class="row-wrap">
          ${Me.map(i=>`<button class="sm cyan" data-new-itype="${i.type}">+ ${i.label}</button>`).join("")}
        </div>
      </div>
    `,e.querySelectorAll("[data-new-itype]").forEach(i=>{i.onclick=()=>n.createNewItemDraft(i.dataset.newItype)});return}const t=a.document,s=t.system,o=s.price?.market??0,l=a.pendingAssets?.icon?.dataUrl||t.img;e.innerHTML=`
    <div class="card">
      <div class="row">
        <select id="itemDraftSel" style="flex:1">
          ${n.itemDrafts.map(i=>`<option value="${i.forgeId}" ${i.forgeId===a.forgeId?"selected":""}>${x(i.name)} (${i.docType})</option>`).join("")}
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
      ${zt(t)}
    </div>

    <div class="card">
      <div class="grid-2">
        <button class="primary" id="btnPushItem">Push to Foundry</button>
        <button class="cyan" id="btnDownloadItem">Download .json</button>
      </div>
      <button id="btnItemExportPack">Export Pack for Foundry...</button>
    </div>
  `,e.querySelector("#itemDraftSel").onchange=i=>{n.activeItemId=i.target.value,n.notify()},e.querySelector("#btnNewItemModal").onclick=()=>{N("Create New Item",i=>{i.innerHTML=`<div class="row-wrap">${Me.map(u=>`<button class="sm cyan" data-pick-it="${u.type}">${u.label}</button>`).join("")}</div>`,i.querySelectorAll("[data-pick-it]").forEach(u=>{u.onclick=()=>{I(),n.createNewItemDraft(u.dataset.pickIt)}})})},e.querySelector("#btnDelItem").onclick=()=>{n.itemDrafts=n.itemDrafts.filter(i=>i.forgeId!==a.forgeId),n.activeItemId=n.itemDrafts[0]?.forgeId??"",n.notify()},e.querySelector("#itName").oninput=i=>{t.name=i.target.value,a.name=t.name,n.notify()},e.querySelector("#itPrice").oninput=i=>{s.price={market:Math.max(0,Number(i.target.value)||0)},n.notify()},e.querySelector("#itBrand").oninput=i=>{s.brand=i.target.value,n.notify()},e.querySelector("#itImgPath").oninput=i=>{t.img=i.target.value,n.notify()},e.querySelector("#itIconFile").onchange=async i=>{const u=i.target.files?.[0];u&&(a.pendingAssets={...a.pendingAssets??{},icon:await me(u,256)},n.notify(),g("Staged icon WebP"))},e.querySelector("#itDesc").oninput=i=>{s.description={value:i.target.value},n.notify()},Kt(e,t),e.querySelector("#btnDownloadItem").onclick=()=>{const i=de(a),u=i.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")||"item";ae(`${u}.foundry-item.json`,i),g("Downloaded Foundry Item JSON")},e.querySelector("#btnItemExportPack").onclick=()=>{Se()},e.querySelector("#btnPushItem").onclick=async()=>{try{const i=await n.pushDraftsToFoundry([a]);g(i.mode==="live"?"Pushed Item to Foundry!":"Queued in LAN Outbox")}catch(i){g(`Push failed: ${i.message}`)}}}function zt(e){const a=e.system;if(e.type==="weapon")return`
      <div class="grid-2">
        <div><label class="field-label">Weapon Type</label>
          <select id="tsWpnType">${Qe.map(t=>`<option value="${t}" ${a.weaponType===t?"selected":""}>${t}</option>`).join("")}</select>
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
          <select id="tsQuality">${Ye.map(t=>`<option value="${t}" ${a.quality===t?"selected":""}>${t}</option>`).join("")}</select>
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
          <select id="tsCwType">${Ze.map(s=>`<option value="${s}" ${a.type===s?"selected":""}>${s}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Humanity Loss (Static)</label><input type="number" id="tsCwHl" value="${t}" /></div>
      </div>
      <label class="row" style="font-size:12px;cursor:pointer">
        <input type="checkbox" id="tsCwFound" style="width:auto;min-height:auto" ${a.isFoundational?"checked":""} /> Foundational Cyberware
      </label>
    `}return e.type==="skill"?`
      <div class="grid-2">
        <div><label class="field-label">Category</label>
          <select id="tsSkCat">${Xe.map(t=>`<option value="${t}" ${a.category===t?"selected":""}>${t}</option>`).join("")}</select>
        </div>
        <div><label class="field-label">Stat</label>
          <select id="tsSkStat">${j.map(t=>`<option value="${t}" ${a.stat===t?"selected":""}>${t.toUpperCase()}</option>`).join("")}</select>
        </div>
      </div>
    `:`<div class="hint">Standard ${x(e.type)} fields configured. Ready to use in Mook Loadouts or push to Foundry.</div>`}function Kt(e,a){const t=a.system;a.type==="weapon"?(e.querySelector("#tsWpnType").onchange=s=>{t.weaponType=s.target.value,n.notify()},e.querySelector("#tsWpnSkill").oninput=s=>{t.weaponSkill=s.target.value,n.notify()},e.querySelector("#tsWpnDmg").oninput=s=>{t.damage=s.target.value,n.notify()},e.querySelector("#tsWpnRof").oninput=s=>{t.rof=Number(s.target.value)||1,n.notify()},e.querySelector("#tsQuality").onchange=s=>{t.quality=s.target.value,n.notify()},e.querySelector("#tsAtkMod").oninput=s=>{t.attackmod=Number(s.target.value)||0,n.notify()}):a.type==="armor"?(e.querySelector("#tsArmBody").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isBodyLocation=o>0,t.bodyLocation={sp:o,ablation:0},n.notify()},e.querySelector("#tsArmHead").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.isHeadLocation=o>0,t.headLocation={sp:o,ablation:0},n.notify()},e.querySelector("#tsArmPen").oninput=s=>{t.penalty=Math.max(0,Number(s.target.value)||0),n.notify()}):a.type==="cyberware"?(e.querySelector("#tsCwType").onchange=s=>{t.type=s.target.value,n.notify()},e.querySelector("#tsCwHl").oninput=s=>{const o=Math.max(0,Number(s.target.value)||0);t.humanityLoss={static:o,roll:"2d6"},n.notify()},e.querySelector("#tsCwFound").onchange=s=>{t.isFoundational=s.target.checked,n.notify()}):a.type==="skill"&&(e.querySelector("#tsSkCat").onchange=s=>{t.category=s.target.value,n.notify()},e.querySelector("#tsSkStat").onchange=s=>{t.stat=s.target.value,n.notify()})}function K(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let F="Actor",G=!0,J="";function Gt(e){const a=n.getSyncedActors(),t=n.getSyncedItems(),s=F==="Actor"?a:t,o=s.filter(i=>(!G||i.isWorld)&&(!J||i.doc.name.toLowerCase().includes(J.toLowerCase()))).slice(0,60);e.innerHTML=`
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
        <input type="text" id="impSearchInp" placeholder="Search synced Foundry docs..." value="${K(J)}" />
        <span class="chip ${G?"active":""}" id="impWorldToggle">World Only</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        ${o.length?o.map((i,u)=>`
            <div class="item-row">
              <div class="item-info">
                <div class="item-name">${K(i.doc.name)}</div>
                <div class="item-sub">${K(i.packLabel)} • ${K(i.doc.type)}</div>
              </div>
              <div class="row">
                ${i.isWorld?`<button class="xs cyan" data-imp-edit="${u}">Edit</button>`:""}
                <button class="xs" data-imp-copy="${u}">Clone</button>
              </div>
            </div>
          `).join(""):`<p class="hint">${s.length===0?"No synced Foundry docs yet. Pull catalog in Sync tab or load a .redforge.gz bundle.":"No matching documents."}</p>`}
      </div>
    </div>
  `,e.querySelector("#impJsonFile").onchange=async i=>{const u=i.target.files?.[0];if(u)try{const c=JSON.parse(await u.text());if(c.items!==void 0||c.type==="mook"||c.type==="character"){const d=ue(c,{mode:"copy"});n.actorDrafts.push(d),n.activeActorId=d.forgeId,n.section="mooks",n.notify(),g(`Imported Actor "${d.name}"`)}else{const d=$e(c,{mode:"copy"});n.itemDrafts.push(d),n.activeItemId=d.forgeId,n.section="items",n.notify(),g(`Imported Item "${d.name}"`)}}catch(c){g(`Invalid JSON: ${c.message}`)}},e.querySelector("#impBundleFile").onchange=async i=>{const u=i.target.files?.[0];if(u)try{const c=await Lt(u);await n.setCatalogData(c),g(`Loaded ${c.packs.length} pack(s) offline`)}catch(c){g(`Bundle error: ${c.message}`)}},e.querySelector("#impKindActor").onclick=()=>{F="Actor",n.notify()},e.querySelector("#impKindItem").onclick=()=>{F="Item",n.notify()},e.querySelector("#impSearchInp").oninput=i=>{J=i.target.value,n.notify()},e.querySelector("#impWorldToggle").onclick=()=>{G=!G,n.notify()};const l=(i,u)=>{const c=o[i];if(c)if(F==="Actor"){const d=ue(c.doc,{mode:u});n.actorDrafts.push(d),n.activeActorId=d.forgeId,n.section="mooks",n.notify(),g(`${u==="edit"?"Editing":"Cloned"} "${d.name}"`)}else{const d=$e(c.doc,{mode:u});n.itemDrafts.push(d),n.activeItemId=d.forgeId,n.section="items",n.notify(),g(`${u==="edit"?"Editing":"Cloned"} "${d.name}"`)}};e.querySelectorAll("[data-imp-edit]").forEach(i=>{i.onclick=()=>l(Number(i.dataset.impEdit),"edit")}),e.querySelectorAll("[data-imp-copy]").forEach(i=>{i.onclick=()=>l(Number(i.dataset.impCopy),"copy")})}function Le(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Jt(e){const a=n.serverStatus;e.innerHTML=`
    <div class="card">
      <div class="card-header">
        <span class="card-title">LAN Sync Server</span>
        <span class="tag-badge ${a?.foundryOnline?"tag-custom":"tag-x2"}">${a?.foundryOnline?"FOUNDRY ONLINE":"FOUNDRY OFFLINE"}</span>
      </div>
      <div>
        <label class="field-label">Server URL</label>
        <div class="row">
          <input type="url" id="syncUrlInp" value="${Le(n.serverUrl)}" />
          <button class="sm" id="btnPingServer">Check</button>
        </div>
      </div>
      <div class="hint">
        Cached Packs: <strong>${n.catalogPacks.length}</strong> • Outbox Pending: <strong>${a?.outboxCount??0}</strong>
        ${a?.foundryInfo?.worldTitle?` • World: <strong>${Le(a.foundryInfo.worldTitle)}</strong>`:""}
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
      <p class="hint" style="margin:0">Export or restore all Mook drafts, Item Forge drafts, and Custom Archetypes as a single JSON file.</p>
      <div class="grid-2">
        <button class="cyan" id="btnBackupJson">Download Backup</button>
        <button id="btnRestoreJson">Restore from JSON</button>
      </div>
    </div>
  `,e.querySelector("#syncUrlInp").oninput=s=>{n.serverUrl=s.target.value.replace(/\/+$/,"")},e.querySelector("#btnPingServer").onclick=async()=>{await n.refreshServerStatus(),g(n.serverStatus?"Server reachable":"Server unreachable")};const t=async s=>{try{g(s?"Pulling full catalog...":"Pulling delta catalog...");const o=await Ct(n.serverUrl,s);await n.setCatalogData(o),g(`Synced ${o.packs.length} pack(s)!`)}catch(o){g(`Pull failed: ${o.message}`)}};e.querySelector("#btnPullDelta").onclick=()=>t(!1),e.querySelector("#btnPullFull").onclick=()=>t(!0),e.querySelector("#btnPushAll").onclick=async()=>{try{const s=[...n.itemDrafts,...n.actorDrafts],o=await n.pushDraftsToFoundry(s);g(o.mode==="live"?`Pushed ${s.length} docs to Foundry!`:`Queued ${s.length} docs in Outbox`)}catch(s){g(`Push failed: ${s.message}`)}},e.querySelector("#btnFlushOutbox").onclick=async()=>{try{await Mt(n.serverUrl),await n.refreshServerStatus(),g("Flushed Outbox to Foundry!")}catch(s){g(`Flush failed: ${s.message}`)}},e.querySelector("#btnBackupJson").onclick=()=>{ae("red-forge-backup.json",{actorDrafts:n.actorDrafts,itemDrafts:n.itemDrafts,customArchetypes:n.customArchetypes}),g("Downloaded backup JSON")},e.querySelector("#btnRestoreJson").onclick=()=>{N("Restore Backup JSON",s=>{s.innerHTML=`
        <textarea id="rstBox" style="min-height:160px;font-family:var(--mono);font-size:11px" placeholder="Paste red-forge-backup.json contents..."></textarea>
        <button class="primary" id="rstBtn">Restore</button>
      `,s.querySelector("#rstBtn").onclick=()=>{try{const o=JSON.parse(s.querySelector("#rstBox").value);Array.isArray(o.actorDrafts)&&o.actorDrafts.length&&(n.actorDrafts=o.actorDrafts,n.activeActorId=o.actorDrafts[0].forgeId),Array.isArray(o.itemDrafts)&&(n.itemDrafts=o.itemDrafts,n.activeItemId=o.itemDrafts[0]?.forgeId??""),Array.isArray(o.customArchetypes)&&(n.customArchetypes=o.customArchetypes),n.notify(),g("Backup restored")}catch{g("Invalid JSON")}}})}}const Yt=document.getElementById("app");Yt.innerHTML=`
  <div class="app-shell">
    <header class="top-shell-bar">
      <div class="shell-nav-row">
        <div class="brand-logo">RED<span>FORGE</span></div>
        <div class="mode-pills" id="modePills">
          <button data-sec="builds">Builds</button>
          <button data-sec="mooks">Mooks</button>
          <button data-sec="items">Items</button>
          <button data-sec="import">Import</button>
          <button data-sec="sync"><span class="status-dot" id="syncDot"></span> Sync</button>
        </div>
      </div>
      <div class="sub-bar" id="subBar"></div>
      <div class="vitals-strip" id="vitalsStrip"></div>
    </header>
    <main class="main-scroll" id="mainScroll"></main>
    <nav class="bottom-nav" id="bottomNav"></nav>
  </div>
`;const Ve=document.getElementById("modePills"),Pe=document.getElementById("subBar"),qe=document.getElementById("vitalsStrip"),B=document.getElementById("mainScroll"),Fe=document.getElementById("bottomNav"),Qt=document.getElementById("syncDot");Ve.querySelectorAll("[data-sec]").forEach(e=>{e.onclick=()=>{n.section=e.dataset.sec,n.notify()}});function ze(){Ve.querySelectorAll("[data-sec]").forEach(e=>{e.classList.toggle("active",e.dataset.sec===n.section)}),Qt.classList.toggle("online",!!n.serverStatus?.foundryOnline),n.section==="mooks"?Ut(Pe,qe,B,Fe):(Pe.style.display="none",qe.style.display="none",Fe.style.display="none",B.innerHTML="",n.section==="builds"?Bt(B):n.section==="items"?Vt(B):n.section==="import"?Gt(B):Jt(B))}n.subscribe(ze);ze();n.initAsync();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
