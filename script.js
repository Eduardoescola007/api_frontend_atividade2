const API = "http://localhost:3000";

// ===================== TROCAR TELAS =====================
function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(page).classList.add("active");
}

// ===================== FILMES =====================
async function carregarFilmes() {
  const res = await fetch(API + "/filmes");
  const filmes = await res.json();

  const container = document.getElementById("listaFilmes");
  container.innerHTML = "";

  filmes.forEach(f => {
    container.innerHTML += `
      <div class="card">
        <h3>${f.titulo}</h3>
        <p>${f.genero}</p>
        <p>${f.ano_lancamento}</p>
        <button onclick="deletarFilme(${f.id})">Remover</button>
      </div>
    `;
  });
}

async function addFilme() {
  const titulo = document.getElementById("titulo").value;
  const genero = document.getElementById("genero").value;
  const ano = document.getElementById("ano").value;

  await fetch(API + "/filmes", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      titulo,
      genero,
      ano_lancamento: ano
    })
  });

  carregarFilmes();
}

async function deletarFilme(id) {
  await fetch(API + "/filmes/" + id, {
    method: "DELETE"
  });

  carregarFilmes();
}

// ===================== USUÁRIOS =====================
async function carregarUsuarios() {
  const res = await fetch(API + "/usuarios");
  const usuarios = await res.json();

  const container = document.getElementById("listaUsuarios");
  container.innerHTML = "";

  usuarios.forEach(u => {
    container.innerHTML += `
      <div class="card">
        <h3>${u.nome}</h3>
        <p>${u.email}</p>
      </div>
    `;
  });
}

async function addUsuario() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  await fetch(API + "/usuarios", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ nome, email })
  });

  carregarUsuarios();
}

// ===================== FAVORITOS =====================
async function carregarFavoritos() {
  const res = await fetch(API + "/favoritos");
  const favoritos = await res.json();

  const container = document.getElementById("listaFavoritos");
  container.innerHTML = "";

  favoritos.forEach(f => {
    container.innerHTML += `
      <div class="card">
        <p>Usuário: ${f.id_usuario}</p>
        <p>Filme: ${f.id_filme}</p>
      </div>
    `;
  });
}

async function addFavorito() {
  const id_usuario = document.getElementById("idUsuarioFav").value;
  const id_filme = document.getElementById("idFilmeFav").value;

  await fetch(API + "/favoritos", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ id_usuario, id_filme })
  });

  carregarFavoritos();
}

// ===================== INICIAR =====================
carregarFilmes();
carregarUsuarios();
carregarFavoritos();