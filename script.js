const form = document.getElementById("cadastro-form");
const toggleThemeBtn = document.getElementById("toggle-theme");
const crudCrudUrl = "https://crudcrud.com/api/406ccf7ee2ed4658a4cb8b58fa809cc4/usuarios";

// Alternar tema (começa claro por padrão)
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleThemeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Buscar endereço pelo CEP
document.getElementById("cep").addEventListener("blur", async () => {
  const cep = document.getElementById("cep").value.trim();
  if (cep.length === 8) {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (!data.erro) {
        document.getElementById("logradouro").value = data.logradouro;
        document.getElementById("bairro").value = data.bairro;
        document.getElementById("cidade").value = data.localidade;
        document.getElementById("uf").value = data.uf;
      } else {
        alert("CEP não encontrado!");
      }
    } catch (error) {
      alert("Erro ao buscar CEP!");
    }
  }
});

// Salvar no CrudCrud
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Pegar dados do formulário
  const formData = new FormData(form);
  const userData = {};
  formData.forEach((value, key) => {
    userData[key] = value;
  });

  try {
    const response = await fetch(crudCrudUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });

    if (!response.ok) throw new Error("Erro ao salvar no CrudCrud");

    const data = await response.json();
    console.log("Usuário salvo:", data);

    alert("Cadastro salvo com sucesso no CrudCrud!");

    // Limpar formulário
    form.reset();

    // Limpar campos de endereço que são readonly
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("uf").value = "";

  } catch (error) {
    console.error(error);
    alert("Erro ao salvar no CrudCrud!");
  }
});

// Restaurar dados salvos no CrudCrud
window.addEventListener("load", async () => {
  try {
    const response = await fetch(crudCrudUrl);
    if (!response.ok) throw new Error("Erro ao buscar dados no CrudCrud");

    const usuarios = await response.json();
    console.log("Usuários já cadastrados:", usuarios);
    // Aqui você pode exibir os usuários em uma tabela ou lista, se quiser
  } catch (error) {
    console.error(error);
  }
});

