import { Hono } from 'hono'
import {
  createTransaction,
  deleteTransaction,
  getTransaction,
  listTransactions,
  updateTransaction,
} from '../store.js'
import type { TransactionInput, TransactionType } from '../types.js'

const router = new Hono()

const parseId = (raw: string): number | null => {
  const id = Number(raw)
  return Number.isInteger(id) && id > 0 ? id : null
}

const parseInput = (body: unknown): TransactionInput | string => {
  if (!body || typeof body !== 'object') return 'Invalid body'
  const { description, amount, type } = body as Record<string, unknown>
  if (typeof description !== 'string' || description.trim() === '')
    return 'description must be a non-empty string'
  if (typeof amount !== 'number' || !Number.isFinite(amount))
    return 'amount must be a finite number'
  if (type !== 'income' && type !== 'expense')
    return "type must be 'income' or 'expense'"
  return { description, amount, type: type as TransactionType }
}

router.get('/', (c) => c.json(listTransactions()))

router.get('/:id', (c) => {
  const id = parseId(c.req.param('id'))
  if (id === null) return c.json({ error: 'Invalid id' }, 400)
  const transaction = getTransaction(id)
  if (!transaction) return c.json({ error: 'Transaction not found' }, 404)
  return c.json(transaction)
})

router.post('/', async (c) => {
  const body = await c.req.json().catch(() => null)
  const input = parseInput(body)
  if (typeof input === 'string') return c.json({ error: input }, 400)
  return c.json(createTransaction(input), 201)
})

router.put('/:id', async (c) => {
  const id = parseId(c.req.param('id'))
  if (id === null) return c.json({ error: 'Invalid id' }, 400)
  const body = await c.req.json().catch(() => null)
  const input = parseInput(body)
  if (typeof input === 'string') return c.json({ error: input }, 400)
  const updated = updateTransaction(id, input)
  if (!updated) return c.json({ error: 'Transaction not found' }, 404)
  return c.json(updated)
})

router.delete('/:id', (c) => {
  const id = parseId(c.req.param('id'))
  if (id === null) return c.json({ error: 'Invalid id' }, 400)
  if (!deleteTransaction(id))
    return c.json({ error: 'Transaction not found' }, 404)
  return c.body(null, 204)
})

export default router
