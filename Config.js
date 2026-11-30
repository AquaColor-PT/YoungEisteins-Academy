const SUPABASE_URL = "https://apdiycyainqyqnfhmyci.supabase.co";
const SUPABASE_KEY = "sb_publishable_V-m9Jpk97sCK9aZHd8EpAg_N2o4aLSP";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// tiny DOM helper (uses textContent, so user-entered text is always safe)
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") e.className = v; else e[k] = v;
  }
  kids.flat().forEach(c => c != null && e.append(c));
  return e;
}
const $ = id => document.getElementById(id);

async function getProfile() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session) return null;
  const { data } = await supabaseClient.from("profiles").select("*").eq("id", session.user.id).maybeSingle();
  return data;
}

async function logout() {
  await supabaseClient.auth.signOut();
  window.location.href = "login.html";
}
