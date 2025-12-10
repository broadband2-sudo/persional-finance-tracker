import React, { createContext, useContext, useReducer, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'


const TransactionsStateContext = createContext()
const TransactionsDispatchContext = createContext()


const initialState = {
transactions: [],
}


function reducer(state, action) {
switch (action.type) {
case 'INIT':
return { ...state, transactions: action.payload }
case 'ADD':
return { ...state, transactions: [action.payload, ...state.transactions] }
case 'REMOVE':
return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) }
case 'UPDATE':
return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t) }
default:
throw new Error('Unknown action: ' + action.type)
}
}


export function TransactionsProvider({ children }) {
const [saved, setSaved] = useLocalStorage('pft_transactions', [])
const [state, dispatch] = useReducer(reducer, { ...initialState, transactions: saved })


useEffect(() => {
setSaved(state.transactions)
}, [state.transactions, setSaved])


return (
<TransactionsStateContext.Provider value={state}>
<TransactionsDispatchContext.Provider value={dispatch}>
{children}
</TransactionsDispatchContext.Provider>
</TransactionsStateContext.Provider>
)
}


export function useTransactionsState() {
return useContext(TransactionsStateContext)
}
export function useTransactionsDispatch() {
return useContext(TransactionsDispatchContext)
}