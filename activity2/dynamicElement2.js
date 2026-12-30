var nameList = [];
var dv_names = document.getElementById("div_names");
var in_name = document.getElementById("input_name");

function render() {
  dv_names.innerHTML = `
        ${nameList
          .map((x, index) => {
            return `${x} <button onclick="deleteName(${index})">delete</button><br>`;
          })
          .join("")} 
    `;
}

function addName() {
  nameList.push(in_name.value);
  in_name.value = "";
  render();
}

function deleteName(indexName) {
  if (indexName > -1) {
    nameList.splice(indexName, 1);
    render();
  }
}
