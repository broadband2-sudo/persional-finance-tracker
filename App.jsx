import React from 'react'
import Header from './components/Header'
import BalanceCard from './components/BalanceCard'
import AddTransaction from './components/AddTransaction'
import TransactionList from './components/TransactionList'
import Charts from './components/Charts'
import { TransactionsProvider, useTransactionsState } from './context/TransactionsContext'


function DashboardContent() {
const { transactions } = useTransactionsState()
return (
<main className="max-w-5xl mx-auto p-6 space-y-6">
<BalanceCard transactions={transactions} />
<div className="grid md:grid-cols-3 gap-6">
<div className="md:col-span-2 space-y-6">
<AddTransaction />
<div className="bg-white p-4 rounded shadow">
<h2 className="text-lg font-semibold mb-3">Transactions</h2>
<TransactionList transactions={transactions} />
</div>
</div>
<div className="space-y-6">
<Charts transactions={transactions} />
</div>
</div>
</main>
)
}


export default function App() {
return (
<TransactionsProvider>
<div className="min-h-screen flex flex-col">
<Header />
<DashboardContent />
</div>
</TransactionsProvider>
)
}