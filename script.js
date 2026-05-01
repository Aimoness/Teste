// =============================
// CONFIG
// =============================
let editandoIndex = null;

// =============================
// UTILIDADES
// =============================
function obterValor(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function definirTexto(id, texto) {
  const el = document.getElementById(id);
  if (el) el.innerText = texto;
}

// =============================
// CPF
// =============================
function limparCPF(cpf = "") {
  return String(cpf).replace(/\D/g, "");
}

function mascaraCPF(input) {
  if (!input) return;

  let valor = limparCPF(input.value);

  if (valor.length > 11) valor = valor.slice(0, 11);

  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
  valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

  input.value = valor;
}

function cpfValido(cpf) {
  cpf = limparCPF(cpf);
  return cpf.length === 11;
}

// =============================
// LOGIN
// =============================
function login() {
  const cpfDigitado = limparCPF(obterValor("cpf"));
  const senhaDigitada = obterValor("senha");

  if (!cpfDigitado || !senhaDigitada) {
    alert("Preencha CPF e senha");
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuario = usuarios.find(
    u => u.cpf === cpfDigitado && u.senha === senhaDigitada
  );

  if (!usuario) {
    alert("CPF ou senha inválidos");
    return;
  }

  localStorage.setItem("usuarioCPF", usuario.cpf);
  localStorage.setItem("logado", "true");
  localStorage.setItem("usuarioNome", usuario.nome);
  localStorage.setItem("tipoEscolhido", usuario.tipo);

  if (usuario.tipo === "profissional") {
    window.location.href = "dashboard_profissional.html";
  } else {
    window.location.href = "dashboard_paciente.html";
  }
}

// =============================
// CADASTRO / PRIMEIRO ACESSO
// =============================
function mostrarCadastro() {
  const areaLogin = document.getElementById("areaLogin");
  const areaCadastro = document.getElementById("areaCadastro");
  const container = document.querySelector(".login-container");

  if (areaLogin) areaLogin.style.display = "none";
  if (areaCadastro) areaCadastro.style.display = "block";
  if (container) container.classList.add("cadastro-ativo");

  configurarCadastroPorPerfil();
}

function voltarLogin() {
  const areaLogin = document.getElementById("areaLogin");
  const areaCadastro = document.getElementById("areaCadastro");
  const container = document.querySelector(".login-container");

  if (areaCadastro) areaCadastro.style.display = "none";
  if (areaLogin) areaLogin.style.display = "block";
  if (container) container.classList.remove("cadastro-ativo");
}

function primeiroAcesso() {
  mostrarCadastro();
}

function esqueciSenha() {
  alert("Funcionalidade em desenvolvimento.");
}

function cadastrar() {
  const tipo = localStorage.getItem("tipoEscolhido") || "paciente";

  const usuario = {
    nome: obterValor("nomeCadastro"),
    cpf: limparCPF(obterValor("cpfCadastro")),
    telefone: obterValor("telefoneCadastro"),
    senha: obterValor("senhaCadastro"),
    tipo: tipo
  };

  if (!usuario.nome || !usuario.cpf || !usuario.senha) {
    alert("Preencha nome, CPF e senha");
    return;
  }

  if (!cpfValido(usuario.cpf)) {
    alert("CPF inválido");
    return;
  }

  if (tipo === "profissional") {
    usuario.cargo = obterValor("cargoProfissionalCadastro");
    usuario.registroProfissional = obterValor("registroProfissionalCadastro");
    usuario.unidade = obterValor("unidadeCadastro");

    if (!usuario.cargo || !usuario.registroProfissional) {
      alert("Preencha cargo/função e registro profissional");
      return;
    }
  }

  if (tipo === "paciente") {
    usuario.sexo = obterValor("sexoCadastro");
    usuario.estadoCivil = obterValor("estadoCivilCadastro");
    usuario.data = obterValor("dataCadastro");
    usuario.nacionalidade = obterValor("nacionalidadeCadastro");
    usuario.estadoNasc = obterValor("estadoNascCadastro");
    usuario.cidadeNasc = obterValor("cidadeNascCadastro");
    usuario.cep = obterValor("cepCadastro");
    usuario.estado = obterValor("estadoCadastro");
    usuario.cidade = obterValor("cidadeCadastro");
    usuario.bairro = obterValor("bairroCadastro");
    usuario.rua = obterValor("ruaCadastro");
    usuario.numero = obterValor("numeroCadastro");
    usuario.complemento = obterValor("complementoCadastro");
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (usuarios.find(u => u.cpf === usuario.cpf)) {
    alert("CPF já cadastrado");
    return;
  }

  usuarios.push(usuario);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Cadastro realizado com sucesso!");
  voltarLogin();
}

// =============================
// PROTEÇÃO DE ACESSO
// =============================
function verificarLogin() {
  if (localStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
    return;
  }
}

// =============================
// LOGOUT
// =============================
function logout() {
  localStorage.removeItem("logado");
  localStorage.removeItem("usuarioNome");
  localStorage.removeItem("usuarioCPF");
  window.location.href = "home.html";
}

// =============================
// NAVEGAÇÃO DO DASHBOARD PACIENTE
// =============================
function mostrarSecao(secao) {
  const inicio = document.getElementById("inicio");
  const registrar = document.getElementById("registrar");
  const historico = document.getElementById("historicoSec");
  const evolucao = document.getElementById("evolucaoSec");

  if (inicio) inicio.style.display = secao === "inicio" ? "grid" : "none";
  if (registrar) registrar.style.display = secao === "registrar" ? "block" : "none";
  if (historico) historico.style.display = secao === "historico" ? "block" : "none";
  if (evolucao) evolucao.style.display = secao === "evolucao" ? "block" : "none";
}

function irInicio() {
  atualizarCards();
  mostrarSecao("inicio");
}

function irRegistrar() {
  mostrarSecao("registrar");
}

function irHistorico() {
  mostrarHistorico();
  mostrarSecao("historico");
}

function irEvolucao() {
  desenharGrafico();
  mostrarSecao("evolucao");
}

// =============================
// DASHBOARD PACIENTE
// =============================
function carregarDashboard() {
  const nome = localStorage.getItem("usuarioNome");
  const tipo = localStorage.getItem("tipoEscolhido");

  if (nome) {
    definirTexto("tituloDashboard", "Bem-vindo, " + nome);
    definirTexto("nomeUsuario", nome);
  }

  if (tipo) {
    definirTexto("badgeTipo", tipo === "profissional" ? "PROFISSIONAL" : "PACIENTE");
  }

  atualizarCards();
  mostrarHistorico();
  desenharGrafico();
  irInicio();
}

// =============================
// CARDS DO PACIENTE
// =============================
function atualizarCards() {
  const cpf = localStorage.getItem("usuarioCPF");

  if (!cpf) return;

  const historico = JSON.parse(localStorage.getItem("historico_" + cpf)) || [];
  const ultimo = historico.length ? historico[historico.length - 1] : null;

  if (!ultimo) {
    definirTexto("cardPressao", "—");
    definirTexto("cardGlicemia", "—");
    definirTexto("cardData", "—");
    return;
  }

  definirTexto("cardPressao", ultimo.pressao || "—");
  definirTexto("cardGlicemia", ultimo.glicemia ? ultimo.glicemia + " mg/dL" : "—");
  definirTexto("cardData", ultimo.data || "—");
}

// =============================
// SALVAR REGISTRO DE SAÚDE
// =============================
function salvarRegistro() {
  const sistolica = obterValor("pressao_sistolica");
  const diastolica = obterValor("pressao_diastolica");
  const glicemia = obterValor("glicemia");
  const medicamentos = obterValor("medicamentos");
  const sintomas = obterValor("sintomas");

  if (!sistolica || !diastolica || !glicemia) {
    alert("Preencha pressão sistólica, pressão diastólica e glicemia");
    return;
  }

  const cpf = localStorage.getItem("usuarioCPF");

  if (!cpf) {
    alert("Usuário não identificado. Faça login novamente.");
    window.location.href = "index.html";
    return;
  }

  const registro = {
    data: new Date().toLocaleString("pt-BR"),
    pressao: `${sistolica}/${diastolica}`,
    sistolica: Number(sistolica),
    diastolica: Number(diastolica),
    glicemia: Number(glicemia),
    medicamentos: medicamentos,
    sintomas: sintomas
  };

  let historico = JSON.parse(localStorage.getItem("historico_" + cpf)) || [];

  if (editandoIndex !== null) {
    historico[editandoIndex] = registro;
    editandoIndex = null;
  } else {
    historico.push(registro);
  }

  localStorage.setItem("historico_" + cpf, JSON.stringify(historico));

  limparCampos();
  atualizarCards();
  mostrarHistorico();
  desenharGrafico();

  alert("Informações salvas com sucesso!");
  irInicio();
}

// =============================
// HISTÓRICO DO PACIENTE
// =============================
function mostrarHistorico() {
  const historicoDiv = document.getElementById("historico");
  if (!historicoDiv) return;

  const cpf = localStorage.getItem("usuarioCPF");
  const historico = JSON.parse(localStorage.getItem("historico_" + cpf)) || [];

  historicoDiv.innerHTML = "";

  if (historico.length === 0) {
    historicoDiv.innerHTML = `<p class="text-muted mb-0">Nenhum registro encontrado.</p>`;
    return;
  }

  historico.slice().reverse().forEach(item => {
    const div = document.createElement("div");
    div.className = "card p-3 mb-2";

    div.innerHTML = `
      <strong>${item.data || "-"}</strong><br>
      Pressão: ${item.pressao || "-"}<br>
      Glicemia: ${item.glicemia || "-"} mg/dL<br>
      Medicamentos: ${item.medicamentos || "—"}<br>
      Sintomas: ${item.sintomas || "—"}
    `;

    historicoDiv.appendChild(div);
  });
}

// =============================
// LIMPAR CAMPOS
// =============================
function limparCampos() {
  [
    "pressao_sistolica",
    "pressao_diastolica",
    "glicemia",
    "medicamentos",
    "sintomas"
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}

// =============================
// GRÁFICO SIMPLES
// =============================
function desenharGrafico() {
  const canvas = document.getElementById("grafico");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const cpf = localStorage.getItem("usuarioCPF");
  const historico = JSON.parse(localStorage.getItem("historico_" + cpf)) || [];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (historico.length === 0) {
    ctx.fillStyle = "#667085";
    ctx.font = "16px Arial";
    ctx.fillText("Nenhum dado disponível para gerar o gráfico.", 20, 40);
    return;
  }

  const largura = canvas.width;
  const altura = canvas.height;
  const margem = 35;
  const areaAltura = altura - margem * 2;
  const espacamento = largura / (historico.length + 1);

  function calcularY(valor) {
    const maximo = 220;
    return altura - margem - (valor / maximo) * areaAltura;
  }

  ctx.strokeStyle = "#d0d5dd";
  ctx.lineWidth = 1;

  ctx.beginPath();
  ctx.moveTo(margem, margem);
  ctx.lineTo(margem, altura - margem);
  ctx.lineTo(largura - margem, altura - margem);
  ctx.stroke();

  historico.forEach((item, i) => {
    const x = espacamento * (i + 1);
    const sistolica = Number(item.sistolica || String(item.pressao).split("/")[0]);
    const glicemia = Number(item.glicemia);

    if (sistolica) {
      ctx.fillStyle = "green";
      ctx.beginPath();
      ctx.arc(x, calcularY(sistolica), 5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (glicemia) {
      ctx.fillStyle = "blue";
      ctx.beginPath();
      ctx.arc(x, calcularY(glicemia), 5, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

// =============================
// PAINEL DO PROFISSIONAL
// =============================
function carregarPainelProfissional() {
  const alertasDiv = document.getElementById("alertas");
  const registrosDiv = document.getElementById("registros");

  if (!alertasDiv && !registrosDiv) return;

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const pacientes = usuarios.filter(u => u.tipo === "paciente");

  let alertas = [];
  let registros = [];

  pacientes.forEach(paciente => {
    const historico = JSON.parse(localStorage.getItem("historico_" + paciente.cpf)) || [];

    historico.forEach((registro, index) => {
      registros.push({
        paciente: paciente.nome,
        cpf: paciente.cpf,
        ordem: index,
        ...registro
      });
    });

    const ultimo = historico.length ? historico[historico.length - 1] : null;

    if (ultimo) {
      const sistolica = Number(ultimo.sistolica || String(ultimo.pressao).split("/")[0]);
      const diastolica = Number(ultimo.diastolica || String(ultimo.pressao).split("/")[1]);
      const glicemia = Number(ultimo.glicemia);

      if (sistolica >= 140 || diastolica >= 90 || glicemia >= 126) {
        alertas.push({
          nome: paciente.nome,
          pressao: ultimo.pressao,
          glicemia: glicemia,
          data: ultimo.data
        });
      }
    }
  });

  if (alertasDiv) {
    if (alertas.length === 0) {
      alertasDiv.innerHTML = `<p class="text-muted mb-0">Nenhum alerta crítico no momento.</p>`;
    } else {
      alertasDiv.innerHTML = alertas.map(a => `
        <div class="alerta">
          <strong>${a.nome}</strong><br>
          Pressão: ${a.pressao || "-"}<br>
          Glicemia: ${a.glicemia || "-"} mg/dL<br>
          Data: ${a.data || "-"}
        </div>
      `).join("");
    }
  }

  if (registrosDiv) {
    if (registros.length === 0) {
      registrosDiv.innerHTML = `<p class="text-muted mb-0">Nenhum registro recente encontrado.</p>`;
    } else {
      registros.reverse();

      registrosDiv.innerHTML = registros.slice(0, 10).map(r => `
        <div class="registro">
          <strong>${r.paciente}</strong><br>
          Pressão: ${r.pressao || "-"}<br>
          Glicemia: ${r.glicemia || "-"} mg/dL<br>
          Sintomas: ${r.sintomas || "—"}<br>
          Data: ${r.data || "-"}
        </div>
      `).join("");
    }
  }
}

// Carrega automaticamente o painel profissional quando existir na página
document.addEventListener("DOMContentLoaded", function() {
  if (document.getElementById("alertas") || document.getElementById("registros")) {
    carregarPainelProfissional();
  }
});

// =============================
// MENSAGEM BONITA
// =============================
function mostrarMensagem(texto, tipo = "sucesso") {
  const div = document.getElementById("mensagem");
  if (!div) return;

  const cores = {
    sucesso: "#2ecc71",
    erro: "#e74c3c",
    aviso: "#f39c12"
  };

  const msg = document.createElement("div");

  msg.style.background = cores[tipo] || cores.sucesso;
  msg.style.color = "#fff";
  msg.style.padding = "12px 18px";
  msg.style.marginBottom = "10px";
  msg.style.borderRadius = "8px";
  msg.style.boxShadow = "0 4px 10px rgba(0,0,0,.15)";
  msg.style.fontSize = "14px";

  msg.innerText = texto;

  div.appendChild(msg);

  setTimeout(() => {
    msg.remove();
  }, 3000);
}

function configurarCadastroPorPerfil() {
  const tipo = localStorage.getItem("tipoEscolhido") || "paciente";

  const titulo = document.getElementById("tituloCadastro");

  if (titulo) {
    titulo.innerText = tipo === "profissional"
      ? "Dados do Profissional"
      : "Dados do Paciente";
  }

  document.querySelectorAll(".campo-paciente").forEach(campo => {
    campo.style.display = tipo === "profissional" ? "none" : "block";
  });

  document.querySelectorAll(".campo-profissional").forEach(campo => {
    campo.style.display = tipo === "profissional" ? "block" : "none";
  });
}