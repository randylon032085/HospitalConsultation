var in_item = document.getElementById("in_item");
var in_dvList = document.getElementById("div_itemList");
var itemList = [];

function render() {
  in_dvList.innerHTML = `
    ${itemList
      .map((x, index) => {
        return `${x} at index ${index}  <input type="checkbox"/> <button onclick="deleteItem(${index})">Delete</button><br>`;
      })
      .join("")}
    `;
}
function addItem() {
  itemList.push(in_item.value);
  render();
}

function deleteItem(itemListIndex) {
  if (itemListIndex > -1) {
    itemList.splice(itemListIndex, 1);
    render();
  }
}

// String name = "John Doe";
// int age = 45;
// "My name is"+name+"and I am "+age+" years old."
// `My name ${name} is and I am ${age}  years old.`
