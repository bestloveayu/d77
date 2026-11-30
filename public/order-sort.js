import {parseTimestamp} from './timestamp.js?v=20261102.3';

export function sortOrders(rows,mode='new'){
 const entries=rows.map((order,index)=>({order,index,time:parseTimestamp(order.time)}));
 entries.sort((a,b)=>{
  if(mode==='name')return String(a.order.name||'').localeCompare(String(b.order.name||''),'zh-TW')||a.index-b.index;
  if(a.time===null||b.time===null)return a.time===b.time?a.index-b.index:a.time===null?1:-1;
  return (a.time-b.time)*(mode==='old'?1:-1)||a.index-b.index;
 });
 return entries.map(entry=>entry.order);
}
