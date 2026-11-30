import { Accordion } from '../../ui/component/accordion';

export function Demo() {
  return (
    <section>
      <h2>Shipping and returns</h2>
      <Accordion
        type="single"
        collapsible
        items={[
          {
            id: 'delivery',
            title: 'When will my order arrive?',
            content: 'Standard delivery takes three to five business days.',
            defaultOpen: true,
          },
          {
            id: 'returns',
            title: 'Can I return an item?',
            content: 'You can return an unused item within 30 days.',
          },
          {
            id: 'tracking',
            title: 'Where can I track my order?',
            content: 'Your shipping confirmation includes a tracking link.',
          },
        ]}
      />
    </section>
  );
}
