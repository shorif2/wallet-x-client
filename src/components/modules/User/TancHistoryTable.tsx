import { TableCell, TableRow } from "@/components/ui/table";
import { useUserInfoQuery } from "@/redux/features/auth.api";
import { formateDate, getTransactionIcon } from "@/utils/formateTrnc";

export default function TancHistoryTable({ trnc }: { trnc: unknown }) {
  const { data: userInfo } = useUserInfoQuery(undefined);
  const t = trnc as any;
  return (
    <TableRow className="py-2" key={t._id}>
      <TableCell>ID: {t._id?.toUpperCase()?.slice(0, 8)}...</TableCell>
      <TableCell>{t.type}</TableCell>
      <TableCell>{t.status}</TableCell>
      <TableCell>{formateDate(t.createdAt)}</TableCell>
      <TableCell className="">{t.amount}</TableCell>
      <TableCell> {t.amount}.00</TableCell>
      <TableCell>
        <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3 ">
          {getTransactionIcon(
            t?.type,
            t?.initiator?.email,
            userInfo?.data?.email
          )}
          {/* <ArrowDownRight className="w-4 h-4 text-green-600 " /> */}
        </div>
      </TableCell>
    </TableRow>
  );
}
