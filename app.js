function cleanInput(str) {
return String(str || "").replace(/<[^>]*>?/gm, "").replace(/[<>]/g, "").trim();
}
function isValidEmail(email) {
var at = email.indexOf("@");
var dot = email.lastIndexOf(".");
return at > 0 && dot > at + 1 && dot < email.length - 1;
}
function submitSupport(e) {
e.preventDefault();
var trap = document.getElementById("sup-trap");
if (trap && trap.value !== "") return;
var btn = document.getElementById("sup-btn");
var box = document.getElementById("ticket-result");
if (btn.disabled) return;
var fields = ["sup-name", "sup-email", "sup-product", "sup-message"];
var submitted = fields.map(function (id) { return document.getElementById(id).value; });
var name = cleanInput(submitted[0]);
var email = cleanInput(submitted[1]).toLowerCase();
var product = cleanInput(submitted[2]);
var msg = cleanInput(submitted[3]);
if (!name || !isValidEmail(email) || msg.length < 2) {
box.style.display = "block";
box.innerHTML = "<strong style=\"color:#b91c1c;\">Please enter a valid email address and message before submitting.</strong>";
return;
}
var ticketId = "DZG-" + Math.floor(100000 + Math.random() * 900000);
btn.disabled = true;
btn.textContent = "Submitting Ticket...";
var url = "https://" + "duzgo-support-mailer" + "." + "ecom-apps" + ".workers.dev";
fetch(url, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ ticketId: ticketId, name: name, email: email, product: product, message: msg })
}).then(function (response) {
if (!response.ok) throw new Error("Support service returned an error");
return response.json();
}).then(function (result) {
if (!result || result.ok !== true || result.ticketId !== ticketId) {
throw new Error("Support receipt was not confirmed");
}
box.style.display = "block";
var unchanged = fields.every(function (id, index) {
return document.getElementById(id).value === submitted[index];
});
box.textContent = "Ticket submitted: " + ticketId;
if (unchanged) {
document.getElementById("support-form").reset();
} else {
box.textContent += ". Your newer edits have not been sent.";
}
}).catch(function () {
box.style.display = "block";
box.textContent = "We couldn’t confirm delivery. Your details are still here. Try again or email support@duzgosoft.com.";
}).finally(function () {
btn.disabled = false;
btn.textContent = "Submit Support Ticket →";
});
}
// Preserve links shared before the site switched to real page URLs.
if (window.location.pathname === '/') {
  var legacyViews = new Set(['about', 'support', 'privacy', 'terms', 'policies', 'faq', 'suites']);
  var legacy = window.location.hash.slice(1);
  if (legacyViews.has(legacy)) window.location.replace('/' + legacy + window.location.search);
}
