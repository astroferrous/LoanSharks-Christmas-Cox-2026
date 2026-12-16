'use strict';
// Use the published HTML URL for the tab containing the Tile Progress header.
const tableURL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRRSRXXlzMOU9qbJ1QTXHrE8JCvBsAmvEJn9xW86WehBQ_MHaVuSoBb6bld7BA6ZSCAcSS0msgtitie/pubhtml/sheet?headers=false&gid=0';
const cacheKey = 'coxmas-progress-v1:' + tableURL;
const lines = [
  ['top row',0,1,2],['middle row',3,4,5],['bottom row',6,7,8],
  ['left column',0,3,6],['middle column',1,4,7],['right column',2,5,8],
  ['top-left diagonal',0,4,8],['top-right diagonal',2,4,6]
];
const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g,'');
const wishItemNames = {
  dex: 'Dexterous prayer scroll',
  arcane: 'Arcane prayer scroll',
  anchat: 'Ancestral hat',
  anctop: 'Ancestral robe top',
  ancbottoms: 'Ancestral robe bottom',
  dhcb: 'Dragon hunter crossbow',
  claws: 'Dragon claws',
  tbow: 'Twisted bow',
  maul: 'Elder maul',
  buckler: 'Twisted buckler',
  dinhs: "Dinh's bulwark",
  kodai: 'Kodai insignia'
};

// Hosts turn a wish list item red on the sheet once it has been received and used for Dear Santa.
// In the rows (and the saved copy) those items start with this mark.
const receivedMark = '✓ ';
const wishItem = text => {
  const received = text.startsWith(receivedMark.trim());
  const name = text.replace(/^✓\s*/, '');
  return {name: wishItemNames[normalize(name)] ?? name, received};
};

function playersFromRows(rows){
  const headerRow=rows.findIndex(row=>row.some(cell=>normalize(cell)==='tileprogress'));
  if(headerRow<0) throw Error('The published tab is missing the Tile Progress header.');
  const headers=rows[headerRow].map(normalize);
  const nameColumn=headers.indexOf('tileprogress');
  const wishColumn = headers.indexOf('wishlist');
  const usernameColumn = headers.indexOf('username');
  // The signup roster can be sorted independently of Tile Progress.
  // Compact saved snapshots store both fields on the same player row.
  const wishLists = new Map();
  if (wishColumn >= 0) {
    for (const row of rows.slice(headerRow + 1)) {
      const username = row[usernameColumn >= 0 ? usernameColumn : nameColumn]?.trim();
      const picks = row[wishColumn]?.trim();
      if (username && picks) {
        const items = picks.split(/[,;\n]/).map(item => item.trim()).filter(Boolean);
        wishLists.set(username.toLowerCase(), items.map(wishItem));
      }
    }
  }
  const columns=tiles.map(t=>headers.indexOf(normalize(t.name)));
  if(columns.includes(-1)) throw Error('The published tab is missing a tile column.');
  const players = [];
  for (const row of rows.slice(headerRow + 1)) {
    const name = row[nameColumn]?.trim();
    if (!name || name.toLowerCase() === 'total') break;
    const counts=columns.map((column,i)=>{
      const value=(row[column]||'').trim();
      if(!value) return 0;
      const match=/^(\d+)\s*\/\s*(\d+)$/.exec(value);
      if(!match || +match[2]!==tiles[i].goal || +match[1]>tiles[i].goal) throw Error('Check '+name+'’s '+tiles[i].name+' count in the sheet.');
      return +match[1];
    });
    players.push({name,counts,wishList:wishLists.get(name.toLowerCase()) || [],...score(counts)});
    if (name.toLowerCase() === 'xshakey') break;
  }
  return players;
}
function score(counts){
  const won=[], close=new Map(), winning=new Set();
  for(const [name,...indices] of lines){
    const missing=indices.filter(i=>counts[i]<tiles[i].goal);
    if(!missing.length){won.push(name); indices.forEach(i=>winning.add(i));}
    if(missing.length===1){
      const i=missing[0];
      if(!close.has(i)) close.set(i,[]);
      close.get(i).push(name);
    }
  }
  return {won,close,winning,total:counts.filter((n,i)=>n===tiles[i].goal).length};
}
function cachedSnapshot(){
  try{
    const saved=JSON.parse(localStorage.getItem(cacheKey));
    if(saved && Date.parse(saved.at)>=Date.parse(bundledSnapshot.at)){
      playersFromRows(saved.rows);
      return saved;
    }
  }catch{}
  return bundledSnapshot;
}
async function loadRows(){
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try{
    const requestURL=new URL(tableURL);
    requestURL.searchParams.set('_refresh',Date.now().toString());
    const response=await fetch(requestURL,{credentials:'omit',cache:'no-store',signal:controller.signal});
    if(!response.ok) throw Error('Google returned HTTP '+response.status+'.');
    const players=playersFromRows(tableRows(await response.text()));
    return snapshotRows(players);
  }finally{clearTimeout(timer);}
}
// For a few minutes after an edit, Google can serve old and new copies of the sheet at the same time.
// A changed board is only used once two reads agree on it, with a third read to settle a disagreement.
async function loadAgreedRows(previousRows){
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const first=await loadRows();
  if(same(first,previousRows)) return first;
  const second=await loadRows();
  if(same(first,second)) return first;
  const third=await loadRows();
  if(same(third,first) || same(third,second)) return third;
  throw Error('Google returned three different boards. Waiting for a consistent update.');
}
function tableRows(source){
  const template=document.createElement('template');
  template.innerHTML=source;
  const cells=Array.from(template.content.querySelectorAll('table tr'),row=>
    Array.from(row.cells).filter(cell=>cell.tagName==='TD'));
  const rows=cells.map(row=>row.map(cell=>cell.textContent.trim()));
  const headerRow=rows.findIndex(row=>row.some(text=>normalize(text)==='tileprogress'));
  const wishColumn=headerRow<0 ? -1 : rows[headerRow].findIndex(text=>normalize(text)==='wishlist');
  if(wishColumn>=0){
    for(let r=headerRow+1;r<rows.length;r++){
      if(rows[r][wishColumn]) rows[r][wishColumn]=markReceived(cells[r][wishColumn],source);
    }
  }
  return rows;
}

// A wish list cell's text, with the mark in front of each item written in red.
function markReceived(cell,source){
  let text='', red='';   // red has an R for each red character, so it lines up with text
  const walk=(node,isRed)=>{
    if(node.nodeType===Node.TEXT_NODE){
      text+=node.data; red+=(isRed ? 'R' : '-').repeat(node.data.length);
      return;
    }
    const color=node.style?.color;
    for(const child of node.childNodes) walk(child,color ? looksRed(color) : isRed);
  };
  walk(cell,looksRed(classColor(cell,source)));
  let at=0;
  return text.split(/([,;\n])/).map(part=>{
    const letters=[...part].map((c,i)=>/\w/.test(c) ? red[at+i] : '').join('');
    at+=part.length;
    const received=letters && letters.replace(/-/g,'').length>letters.length/2;
    return received ? ' '+receivedMark+part.trim() : part;
  }).join('').trim();
}
// When a whole cell is one color, Google puts the color in the cell's class instead of on the text.
function classColor(cell,source){
  const name=/\bs\d+\b/.exec(cell.className)?.[0];
  return name ? new RegExp('\\.'+name+'\\{[^}]*?[;{]color:([^;}]+)').exec(source)?.[1] || '' : '';
}
function looksRed(color){
  const hex=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color.trim());
  const [r,g,b]=hex ? hex.slice(1).map(v=>parseInt(v,16)) : (color.match(/\d+/g) || [0,0,0]).map(Number);
  return r>=140 && g<=90 && b<=90;
}

function snapshotRows(players) {
  return [
    ['Tile Progress', ...tiles.map(tile => tile.name), 'Wish list'],
    ...players.map(player => [
      player.name,
      ...player.counts.map((count, i) => count + '/' + tiles[i].goal),
      player.wishList.map(item => (item.received ? receivedMark : '') + item.name).join(', ')
    ])
  ];
}
