export type TransactionType = 'deposit' | 'withdraw'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  email: string
  datetime: string
}

export interface AddTransactionPayload {
  type: TransactionType
  amount: number
  email: string
}

export interface ActionResult {
  success: boolean
  message?: string
}
