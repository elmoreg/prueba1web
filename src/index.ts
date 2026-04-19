import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import transactions from './routes/transactions.js'

const app = new Hono()

app.get('/', (c) => c.json({ status: 'ok', service: 'finance-api' }))
app.route('/transactions', transactions)

const port = Number(process.env.PORT) || 3000

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server running at http://localhost:${info.port}`)
})

export default app
