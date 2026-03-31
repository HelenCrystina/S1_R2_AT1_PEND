const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

//seleciona o formulario
const registerForm = document.querySelector(".form__box.register form");

registerForm.addEventListener("submit", function (event) {
  let inputs = registerForm.querySelectorAll("input");

  let username = inputs[0];
  let email = inputs[1];
  let password = inputs[2];
  let confirmPassword = inputs[3];
  let age = inputs[4];
  let cpf = inputs[5];

  // Verificar campos obrigatorios
  if (
    username.value.trim() === "" || email.value.trim() === "" || password.value.trim() === "" || confirmPassword.value.trim() === "" ||
    age.value.trim() === "" || cpf.value.trim() === ""
  ) {
    return alert("Preencha todos os campos!");
  }

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    return alert("Digite um e-mail válido!");
  }

  // Verificando a senha 
  let passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;
  if (!passwordRegex.test(password.value)) {
    return alert("A senha deve ter no mínimo 10 caracteres, com no mínimo 1 letra maiúscula, 1 número e 1 caractere especial!");
  }

  //Verificar se a senha é igual a confimação de senha 
  if (password.value !== confirmPassword.value) {
    return alert("As senhas tem que ser iguais");
  }

  // Verifica se a pessoa é menor de idade
  if (age.value < 18) {
    return alert("Você precisa ter 18 anos para acessar esse site!");
  }

  //Verifica se o cpf tem 11 caracteres
  const CPF = cpf.value
  if (CPF.length !== 11) {
    return alert("Verifique seu CPF e tente novamente");
  }

  alert("Cadastro realizado com sucesso!");
});

