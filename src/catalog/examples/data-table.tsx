import { scope } from '@fierst/blokd';
import { DataTable } from '../../ui/component/data-table';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .table-wrap { width: min(100%, 38rem); }
`;

interface InvoiceRow {
  id: string;
  invoice: string;
  status: string;
  method: string;
  amount: string;
}

const ROWS: InvoiceRow[] = [
  { id: '1', invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
  { id: '2', invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
  { id: '3', invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
  { id: '4', invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
];

export function Demo() {
  return (
    <div class={wrap}>
      <div class="table-wrap">
        <DataTable<InvoiceRow>
          rowKey={(r) => r.id}
          searchable
          selectable
          hideableColumns
          pageSize={3}
          columns={[
            { key: 'invoice', header: 'Invoice', sortable: true },
            { key: 'status', header: 'Status', sortable: true },
            { key: 'method', header: 'Method', sortable: true },
            { key: 'amount', header: 'Amount', sortable: true },
          ]}
          rows={ROWS}
        />
      </div>
    </div>
  );
}
