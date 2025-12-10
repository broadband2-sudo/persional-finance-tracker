// File: src/components/AddTransaction.jsx
import React, { useState } from 'react'
import { uid } from '../utils/format'
import { useTransactionsDispatch } from '../context/TransactionsContext'


export default function AddTransaction() {
const [title, setTitle] = useState('')
const [amount, setAmount] = useState('')
const [type, setType] = useState('expense')
const [category, setCategory] = useState('Other')
const dispatch = useTransactionsDispatch()


function submit(e) {
e.preventDefault()
if (!title || !amount) return
const newTx = { id: uid(), title, amount: Number(amount), type, category, date: new Date().toISOString() }
dispatch({ type: 'ADD', payload: newTx })
setTitle(''); setAmount('')
}


return (
<form onSubmit={submit} className="p-4 bg-white rounded shadow space-y-3">
<div className="grid grid-cols-3 gap-2">
<input className="col-span-2 p-2 border rounded" placeholder="Description" value={title} onChange={e => setTitle(e.target.value)} />
<input className="p-2 border rounded" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
</div>
<div className="flex items-center gap-2">
<select className="p-2 border rounded" value={type} onChange={e => setType(e.target.value)}>
<option value="expense">Expense</option>
<option value="income">Income</option>
</select>
<input className="p-2 border rounded" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
<button className="ml-auto px-4 py-2 bg-indigo-600 text-white rounded">Add</button>
</div>
</form>
)
}