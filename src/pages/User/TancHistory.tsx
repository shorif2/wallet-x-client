import TancHistoryTable from "@/components/modules/User/TancHistoryTable";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useMyTransactionHistoryQuery } from "@/redux/features/transaction.api";

const TancHistory = () => {
  const { data } = useMyTransactionHistoryQuery(undefined);
  return (
    <div className="flex flex-col h-full   gap-4 rounded-xl  border-gray-100">
      <h1 className="  text-lg font-medium">Transactions History</h1>
      <Table className="h-full border">
        <TableHeader>
          <TableRow>
            <TableHead className="">Invoice</TableHead>
            <TableHead className="">Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="">Type</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody className="">
          {data?.data.map((trnc: any) => (
            <TancHistoryTable trnc={trnc} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TancHistory;
