import test from "node:test";
import assert from "node:assert/strict";
import { jsPDF } from "jspdf";
import { createReportPdf } from "../lib/reportPdf";

const fixture = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAA/ElEQVR42u3bQQqEMAxA0Z4mns4j9yy66k4RqrQ1vIGshm7+AwuTsUTEYeZNEWERgN6P8+/OAwAAQEAAAAQEAEBAAAAEBABAQAAABBwNYOwD7AM8QtwBAAQEAEBAAAAEBABAQAAABAQAQEAA+QGMfYB9gEeIOwCAgEkB6r5dTjt/9/3TfH0eAAAAAAAAAAAAAAAAAAAAAGAfYB9gfr8P8AhyBwAAAAAAAAAAAFjK+1eE8wAAOA8AAAABvR/g52jj/QB3gIAAAAgIAICAAAAICACAgAAACAgAgIBjAIx9gH2AR4g7AICAAAAICACAgAAACAgAgIAAAAgIIO35E5HhF7vpLLXDAAAAAElFTkSuQmCC";

test("report PDF compresses PNG pages losslessly at the same A4 size", () => {
  const before = new jsPDF({ unit: "mm", format: "a4" });
  const after = createReportPdf();
  for (const doc of [before, after]) {
    doc.addImage(fixture, "PNG", 10, 10, 190, 190);
  }
  assert.equal(after.getNumberOfPages(), 1);
  assert.equal(after.internal.pageSize.getWidth(), before.internal.pageSize.getWidth());
  const pdf = Buffer.from(after.output("arraybuffer"));
  assert.match(pdf.toString("latin1"), /\/Subtype \/Image[\s\S]*?\/Filter \/FlateDecode/);
  assert.ok(pdf.length < before.output("arraybuffer").byteLength * 0.5);
});
