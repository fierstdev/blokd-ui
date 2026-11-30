import {
  CodeBlock,
  CodeBlockSource,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
} from '../../ui/component/code-block';

export function Demo() {
  const code = 'let meetingPlace = "North lawn";';
  return (
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>bulletin.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockSource code={code} language="typescript" lineNumbers />
    </CodeBlock>
  );
}
