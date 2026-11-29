const norm=v=>String(v??'').normalize('NFKC').replace(/\s+/g,'').toLowerCase();
const usedName=v=>/[（(]二手[）)]\s*$/.test(String(v));
const baseName=v=>String(v).replace(/[（(]二手[）)]\s*$/,'').trim();

export function inventoryProducts(products){
 const hidden=new Set(),combined=new Map();
 for(const variant of products.filter(p=>usedName(p.name))){
  const key=norm(baseName(variant.name));
  const bases=products.filter(p=>!usedName(p.name)&&norm(p.name)===key);
  const variants=products.filter(p=>usedName(p.name)&&norm(baseName(p.name))===key);
  if(bases.length!==1||variants.length!==1)continue;
  const base=bases[0],usedOrdered=base.usedOrdered??variant.ordered??variant.responseOrdered??null;
  const usedOutstanding=usedOrdered!=null&&base.usedShipped!=null?Math.max(0,usedOrdered-base.usedShipped):null;
  // Ledger already assigns used stock/shipments to the base: never sum the two rows.
  combined.set(base,{...base,usedOrdered,usedOutstanding,
   usedShortage:usedOutstanding!=null&&base.usedStock!=null?Math.max(0,usedOutstanding-base.usedStock):null,
   inventoryNames:[base.name,variant.name],
   customers:[...new Map([...(base.customers||[]),...(variant.customers||[])].map(c=>[c.id,c])).values()]});
  hidden.add(variant);
 }
 return products.filter(p=>!hidden.has(p)).map(p=>combined.get(p)||p);
}
