import type { Transaction, TransactionInput } from './types.js'

const transactions = new Map<number, Transaction>()
let nextId = 1

export const listTransactions = (): Transaction[] =>
  Array.from(transactions.values())

export const getTransaction = (id: number): Transaction | undefined =>
  transactions.get(id)

export const createTransaction = (input: TransactionInput): Transaction => {
  const transaction: Transaction = { id: nextId++, ...input }
  transactions.set(transaction.id, transaction)
  return transaction
}

export const updateTransaction = (
  id: number,
  input: TransactionInput,
): Transaction | undefined => {
  if (!transactions.has(id)) return undefined
  const updated: Transaction = { id, ...input }
  transactions.set(id, updated)
  return updated
}

export const deleteTransaction = (id: number): boolean =>
  transactions.delete(id)
