export function orderPhone(value){
  const display=String(value??'').trim();
  if(!/^[+\d\s().-]+$/.test(display))return '';
  const number=display.replace(/[\s().-]/g,'');
  if(!/^\+?\d{8,15}$/.test(number))return '';
  return `<p class="order-meta"><a class="order-phone" href="tel:${number}" aria-label="撥打 ${display}">${display}</a></p>`;
}
