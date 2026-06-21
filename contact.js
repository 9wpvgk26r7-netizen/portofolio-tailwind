const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const naam = document.getElementById("naam").value;

  alert(`Bedankt voor je bericht, ${naam}! Ik neem zo snel mogelijk contact met je op.`);

  form.reset();
});