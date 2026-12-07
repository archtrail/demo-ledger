// Ledger API: a stub for the archtrail demo. See docs/architecture/context.md.
export async function post(entry, { db }) {
  await db.insert({ debit: entry.amount, credit: entry.amount, ref: entry.orderId });
}
