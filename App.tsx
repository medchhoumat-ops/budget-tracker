
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import BalanceCard from './components/BalanceCard';
import IncomeSection from './components/IncomeSection';
import SpendingChart from './components/SpendingChart';
import TransactionList from './components/TransactionList';
import RecurringBills from './components/RecurringBills';
import BottomNav from './components/BottomNav';
import AddTransactionModal from './components/AddTransactionModal';
import AddIncomeModal from './components/AddIncomeModal';
import BillsPage from './pages/BillsPage';
import TransactionsPage from './pages/TransactionsPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';
import { IncomeSource, Transaction, SpendingDay, Bill, User } from './types';
import { getFinancialInsights } from './services/geminiService';

const Dashboard: React.FC<{
  incomeSources: IncomeSource[];
  bills: Bill[];
  transactions: Transaction[];
  onAddIncome: () => void;
  aiInsight: string;
}> = ({ incomeSources, bills, transactions, onAddIncome, aiInsight }) => {
  const weeklyData: SpendingDay[] = [
    { day: 'Mon', amount: 30 },
    { day: 'Tue', amount: 55 },
    { day: 'Wed', amount: 80, active: true },
    { day: 'Thu', amount: 45 },
    { day: 'Fri', amount: 90 },
    { day: 'Sat', amount: 40 },
    { day: 'Sun', amount: 25 },
  ];

  const totalIncome = incomeSources.reduce((acc, curr) => acc + curr.amount, 0);
  const totalSpent = Math.abs(transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0));

  return (
    <main className="px-6 flex flex-col gap-8 pb-32">
      <BalanceCard 
        total={totalIncome - totalSpent} 
        change={340.20} 
        percentage={6.5} 
        totalIncome={totalIncome}
        totalSpent={totalSpent}
      />
      
      <section className="bg-white/60 border border-white p-5 rounded-[2.2rem] shadow-sm flex items-start gap-4">
        <div className="bg-primary/20 p-2.5 rounded-2xl">
          <span className="material-symbols-outlined text-primary text-[24px]">auto_awesome</span>
        </div>
        <div>
          <h4 className="text-[10px] font-bold text-slate-800 uppercase tracking-[0.2em] mb-1">Budget Analyst</h4>
          <p className="text-[11px] text-slate-500 leading-relaxed italic font-medium">
            "{aiInsight}"
          </p>
        </div>
      </section>

      <IncomeSection sources={incomeSources} onAddNew={onAddIncome} />
      <RecurringBills bills={bills} />
      <SpendingChart data={weeklyData} />
      <TransactionList transactions={transactions.slice(0, 5)} />
    </main>
  );
};

const App: React.FC = () => {
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [aiInsight, setAiInsight] = useState<string>('Analyzing your budget...');
  
  const [user, setUser] = useState<User>({
    isLoggedIn: false,
    name: 'Guest User',
    email: 'Connect your account',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
    provider: 'guest'
  });

  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>([
    { id: '1', name: 'Primary Job', amount: 4500.0, icon: 'work', color: 'bg-indigo-100 text-indigo-500' },
    { id: '2', name: 'Freelancing', amount: 1250.0, icon: 'computer', color: 'bg-primary/10 text-primary' },
  ]);

  const [bills, setBills] = useState<Bill[]>([
    { id: 'b1', title: 'Monthly Rent', amount: 1200.0, dueDate: '01', icon: 'home', color: 'bg-blue-100 text-blue-500' },
    { id: 'b2', title: 'Netflix Premium', amount: 15.99, dueDate: '12', icon: 'subscriptions', color: 'bg-red-100 text-secondary' },
    { id: 'b3', title: 'Internet Fiber', amount: 59.90, dueDate: '15', icon: 'wifi', color: 'bg-orange-100 text-orange-500' },
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', title: 'Grocery Store', category: 'Food', amount: -84.20, date: 'Today', time: '06:15 PM', type: 'expense', icon: 'shopping_basket', color: 'bg-orange-100 text-orange-500' },
    { id: '2', title: 'Starbucks', category: 'Food', amount: -5.40, date: 'Today', time: '08:30 AM', type: 'expense', icon: 'coffee', color: 'bg-amber-100 text-amber-600' },
    { id: '3', title: 'Gym Membership', category: 'Health', amount: -45.00, date: 'Yesterday', time: '10:00 AM', type: 'expense', icon: 'fitness_center', color: 'bg-teal-100 text-teal-600' },
  ]);

  useEffect(() => {
    if (user.isLoggedIn) {
      const fetchInsights = async () => {
        const insight = await getFinancialInsights(transactions);
        setAiInsight(insight);
      };
      fetchInsights();
    }
  }, [transactions, user.isLoggedIn]);

  const handleAddIncome = (source: Omit<IncomeSource, 'id'>) => {
    setIncomeSources([...incomeSources, { ...source, id: Date.now().toString() }]);
    setIsIncomeModalOpen(false);
  };

  const handleAddTransaction = (newTx: any) => {
    setTransactions([
      {
        id: Date.now().toString(),
        title: newTx.type === 'income' ? 'Income Received' : 'Expense Recorded',
        category: 'Manual',
        amount: newTx.type === 'income' ? parseFloat(newTx.amount) : -parseFloat(newTx.amount),
        date: 'Today',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: newTx.type,
        icon: newTx.type === 'income' ? 'add_card' : 'receipt_long',
        color: newTx.type === 'income' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
      },
      ...transactions
    ]);
    setIsTxModalOpen(false);
  };

  const handleLogin = (googleUser: User) => setUser(googleUser);
  const handleLogout = () => setUser({
    isLoggedIn: false,
    name: 'Guest User',
    email: 'Connect your account',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Guest',
    provider: 'guest'
  });

  return (
    <Router>
      <div className="min-h-screen bg-background max-w-md mx-auto relative shadow-2xl overflow-x-hidden flex flex-col">
        {user.isLoggedIn ? (
          <>
            <Header />
            <Routes>
              <Route path="/" element={
                <Dashboard 
                  incomeSources={incomeSources} 
                  bills={bills} 
                  transactions={transactions} 
                  onAddIncome={() => setIsIncomeModalOpen(true)}
                  aiInsight={aiInsight}
                />
              } />
              <Route path="/bills" element={<BillsPage bills={bills} setBills={setBills} />} />
              <Route path="/transactions" element={<TransactionsPage transactions={transactions} />} />
              <Route path="/profile" element={<ProfilePage user={user} onLogin={handleLogin} onLogout={handleLogout} />} />
            </Routes>
            <BottomNav onAddClick={() => setIsTxModalOpen(true)} />
            
            {isTxModalOpen && (
              <AddTransactionModal 
                onClose={() => setIsTxModalOpen(false)} 
                onSave={handleAddTransaction}
              />
            )}

            {isIncomeModalOpen && (
              <AddIncomeModal 
                onClose={() => setIsIncomeModalOpen(false)} 
                onSave={handleAddIncome}
              />
            )}
          </>
        ) : (
          <AuthPage onLogin={handleLogin} />
        )}
      </div>
    </Router>
  );
};

export default App;
