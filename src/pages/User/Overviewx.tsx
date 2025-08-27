import React, { useState, useEffect } from "react";
import {
  Wallet,
  Send,
  Download,
  Upload,
  User,
  History,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  Phone,
  Mail,
  Settings,
  Check,
  X,
} from "lucide-react";

const Overview = () => {
  // User state
  const [user, setUser] = useState({
    name: "John Doe",
    phone: "+880123456789",
    email: "john.doe@example.com",
    balance: 15750.5,
  });

  // Dashboard state
  const [activeTab, setActiveTab] = useState("overview");
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Transaction state
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      type: "deposit",
      amount: 5000,
      recipient: "Agent Cash-in",
      date: "2025-08-25",
      status: "completed",
    },
    {
      id: 2,
      type: "send",
      amount: -2500,
      recipient: "Alice Smith",
      phone: "+880987654321",
      date: "2025-08-24",
      status: "completed",
    },
    {
      id: 3,
      type: "withdraw",
      amount: -1000,
      recipient: "ATM Withdrawal",
      date: "2025-08-23",
      status: "completed",
    },
    {
      id: 4,
      type: "deposit",
      amount: 10000,
      recipient: "Agent Cash-in",
      date: "2025-08-22",
      status: "completed",
    },
    {
      id: 5,
      type: "send",
      amount: -3200,
      recipient: "Bob Johnson",
      email: "bob@example.com",
      date: "2025-08-21",
      status: "completed",
    },
    {
      id: 6,
      type: "withdraw",
      amount: -500,
      recipient: "ATM Withdrawal",
      date: "2025-08-20",
      status: "completed",
    },
    {
      id: 7,
      type: "deposit",
      amount: 7500,
      recipient: "Agent Cash-in",
      date: "2025-08-19",
      status: "completed",
    },
    {
      id: 8,
      type: "send",
      amount: -1800,
      recipient: "Carol White",
      phone: "+880123987654",
      date: "2025-08-18",
      status: "completed",
    },
  ]);

  // Transaction filters and pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [filterType, setFilterType] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const transactionsPerPage = 5;

  // Form states
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [searchType, setSearchType] = useState("phone");

  // Profile edit state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: user.name,
    phone: user.phone,
    password: "",
    confirmPassword: "",
  });

  // Filter transactions
  const filteredTransactions = transactions.filter((t) => {
    if (filterType !== "all" && t.type !== filterType) return false;
    if (dateRange.start && t.date < dateRange.start) return false;
    if (dateRange.end && t.date > dateRange.end) return false;
    return true;
  });

  // Paginate transactions
  const totalPages = Math.ceil(
    filteredTransactions.length / transactionsPerPage
  );
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * transactionsPerPage,
    currentPage * transactionsPerPage
  );

  // Handle deposit
  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (amount > 0) {
      setIsLoading(true);
      setTimeout(() => {
        const newTransaction = {
          id: Date.now(),
          type: "deposit",
          amount: amount,
          recipient: "Agent Cash-in",
          date: new Date().toISOString().split("T")[0],
          status: "completed",
        };
        setTransactions([newTransaction, ...transactions]);
        setUser((prev) => ({ ...prev, balance: prev.balance + amount }));
        setDepositAmount("");
        setIsLoading(false);
        setActiveTab("overview");
      }, 1500);
    }
  };

  // Handle withdraw
  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (amount > 0 && amount <= user.balance) {
      setIsLoading(true);
      setTimeout(() => {
        const newTransaction = {
          id: Date.now(),
          type: "withdraw",
          amount: -amount,
          recipient: "ATM Withdrawal",
          date: new Date().toISOString().split("T")[0],
          status: "completed",
        };
        setTransactions([newTransaction, ...transactions]);
        setUser((prev) => ({ ...prev, balance: prev.balance - amount }));
        setWithdrawAmount("");
        setIsLoading(false);
        setActiveTab("overview");
      }, 1500);
    }
  };

  // Handle send money
  const handleSendMoney = () => {
    const amount = parseFloat(sendAmount);
    if (amount > 0 && amount <= user.balance && recipient) {
      setIsLoading(true);
      setTimeout(() => {
        const newTransaction = {
          id: Date.now(),
          type: "send",
          amount: -amount,
          recipient: recipient,
          [searchType]: recipient,
          date: new Date().toISOString().split("T")[0],
          status: "completed",
        };
        setTransactions([newTransaction, ...transactions]);
        setUser((prev) => ({ ...prev, balance: prev.balance - amount }));
        setSendAmount("");
        setRecipient("");
        setIsLoading(false);
        setActiveTab("overview");
      }, 1500);
    }
  };

  // Handle profile update
  const handleProfileUpdate = () => {
    if (
      profileForm.password &&
      profileForm.password !== profileForm.confirmPassword
    ) {
      alert("Passwords do not match");
      return;
    }

    setUser((prev) => ({
      ...prev,
      name: profileForm.name,
      phone: profileForm.phone,
    }));
    setIsEditingProfile(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "BDT",
      minimumFractionDigits: 2,
    })
      .format(Math.abs(amount))
      .replace("BDT", "৳");
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
      case "withdraw":
        return <ArrowUpRight className="w-5 h-5 text-red-500" />;
      case "send":
        return <Send className="w-5 h-5 text-blue-500" />;
      default:
        return <History className="w-5 h-5 text-gray-500" />;
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium opacity-90">Wallet Balance</h2>
          <button
            onClick={() => setBalanceVisible(!balanceVisible)}
            className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
          >
            {balanceVisible ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <div className="text-3xl font-bold">
          {balanceVisible ? formatCurrency(user.balance) : "৳ ****"}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        <button
          onClick={() => setActiveTab("deposit")}
          className="flex flex-col items-center p-6 bg-green-50 hover:bg-green-100 rounded-xl transition-all group"
        >
          <div className="p-3 bg-green-500 text-white rounded-full group-hover:scale-110 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <span className="mt-2 font-medium text-green-700">Deposit</span>
        </button>

        <button
          onClick={() => setActiveTab("withdraw")}
          className="flex flex-col items-center p-6 bg-red-50 hover:bg-red-100 rounded-xl transition-all group"
        >
          <div className="p-3 bg-red-500 text-white rounded-full group-hover:scale-110 transition-transform">
            <Minus className="w-6 h-6" />
          </div>
          <span className="mt-2 font-medium text-red-700">Withdraw</span>
        </button>

        <button
          onClick={() => setActiveTab("send")}
          className="flex flex-col items-center p-6 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all group"
        >
          <div className="p-3 bg-blue-500 text-white rounded-full group-hover:scale-110 transition-transform">
            <Send className="w-6 h-6" />
          </div>
          <span className="mt-2 font-medium text-blue-700">Send Money</span>
        </button>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Transactions
          </h3>
          <button
            onClick={() => setActiveTab("history")}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 3).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                {getTransactionIcon(transaction.type)}
                <div>
                  <p className="font-medium text-gray-800">
                    {transaction.recipient}
                  </p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <span
                className={`font-semibold ${
                  transaction.amount > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.amount > 0 ? "+" : ""}
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDeposit = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-2 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <Plus className="w-6 h-6 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Deposit Money</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              ৳
            </span>
            <input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="0.00"
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-700">
            <strong>Agent Cash-in Simulation:</strong> Your deposit will be
            processed through our agent network.
          </p>
        </div>

        <button
          onClick={handleDeposit}
          disabled={
            !depositAmount || parseFloat(depositAmount) <= 0 || isLoading
          }
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          {isLoading ? "Processing..." : "Deposit Money"}
        </button>
      </div>
    </div>
  );

  const renderWithdraw = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-2 mb-6">
        <div className="p-2 bg-red-100 rounded-lg">
          <Minus className="w-6 h-6 text-red-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Withdraw Money</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              ৳
            </span>
            <input
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="0.00"
              max={user.balance}
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Available balance: {formatCurrency(user.balance)}
          </p>
        </div>

        <button
          onClick={handleWithdraw}
          disabled={
            !withdrawAmount ||
            parseFloat(withdrawAmount) <= 0 ||
            parseFloat(withdrawAmount) > user.balance ||
            isLoading
          }
          className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          {isLoading ? "Processing..." : "Withdraw Money"}
        </button>
      </div>
    </div>
  );

  const renderSendMoney = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-2 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Send className="w-6 h-6 text-blue-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Send Money</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search by
          </label>
          <div className="flex space-x-2">
            <button
              onClick={() => setSearchType("phone")}
              className={`flex-1 p-2 rounded-lg border ${
                searchType === "phone"
                  ? "bg-blue-50 border-blue-300 text-blue-700"
                  : "bg-gray-50 border-gray-300"
              }`}
            >
              <Phone className="w-4 h-4 mx-auto mb-1" />
              Phone
            </button>
            <button
              onClick={() => setSearchType("email")}
              className={`flex-1 p-2 rounded-lg border ${
                searchType === "email"
                  ? "bg-blue-50 border-blue-300 text-blue-700"
                  : "bg-gray-50 border-gray-300"
              }`}
            >
              <Mail className="w-4 h-4 mx-auto mb-1" />
              Email
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {searchType === "phone" ? "Phone Number" : "Email Address"}
          </label>
          <input
            type={searchType === "phone" ? "tel" : "email"}
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder={
              searchType === "phone" ? "+880123456789" : "user@example.com"
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              ৳
            </span>
            <input
              type="number"
              value={sendAmount}
              onChange={(e) => setSendAmount(e.target.value)}
              placeholder="0.00"
              max={user.balance}
              className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Available balance: {formatCurrency(user.balance)}
          </p>
        </div>

        <button
          onClick={handleSendMoney}
          disabled={
            !sendAmount ||
            !recipient ||
            parseFloat(sendAmount) <= 0 ||
            parseFloat(sendAmount) > user.balance ||
            isLoading
          }
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
        >
          {isLoading ? "Processing..." : "Send Money"}
        </button>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Filter Transactions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              value={filterType}
              onChange={(e) => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdraw">Withdrawals</option>
              <option value="send">Sent Money</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From Date
            </label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => {
                setDateRange((prev) => ({ ...prev, start: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To Date
            </label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => {
                setDateRange((prev) => ({ ...prev, end: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            Transaction History
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            Showing {filteredTransactions.length} transaction
            {filteredTransactions.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {paginatedTransactions.map((transaction) => (
            <div key={transaction.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getTransactionIcon(transaction.type)}
                  <div>
                    <p className="font-medium text-gray-800">
                      {transaction.recipient}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span
                        className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                          transaction.type === "deposit"
                            ? "bg-green-100 text-green-800"
                            : transaction.type === "withdraw"
                            ? "bg-red-100 text-red-800"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {transaction.type.charAt(0).toUpperCase() +
                          transaction.type.slice(1)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {transaction.date}
                      </span>
                    </div>
                    {transaction.phone && (
                      <p className="text-sm text-gray-500 mt-1">
                        Phone: {transaction.phone}
                      </p>
                    )}
                    {transaction.email && (
                      <p className="text-sm text-gray-500 mt-1">
                        Email: {transaction.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-lg font-semibold ${
                      transaction.amount > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.amount > 0 ? "+" : ""}
                    {formatCurrency(transaction.amount)}
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    {transaction.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-6 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="bg-white rounded-xl p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-gray-100 rounded-lg">
            <User className="w-6 h-6 text-gray-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">
            Profile Management
          </h2>
        </div>
        <button
          onClick={() => {
            if (isEditingProfile) {
              setProfileForm({
                name: user.name,
                phone: user.phone,
                password: "",
                confirmPassword: "",
              });
            }
            setIsEditingProfile(!isEditingProfile);
          }}
          className={`px-4 py-2 rounded-lg font-medium ${
            isEditingProfile
              ? "bg-gray-600 hover:bg-gray-700 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isEditingProfile ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
        </div>

        {isEditingProfile ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={profileForm.phone}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password (optional)
              </label>
              <input
                type="password"
                value={profileForm.password}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                placeholder="Leave blank to keep current password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {profileForm.password && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={profileForm.confirmPassword}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            <div className="flex space-x-4 pt-4">
              <button
                onClick={handleProfileUpdate}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Full Name
              </label>
              <p className="text-lg text-gray-800">{user.name}</p>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Phone Number
              </label>
              <p className="text-lg text-gray-800">{user.phone}</p>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg">
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Email Address
              </label>
              <p className="text-lg text-gray-800">{user.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo/Brand */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">WalletPay</h1>
              <p className="text-sm text-gray-500">Digital Wallet</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold text-white">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 truncate">{user.name}</p>
              <p className="text-sm text-gray-500 truncate">{user.phone}</p>
            </div>
          </div>

          {/* Balance Display */}
          <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Balance</p>
                <p className="font-bold text-lg text-gray-800">
                  {balanceVisible ? formatCurrency(user.balance) : "৳ ****"}
                </p>
              </div>
              <button
                onClick={() => setBalanceVisible(!balanceVisible)}
                className="p-2 rounded-full bg-white bg-opacity-50 hover:bg-opacity-75 transition-all"
              >
                {balanceVisible ? (
                  <EyeOff className="w-4 h-4 text-gray-600" />
                ) : (
                  <Eye className="w-4 h-4 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 p-4">
          <nav className="space-y-2">
            {[
              {
                id: "overview",
                label: "Overview",
                icon: Wallet,
                description: "Dashboard home",
              },
              {
                id: "deposit",
                label: "Deposit",
                icon: Plus,
                description: "Add money",
              },
              {
                id: "withdraw",
                label: "Withdraw",
                icon: Minus,
                description: "Cash out",
              },
              {
                id: "send",
                label: "Send Money",
                icon: Send,
                description: "Transfer funds",
              },
              {
                id: "history",
                label: "History",
                icon: History,
                description: "View transactions",
              },
              {
                id: "profile",
                label: "Profile",
                icon: User,
                description: "Account settings",
              },
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all group ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      activeTab === tab.id ? "text-blue-600" : "text-gray-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{tab.label}</p>
                    <p
                      className={`text-xs ${
                        activeTab === tab.id ? "text-blue-500" : "text-gray-400"
                      }`}
                    >
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-xs text-gray-500">© 2025 WalletPay</p>
            <p className="text-xs text-gray-400 mt-1">Version 1.0.0</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 capitalize">
                {activeTab === "send" ? "Send Money" : activeTab}
              </h2>
              <p className="text-gray-600 mt-1">
                {activeTab === "overview" &&
                  "Your wallet overview and recent activity"}
                {activeTab === "deposit" && "Add money to your wallet"}
                {activeTab === "withdraw" && "Withdraw money from your wallet"}
                {activeTab === "send" && "Send money to friends and family"}
                {activeTab === "history" && "View all your transactions"}
                {activeTab === "profile" && "Manage your account information"}
              </p>
            </div>

            {/* Quick Actions in Header */}
            {activeTab === "overview" && (
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab("deposit")}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Quick Deposit
                </button>
                <button
                  onClick={() => setActiveTab("send")}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Send Money
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div className="p-6">
          {activeTab === "overview" && renderOverview()}
          {activeTab === "deposit" && renderDeposit()}
          {activeTab === "withdraw" && renderWithdraw()}
          {activeTab === "send" && renderSendMoney()}
          {activeTab === "history" && renderHistory()}
          {activeTab === "profile" && renderProfile()}
        </div>
      </div>
    </div>
  );
};

export default Overview;
