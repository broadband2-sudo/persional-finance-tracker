import React from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'


const COLORS = ['#4f46e5', '#ef4444', '#10b981', '#f59e0b']


export default function Charts({ transactions }) {
const grouped = transactions.reduce((acc, t) => {
acc[t.category] = (acc[t.category] || 0) + Number(t.amount) * (t.type === 'expense' ? 1 : -1)
return acc
}, {})
const data = Object.entries(grouped).map(([name, value]) => ({ name, value: Math.abs(value) }))


if (!data.length) return null


return (
<div className="p-4 bg-white rounded shadow h-64">
<ResponsiveContainer width="100%" height="100%">
<PieChart>
<Pie data={data} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8">
{data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
</Pie>
<Tooltip />
</PieChart>
</ResponsiveContainer>
</div>
)
}