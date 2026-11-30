$("f").onsubmit = async e => {
  e.preventDefault();
  const msg = $("msg"); msg.classList.add("hidden");
  const fail = t => { msg.textContent = t; msg.classList.remove("hidden"); };
  if ($("pw").value !== $("pw2").value) return fail("Passwords do not match.");
  $("go").disabled = true;
  const { error } = await supabaseClient.auth.signUp({
    email: $("email").value.trim(), password: $("pw").value,
    options: { data: { full_name: $("name").value.trim(), grade: $("grade").value, phone: $("phone").value.trim() } }
  });
  $("go").disabled = false;
  if (error) return fail(error.message);
  await supabaseClient.auth.signOut();
  $("box").replaceChildren(el("h3", {textContent: "You're registered"}),
    el("p", {textContent: "Thank you! Your account is waiting for verification by your tutor. You'll be able to sign in once you've been approved."}),
    el("a", {class: "btn", href: "index.html", textContent: "Back to home", style: "text-align:center;width:100%"}));
};
