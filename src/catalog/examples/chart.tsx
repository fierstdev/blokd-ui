import { scope } from '@fierst/blokd';
import { BarChart, ChartContainer, ChartLegend, type ChartConfig } from '../../ui/component/chart';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .panel { width: min(100%, 28rem); }
`;

const chartConfig: ChartConfig = {
  desktop: { label: 'Desktop', colorToken: '--chart-1' },
};

const DATA = [
  { label: 'Jan', value: 186 },
  { label: 'Feb', value: 305 },
  { label: 'Mar', value: 237 },
  { label: 'Apr', value: 173 },
  { label: 'May', value: 209 },
];

export function Demo() {
  return (
    <div class={wrap}>
      <div class="panel">
        <ChartContainer config={chartConfig} title="Monthly desktop visits" summaryData={DATA}>
          <BarChart data={DATA} />
          <ChartLegend config={chartConfig} />
        </ChartContainer>
      </div>
    </div>
  );
}
