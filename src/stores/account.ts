import { defineStore } from 'pinia'
import { formatMoney } from '@/utils/format'
import type { Transaction, AddTransactionPayload, ActionResult } from '@/types'

const STORAGE_KEY = 'cn_transactions'
const INITIAL_BALANCE = 1000000

function loadTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as Transaction[]) : []
  } catch {
    return []
  }
}

function createId(): string {
  return `tx_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`
}

export interface AccountState {
  initialBalance: number
  transactions: Transaction[]
}

export const useAccountStore = defineStore('account', {
  state: (): AccountState => ({
    initialBalance: INITIAL_BALANCE,
    transactions: loadTransactions()
  }),

  getters: {
    /** เรียงรายการล่าสุดขึ้นก่อน */
    sortedTransactions: (state): Transaction[] =>
      [...state.transactions].sort(
        (a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
      ),

    balance: (state): number =>
      state.transactions.reduce(
        (sum, tx) => (tx.type === 'deposit' ? sum + tx.amount : sum - tx.amount),
        state.initialBalance
      ),

    totalDeposit: (state): number =>
      state.transactions
        .filter((tx) => tx.type === 'deposit')
        .reduce((sum, tx) => sum + tx.amount, 0),

    totalWithdraw: (state): number =>
      state.transactions
        .filter((tx) => tx.type === 'withdraw')
        .reduce((sum, tx) => sum + tx.amount, 0),

    transactionCount: (state): number => state.transactions.length
  },

  actions: {
    persist(): void {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.transactions))
    },

    /** คำนวณยอดคงเหลือใหม่จากรายการสมมติ เพื่อกันไม่ให้ยอดติดลบ */
    projectedBalance(transactions: Transaction[]): number {
      return transactions.reduce(
        (sum, tx) => (tx.type === 'deposit' ? sum + tx.amount : sum - tx.amount),
        this.initialBalance
      )
    },

    addTransaction({ type, amount, email }: AddTransactionPayload): ActionResult {
      const next: Transaction[] = [
        ...this.transactions,
        { id: createId(), type, amount: Number(amount), email, datetime: new Date().toISOString() }
      ]

      if (this.projectedBalance(next) < 0) {
        return {
          success: false,
          message: `ยอดเงินคงเหลือไม่พอ (คงเหลือ ${formatMoney(this.balance)} บาท)`
        }
      }

      this.transactions = next
      this.persist()
      return { success: true }
    },

    /** แก้ไขจำนวนเงิน แล้วนำไปคำนวณยอดคงเหลือใหม่ */
    updateTransaction(id: string, amount: number): ActionResult {
      const next = this.transactions.map((tx) =>
        tx.id === id ? { ...tx, amount: Number(amount) } : tx
      )

      if (this.projectedBalance(next) < 0) {
        return { success: false, message: 'แก้ไขไม่ได้ เพราะจะทำให้ยอดเงินคงเหลือติดลบ' }
      }

      this.transactions = next
      this.persist()
      return { success: true }
    },

    deleteTransaction(id: string): ActionResult {
      const next = this.transactions.filter((tx) => tx.id !== id)

      if (this.projectedBalance(next) < 0) {
        return { success: false, message: 'ลบไม่ได้ เพราะจะทำให้ยอดเงินคงเหลือติดลบ' }
      }

      this.transactions = next
      this.persist()
      return { success: true }
    }
  }
})
