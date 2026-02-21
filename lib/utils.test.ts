import test from "node:test";
import assert from "node:assert/strict";

import { generateFieldString } from "./utils";

test("generateFieldString formats nested fields deterministically", () => {
  const fields: ScanAttributes[] = [
    {
      name: "invoice",
      type: "object",
      children: [
        { name: "number", type: "string", children: [] },
        {
          name: "lines",
          type: "object- List",
          children: [{ name: "amount", type: "currency", children: [] }],
        },
      ],
    },
  ];

  const result = generateFieldString(fields);

  assert.equal(
    result,
    [
      "Extract the following fields using the exact keys and nesting:",
      "- invoice (type: object): Value must be object. Include only nested keys under `invoice`.",
      "  - invoice.number (type: string): Value must be string.",
      "  - invoice.lines (type: array of object): Value must be array of object. Include only nested keys under `invoice.lines`.",
      "    - invoice.lines.amount (type: currency): Value must be currency.",
    ].join("\n")
  );
});

test("generateFieldString handles the '- List' suffix for arrays", () => {
  const fields: ScanAttributes[] = [
    { name: "emails", type: "email- List", children: [] },
  ];

  const result = generateFieldString(fields);

  assert.match(result, /emails \(type: array of email\): Value must be array of email\./);
});

test("generateFieldString returns intentional guidance for empty field sets", () => {
  const result = generateFieldString([]);

  assert.equal(
    result,
    "No predefined fields were provided. Detect the relevant fields from the document and return only JSON."
  );
});
