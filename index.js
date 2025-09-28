function print() {
  let num = document.getElementById("number").value;
  let str = " ";
  for (let i = 1; i < 11; i++) {
    str += num + " x " + i + " = " + (num * i) + "\n";
  }
  document.querySelector("p").innerText = str;
}
