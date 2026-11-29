import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
} from '../../ui/code-block';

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
      <CodeBlockContent lineNumbers>{code}</CodeBlockContent>
    </CodeBlock>
  );
}
