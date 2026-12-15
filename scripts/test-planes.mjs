// Test simple sin dependencias: npm test
import assert from 'node:assert/strict'
import { planes, valorCuota, totalEnCuotas } from '../src/data/planes.js'

const esperado = {
  estandar: { cuota: 13000, total: 39000 },
  premium: { cuota: 21700, total: 65100 },
  pro: { cuota: 30400, total: 91200 },
}

for (const plan of planes) {
  const { cuota, total } = esperado[plan.id]
  assert.equal(valorCuota(plan.precio), cuota, `${plan.id}: cuota`)
  assert.equal(totalEnCuotas(plan.precio), total, `${plan.id}: total`)
  console.log(`${plan.id}: 3 cuotas de ${valorCuota(plan.precio)} (total ${totalEnCuotas(plan.precio)})`)
}
console.log('OK')
