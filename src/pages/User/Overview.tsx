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
  PlusIcon,
  PlusCircleIcon,
  PieChart,
  Wallet2,
} from "lucide-react";
import CalenderView from "@/components/modules/User/CalenderView";
import PieCharts from "@/components/modules/User/PieCharts";
import { useMyTransactionHistoryQuery } from "@/redux/features/transaction.api";
import {
  formatCurrency,
  formateDate,
  formatRecipient,
  getTransactionIcon,
} from "@/utils/formateTrnc";
import { useUserInfoQuery } from "@/redux/features/auth.api";
import Barcharts from "@/components/modules/User/Barcharts";

const Overview = () => {
  // User state
  const [user, setUser] = useState({
    name: "John Doe",
    phone: "+880123456789",
    email: "john.doe@example.com",
    balance: 15750.5,
  });
  const { data: userInfo } = useUserInfoQuery(undefined);
  const { data } = useMyTransactionHistoryQuery(undefined);

  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="flex-1 grid grid-cols-4 grid-rows-[auto_auto_1fr] gap-6">
      {/* Wallet Balance 1 */}
      <div className="bg-white p-6 border border-gray-100 rounded-2xl">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <Wallet />
            <h2 className="text-lg font-medium opacity-90">Wallet Balance</h2>
          </div>
          <div>
            Status : <span className="text-green-600 font-medium">Active</span>
          </div>
        </div>
        <div className="text-3xl font-bold">
          {balanceVisible
            ? formatCurrency(userInfo?.data?.wallet?.balance)
            : "৳ ****"}
        </div>
      </div>

      {/* Wallet Balance 2 */}
      <div className="bg-white p-6 border border-gray-100 rounded-2xl">
        <h2 className="text-lg font-medium opacity-90">Last Transactions</h2>
        <div className="text-3xl font-bold">
          {balanceVisible
            ? formatCurrency(userInfo?.data?.wallet?.balance)
            : "৳ ****"}
        </div>
      </div>

      {/* Wallet Balance 3 */}
      <div className="bg-white p-6 border border-gray-100 rounded-2xl">
        <h2 className="text-lg font-medium opacity-90">Total Transactions</h2>
        <div className="text-3xl font-bold">{data?.meta?.total}</div>
      </div>

      {/* Wallet Balance 4 */}
      <div className="bg-white p-6 border border-gray-100 rounded-2xl">
        <h2 className="text-lg font-medium opacity-90">Wallet Balance</h2>
        <div className="text-3xl font-bold">
          {balanceVisible ? formatCurrency(user.balance) : "৳ ****"}
        </div>
      </div>

      {/* Bar chart */}
      <div className="col-span-3 bg-white rounded-xl ">
        <Barcharts />
      </div>

      {/* Pie Chart */}
      <div className="bg-white  border border-gray-100 rounded-2xl">
        <PieCharts />
      </div>

      {/* Recent Transactions (flexible height) */}
      <div className="col-span-3 bg-white rounded-xl p-6 border border-gray-100 ">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Transactions
        </h3>
        <div className="space-y-3">
          {data?.data?.slice(0, 3).map((transaction) => (
            <div
              key={transaction?._id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                {getTransactionIcon(
                  transaction?.type,
                  transaction?.initiator?.email,
                  userInfo?.data?.email
                )}
                <div>
                  <p className="font-medium text-gray-800">
                    {formatRecipient(
                      transaction?.type,
                      transaction?.initiator?.email,
                      userInfo?.data?.email
                    )}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formateDate(transaction.createdAt)}
                  </p>
                </div>
              </div>
              <span
                className={`font-semibold ${
                  transaction.type === "add" ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.type === "add" ? "+" : "-"}
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar View (flexible height) */}
      <CalenderView />
    </div>
  );
};

export default Overview;
