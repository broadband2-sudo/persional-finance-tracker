// File: src/components/TransactionList.jsx
import React from 'react'
import TransactionItem from './TransactionItem'


export default function TransactionList({ transactions }) {
if (!transactions.length) return <div className="p-4 text-center text-gray-500">No transactions yet.</div>
return (
<div className="space-y-3">
{transactions.map(t => <TransactionItem key={t.id} tx={t} />)}
</div>
)
}