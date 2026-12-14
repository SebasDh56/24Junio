const morningFromCayambe = ['04:30','04:45','05:00','05:30','06:00','06:30','07:00','07:40','08:00','08:40','09:00','09:40','10:00','10:40','11:00','11:40'];
const afternoonFromCayambe = ['12:00','12:40','13:00','13:40','14:00','14:40','15:00','15:40','16:00','16:40','17:00','17:40','18:00','18:40'];
const morningFromIbarra = ['05:30','06:00','06:30','07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30'];
const afternoonFromIbarra = ['12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30'];
export const routeSchedules = {
  'Cayambe-Ibarra': { name: 'Cayambe → Ibarra', note: 'Salidas publicadas en el horario compartido por la compañía.', groups: [{ label: 'Mañana · AM', times: morningFromCayambe }, { label: 'Tarde · PM', times: afternoonFromCayambe }] },
  'Ibarra-Cayambe': { name: 'Ibarra → Cayambe', note: 'Salidas publicadas en el horario compartido por la compañía.', groups: [{ label: 'Mañana · AM', times: morningFromIbarra }, { label: 'Tarde · PM', times: afternoonFromIbarra }] }
};
export const destinationsByOrigin = { Cayambe: ['Ibarra'], Ibarra: ['Cayambe'] };
