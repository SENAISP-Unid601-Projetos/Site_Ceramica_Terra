window.addEventListener("load", function () {
  // 1. Obtém elementos do Preloader e do Wrapper
  const preloader = document.getElementById("preloader");
  const contentWrapper = document.getElementById("content-wrapper");

  // 2. Remove o Preloader e Exibe o Conteúdo
  // Adiciona a classe para iniciar o fade-out do preloader
  preloader.classList.add("hidden-preloader");
  // Adiciona a classe para exibir o conteúdo principal
  contentWrapper.classList.add("loaded-content");

  // Opcional: Remover o preloader do DOM após a transição para liberar recursos
  preloader.addEventListener('transitionend', () => {
    preloader.remove();
  });


  // --- RESTANTE DA LÓGICA DE ANIMAÇÃO DO SITE ---

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
  const header = document.getElementById("main-header");
  const banner = document.querySelector(".banner");
  const bannerElements = document.querySelectorAll(".banner .hidden");
  
  // --- ANIMAÇÃO DOS ELEMENTOS AO SURGIR (Intersection Observer) ---
  const hiddenElements = document.querySelectorAll(".hidden");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Para parar de observar o elemento assim que ele se torna visível
          observer.unobserve(entry.target); 
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  hiddenElements.forEach((el) => observer.observe(el));

  // Adiciona a classe que ativa a animação do background e dos elementos
  
  setTimeout(() => {
    banner.classList.add("loaded"); 
    header.classList.add("visible", "scrolled"); 
    bannerElements.forEach((el) => el.classList.add("visible")); 
    
    // ADICIONADO: Torna o footer visível após a animação inicial
 
  }, 100); 
});