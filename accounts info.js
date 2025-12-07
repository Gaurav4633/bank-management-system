function fetchAccountInfo() {
  const accNo = document.getElementById("accNoInput").value.trim();

  if (!accNo) {
    alert("Please enter a valid account number.");
    return;
  }

  fetch(`http://localhost:8080/api/account/${accNo}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Account not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("fullName").innerText = data.fullName;
      document.getElementById("email").innerText = data.email;
      document.getElementById("dob").innerText = data.dob;
      document.getElementById("address").innerText = data.address;
      document.getElementById("balance").innerText = data.balance;
    })
    .catch(error => {
      alert(error.message);
      document.getElementById("fullName").innerText = "---";
      document.getElementById("email").innerText = "---";
      document.getElementById("dob").innerText = "---";
      document.getElementById("address").innerText = "---";
      document.getElementById("balance").innerText = "---";
    });
}
