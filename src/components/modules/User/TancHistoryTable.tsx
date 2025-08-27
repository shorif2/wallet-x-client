import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUserInfoQuery } from "@/redux/features/auth.api";
import { formateDate, getTransactionIcon } from "@/utils/formateTrnc";

export default function TancHistoryTable({ trnc }) {
  const { data: userInfo } = useUserInfoQuery(undefined);
  return (
    <TableRow className="py-2" key={trnc._id}>
      <TableCell>ID: {trnc._id?.toUpperCase()?.slice(0, 8)}...</TableCell>
      <TableCell>{trnc.type}</TableCell>
      <TableCell>{trnc.status}</TableCell>
      <TableCell>{formateDate(trnc.createdAt)}</TableCell>
      <TableCell className="">{trnc.amount}</TableCell>
      <TableCell> {trnc.amount}.00</TableCell>
      <TableCell>
        <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 ">
          {getTransactionIcon(
            trnc?.type,
            trnc?.initiator?.email,
            userInfo?.data?.email
          )}
          {/* <ArrowDownRight className="w-4 h-4 text-green-600 " /> */}
        </div>
      </TableCell>
    </TableRow>
  );
}
