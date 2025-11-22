let apiData = {}; 

fetch("travel_recommendation_api.json")     
  .then(res => res.json())
  .then(data => {
    apiData = data;
  })
  .catch(err => console.log("Error loading JSON:", err));

const allowedWords = ["temples", "beaches", "countries", "australia", "japan", "brazil"];

function searchData() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const output = document.getElementById("results");
  output.innerHTML = ""; 

 
  if (!allowedWords.includes(query)) return;

  let items = [];

  if (query === "temples") items = apiData.temples;
  if (query === "beaches") items = apiData.beaches;
  if (query === "countries") items = apiData.countries;

  if (query === "australia") {
    items = apiData.countries
      .flatMap(country => country.cities)
      .filter(city => city.name.toLowerCase().includes("australia"));
  }
  if (query === "japan") {
    items = apiData.countries
      .flatMap(country => country.cities)
      .filter(city => city.name.toLowerCase().includes("japan"));
  }
  if (query === "brazil") {
    items = apiData.countries
      .flatMap(country => country.cities)
      .filter(city => city.name.toLowerCase().includes("brazil"));
  }
  /*if (query === "japan") {
    items = apiData.countries.filter(c => c.name.toLowerCase() === "japan");
  }*/
 

  items.forEach(item => {
    output.innerHTML += `
      <div style="border:3px solid #ccc; padding:10px; border-radius:15px; margin:10px;background-color:rgba(241, 249, 248, 0.89);">
       

        ${item.cities ? `
          <p><b>Cities:</b></p>
          <ul>
            ${item.cities.map(city => `
              <li>
                <b>${city.name}</b><br>
                <img src="${city.imageUrl}" width="100%" height="30%" style="margin:0;"><br>
                ${city.description}
              </li>
            `).join("")}
          </ul>
        ` : `
          ${item.imageUrl ? `<img src="${item.imageUrl}" width="100%" height="30%" style="margin:0;">` : ""}
        `}
        <h3 style="color:rgba(17, 154, 24, 0.91);">${item.name}</h3>
        <p>${item.description || ""}</p>
      </div>
       
    `;
  });
}