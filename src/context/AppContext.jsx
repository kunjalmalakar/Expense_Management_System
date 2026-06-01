import { createContext, useContext, useState } from "react";
const AppContext = createContext();
export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [expenses, setExpenses] = useState([
    { id: 1, title: "Lunch", category: "Food", amount: 500, date: "2026-05-20" },
    { id: 2, title: "Bus Ticket", category: "Travel", amount: 100, date: "2026-05-25" },
    { id: 3, title: "Groceries", category: "Food", amount: 1200, date: "2026-05-18" },
    { id: 4, title: "Electricity Bill", category: "Bills", amount: 1800, date: "2026-05-15" },
    { id: 5, title: "T-Shirt", category: "Shopping", amount: 699, date: "2026-04-10" },
    { id: 6, title: "Movie Ticket", category: "Entertainment", amount: 350, date: "2026-04-22" },
  ]);

  const [categories, setCategories] = useState([
    { id: 1, name: "Food" },
    { id: 2, name: "Travel" },
    { id: 3, name: "Shopping" },
    { id: 4, name: "Bills" },
    { id: 5, name: "Entertainment" },
  ]);

  function login(email) {
    setIsLoggedIn(true);
    setCurrentUser(email);
  }

  function logout() {
    setIsLoggedIn(false);
    setCurrentUser(null);
  }

  function addExpense(exp) {
    setExpenses([...expenses, { id: Date.now(), ...exp }]);
  }

  function updateExpense(id, updated) {
    setExpenses(expenses.map(e => e.id === id ? { ...e, ...updated } : e));
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter(e => e.id !== id));
  }

  function addCategory(name) {
    setCategories([...categories, { id: Date.now(), name }]);
  }

  function updateCategory(id, name) {
    setCategories(categories.map(c => c.id === id ? { ...c, name } : c));
  }

  function deleteCategory(id) {
    setCategories(categories.filter(c => c.id !== id));
  }

  return (
    <AppContext.Provider value={{
      isLoggedIn, currentUser, login, logout,
      expenses, addExpense, updateExpense, deleteExpense,
      categories, addCategory, updateCategory, deleteCategory,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
