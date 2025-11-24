const API_URL = "https://jsonplaceholder.typicode.com/users";
const listaClientes = document.getElementById("listaClientes");
const form = document.getElementById("clienteForm");

// Função para listar clientes
function carregarClientes() {
  fetch(API_URL)
    .then(response => response.json())
    .then(clientes => {
      listaClientes.innerHTML = "";
      clientes.forEach(cliente => {
        const li = document.createElement("li");
        li.textContent = `${cliente.name} - ${cliente.email}`;

        // Botão de excluir
        const btnExcluir = document.createElement("button");
        btnExcluir.textContent = "Excluir";
        btnExcluir.onclick = () => excluirCliente(cliente.id);

        li.appendChild(btnExcluir);
        listaClientes.appendChild(li);
      });
    })
    .catch(error => console.error("Erro ao carregar clientes:", error));
}

// Função para cadastrar cliente
form.addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: nome, email: email })
  })
    .then(response => response.json())
    .then(cliente => {
      alert("Cliente cadastrado!");
      carregarClientes();
    })
    .catch(error => console.error("Erro ao cadastrar cliente:", error));
});

// Função para excluir cliente
function excluirCliente(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
    .then(() => {
      alert("Cliente excluído!");
      carregarClientes();
    })
    .catch(error => console.error("Erro ao excluir cliente:", error));
}

// Inicializa lista
carregarClientes();

