import { json, requireAdmin } from "./_auth.js";

export async function onRequestGet(context) {
  const denied = await requireAdmin(context);
  if (denied) return json({ loggedIn: false }, 401);
  return json({ loggedIn: true });
}