// File: src/components/TransactionItem.jsx
import React from 'react'
import { formatCurrency } from '../utils/format'
import { useTransactionsDispatch } from '../context/TransactionsContext'


export default function TransactionItem({ tx }) {
const dispatch = useTransactionsDispatch()
return (
<div className="flex items-center justify-between p-3 bg-white rounded shadow">
<div>
<div className="font-medium">{tx.title}</div>
<div className="text-xs text-gray-500">{tx.category} • {new Date(tx.date).toLocaleString()}</div>
</div>
<div className={`font-semibold ${tx.type === 'expense' ? 'text-red-500' : 'text-green-600'}`}>
{tx.type === 'expense' ? '-' : '+'}{formatCurrency(tx.amount)}
</div>
<button onClick={() => dispatch({ type: 'REMOVE', payload: tx.id })} className="ml-3 text-sm text-gray-500">Delete</button>
</div>
)
}