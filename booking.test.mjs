import assert from "node:assert/strict";
import { validate } from "../lib/booking.mjs";
const now = new Date("2026-12-14T03:00:00Z"), slugs = ["a"];
const ok = { requestId: "x", name: "Lan", phone: "+84 942 508 976", tour: "a", date: "2026-12-20", adults: 2, children: 1 };
const run = (o) => validate({ ...ok, ...o }, slugs, now);
assert.equal(run({}).error, "");
assert.equal(run({}).data.phone, "0942508976");
assert.equal(run({}).data.total, 3);
for (const bad of [{ phone: "123" }, { date: "2026-12-14" }, { date: "2027-02-30" }, { adults: 0 }, { children: 1.5 }, { tour: "z" }, { name: "" }])
  assert.notEqual(run(bad).error, "", JSON.stringify(bad));
assert.notEqual(validate(ok, slugs, now, { a: 9 }).error, "");
assert.equal(validate({ ...ok, adults: 9 }, slugs, now, { a: 9 }).error, "");
assert.notEqual(validate({ ...ok, adults: 8, children: 5 }, slugs, now, { a: 9 }).error, "");
assert.equal(validate({ ...ok, adults: 9, children: 0 }, slugs, now, { a: 9 }).error, "");
console.log("Tất cả kiểm tra đạt");
