/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const BudgetContext = createContext();

export function BudgetProvider({ children }) {

  const [transactions, setTransactions] =
    useLocalStorage("transactions", []);

  function addTransaction(tx) {
    setTransactions(prev => [tx, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions(prev =>
      prev.filter(t => t.id !== id)
    );
  }

  return (
    <BudgetContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  return useContext(BudgetContext);
}