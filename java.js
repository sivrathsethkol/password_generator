const number = true;
const Upper = true;
const Lower = true;
const length = 12;
const letter = true;
const symbols = true;
const result = document.getElementById("result");

const but_sym = document.getElementById("noS");
const but_upper = document.getElementById("noU");
const but_lower = document.getElementById("noL");
const but_num = document.getElementById("noN");
const submit = document.getElementById("submit");

function genrator(length, number, letter, Upper, Lower) {
  const Lowers = "qwertyuioplkjhgfdsazxcvbnm";
  const Uppers = "QWERTYUIOPASDFGHJKLZXMNBCV";
  const numbers = "1234567890";
  let symbol = "!@#$%^&*()_+{}:";

  if (but_sym.checked) {
    symbol = "";
  }
  if (but_upper.checked) {
    Upper = "";
  }
  if (but_lower.checked) {
    Lower = "";
  }
  if (but_num.checked) {
    number = "";
  }

  let allowchar = "";
  let password = "";

  allowchar += Lower ? Lowers : "";
  allowchar += Upper ? Uppers : "";
  allowchar += symbols ? symbol : "";
  allowchar += number ? numbers : "";

  if (length <= 0) {
    console.log("make sure your password is <= 12");
    return;
  }
  if (allowchar.length === 0) {
    result.textContent = "at least one charactor is needed here";
    return `(At least one charactor is needed)`;
  }

  for (let i = 0; i < length; i++) {
    const random = Math.floor(Math.random() * allowchar.length);
    password += allowchar[random];
  }
  result.textContent = `your password is ${password}`;
  return password;
}
const password = genrator(length, number, letter, Upper, Lower);

submit.onclick = () => {
  genrator(length, number, letter, Upper, Lower);
};
