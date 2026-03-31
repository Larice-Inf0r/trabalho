const form = document.querySelector("form");
const emailInput = document.querySelector('input[type="email"]');
const senhaInput = document.querySelector('input[type="password"]');

const msg = document.createElement("p");
msg.style.marginTop = "10px";
msg.style.fontWeight = "bold";
form.appendChild(msg);

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const senha = senhaInput.value.trim();

  if (email === "" || senha === "") {
    msg.textContent = "Preencha todos os campos!";
    msg.style.color = "red";
    return;
  }

  const emailCorreto = "Larice@gmail.com";
  const senhaCorreta = "123456";

  if (email === emailCorreto && senha === senhaCorreta) {
    msg.textContent = "Login realizado com sucesso!";
    msg.style.color = "green";


    localStorage.setItem("logado", "true");

    setTimeout(() => {
      window.location.href = "index2.html";
    }, 1000);

  } else {
    msg.textContent = "Email ou senha incorretos!";
    msg.style.color = "red";
  }
});