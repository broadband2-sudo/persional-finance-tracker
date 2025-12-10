import React from 'react'


export default function Header() {
return (
<header className="p-4 border-b bg-white/70 backdrop-blur-sm">
<div className="max-w-5xl mx-auto flex items-center justify-between">
<h1 className="text-2xl font-semibold">Personal Finance Tracker</h1>
<div className="text-sm text-gray-600">Manage budgets • track income & expenses</div>
</div>
</header>
)
}