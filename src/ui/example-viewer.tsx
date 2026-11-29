import './theme.css';
import { scope, type View } from '@fierst/blokd';
import { ExampleBlock } from './example-block';
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
} from './code-block';

const viewer = scope`
  :scope { min-width: 0; border: 1px solid var(--blokd-border); border-radius: var(--blokd-radius-lg); overflow: hidden; }
  [data-slot="example-block"] { border: 0; border-radius: 0; }
  details { border-top: 1px solid var(--blokd-border); background: var(--blokd-surface-muted); }
  summary { position: relative; display: grid; place-items: center; min-height: 3.5rem; cursor: pointer; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary code { position: absolute; inset: .25rem 1rem; overflow: hidden; color: var(--blokd-on-surface-muted); white-space: pre; pointer-events: none; }
  summary span { position: relative; padding: .3rem .8rem; border: 1px solid var(--blokd-border); border-radius: var(--blokd-radius-control); background: var(--blokd-surface); color: var(--blokd-on-surface); }
  summary:focus-visible { outline: 2px solid var(--blokd-primary); outline-offset: -3px; }
  .hide, details[open] .show, details[open] summary code { display: none; }
  details[open] .hide { display: inline; }
`;

export function ExampleViewer(props: {
  title: string;
  children: View;
  files: readonly { filename: string; code: string }[];
  sourcePanel?: View;
  onSource?: () => void;
}) {
  return (
    <div class={viewer}>
      <ExampleBlock title={props.title}>{props.children}</ExampleBlock>
      {(props.files.length > 0 || props.sourcePanel) && (
        <details
          onToggle={(event: Event) => {
            if ((event.currentTarget as HTMLDetailsElement).open) props.onSource?.();
          }}
        >
          <summary>
            <code aria-hidden="true">
              {props.files[0]?.code.split('\n').slice(0, 3).join('\n')}
            </code>
            <span class="show">View code</span>
            <span class="hide">Hide code</span>
          </summary>
          {props.sourcePanel ??
            props.files.map((file) => (
              <CodeBlock key={file.filename}>
                <CodeBlockHeader>
                  <CodeBlockTitle>{file.filename}</CodeBlockTitle>
                  <CodeBlockActions>
                    <CodeBlockCopyButton value={file.code} />
                  </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent lineNumbers>{file.code}</CodeBlockContent>
              </CodeBlock>
            ))}
        </details>
      )}
    </div>
  );
}
