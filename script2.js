// =======================
// DADOS
// =======================
let animais = JSON.parse(localStorage.getItem("animais")) || [];
let editandoId = null;

// =======================
// ELEMENTOS
// =======================
const nome = document.getElementById("nome");
const animalTipo = document.getElementById("animalTipo");
const racaEspecie = document.getElementById("racaEspecie");
const idade = document.getElementById("idade");
const sexo = document.getElementById("sexo");
const descricao = document.getElementById("descricao");
const vacinado = document.getElementById("vacinado");
const castrado = document.getElementById("castrado");

const salvarBtn = document.getElementById("salvarBtn");
const buscarBtn = document.getElementById("buscarBtn");
const listarBtn = document.getElementById("listarBtn");

const resultado = document.getElementById("resultado");
const buscaId = document.getElementById("buscaId");

// =======================
// SALVAR / EDITAR
// =======================
salvarBtn.onclick = () => {

  if (!nome.value || !animalTipo.value) {
    alert("Preencha nome e tipo do animal!");
    return;
  }

  if (editandoId) {
    // EDITAR
    const index = animais.findIndex(a => a.id === editandoId);

    animais[index] = {
      id: editandoId,
      nome: nome.value,
      animalTipo: animalTipo.value,
      racaEspecie: racaEspecie.value,
      idade: idade.value,
      sexo: sexo.value,
      descricao: descricao.value,
      vacinado: vacinado.value,
      castrado: castrado.value
    };

    editandoId = null;
    alert("Animal atualizado!");
  } else {
    // NOVO
    const novo = {
      id: Date.now(),
      nome: nome.value,
      animalTipo: animalTipo.value,
      racaEspecie: racaEspecie.value,
      idade: idade.value,
      sexo: sexo.value,
      descricao: descricao.value,
      vacinado: vacinado.value,
      castrado: castrado.value
    };

    animais.push(novo);
    alert("Animal cadastrado!");
  }

  localStorage.setItem("animais", JSON.stringify(animais));
  limparCampos();
  listarAnimais();
};

// =======================
// LISTAR
// =======================
listarBtn.onclick = listarAnimais;

function listarAnimais() {

  if (animais.length === 0) {
    resultado.innerHTML = "Nenhum animal cadastrado.";
    return;
  }

  resultado.innerHTML = animais.map(a => `
    <div class="item" data-id="${a.id}" style="margin-bottom:10px; padding:10px; border-bottom:1px solid #fff;">
      <b>${a.nome}</b> (${a.animalTipo})<br>
      ${a.racaEspecie || "Sem raça"} - ${a.idade || "?"} anos
      <br><br>
      <button class="btnEditar">Editar</button>
      <button class="btnExcluir">Excluir</button>
    </div>
  `).join("");

  adicionarEventos();
}

// =======================
// EVENTOS (EDITAR / EXCLUIR)
// =======================
function adicionarEventos() {

  // EXCLUIR
  document.querySelectorAll(".btnExcluir").forEach(btn => {
    btn.addEventListener("click", () => {

      const id = Number(btn.closest(".item").dataset.id);

      if (!confirm("Deseja excluir?")) return;

      animais = animais.filter(a => a.id !== id);
      localStorage.setItem("animais", JSON.stringify(animais));

      listarAnimais();
    });
  });

  // EDITAR
  document.querySelectorAll(".btnEditar").forEach(btn => {
    btn.addEventListener("click", () => {

      const id = Number(btn.closest(".item").dataset.id);
      const animal = animais.find(a => a.id === id);

      editandoId = id;

      nome.value = animal.nome;
      animalTipo.value = animal.animalTipo;
      racaEspecie.value = animal.racaEspecie;
      idade.value = animal.idade;
      sexo.value = animal.sexo;
      descricao.value = animal.descricao;
      vacinado.value = animal.vacinado;
      castrado.value = animal.castrado;

      alert("Modo edição ativado!");
    });
  });
}

// =======================
// BUSCAR
// =======================
buscarBtn.onclick = () => {

  const id = buscaId.value;
  const animal = animais.find(a => a.id == id);

  if (!animal) {
    resultado.innerHTML = "Animal não encontrado.";
    return;
  }

  resultado.innerHTML = `
    <p><b>${animal.nome}</b> (${animal.animalTipo})</p>
    <p>${animal.racaEspecie}</p>
    <p>${animal.idade} anos</p>
  `;
};

// =======================
// LIMPAR
// =======================
function limparCampos() {
  document.querySelectorAll("input, textarea").forEach(e => e.value = "");
  document.querySelectorAll("select").forEach(e => e.selectedIndex = 0);
}