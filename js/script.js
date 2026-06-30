/* =====================================================
   PORTFÓLIO PESSOAL — JAVASCRIPT PRINCIPAL
   Disciplina: Aplicação WEB e Móveis
   Tecnologia: JavaScript

   FUNCIONALIDADES IMPLEMENTADAS:
   1. Alternância de tema claro / escuro (com localStorage)
   2. Menu hambúrguer para dispositivos móveis
   3. Destaque automático do link ativo durante o scroll
   4. Sombra no header ao rolar a página
   5. Animações de entrada com IntersectionObserver
   6. Validação completa do formulário de contato
   7. Simulação de envio com modal de confirmação
===================================================== */


/* =====================================================
   1. ALTERNÂNCIA DE TEMA CLARO / ESCURO
===================================================== */

/** Elemento <html> onde o atributo data-theme é definido */
const htmlEl = document.documentElement;

/** Botão de alternância de tema */
const themeBtn = document.getElementById('themeToggle');

/**
 * Aplica o tema informado ao documento e salva a escolha no
 * localStorage para persistência entre sessões/visitas.
 *
 * @param {string} theme - 'light' para tema claro, 'dark' para escuro
 */
function aplicarTema(tema) {
  htmlEl.setAttribute('data-theme', tema);
  localStorage.setItem('portfolio-tema', tema);
}

/**
 * Ao clicar no botão, verifica o tema atual e alterna para o oposto.
 */
themeBtn.addEventListener('click', function () {
  const temaAtual = htmlEl.getAttribute('data-theme');
  aplicarTema(temaAtual === 'dark' ? 'light' : 'dark');
});

/**
 * Inicialização do tema:
 * Verifica se o usuário já fez uma escolha salva no localStorage.
 * Se não houver, respeita a preferência do sistema operacional
 * por meio da media query 'prefers-color-scheme'.
 */
(function inicializarTema() {
  const temaSalvo = localStorage.getItem('portfolio-tema');

  if (temaSalvo) {
    // Aplica a preferência que o usuário já havia escolhido antes
    aplicarTema(temaSalvo);
  } else {
    // Detecta preferência do SO (Windows/Mac/Android/iOS)
    const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    aplicarTema(prefereEscuro ? 'dark' : 'light');
  }
})();


/* =====================================================
   2. MENU HAMBÚRGUER (DISPOSITIVOS MÓVEIS)
===================================================== */

/** Botão de abrir/fechar o menu */
const menuToggleBtn = document.getElementById('menuToggle');

/** Lista de links de navegação */
const navLinksList = document.getElementById('navLinks');

/**
 * Alterna a visibilidade do menu mobile.
 * Adiciona/remove a classe 'open' no menu e no botão (para
 * a animação de "X"), e atualiza o atributo ARIA para acessibilidade.
 */
function alternarMenu() {
  // toggle retorna true se a classe foi adicionada, false se foi removida
  var estaAberto = navLinksList.classList.toggle('open');

  // Sincroniza a animação do hambúrguer com o estado do menu
  menuToggleBtn.classList.toggle('open', estaAberto);

  // Informa leitores de tela e tecnologias assistivas sobre o estado
  menuToggleBtn.setAttribute('aria-expanded', String(estaAberto));
}

menuToggleBtn.addEventListener('click', alternarMenu);

/**
 * Fecha o menu automaticamente ao clicar em qualquer link.
 * Isso é importante para a navegação por âncoras: sem isso,
 * o menu ficaria aberto mesmo após navegar para uma seção.
 */
navLinksList.querySelectorAll('.nav__link').forEach(function (link) {
  link.addEventListener('click', function () {
    if (navLinksList.classList.contains('open')) {
      alternarMenu();
    }
  });
});


/* =====================================================
   3. DESTAQUE DO LINK ATIVO AO ROLAR
===================================================== */

/** Todas as seções que possuem um ID de âncora */
var secoes = document.querySelectorAll('section[id]');

/** Todos os links de navegação */
var linksNav = document.querySelectorAll('.nav__link');

/**
 * Verifica qual seção está atualmente visível na janela
 * e adiciona a classe 'active' ao link de navegação correspondente.
 * É chamada a cada evento de scroll.
 */
function atualizarLinkAtivo() {
  // Posição atual do scroll + pequeno offset para antecipar a mudança
  var posicaoScroll = window.scrollY + 100;

  secoes.forEach(function (secao) {
    var topoSecao   = secao.offsetTop;
    var alturaSecao = secao.offsetHeight;
    var idSecao     = secao.getAttribute('id');

    // Verifica se a posição do scroll está dentro da faixa desta seção
    if (posicaoScroll >= topoSecao && posicaoScroll < topoSecao + alturaSecao) {
      // Remove 'active' de todos os links
      linksNav.forEach(function (link) {
        link.classList.remove('active');
      });

      // Adiciona 'active' ao link que aponta para a seção atual
      var linkAtivo = document.querySelector('.nav__link[href="#' + idSecao + '"]');
      if (linkAtivo) {
        linkAtivo.classList.add('active');
      }
    }
  });
}

// 'passive: true' melhora a performance do scroll em dispositivos móveis
window.addEventListener('scroll', atualizarLinkAtivo, { passive: true });


/* =====================================================
   4. SOMBRA NO HEADER AO ROLAR A PÁGINA
===================================================== */

/** Elemento header */
var header = document.getElementById('header');

/**
 * Adiciona ou remove a classe 'scrolled' no header conforme o scroll.
 * A classe 'scrolled' ativa uma sombra via CSS para indicar profundidade.
 */
function controlarSombraHeader() {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', controlarSombraHeader, { passive: true });


/* =====================================================
   5. ANIMAÇÕES DE ENTRADA (INTERSECTION OBSERVER)
===================================================== */

/**
 * IntersectionObserver monitora quando elementos entram no campo
 * de visão do usuário (viewport). Quando isso ocorre, adiciona
 * a classe 'visible' ao elemento, que dispara a animação CSS
 * definida no style.css (classe .fade-in).
 */
var observadorEntrada = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        // Elemento entrou na tela: dispara a animação
        entrada.target.classList.add('visible');

        // Para de observar o elemento após a primeira animação
        // (a animação deve ocorrer apenas uma vez, não toda vez que rolar)
        observadorEntrada.unobserve(entrada.target);
      }
    });
  },
  {
    threshold: 0.1,             // Dispara quando 10% do elemento está visível
    rootMargin: '0px 0px -40px 0px'  // Offset inferior: aguarda um pouco mais antes de disparar
  }
);

/**
 * Seleciona todos os elementos que devem ter animação de entrada,
 * adiciona a classe inicial 'fade-in' e os registra no observer.
 * Adiciona atraso em cascata (delay) para elementos consecutivos.
 */
document.querySelectorAll(
  '.timeline__item, .project-card, .skill-card, .hero__text, .hero__photo'
).forEach(function (elemento, indice) {
  elemento.classList.add('fade-in');
  // Delay escalonado: cada elemento aparece 80ms após o anterior
  elemento.style.transitionDelay = (indice * 0.08) + 's';
  observadorEntrada.observe(elemento);
});


/* =====================================================
   6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
===================================================== */

/** Referências aos elementos do formulário */
var formulario     = document.getElementById('contactForm');
var campoNome      = document.getElementById('name');
var campoEmail     = document.getElementById('email');
var campoMensagem  = document.getElementById('message');
var erroNome       = document.getElementById('nameError');
var erroEmail      = document.getElementById('emailError');
var erroMensagem   = document.getElementById('messageError');

/**
 * Exibe ou limpa a mensagem de erro de um campo.
 * Também adiciona/remove a classe 'error' no input para
 * destacar visualmente o campo com problema.
 *
 * @param {HTMLElement} campo     - O elemento input/textarea
 * @param {HTMLElement} spanErro  - O elemento <span> onde o erro é mostrado
 * @param {string}      mensagem  - Texto do erro (string vazia para limpar)
 */
function definirErro(campo, spanErro, mensagem) {
  spanErro.textContent = mensagem;

  if (mensagem) {
    campo.classList.add('error');
  } else {
    campo.classList.remove('error');
  }
}

/**
 * Valida o formato de um endereço de e-mail.
 * Usa expressão regular para verificar o padrão usuario@dominio.com
 *
 * @param {string} email - O endereço de e-mail a ser validado
 * @returns {boolean} - true se o formato for válido
 */
function emailValido(email) {
  // Expressão regular que verifica o padrão básico de e-mail
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/**
 * Executa a validação completa de todos os campos do formulário.
 * Exibe mensagens de erro para cada campo inválido.
 *
 * @returns {boolean} - true se todos os campos são válidos
 */
function validarFormulario() {
  var tudo_ok = true;

  /* --- Validação do campo Nome --- */
  if (campoNome.value.trim() === '') {
    definirErro(campoNome, erroNome, 'Por favor, informe seu nome.');
    tudo_ok = false;
  } else if (campoNome.value.trim().length < 3) {
    definirErro(campoNome, erroNome, 'O nome deve ter pelo menos 3 caracteres.');
    tudo_ok = false;
  } else {
    definirErro(campoNome, erroNome, '');
  }

  /* --- Validação do campo E-mail --- */
  if (campoEmail.value.trim() === '') {
    definirErro(campoEmail, erroEmail, 'Por favor, informe seu e-mail.');
    tudo_ok = false;
  } else if (!emailValido(campoEmail.value)) {
    definirErro(campoEmail, erroEmail, 'Informe um e-mail válido (ex: usuario@dominio.com).');
    tudo_ok = false;
  } else {
    definirErro(campoEmail, erroEmail, '');
  }

  /* --- Validação do campo Mensagem --- */
  if (campoMensagem.value.trim() === '') {
    definirErro(campoMensagem, erroMensagem, 'Por favor, escreva uma mensagem.');
    tudo_ok = false;
  } else if (campoMensagem.value.trim().length < 10) {
    definirErro(campoMensagem, erroMensagem, 'A mensagem deve ter pelo menos 10 caracteres.');
    tudo_ok = false;
  } else {
    definirErro(campoMensagem, erroMensagem, '');
  }

  return tudo_ok;
}

/**
 * Remove o erro de um campo em tempo real enquanto o usuário digita.
 * Melhora a experiência: o erro desaparece assim que o campo for corrigido.
 */
[campoNome, campoEmail, campoMensagem].forEach(function (campo) {
  campo.addEventListener('input', function () {
    // Só limpa se o campo estava marcado com erro
    if (campo.classList.contains('error')) {
      campo.classList.remove('error');

      // Determina qual span de erro corresponde ao campo e o limpa
      if (campo === campoNome)     erroNome.textContent     = '';
      if (campo === campoEmail)    erroEmail.textContent    = '';
      if (campo === campoMensagem) erroMensagem.textContent = '';
    }
  });
});


/* =====================================================
   7. ENVIO DO FORMULÁRIO (SIMULAÇÃO) E MODAL
===================================================== */

/** Referências ao modal */
var overlayModal   = document.getElementById('modalOverlay');
var btnFecharModal = document.getElementById('modalClose');

/**
 * Fecha o modal de confirmação.
 * Devolve o foco ao primeiro campo do formulário para facilitar
 * o uso por teclado ou leitores de tela.
 */
function fecharModal() {
  overlayModal.classList.remove('show');
  // Devolve o foco ao formulário após fechar o modal
  var primeiroCampo = formulario.querySelector('input, textarea');
  if (primeiroCampo) primeiroCampo.focus();
}

/**
 * Listener principal do formulário: intercepta o envio padrão,
 * executa a validação e, se tudo estiver correto, simula o envio.
 */
formulario.addEventListener('submit', function (evento) {
  // Previne o comportamento padrão do browser (recarregar a página)
  evento.preventDefault();

  // Executa todas as validações
  if (!validarFormulario()) {
    // Se houver erros, rola a tela até o primeiro campo com problema
    var primeiroCampoComErro = formulario.querySelector('.form-input.error');
    if (primeiroCampoComErro) {
      primeiroCampoComErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
      primeiroCampoComErro.focus();
    }
    return; // Interrompe a execução: não prossegue com o "envio"
  }

  /*
   * === SIMULAÇÃO DE ENVIO ===
   * Em um projeto real, aqui seria feita uma requisição HTTP (fetch/XHR)
   * para um servidor ou API de e-mail.
   * Nesta atividade, apenas limpamos o formulário e exibimos o modal.
   */

  // Limpa todos os campos do formulário após o "envio"
  formulario.reset();

  // Exibe o modal de confirmação de sucesso
  overlayModal.classList.add('show');

  // Move o foco para o botão de fechar do modal (acessibilidade)
  setTimeout(function () {
    btnFecharModal.focus();
  }, 100);
});

/* Fecha o modal ao clicar no botão "Fechar" */
btnFecharModal.addEventListener('click', fecharModal);

/* Fecha o modal ao clicar no overlay escuro (fora da caixa branca) */
overlayModal.addEventListener('click', function (evento) {
  // Verifica se o clique foi no overlay em si (não na caixa interna)
  if (evento.target === overlayModal) {
    fecharModal();
  }
});

/* Fecha o modal ao pressionar a tecla Escape */
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && overlayModal.classList.contains('show')) {
    fecharModal();
  }
});
