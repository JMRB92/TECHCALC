// Formato de resultados finales. El motor numérico conserva toda la precisión.
let displayDigits=3;
export function setDisplayDigits(value){
 const n=Number(value);displayDigits=Number.isInteger(n)?Math.max(0,Math.min(8,n)):3;
}
export function formatFinal(value, digits=displayDigits){
 const n=Number(value),places=Math.max(0,Math.min(12,Number(digits)||0));
 if(!Number.isFinite(n))throw Error('El resultado no es finito.');
 if(n!==0&&Math.abs(n)<10**(-places)){
  const exp=Math.floor(Math.log10(Math.abs(n))),mant=n/10**exp;
  return `${new Intl.NumberFormat('es-ES',{maximumFractionDigits:Math.max(2,places)}).format(mant)} · 10^${exp}`;
 }
 return new Intl.NumberFormat('es-ES',{maximumFractionDigits:places,useGrouping:false}).format(n);
}
export function displayNumber(value,requested=displayDigits){
 return formatFinal(value,Math.min(displayDigits,Math.max(0,Math.min(12,Number(requested)||0))));
}
