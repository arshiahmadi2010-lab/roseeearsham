const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const validClock=x=>typeof x==="string"&&/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(x.trim());
const txt=(x,n)=>typeof x==="string"?x.trim().slice(0,n):"";
export async function onRequestPost({request,env}){
 const origin=request.headers.get("Origin")||"";if(origin&&origin!==new URL(request.url).origin)return json({error:"مبدأ درخواست نامعتبر است."},403);
 if(!env.AI||!env.BACKUPS)return json({error:"سرویس تحلیل تصویر پیکربندی نشده است."},503);
 let b;try{b=await request.json()}catch{return json({error:"درخواست معتبر نیست."},400)}
 const image=typeof b?.image==="string"?b.image:"";if(!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image)||image.length>4500000)return json({error:"تصویر نامعتبر یا بزرگ‌تر از حد مجاز است."},413);
 const ip=request.headers.get("CF-Connecting-IP")||"unknown",day=new Date().toISOString().slice(0,10);
 try{const k="plan-extract-rate:"+day+":"+ip,g="plan-extract-global:"+day,a=Number(await env.BACKUPS.get(k)||0),n=Number(await env.BACKUPS.get(g)||0);if(a>=4||n>=12)return json({error:"سقف روزانهٔ تحلیل تصویر پر شده است."},429);await env.BACKUPS.put(k,String(a+1),{expirationTtl:86400});await env.BACKUPS.put(g,String(n+1),{expirationTtl:86400})}catch{return json({error:"کنترل محدودیت درخواست در دسترس نیست."},503)}
 const prompt=["این تصویر، پوستر یا جدول برنامهٔ مطالعهٔ فارسی است. روزها و بازه‌های مطالعاتی را به ترتیب تصویر استخراج کن.","هیچ ساعت، نام درس، تعداد، تاریخ یا موضوعی را حدس نزن.","ارقام فارسی و عربی را لاتین کن. ساعت را به قالب 24 ساعته HH:mm تبدیل کن؛ اگر ناخواناست رشتهٔ خالی بگذار.","هر بازهٔ مطالعاتی مستقل یک item باشد. نام درس در subject، مبحث در topic، دستور کار در task و توضیح در notes باشد.","استراحت، ناهار و زمان خالی را item نکن. ترتیب و برچسب روزها را حفظ کن. موارد ناخوانا را در warnings گزارش کن.","فقط JSON معتبر برگردان: {\"days\":[{\"label\":\"شنبه\",\"items\":[{\"start\":\"08:00\",\"end\":\"09:30\",\"subject\":\"زیست‌شناسی\",\"topic\":\"فصل اول\",\"task\":\"مطالعه و تست\",\"notes\":\"\"}]}],\"warnings\":[]}"].join("\n");
 try{
  const r=await env.AI.run("@cf/mistralai/mistral-small-3.1-24b-instruct",{messages:[{role:"user",content:[{type:"text",text:prompt},{type:"image_url",image_url:{url:image}}]}],max_tokens:5200,temperature:0});
  const raw=typeof r?.response==="string"?r.response:typeof r?.output==="string"?r.output:"";let p;
  try{p=JSON.parse(raw)}catch{const a=raw.indexOf("{"),z=raw.lastIndexOf("}");if(a<0||z<=a)throw Error("پاسخ ساختاریافته دریافت نشد");p=JSON.parse(raw.slice(a,z+1))}
  const days=Array.isArray(p.days)?p.days.slice(0,14).map(d=>({label:txt(d?.label,40),items:Array.isArray(d?.items)?d.items.slice(0,24).map(x=>({start:validClock(txt(x?.start,8))?txt(x.start,8):"",end:validClock(txt(x?.end,8))?txt(x.end,8):"",subject:txt(x?.subject,100),topic:txt(x?.topic,180),task:txt(x?.task,300),notes:txt(x?.notes,300)})):[]})).filter(d=>d.items.length):[];
  const warnings=Array.isArray(p.warnings)?p.warnings.slice(0,20).map(x=>txt(String(x),240)).filter(Boolean):[];
  if(!days.length)return json({error:"هیچ پارت مطالعاتی قابل‌استخراجی پیدا نشد. تصویر واضح‌تر بارگذاری کن."},422);
  return json({ok:true,days,warnings});
 }catch(e){return json({error:"تحلیل تصویر انجام نشد: "+String(e?.message||"خطای هوش مصنوعی").slice(0,160)},502)}
}