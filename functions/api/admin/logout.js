import { COOKIE_NAME, json } from "./_auth.js";

export async function onRequestPost() {
  return json({ success: true }, 200, {
    "Set-Cookie": `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`
  });
}