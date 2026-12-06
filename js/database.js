const DB_NAME='tt-finance-db', DB_VERSION=1;
let db;
function openDB(){return new Promise((resolve,reject)=>{if(db)return resolve(db);const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const d=req.result;['competitions','transactions','payments','settings'].forEach(s=>{if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:'id'})})};req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
async function store(name,mode='readonly'){const d=await openDB();return d.transaction(name,mode).objectStore(name)}
export async function getAll(name){const s=await store(name);return new Promise((resolve,reject)=>{const r=s.getAll();r.onsuccess=()=>resolve(r.result||[]);r.onerror=()=>reject(r.error)})}
export async function put(name,value){const s=await store(name,'readwrite');return new Promise((resolve,reject)=>{const r=s.put({...value,updatedAt:new Date().toISOString(),pendingSync:true});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
export async function remove(name,id){const s=await store(name,'readwrite');return new Promise((resolve,reject)=>{const r=s.delete(id);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error)})}
export async function id(){return crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)}
export async function exportJSON(){const data={};for(const n of ['competitions','transactions','payments','settings'])data[n]=await getAll(n);return data}
export async function seedDemoIfEmpty(){const comps=await getAll('competitions');if(comps.length)return;/* intentionally no production dummy records */}
