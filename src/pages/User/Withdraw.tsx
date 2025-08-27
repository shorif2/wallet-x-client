import { useState } from "react";
import { ArrowDown, DollarSign, NotebookPen, Wallet } from "lucide-react";
import { useUserInfoQuery } from "@/redux/features/auth.api";
import { useWithdrawMoneyMutation } from "@/redux/features/transaction.api";

const Withdraw = () => {
  const { data: userInfo } = useUserInfoQuery(undefined);
  const [withdrawMoney] = useWithdrawMoneyMutation();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [selectedMethod, setSelectedMethod] = useState("bank");
  const [isProcessing, setIsProcessing] = useState(false);

  const currentBalance = userInfo?.data?.wallet?.balance || 0;
  const minWithdraw = 10;

  const withdrawalMethods = [
    { id: "bank", name: "Bank Transfer", icon: "🏦" },
    { id: "paypal", name: "PayPal", icon: "💙" },
    { id: "card", name: "Debit Card", icon: "💳" },
  ];

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const withdrawAmount = parseFloat(amount) || 0;
  const isValidAmount =
    withdrawAmount >= minWithdraw && withdrawAmount <= currentBalance;

  const handleWithdraw = async () => {
    if (!isValidAmount || !amount) return;

    setIsProcessing(true);
    await withdrawMoney({ amount: Number(amount), note }).unwrap();

    setIsProcessing(false);
    setAmount("");
    setNote("");
  };

  return (
    <div className=" bg-gray-50 p-6">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Withdraw Funds
          </h1>
          <p className="text-gray-600">Transfer money from your wallet</p>
        </div>

        {/* Balance */}
        <div className="bg-white rounded-lg p-6 mb-6 text-center shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Wallet className="h-5 w-5 text-blue-600" />
            <span className="text-gray-600">Available Balance</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            $
            {currentBalance.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </div>
        </div>

        {/* Withdrawal Form */}
        <div className="bg-white rounded-lg p-6 shadow-sm">
          {/* Amount */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount to Withdraw
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={amount}
                onChange={handleAmountChange}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="relative pt-4">
              <NotebookPen className="absolute left-3 bottom-1 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="note"
                required
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {withdrawAmount > 0 && !isValidAmount && (
              <p className="mt-2 text-sm text-red-600">
                {withdrawAmount < minWithdraw
                  ? `Minimum $${minWithdraw}`
                  : "Insufficient balance"}
              </p>
            )}
          </div>

          {/* Withdrawal Method */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Withdrawal Method
            </label>
            <div className="space-y-2">
              {withdrawalMethods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-3 border rounded-lg cursor-pointer ${
                    selectedMethod === method.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{method.icon}</span>
                    <span className="font-medium">{method.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleWithdraw}
            disabled={!isValidAmount || !amount || isProcessing}
            className={`w-full py-3 px-4 rounded-lg font-medium ${
              isValidAmount && amount && !isProcessing
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <ArrowDown className="h-4 w-4" />
                Withdraw $
                {withdrawAmount > 0 ? withdrawAmount.toFixed(2) : "0.00"}
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Withdraw;
