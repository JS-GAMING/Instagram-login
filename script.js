function sendData(e) {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  fetch("http://127.0.0.1:3000", {
    method: "POST",
    headers: {
      "Content-Type": "text/plain"
    },
    body: "username : " + user + "\n" + "password : " + pass
  });

  alert("Data sent to server");
}
