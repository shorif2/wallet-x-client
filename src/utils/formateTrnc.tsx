import {
  ArrowDownLeft,
  ArrowUpRight,
  HandCoins,
  History,
  Send,
} from "lucide-react";

export const getTransactionIcon = (
  type: any,
  trncEmail: any,
  userEmail: any
) => {
  switch (type) {
    case "deposit":
      return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
    case "add":
      return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
    case "withdraw":
      return <ArrowUpRight className="w-5 h-5 text-red-500" />;
    case "send":
      return trncEmail ? (
        trncEmail === userEmail ? (
          <Send className="w-5 h-5 text-blue-500" />
        ) : (
          <HandCoins className="w-5 h-5 text-yellow-500" />
        )
      ) : (
        <Send className="w-5 h-5 text-blue-500" />
      );
    default:
      return <History className="w-5 h-5 text-gray-500" />;
  }
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "BDT",
    minimumFractionDigits: 2,
  })
    .format(Math.abs(amount))
    .replace("BDT", "৳");
};

export const formatRecipient = (
  recipent: any,
  trncEmail: any,
  userEmail: any
) => {
  console.log(trncEmail, userEmail);
  switch (recipent) {
    case "add":
      return "Add Money";
    case "withdraw":
      return "Withdraw Money";

    case "send":
      return trncEmail
        ? trncEmail === userEmail
          ? "Send Money"
          : "Recieved Money"
        : "Send Money";

    case "CASH_IN":
      return "Agent Cash In ";
    case "CASH_OUT":
      return "Agent Cash Out ";
    default:
      return "Unknown";
  }
};

export const formateDate = (data: string | number | Date) => {
  const date = new Date(data);
  const time = date.toLocaleString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  // Format date as dd-mm-yyyy
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${time} - ${day}-${month}-${year}`;
};
