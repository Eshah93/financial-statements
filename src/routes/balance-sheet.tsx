import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/balance-sheet")({
  head: () => ({ meta: [{ title: "Balance Sheet 20X5 | Kissena Baked Goods" }] }),
  component: BalanceSheet,
})

const label = "text-left pl-9 pr-5 py-3 border-t border-edge font-normal"
const amount = "text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap"
const subtotalLabel = "text-left px-5 py-3 border-t border-edge font-normal font-semibold"
const subtotalAmount = "text-right px-5 py-3 border-t border-edge tabular-nums whitespace-nowrap font-semibold"
const totalLabel = "text-left px-5 py-3 border-t-4 border-double border-edge font-normal font-semibold bg-raised"
const totalAmount =
  "text-right px-5 py-3 border-t-4 border-double border-edge tabular-nums whitespace-nowrap font-semibold bg-raised"

function BalanceSheet() {
  return (
    <div>
      <p className="text-ink-soft">Kissena Baked Goods Inc.</p>
      <h1 className="font-display text-4xl leading-tight">Balance Sheet</h1>
      <p className="mt-2 text-lg text-ink-soft">December 31, 20X5</p>
      <p className="mt-4 text-ink-soft">
        Amounts are whole US dollars. Equipment and vehicles are reported net of accumulated depreciation.
      </p>

      <div className="max-w-2xl mx-auto mt-10 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full">
          <caption className="text-left font-semibold px-5 py-3">Assets</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left px-5 py-3">
                Account
              </th>
              <th scope="col" className="text-right px-5 py-3 whitespace-nowrap">
                Amount (USD)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th colSpan={2} className="text-left px-5 py-3 bg-raised">
                Current assets
              </th>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Cash
              </th>
              <td id="cash" className={amount}>
                $200,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Accounts receivable
              </th>
              <td id="accounts-receivable" className={amount}>
                150,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Inventory
              </th>
              <td id="inventory" className={amount}>
                50,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={subtotalLabel}>
                Total current assets
              </th>
              <td id="total-current-assets" className={subtotalAmount}>
                400,000
              </td>
            </tr>
            <tr>
              <th colSpan={2} className="text-left px-5 py-3 bg-raised">
                Property and equipment
              </th>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Equipment and vehicles, net
              </th>
              <td id="equipment" className={amount}>
                400,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={totalLabel}>
                Total assets
              </th>
              <td id="total-assets" className={totalAmount}>
                $800,000
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-ink-soft">
        Retained earnings equals this example's net income because beginning retained earnings is zero, no dividends
        are paid, and no other retained earnings adjustments occur.
      </p>

      <div className="max-w-2xl mx-auto mt-10 border border-edge rounded-md bg-surface overflow-x-auto">
        <table className="w-full">
          <caption className="text-left font-semibold px-5 py-3">Liabilities and stockholders' equity</caption>
          <thead>
            <tr>
              <th scope="col" className="text-left px-5 py-3">
                Account
              </th>
              <th scope="col" className="text-right px-5 py-3 whitespace-nowrap">
                Amount (USD)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th colSpan={2} className="text-left px-5 py-3 bg-raised">
                Liabilities
              </th>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Accounts payable
              </th>
              <td id="accounts-payable" className={amount}>
                $70,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={subtotalLabel}>
                Total liabilities
              </th>
              <td id="total-liabilities" className={subtotalAmount}>
                70,000
              </td>
            </tr>
            <tr>
              <th colSpan={2} className="text-left px-5 py-3 bg-raised">
                Stockholders' equity
              </th>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Common stock
              </th>
              <td id="common-stock" className={amount}>
                500,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={label}>
                Retained earnings
              </th>
              <td id="retained-earnings" className={amount}>
                230,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={subtotalLabel}>
                Total equity
              </th>
              <td id="total-equity" className={subtotalAmount}>
                730,000
              </td>
            </tr>
            <tr>
              <th scope="row" className={totalLabel}>
                Total liabilities and equity
              </th>
              <td id="total-liab-equity" className={totalAmount}>
                $800,000
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-ink-soft">
        The displayed totals are typed. Recalculate $70,000 plus $730,000 and compare the $800,000 result with total
        assets. This page does not perform that calculation.
      </p>
    </div>
  )
}
