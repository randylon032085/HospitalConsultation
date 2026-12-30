const wordlist = [];
var in_word = document.getElementById("in_word");
var in_specificWord = document.getElementById("in_specificWord");
var in_dvWordList = document.getElementById("dv_wordList");

function addWord() {
  if (in_word.value === "") {
    alert("no word entered");
    return;
  }

  wordlist.push(in_word.value);
  render();
  in_word.value = "";
}

function clearList() {
  wordlist.length = 0;
  in_dvWordList.innerHTML = "";
}

function deleteSpecificWord() {
  const index = wordlist.indexOf(in_specificWord.value);
  if (index !== -1) {
    wordlist.splice(index, 1);
    render();
    in_specificWord.value = "";
  }
}

function render() {
  in_dvWordList.innerHTML = wordlist.join(", ");
}
