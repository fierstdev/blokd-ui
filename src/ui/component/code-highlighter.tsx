import '../theme.css';
import './code-highlighter.css';
import { createHighlighterCore, type GrammarState } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import type { Ctx, View } from '@fierst/blokd';
import { CodeBlockLine, CodeBlockContent } from './code-block-content';

const languages = {
  bash: () => import('shiki/langs/shellscript.mjs'),
  css: () => import('shiki/langs/css.mjs'),
  diff: () => import('shiki/langs/diff.mjs'),
  html: () => import('shiki/langs/html.mjs'),
  javascript: () => import('shiki/langs/javascript.mjs'),
  json: () => import('shiki/langs/json.mjs'),
  jsx: () => import('shiki/langs/jsx.mjs'),
  markdown: () => import('shiki/langs/markdown.mjs'),
  python: () => import('shiki/langs/python.mjs'),
  sql: () => import('shiki/langs/sql.mjs'),
  tsx: () => import('shiki/langs/tsx.mjs'),
  typescript: () => import('shiki/langs/typescript.mjs'),
  yaml: () => import('shiki/langs/yaml.mjs'),
};
type Language = keyof typeof languages;
const aliases: Record<string, Language> = {
  js: 'javascript',
  md: 'markdown',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  shellscript: 'bash',
  ts: 'typescript',
  yml: 'yaml',
  zsh: 'bash',
};
function createEngine() {
  return createHighlighterCore({
    themes: [import('shiki/themes/github-light.mjs'), import('shiki/themes/github-dark.mjs')],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
}
let engine: ReturnType<typeof createEngine> | undefined;

// Create one session per streaming block. Completed lines retain their grammar context.
export async function loadHighlighter(language: string) {
  const name = language.toLowerCase();
  const lang =
    name === 'ansi'
      ? name
      : Object.hasOwn(languages, name)
        ? (name as Language)
        : Object.hasOwn(aliases, name)
          ? aliases[name]
          : null;
  if (!lang) return null;
  const shiki = await (engine ??= createEngine().catch((error) => {
    engine = undefined;
    throw error;
  }));
  if (lang !== 'ansi' && !shiki.getLoadedLanguages().includes(lang))
    await shiki.loadLanguage(languages[lang]());
  let prefix = '';
  let state: GrammarState | undefined;
  let completed: View[] = [];
  function line(text: string, commit: boolean) {
    const tokens = shiki.codeToTokens(text, {
      lang: lang!,
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      grammarState: state,
    }).tokens;
    if (commit && lang !== 'ansi') state = shiki.getLastGrammarState(tokens);
    return (
      <CodeBlockLine>
        {tokens[0]?.map((token, i) => (
          <span key={i} class="blokd-code-token" style={token.htmlStyle}>
            {token.content}
          </span>
        ))}
      </CodeBlockLine>
    );
  }
  return (value: string) => {
    const code = value.replace(/\n$/, '');
    if (!code.startsWith(prefix)) {
      prefix = '';
      state = undefined;
      completed = [];
    }
    const lines = code.slice(prefix.length).split('\n');
    const tail = lines.pop()!;
    for (const text of lines) {
      completed.push(line(text, true));
      prefix += text + '\n';
    }
    return [...completed, line(tail, false)];
  };
}
export async function highlightCode(code: string, language: string) {
  const render = await loadHighlighter(language);
  return render ? render(code) : null;
}

export function* HighlightedCode(
  props: { code: string; language: string; lineNumbers?: boolean },
  ctx: Ctx,
) {
  let language: string | undefined;
  let session: Awaited<ReturnType<typeof loadHighlighter>> = null;
  const display = (code: string) => (session ? session(code) : code);
  let generation = 0;
  for (props of ctx) {
    if (props.language !== language) {
      language = props.language;
      session = null;
      const current = ++generation;
      void loadHighlighter(language)
        .then((next) => {
          if (current === generation && !ctx.signal.aborted && next) {
            session = next;
            ctx.refresh();
          }
        })
        .catch(() => {});
    }
    yield (
      <CodeBlockContent lineNumbers={props.lineNumbers}>{display(props.code)}</CodeBlockContent>
    );
  }
}
