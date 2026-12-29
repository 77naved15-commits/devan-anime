import { json, requireAdmin } from "./_auth.js";
export async function onRequestGet(context) {
  const denied = await requireAdmin(context);
  return denied || json({ authenticated: true });
}
