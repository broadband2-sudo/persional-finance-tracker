// File: src/components/BalanceCard.jsx
import React from 'react'
import { formatCurrency } from '../utils/format'


export default function BalanceCard({ transactions }) {
const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
const balance = income - expense


return (
<div className="grid grid-cols-3 gap-4">
<div className="p-4 bg-white rounded shadow">
<div className="text-sm text-gray-500">Income</div>
<div className="text-xl font-bold">{formatCurrency(income)}</div>
</div>
<div className="p-4 bg-white rounded shadow">
<div className="text-sm text-gray-500">Expenses</div>
<div className="text-xl font-bold">{formatCurrency(expense)}</div>
</div>
<div className="p-4 bg-white rounded shadow">
<div className="text-sm text-gray-500">Balance</div>
<div className="text-xl font-bold">{formatCurrency(balance)}</div>
</div>
</div>
)
}