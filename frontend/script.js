function checkHealth() {
  fetch("http://localhost:5000/health")
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerText = data.status;
    })
    .catch(() => {
      document.getElementById("result").innerText = "Error connecting!";
    });
}

