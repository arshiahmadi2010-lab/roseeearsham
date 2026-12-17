export async function onRequestPost({request,env}) {
 const headers={"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"};
 const reply=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
 const url=new URL(request.url),origin=request.headers.get("Origin");
 if(origin&&origin!==url.origin)return reply({error:"Cross-origin request rejected"},403);
 const hostname=url.hostname.toLowerCase(),preview=hostname.endsWith(".planner-arshia-test.pages.dev")&&hostname!=="planner-arshia-test.pages.dev";
 if(env.PREVIEW_MODE==="true"||preview)return reply({error:"Sync is disabled in preview deployments"},503);
 if(!env.BACKUP_DB)return reply({error:"Sync database is not configured"},503);
 const declared=Number(request.headers.get("Content-Length")||0);
 if(declared>2_000_000)return reply({error:"درخواست بیش از حد بزرگ است."},413);
 let body;try{const raw=await request.text();if(raw.length>2_000_000)return reply({error:"درخواست بیش از حد بزرگ است."},413);body=JSON.parse(raw)}catch{return reply({error:"درخواست معتبر نیست."},400)}
 const code=typeof body?.code==="string"?body.code.replace(/[^a-f0-9]/gi,"").toUpperCase():"";
 if(!/^[A-F0-9]{32}$/.test(code))return reply({error:"کد اتصال معتبر نیست."},401);
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(code));
 const id=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
 if(body.action==="pull"){
  const row=await env.BACKUP_DB.prepare("SELECT version, updated_at, source_ts, iv, data, checksum FROM sync_states WHERE id = ? LIMIT 1").bind(id).first();
  if(!row)return reply({ok:true,exists:false,version:0});
  const actual=await checksum(row.data);if(actual!==row.checksum)return reply({error:"صحت دادهٔ همگام‌سازی تأیید نشد."},500);
  return reply({ok:true,exists:true,version:row.version,updatedAt:row.updated_at,ts:row.source_ts,iv:row.iv,data:row.data,checksum:actual});
 }
 if(body.action!=="push")return reply({error:"عملیات درخواستی معتبر نیست."},400);
 const baseVersion=body.baseVersion,payload=body.payload||{};
 if(!Number.isSafeInteger(baseVersion)||baseVersion<0)return reply({error:"نسخهٔ پایه معتبر نیست."},400);
 const {id:payloadId,iv,data,ts}=payload;
 const validIv=typeof iv==="string"&&/^[A-Za-z0-9+/]{16}$/.test(iv);
 const validData=typeof data==="string"&&data.length>=24&&data.length<=1_800_000&&data.length%4===0&&/^[A-Za-z0-9+/]+={0,2}$/.test(data);
 if(payloadId!==id||!validIv||!validData||!Number.isSafeInteger(ts)||ts<=0)return reply({error:"بستهٔ رمزگذاری‌شده معتبر نیست."},400);
 const digestData=await checksum(data),now=Date.now();
 const saved=await env.BACKUP_DB.prepare("INSERT INTO sync_states (id, version, updated_at, source_ts, iv, data, checksum) VALUES (?, 1, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET version = sync_states.version + 1, updated_at = excluded.updated_at, source_ts = excluded.source_ts, iv = excluded.iv, data = excluded.data, checksum = excluded.checksum WHERE sync_states.version = ? RETURNING version, updated_at").bind(id,now,ts,iv,data,digestData,baseVersion).first();
 if(!saved){const current=await env.BACKUP_DB.prepare("SELECT version FROM sync_states WHERE id = ? LIMIT 1").bind(id).first();return reply({error:"نسخهٔ حساب تغییر کرده است.",version:Number(current?.version||0)},409)}
 return reply({ok:true,version:saved.version,updatedAt:saved.updated_at});
}
async function checksum(value){const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("")}
