import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';
import { renderToString } from '@fierst/blokd/ssr';
import registry from '../registry.json';
import { BarChart, ChartContainer } from '../src/ui/component/chart';
import { Collapsible } from '../src/ui/component/collapsible';
import { DatePicker } from '../src/ui/component/date-picker';
import { Pagination } from '../src/ui/component/pagination';
import { ResizableSplit } from '../src/ui/component/resizable';
import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarProvider,
} from '../src/ui/component/sidebar';
import { Toaster, toast } from '../src/ui/component/sonner';

describe('Gate G2 Parity Manifest & SSR Purity Contracts', () => {
  it('validates parity.json structure, canonical registry mappings, and verification fields', () => {
    const raw = JSON.parse(readFileSync('parity.json', 'utf8'));
    const regNames = new Set(registry.items.map((i) => i.name));

    expect(raw.summary.totalCatalogRows).toBe(67);
    expect(raw.summary.inScopeForG2).toBe(60);
    expect(raw.summary.excludedExperimentalRows).toBe(7);

    const inScope = raw.items.filter((i: any) => !i.disposition.startsWith('excluded'));
    expect(inScope).toHaveLength(60);

    for (const row of inScope) {
      expect(row.registryItem, `Missing registryItem on ${row.id}`).toBeTruthy();
      expect(regNames.has(row.registryItem), `Unknown registryItem ${row.registryItem}`).toBe(true);
      expect(row.currentState).toBe('verified');
      expect(row.api).toBe('pass');
      expect(row.behavior).toBe('pass');
      expect(row.keyboard).toBe('pass');
      expect(row.accessibility).toBe('pass');
      expect(row.ssrRevival).toBe('pass');
      expect(row.visual).toBe('pass');
      expect(row.browsers).toEqual({ chromium: 'pass', firefox: 'pass', webkit: 'pass' });
      expect(existsSync(`src/catalog/examples/${row.registryItem}.tsx`)).toBe(true);
    }
  });

  it('keeps SSR deterministic and leak-free for Toast, Collapsible forceMount, Pagination links, ResizableSplit/Sidebar storageKey, Chart SR table, and DatePicker', () => {
    // Calling toast during/before SSR never leaks into server HTML
    toast.show('Client-only notification', 'Should stay empty on server');
    const toastHtml = renderToString(<Toaster />, { revive: false });
    expect(toastHtml).not.toContain('Client-only notification');

    // Collapsible forceMount renders panel content with hidden attribute when closed
    const colHtml = renderToString(
      <Collapsible title="Forced" forceMount>
        <div>Server Panel</div>
      </Collapsible>,
      { revive: false },
    );
    expect(colHtml).toContain('Server Panel');
    expect(colHtml).toContain('hidden');

    // Pagination getHref renders semantic <a> links
    const pageHtml = renderToString(
      <Pagination totalPages={4} page={2} getHref={(p) => `/items?page=${p}`} />,
      { revive: false },
    );
    expect(pageHtml).toContain('/items?page=3');

    // ResizableSplit & SidebarProvider with storageKey render default state deterministically on server
    const splitHtml = renderToString(
      <ResizableSplit storageKey="ssr-split" defaultSplit={35} first="A" second="B" />,
      { revive: false },
    );
    expect(splitHtml).toContain('35%');

    const sbHtml = renderToString(
      <SidebarProvider storageKey="ssr-sb" defaultOpen={true}>
        <Sidebar>
          <SidebarContent>Menu</SidebarContent>
        </Sidebar>
        <SidebarInset>Main</SidebarInset>
      </SidebarProvider>,
      { revive: false },
    );
    expect(sbHtml).toContain('data-state="expanded"');

    // ChartContainer emits screen-reader summary table and DatePicker outputs hidden input value
    const chartHtml = renderToString(
      <ChartContainer
        config={{ revenue: { label: 'Revenue' } }}
        title="SSR Revenue"
        summaryData={[{ label: 'Q1', value: 42 }]}
      >
        <BarChart data={[{ label: 'Q1', value: 42 }]} />
      </ChartContainer>,
      { revive: false },
    );
    expect(chartHtml).toContain('SSR Revenue');
    expect(chartHtml).toContain('<table');

    const dpHtml = renderToString(<DatePicker name="dob" defaultValue="2028-02-29" />, {
      revive: false,
    });
    expect(dpHtml).toContain('2028-02-29');
  });
});
