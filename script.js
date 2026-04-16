let count = 0; // IMPORTANT: using let

function addChai() {
  count++;
  document.getElementById("counter").innerText = count;
}

function removeChai() {
  if (count > 0) {
    count--;
    document.getElementById("counter").innerText = count;
  } else {
    alert("Counter cannot go below 0!");
  }
}