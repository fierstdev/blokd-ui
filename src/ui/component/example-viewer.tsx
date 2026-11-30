import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { ExampleBlock } from './example-block';
import { CodeBlock, CodeBlockActions, CodeBlockCopyButton, CodeBlockHeader } from './code-block';
import { HighlightedCode } from './code-highlighter';

const viewer = scope`
  :scope { display:grid; grid-template-columns:minmax(0,1fr); position:relative; inline-size:100%; max-inline-size:40rem; margin-inline:auto; box-sizing:border-box; min-width:0; border:1px solid var(--blokd-border); border-radius:1rem; overflow:hidden; }
  :scope > [data-slot="example-block"] { min-height:18rem; padding:2.5rem; border:0; border-radius:0; }
  :scope > details { grid-area:2 / 1; min-width:0; border-top:1px solid var(--blokd-border); }
  .teaser { grid-area:3 / 1; position:relative; height:6.75rem; overflow:hidden; pointer-events:none; background:var(--blokd-surface-muted); }
  .teaser::after { content:""; position:absolute; inset:0; background:linear-gradient(to bottom,transparent,var(--blokd-surface-muted)); }
  :scope:has(> details[open]) > .teaser { display:none; }
  :scope > details > summary { display:flex; align-items:center; min-height:3rem; box-sizing:border-box; justify-content:center; padding:.45rem 3rem; border-bottom:1px solid var(--blokd-border); cursor:pointer; list-style:none; background:var(--blokd-surface-muted); }
  summary::-webkit-details-marker { display:none; }
  .viewer-action { position:relative; font:500 .875rem/1.25 var(--blokd-font-sans); padding:.4rem .75rem; border:1px solid var(--blokd-border); border-radius:.5rem; background:var(--blokd-surface); color:var(--blokd-on-surface); }
  .first-copy { grid-area:2 / 1; align-self:start; justify-self:end; z-index:1; margin:.5rem 1rem; }
  .hide, details[open] > summary .show { display:none; }
  details[open] > summary .hide { display:inline; }
  summary:focus-visible .viewer-action { outline:2px solid var(--blokd-focus-color); outline-offset:2px; }
  .source > [data-slot="code-block"] { border-radius:0; }
  .source [data-slot="code-block-content"] { max-height:18rem; box-sizing:border-box; }
  .source [data-slot="code-block-content"], .teaser pre { padding:1rem; font: .875rem/1.625rem var(--blokd-font-mono); }
  .teaser pre { margin:0; white-space:pre; }
  .teaser [data-slot="code-block-line"] { display:block; }
  .source [data-slot="code-block-line"], .teaser [data-slot="code-block-line"] { padding:0; }
  .teaser [data-slot="code-block-line"]::before { counter-increment:teaser-line; content:counter(teaser-line); }
  .teaser { counter-reset:teaser-line; }
  .source [data-slot="code-block-line"]::before, .teaser [data-slot="code-block-line"]::before { display:inline-block; width:1.5rem; margin-inline-end:1.5rem; text-align:right; color:var(--blokd-on-surface-muted); }
  .source [data-slot="code-block-header"] { box-sizing:border-box; min-height:3rem; padding:.5rem 1rem; border-bottom:1px solid var(--blokd-border); }
  .source pre { scrollbar-width:thin; }
  .source-name { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); }
`;

function language(filename: string) {
  return filename.slice(filename.lastIndexOf('.') + 1);
}

export function ExampleViewer(props: {
  title: string;
  children: View;
  files: readonly { filename: string; code: string; language?: string }[];
  sourcePanel?: View;
  onSource?: () => void;
}) {
  const first = props.files[0];
  return (
    <div class={viewer}>
      <ExampleBlock title={props.title}>{props.children}</ExampleBlock>
      {(first || props.sourcePanel) && (
        <>
          <div class="teaser" aria-hidden="true" inert>
            {first && (
              <HighlightedCode
                lineNumbers
                code={first.code.split('\n').slice(0, 3).join('\n')}
                language={first.language ?? language(first.filename)}
              />
            )}
          </div>
          <details
            onToggle={(event: Event) => {
              if ((event.currentTarget as HTMLDetailsElement).open) props.onSource?.();
            }}
          >
            <summary>
              <span class="viewer-action show">View code</span>
              <span class="viewer-action hide">Hide code</span>
            </summary>
            {props.sourcePanel ?? (
              <div class="source">
                {props.files.map((file, index) => (
                  <CodeBlock key={file.filename}>
                    <span class="source-name">{file.filename}</span>
                    {index > 0 && (
                      <CodeBlockHeader>
                        <CodeBlockActions>
                          <CodeBlockCopyButton value={file.code} />
                        </CodeBlockActions>
                      </CodeBlockHeader>
                    )}
                    <HighlightedCode
                      code={file.code}
                      language={file.language ?? language(file.filename)}
                      lineNumbers
                    />
                  </CodeBlock>
                ))}
              </div>
            )}
          </details>
          {first && !props.sourcePanel && (
            <div class="first-copy">
              <CodeBlockCopyButton value={first.code} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
