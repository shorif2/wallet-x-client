import { useUserInfoQuery } from "@/redux/features/auth.api";
import { useAddMoneyMutation } from "@/redux/features/transaction.api";
import { ArrowDown, DollarSign, Wallet } from "lucide-react";
import { useState } from "react";

const Deposit = () => {
  const { data: userInfo } = useUserInfoQuery(undefined);
  const [addMoney] = useAddMoneyMutation();
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const currentBalance = userInfo?.data?.wallet?.balance || 0;
  const minDeposit = 10;
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const DepositAmount = parseFloat(amount) || 0;

  const handleDeposit = async () => {
    if (!amount) return;

    try {
      setIsProcessing(true);
      await addMoney({ amount: Number(amount) }).unwrap();
      setIsProcessing(false);
      alert("Deposital request submitted successfully!");
      setAmount("");
    } catch (error) {
      console.log(error);
      alert(error);
    }
  };

  return (
    <div className=" border flex p-6 h-full">
      <div className="flex-1 h-full ">
        <div className="max-w-md mx-auto ">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Deposit Funds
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

          {/* Deposital Form */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            {/* Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount to Deposit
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
              <p className="mt-2 text-sm text-red-600">
                {DepositAmount < minDeposit ? `Minimum $${minDeposit}` : ""}
              </p>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleDeposit}
              disabled={!amount || isProcessing}
              className={`w-full py-3 px-4 rounded-lg font-medium ${
                amount && !isProcessing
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
                  Deposit $
                  {DepositAmount > 0 ? DepositAmount.toFixed(2) : "0.00"}
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deposit;
