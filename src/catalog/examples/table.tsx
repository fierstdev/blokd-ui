import { scope } from '@fierst/blokd';
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from '../../ui/component/table';
const invoices = [
  { id: 'INV001', status: 'Paid', method: 'Credit Card', amount: 250 },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: 150 },
  { id: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: 350 },
  { id: 'INV004', status: 'Paid', method: 'Credit Card', amount: 450 },
  { id: 'INV005', status: 'Paid', method: 'PayPal', amount: 550 },
  { id: 'INV006', status: 'Pending', method: 'Bank Transfer', amount: 200 },
  { id: 'INV007', status: 'Unpaid', method: 'Credit Card', amount: 300 },
];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const table = scope`:scope th:first-child { width:100px; } :scope tbody td:first-child { font-weight:500; }`;
export function Demo() {
  return (
    <Table class={table}>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col">Method</TableHead>
          <TableHead numeric scope="col">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(({ id, status, method, amount }) => (
          <TableRow key={id}>
            <TableCell>{id}</TableCell>
            <TableCell>{status}</TableCell>
            <TableCell>{method}</TableCell>
            <TableCell numeric>{usd.format(amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell numeric>
            {usd.format(invoices.reduce((sum, invoice) => sum + invoice.amount, 0))}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
