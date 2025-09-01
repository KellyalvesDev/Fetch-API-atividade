const form = document.getElementById("cadastro-form");
const toggleThemeBtn = document.getElementById("toggle-theme");
const crudCrudUrl = "https://crudcrud.com/api/406ccf7ee2ed4658a4cb8b58fa809cc4/usuarios";
const listaUsuarios = document.getElementById("lista-usuarios");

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

// Renderizar usuários como cards
function renderUsuarios(usuarios) {
  listaUsuarios.innerHTML = "";
  usuarios.forEach((user) => {
    const li = document.createElement("li");
    li.classList.add("usuario-card");

    li.innerHTML = `
      <div class="usuario-info">
        <strong>${user.nome}</strong>
        <span>${user.email}</span>
      </div>
      <button class="btn-excluir" data-id="${user._id}">Excluir</button>
    `;

    listaUsuarios.appendChild(li);
  });

  // Ativar exclusão
  document.querySelectorAll(".btn-excluir").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.target.getAttribute("data-id");
      try {
        const response = await fetch(`${crudCrudUrl}/${id}`, { method: "DELETE" });
        if (response.ok) {
          e.target.closest("li").remove();
        } else {
          alert("Erro ao excluir usuário");
        }
      } catch (error) {
        console.error(error);
      }
    });
  });
}

// Salvar no CrudCrud
form.addEventListener("submit", async (e) => {
  e.preventDefault();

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

    await carregarUsuarios();
    alert("Cadastro salvo com sucesso!");

    form.reset();
    document.getElementById("logradouro").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("uf").value = "";

  } catch (error) {
    console.error(error);
    alert("Erro ao salvar no CrudCrud!");
  }
});

// Buscar usuários e renderizar
async function carregarUsuarios() {
  try {
    const response = await fetch(crudCrudUrl);
    if (!response.ok) throw new Error("Erro ao buscar dados");
    const usuarios = await response.json();
    renderUsuarios(usuarios);
  } catch (error) {
    console.error(error);
  }
}

window.addEventListener("load", carregarUsuarios);
