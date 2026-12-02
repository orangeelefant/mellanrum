import { test } from 'node:test'
import assert from 'node:assert/strict'
import { agarnotis, rader } from '../src/mail-kit.mjs'

const UUID = '3f2a9c1e-7b4d-4e8a-9c2f-1a2b3c4d5e6f'
const varde = (falt) => Object.fromEntries(rader(falt).map((r) => [r.etikett, r.varde]))

test('ids, click ids and reference numbers pass through byte-exact', () => {
  const ut = rader({ visit_id: UUID, order_id: 'mp-2026-0042', orderRef: 'abc-def-ghi', ref: 'wr-7f3k2-9', ordernr: 'ord-12-x' })
  assert.deepEqual(ut.map((r) => r.varde), [UUID, 'mp-2026-0042', 'abc-def-ghi', 'wr-7f3k2-9', 'ord-12-x'])
})

test('a dashed uuid under any key is left alone', () => {
  assert.equal(rader({ arende: UUID })[0].varde, UUID)
  assert.equal(rader({ arende: UUID.toUpperCase() })[0].varde, UUID.toUpperCase())
})

test('human slugs and known values are still formatted as before', () => {
  const v = varde({ tjanst: 'flyttstadning-och-fonsterputs', frekvens: 'varannan-vecka', yta: '70-100', tid: 'fore-lunch', samtycke_x: 'on' })
  assert.equal(v['Tjänst'], 'Flyttstadning och fonsterputs')
  assert.equal(v['Hur ofta'], 'Varannan vecka')
  assert.equal(v['Yta'], '70–100 m²')
  assert.equal(v['Tid'], 'Fore lunch')
})

test('the owner notice carries a uuid field unchanged in html and text', () => {
  const m = agarnotis({ tema: {}, lead: { namn: 'Anna', epost: 'a@example.se', falt: { visit_id: UUID }, requestId: 'lead_1_abc' } })
  assert.ok(m.text.includes(UUID))
  assert.ok(m.html.includes(UUID))
  assert.ok(m.text.includes('Request-ID: lead_1_abc'))
})
