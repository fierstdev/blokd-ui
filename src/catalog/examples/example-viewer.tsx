import { ExampleViewer } from '../../ui/example-viewer';

import source from './example-viewer.tsx?raw';

export function Demo() {
  return (
    <ExampleViewer
      title="Working title"
      files={[
        {
          filename: 'example-viewer.tsx',
          code: source,
        },
      ]}
    >
      <label>
        Title <input placeholder="Untitled draft" />
      </label>
    </ExampleViewer>
  );
}
