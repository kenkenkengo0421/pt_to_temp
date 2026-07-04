import { HTMLMOV } from './HTMLMOV.js';

export function Pt100To(resistance: number): number {
  const R0 = 100.0;
  const A = 3.9083e-3;
  const B = -5.775e-7;

  const temp = (-A + Math.sqrt(A * A - 4 * B * (1 - resistance / R0))) / (2 * B);
  return temp;
}
let btn_pt_to = document.getElementById("btn_pt_to") as HTMLElement;
btn_pt_to.onclick = function() {
  const in_pt100 = HTMLMOV.get_num("pt_to_temp");
  HTMLMOV.set_str("pt_to_temp_ans", Pt100To(in_pt100).toFixed(3));
}  

export function tempTo(temperature: number): number {
  const R0 = 100.0;
  const A = 3.9083e-3;
  const B = -5.775e-7;
  if (temperature < 0) {
    return R0 * (1 + A * temperature);
  }
  return R0 * (1 + A * temperature + B * Math.pow(temperature, 2));
}
 
let btn_temp_to = document.getElementById("btn_temp_to") as HTMLElement;
btn_temp_to.onclick = function() {
  const in_temp = HTMLMOV.get_num("temp_to_pt");
  HTMLMOV.set_str("temp_to_pt_ans", tempTo(in_temp).toFixed(3));
}

