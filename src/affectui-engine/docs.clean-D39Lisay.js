var e={requirements:[`React 19`],whenToUse:[`An agent chat where the answer itself shows every state: writing, stopped, failed, done`,`Letting people stop an answer, pick it up again from the exact word, or retry after an error without starting over`,`Showing messages sent while it writes – a steer that bends the answer now, or a queued one that becomes the next answer`],whenNotToUse:[`The whole composer with model, mode and permissions – use Run Controls`,`Only the thinking before an answer – use Thinking State`],usage:`import { ResponseStream } from "@/components/ui/response-stream-clean";

export function Answer({ text, status }) {
  return (
    <ResponseStream
      text={text}
      status={status} // "streaming" | "stopped" | "failed" | "done"
      agent={{ id: "atlas", name: "Atlas" }}
      onStop={() => stream.abort()}
      onContinue={() => stream.resume()}
      onRetry={() => stream.retry()}
      onDismiss={() => removeAnswer()}
      meta={{ tokens: 182, ms: 6400 }}
    />
  );
}`,examples:[{title:`Failed, with what went wrong`,code:`<ResponseStream text={partial} status="failed" error="Rate limit – the model is busy" onRetry={retry} />`},{title:`A steer and a queued message`,code:`<ResponseStream
  text={text}
  status="streaming"
  steer={[
    { id: "a", text: "Keep it shorter", kind: "steer" },
    { id: "b", text: "Then draft the email", kind: "queued" },
  ]}
  bends={[{ at: 214, text: "Keep it shorter" }]}
  onRemoveSteer={remove}
/>`}],props:[{name:`text`,type:`string`,description:"The answer so far – keep appending while it streams. A trailing half word waits until it is whole; ``` fences become code blocks"},{name:`status`,type:`"streaming" | "stopped" | "failed" | "done"`,description:`Which state the answer is in – the footer, caret and agent mark follow it`},{name:`error`,type:`string`,description:`What went wrong, in one sentence – shown when failed`},{name:`steer`,type:`ResponseSteer[]`,description:`{ id, text, kind: "steer" | "queued" } – chips above the answer; the first queued one reads Next; more than three fold behind “+ n more”`},{name:`bends`,type:`ResponseBend[]`,description:`{ at, text? } – character offsets where a steer bent the answer; a quiet divider there`},{name:`agent`,type:`{ id, name, color? }`,default:`Assistant`,description:`Who answers – the pixel mark is drawn from the id`},{name:`meta`,type:`{ tokens?, ms? }`,description:`Time and tokens in the done footer`},{name:`onStop`,type:`() => void`,description:`Stop button and Esc while it streams`},{name:`onContinue`,type:`() => void`,description:`Continue after a stop – keep appending to the same text`},{name:`onRetry`,type:`() => void`,description:`Retry after a failure – picks up from the text so far`},{name:`onDismiss`,type:`() => void`,description:`Called once the stopped answer has faded out`},{name:`onRemoveSteer`,type:`(id: string) => void`,description:`The × on a chip`},{name:`onCopy`,type:`(text: string) => void`,description:`Copy in the done footer – the text is also put on the clipboard`},{name:`onRegenerate`,type:`() => void`,description:`Regenerate in the done footer – the button shows only with it`},{name:`escToStop`,type:`boolean`,default:`true`,description:`Esc stops a streaming answer, unless focus is in a text field`},{name:`className`,type:`string`,description:`Extra class on the answer`}],keyboard:[{keys:[`Esc`],description:`Stop the answer while it streams`},{keys:[`Tab`],description:`Move through the footer actions and the chips' remove buttons`},{keys:[`Enter`,`Space`],description:`Press Continue, Retry, Dismiss, Copy or Regenerate`}],accessibility:[`New text is announced politely in whole sentences, never word by word`,`Each status change – stopped, failed with its reason, finished – is announced once`,`While it writes the answer is marked busy; the steer divider is a separator with what it was steered with`],motion:[`The newest words come in from a light blur in about 180ms; the caret is a thin bar with a soft glow that breathes`,`The agent's pixel mark twinkles in a diagonal wave while it writes and rests otherwise; Dismiss fades the answer out`,`Reduced motion shows words without the blur and a still caret`],responsive:[`The answer only grows downwards; the footer is one row that keeps its height and never shifts sideways`,`Below 360px the indent goes and the footer may wrap; the error is its own line under the text; long words and URLs wrap, code scrolls sideways`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],related:[`run-controls`,`agent-steering`,`agent-queue`,`thinking-state`,`message-actions`]};export{e as docs};