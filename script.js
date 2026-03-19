let message = "Welcome ";
function displayName() {
  let p = event.target;
  console.log(p.value);
  document.getElementById("output").textContent = message.concat(p.value) + ".";
}
function displaySurname() {
  let q = event.target;
  console.log(q.value);
  document.getElementById("output").textContent =
    "Do you prefer we call you " + q.value + "?";
}
/*function showUser() {
   let p = event.target;
  let q = event.target;
  //let message = "Welcome " + p.value + q.value + ".";
  let r = event.target.parentElement;
  let message = "Welcome " + r.first.value + r.last.value + ".";
  document.getElementById("output").innerText = message;
}*/ //onchange and onblur cannot be nested in an onclick function unless the events are added as event listeners in javascript.
