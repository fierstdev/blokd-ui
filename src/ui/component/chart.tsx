import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { VisuallyHidden } from '../primitive/a11y';
import { BarChart, type ChartDatum } from './bar-chart';
import { DonutChart } from './donut-chart';
import { LineChart } from './line-chart';
import { Sparkline } from './sparkline';

export { BarChart, DonutChart, LineChart, Sparkline, type ChartDatum };

export interface ChartSeriesConfig {
  label: string;
  colorToken?: '--chart-1' | '--chart-2' | '--chart-3' | '--chart-4' | '--chart-5' | '--primary';
}

export type ChartConfig = Record<string, ChartSeriesConfig>;

const chartScope = scope`
  :scope {
    display: grid;
    gap: 0.75rem;
    min-width: 0;
    font-family: var(--blokd-font-sans);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem 1.15rem;
    font-size: 0.8rem;
    color: var(--blokd-on-surface-muted);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .swatch {
    width: 0.65rem;
    height: 0.65rem;
    border-radius: 2px;
    background: var(--blokd-primary);
  }
  .empty {
    padding: 1.5rem;
    text-align: center;
    border: 1px dashed var(--blokd-border);
    border-radius: var(--blokd-radius-md);
    color: var(--blokd-on-surface-muted);
    font-size: 0.85rem;
  }
`;

export function ChartContainer({
  config,
  title = 'Chart summary',
  summaryData,
  emptyText = 'No chart data available.',
  class: cls,
  className,
  children,
}: {
  config: ChartConfig;
  title?: string;
  summaryData?: readonly ChartDatum[];
  emptyText?: string;
  class?: string;
  className?: string;
  children?: View;
}): View {
  const tokenMap: Record<string, string> = {};
  const entries = Object.entries(config);
  const fallbacks = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];
  for (let i = 0; i < entries.length; i++) {
    const [key, entry] = entries[i];
    const token = entry.colorToken ?? fallbacks[i % fallbacks.length];
    tokenMap[`--color-${key}`] = `var(${token})`;
  }

  return (
    <div
      data-slot="chart"
      style={tokenMap}
      class={[chartScope, cls, className].filter(Boolean).join(' ')}
    >
      {summaryData && summaryData.length === 0 ? <div class="empty">{emptyText}</div> : children}
      {summaryData && summaryData.length > 0 ? (
        <VisuallyHidden>
          <table>
            <caption>{title}</caption>
            <thead>
              <tr>
                <th scope="col">Label</th>
                <th scope="col">Value</th>
              </tr>
            </thead>
            <tbody>
              {summaryData.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </VisuallyHidden>
      ) : null}
    </div>
  );
}

export function ChartLegend({ config }: { config: ChartConfig }): View {
  const entries = Object.entries(config);
  const fallbacks = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];
  return (
    <div data-slot="chart-legend" class="legend" aria-hidden="true">
      {entries.map(([key, item], i) => {
        const token = item.colorToken ?? fallbacks[i % fallbacks.length];
        return (
          <span key={key} class="legend-item">
            <span class="swatch" style={{ background: `var(${token})` }} />
            <span>{item.label}</span>
          </span>
        );
      })}
    </div>
  );
}
