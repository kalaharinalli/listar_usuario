const todosOsUsuarios = [
  {
    nome: "Vanessa Kalahari",
    status: "Ativo",
    cargo: "Analista",
    matricula: "5554218144",
    imgSrc: "img/bitmap-3.png",
    classeStatus: "membership-no",
  },
  {
    nome: "Savio Bione",
    status: "Inativo",
    cargo: "Bombeiro",
    matricula: "5554218144",
    imgSrc: "img/bitmap-2.png",
    classeStatus: "membership-no-2",
  },
  {
    nome: "Diego Matheus Campo",
    status: "Inativo",
    cargo: "Bombeiro",
    matricula: "5554218144",
    imgSrc: "img/bitmap-6.png",
    classeStatus: "membership-no-2",
  },
  {
    nome: "Renato Cavalcanti",
    status: "Ativo",
    cargo: "Analista",
    matricula: "5554218144",
    imgSrc: "img/bitmap.png",
    classeStatus: "membership-no",
  },
  {
    nome: "Maria Vanessa",
    status: "Ativo",
    cargo: "Admin",
    matricula: "5554218144",
    imgSrc: "img/bitmap-5.png",
    classeStatus: "membership-no",
  },
  {
    nome: "Claudio Almeida",
    status: "Ausente",
    cargo: "Analista",
    matricula: "5554218144",
    imgSrc: "img/bitmap-8.png",
    classeStatus: "membership-no-3",
  },
];

const listaContainer = document.getElementById("lista-de-usuarios");

function criarHtmlUsuario(usuario, index) {
  const classePrincipal = `nicholes${index > 0 ? "-" + (index + 1) : ""}`;

  return `
        <div class="${classePrincipal}">
            <div class="ract"></div>
            <img class="bitmap" src="${usuario.imgSrc}" alt="Foto de ${usuario.nome}" />
            <div class="text">
                <div class="nicholas-patrick">${usuario.nome}</div>
                <div class="${usuario.classeStatus}">${usuario.status}</div>
                <div class="edit">${usuario.cargo}</div>
                <div class="edit-2">${usuario.matricula}</div>
                <div class="group-2">
                    <div class="ellipse"></div>
                    <div class="ellipse-2"></div>
                    <div class="ellipse-2"></div>
                </div>
            </div>
        </div>
    `;
}

function renderizarUsuarios(usuarios) {
  if (!listaContainer) return;

  const htmlUsuarios = usuarios.map(criarHtmlUsuario).join("");

  const cabecalhoEstatico = `
        <div class="rectangle"></div>
        <div class="div"></div>
        <div class="text-wrapper-2">Nome</div>
        <div class="text-wrapper-3">Status</div>
        <div class="text-wrapper-4">Cargo</div>
        <div class="text-wrapper-5">Matrícula</div>
        <img class="proicons-arrow-down" src="img/proicons-arrow-down.svg" />
        <div class="group">
            <img class="vector" src="img/vector.svg" />
            <img class="img" src="img/image.svg" />
        </div>
    `;

  listaContainer.innerHTML = cabecalhoEstatico + htmlUsuarios;
}

const inputPesquisa = document.getElementById("input-pesquisa");

function pesquisarUsuarios() {
  if (!inputPesquisa) return;

  const termo = inputPesquisa.value.toLowerCase();

  if (termo.trim() === "") {
    renderizarUsuarios(todosOsUsuarios);
    return;
  }

  const usuariosFiltrados = todosOsUsuarios.filter(
    (usuario) =>
      usuario.nome.toLowerCase().includes(termo) ||
      usuario.cargo.toLowerCase().includes(termo) ||
      usuario.matricula.includes(termo)
  );

  renderizarUsuarios(usuariosFiltrados);
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarUsuarios(todosOsUsuarios);

  if (inputPesquisa) {
    inputPesquisa.addEventListener("keyup", pesquisarUsuarios);
  }
});
