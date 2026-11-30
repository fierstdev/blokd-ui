import { ExampleViewer } from '../../ui/component/example-viewer';
import { TitleField } from './parts/title-field';
import source from './parts/title-field.tsx?raw';

export function Demo() {
  return (
    <ExampleViewer title="Working title" files={[{ filename: 'title-field.tsx', code: source }]}>
      <TitleField />
    </ExampleViewer>
  );
}
