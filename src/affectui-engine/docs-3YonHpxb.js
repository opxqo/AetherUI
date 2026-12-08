var e={requirements:[`React 19`,`Source Map (installs with it)`],whenToUse:[`Letting people check what an agent pulled out of emails, chats or contracts before it goes anywhere`,`Showing where every value came from – the words in the input, or the system the agent looked it up in and the call it made`,`Turning a wrong value into a failure case with a lesson, so the agent doesn't make the same mistake twice`],whenNotToUse:[`Only showing the extraction, without checking it – use Source Map`,`Approving an agent's actions before they run – use Approval Gates`,`Scoring a model against a test set – use an eval view`],usage:`import { ExtractionReview, type ReviewDoc, type FailureCase } from "@/components/ui/extraction-review";

const docs: ReviewDoc[] = [
  {
    id: "order",
    short: "Broken lamp",
    source: { name: "Intercom", logo: <IntercomLogo /> },
    title: "My order arrived broken",
    text: "Hey, my order #48213 arrived today and the glass lamp is cracked. I'd like my money back.",
    fields: [
      { id: "order", label: "order_id", type: "string", value: "48213", quote: "#48213" },
      { id: "refund", label: "wants_refund", type: "boolean", value: "true", quote: "I'd like my money back" },
      // Not in the text – looked up by the agent
      { id: "total", label: "order_total", type: "number", value: "189.00",
        from: { source: "Orders", logo: <OrdersLogo />, call: 'orders.get("48213")', record: "Order #48213 · $189.00" } },
    ],
  },
];

export function Review() {
  return (
    <ExtractionReview
      docs={docs}
      model={{ id: "field-extractor", name: "Field extractor" }}
      onSaveCase={(c) => saveToAgentMemory(c)}
    />
  );
}`,examples:[{title:`Failure cases saved before`,code:`// The list under the map – avoided counts how often a case has kept the agent from the same mistake since
const cases: FailureCase[] = [
  { id: "c1", field: "vendor_id", source: "Books", logo: <BooksLogo />, wrong: "V-1128", right: "V-1182",
    reason: "Wrong record", lesson: "Match the Books record to the input before taking vendor_id", avoided: 6 },
];
<ExtractionReview docs={docs} model={model} cases={cases} />`},{title:`Your own reasons`,code:`// What went wrong, each with the lesson the agent gets – field and source are filled in
<ExtractionReview
  {...props}
  reasons={[
    { label: "Wrong record", lesson: (f, s) => \`Match the \${s} record to the input before taking \${f}\` },
    { label: "Wrong currency", lesson: (f) => \`Keep \${f} in the currency of the input\` },
  ]}
/>`},{title:`Open on a field`,code:`// By default the selection follows the fields as they fill, until someone picks one
<ExtractionReview {...props} initialDoc="contract" initialField="account" />`}],props:[{name:`docs`,type:`ReviewDoc[]`,description:`Source Map's documents – { id, title, text, fields, source?, meta?, short? }; short names the tab`},{name:`docs[].fields[].from`,type:`FieldOrigin`,description:`{ source, logo?, call?, record? } – where the agent looked a value up that isn't in the text`},{name:`model`,type:`{ id, name, subtitle? }`,description:`The agent that reads them – its pixel mark comes from id`},{name:`cases`,type:`FailureCase[]`,description:`{ id, field, source, wrong, right?, reason, lesson, logo?, avoided? } – failure cases saved before`},{name:`reasons`,type:`{ label, lesson(field, source) }[]`,description:`What can go wrong – Wrong record, Out of date and Misread by default`},{name:`onSaveCase`,type:`(case, doc) => void`,description:`Called when a failure case is saved – send it to the agent's memory`},{name:`initialDoc`,type:`string`,description:`The document open at first – the first by default`},{name:`initialField`,type:`string`,description:`The field open at first – by default the selection follows the fields as they fill`},{name:`className`,type:`string`,description:`An extra class on the root`}],accessibility:[`The documents are buttons in a list, the open one marked as current`,`Each field is a pressed-state button named with its value and where it came from; the card beside it is announced as it changes`,`Mark as wrong opens a form with a labelled input and the reasons as a radio group; Escape closes it and focus goes back to Mark as wrong; once saved, back to the field in the map`,`The failure cases are a list you can reach with Tab and scroll; each row's lesson is in its title`,`A focus ring shows only for the keyboard – the right-value input only firms up its edge`],motion:[`The fields fill one by one and the selection follows them; a soft line in the field's colour draws from the picked field to its card`,`The card morphs to its new height and stays centred on the fields; while a field is read it shows placeholders in its final size`,`The form replaces the card's content in place, and a saved case drops into the top of the list`,`Reduced motion shows everything at once and keeps it still`],responsive:[`Fills its container's width; below 1060px the card moves under the map and the line steps aside, below 640px Source Map stacks too`,`The tabs stay centred and scroll sideways when they don't fit`,`The failure cases scroll inside their card, so the component keeps its height as more are saved; below 480px only the count stays beside each – "6×" – and the wrong value gives way first`,`Long keys, values and calls end in … and show in full on hover`,`The classic style turns the cards into soft gray trays with white cards on them, with pill-shaped tabs, tags and buttons and firmer type – the same behavior as the clean one`,`Dark mode built in: switches when an ancestor (usually <html>) has the class dark or data-theme="dark"`],aiNotes:[`Give every value found in the text its quote, and every value fetched from another system a from with the call and what came back – that's the provenance people check`,`Save failure cases with onSaveCase and put them in the agent's prompt or memory before its next lookup`,`Count avoided when a lesson keeps the agent from a mistake, so people see that marking things wrong pays off`],related:[`source-map`,`approval-gates`,`decision-loop`]};export{e as docs};