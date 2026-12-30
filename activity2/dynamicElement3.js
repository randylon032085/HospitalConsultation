var div_listOfPets = document.getElementById("div_listOfPets");
var input_pets = document.getElementById("input_pets");
var listOfAllPets = [];

function render() {
  div_listOfPets.innerHTML = `${listOfAllPets
    .map((nameOfPets, indexNameOfPets) => {
      return `${nameOfPets} <button onclick="removePets(${indexNameOfPets})">delete</button><br>`;
    })
    .join("")}`;
}

function addPetsName() {
  listOfAllPets.push(input_pets.value);
  input_pets.value = "";
  render();
}

function removePets(removePets) {
  if (removePets > -1) {
    listOfAllPets.splice(removePets, 1);
    render();
  }
}
