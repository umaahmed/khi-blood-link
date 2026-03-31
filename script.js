let donors = [];

async function loadData() {
  let response = await fetch("YOUR_CSV_LINK");
  let data = await response.text();

  let rows = data.split("\n").slice(1);

  donors = rows.map(row => {
    let cols = row.split(",");
    return {
      name: cols[0],
      blood: cols[1],
      location: cols[2],
      contact: cols[3]
    };
  });
}

function handleRequest() {
  let input = document.getElementById("userInput").value;
  displayMessage("You: " + input);

  let blood = extractBlood(input);
  let area = extractArea(input);

  let matches = donors.filter(d =>
    d.blood.toLowerCase() === blood &&
    d.location.toLowerCase() === area
  );

  if (matches.length > 0) {
    matches.forEach(m => {
      displayMessage(`Donor: ${m.name}, ${m.contact}`);
    });
  } else {
    displayMessage("No donor found. Expanding search...");
  }
}

function extractBlood(text) {
  let types = ["a+", "b+", "ab+", "o+", "a-", "b-", "ab-", "o-"];
  return types.find(t => text.toLowerCase().includes(t)) || "";
}

function extractArea(text) {
  let areas = ["nazimabad", "gulshan", "clifton"];
  return areas.find(a => text.toLowerCase().includes(a)) || "";
}

function displayMessage(msg) {
  let div = document.createElement("div");
  div.innerText = msg;
  document.getElementById("messages").appendChild(div);
}

loadData();