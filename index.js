let data = [];

let apiCall = async () => {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    data = await response.json();
    console.log(data);
    displayCards();
  } catch (error) {
    console.error("Fetch failed:", error);
    displayError(error);
  }
};

apiCall();

function displayCards() {
  let div = document.getElementById("card");
  div.innerHTML = ""; // clear old cards
  data.forEach((item) => {
    let card = document.createElement("div");
    card.className = "new Card";
    card.innerHTML = `
      <h2>${item.name}</h2>
      <p>${item.email}</p>
      <p>${item.address.street}</p>
      <p>${item.address.suite}</p>
    `;
    div.appendChild(card);
  });
}

function displayError(error) {
  let div = document.getElementById("card");
  div.innerHTML = `<p style="color:red;">API error: ${error.message}</p>`;
}
