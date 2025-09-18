<script>
  import { showModal, toggleModal } from './modalStore.js';
  import { get } from 'svelte/store';
</script>

{#if $showModal}
  <div class="modal-overlay" on:click={toggleModal} tabindex="0" aria-modal="true" role="dialog" on:keydown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleModal(); }}>
  <div class="modal-content" role="document" on:click|stopPropagation>
      <div class="modal-header">
        <div class="modal-title">
              <img src="/assets/egg-ghost.gif" alt="Máquina do Tempo" class="btn-image" />

          <h3 id="modal-title">Evolução do Portfólio</h3>
        </div>
  <button class="close-btn" on:click={toggleModal} aria-label="Fechar modal" aria-labelledby="modal-title" tabindex="0" on:keydown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleModal(); }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <p>Meus portfolios ao longo dos anos:</p>
        <div class="portfolio-note">
          <p class="note-disclaimer">* Os portfólios anteriores podem conter informações desatualizadas sobre experiências profissionais</p>
        </div>
        <div class="portfolio-versions">
          <div class="version-card">
            <div class="version-header">
              <span class="version-date">2024</span>
              <span class="version-title">Portfolio com Design mais completo</span>
              <a href="https://heloysa-portfolio.vercel.app/" target="_blank" class="version-link" aria-label="Abrir Portfolio 2024">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </a>
            </div>
            <div class="version-preview">
              <iframe 
                src="https://heloysa-portfolio.vercel.app/" 
                title="Portfolio 2024"
                loading="lazy">
              </iframe>
              <div class="preview-overlay">
                <a href="https://heloysa-portfolio.vercel.app/" target="_blank" class="preview-button" aria-label="Ver Portfolio 2024 completo">
                  Ver Completo
                </a>
              </div>
            </div>
            <div class="version-description">
              Desenvolvido com <strong>NextJS</strong>, <strong>TailwindCSS</strong> e <strong>Framer Motion </strong>. Design visual mais completo, a ideia aqui foi fazer algo mais divertido.
            </div>
            <div class="tech-stack">
              <span class="tech-nextjs">NextJS</span>
              <span class="tech-tailwind">TailwindCSS</span>
              <span class="tech-framer">Framer Motion</span>
              <span class="tech-vercel">Vercel</span>
            </div>
          </div>
          <div class="version-card">
            <div class="version-header">
              <span class="version-date">2022</span>
              <span class="version-title">Mini Portfolio</span>
              <a href="https://helxysa.github.io/mini-portfolio/" target="_blank" class="version-link" aria-label="Abrir Mini Portfolio 2022">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </a>
            </div>
            <div class="version-preview">
              <iframe 
                src="https://helxysa.github.io/mini-portfolio/" 
                title="Mini Portfolio 2022"
                loading="lazy">
              </iframe>
              <div class="preview-overlay">
                <a href="https://helxysa.github.io/mini-portfolio/" target="_blank" class="preview-button" aria-label="Ver Mini Portfolio 2022 completo">
                  Ver Completo
                </a>
              </div>
            </div>
            <div class="version-description">
              Criado com <strong class="tech-html">HTML</strong>, <strong class="tech-css">CSS</strong> e <strong class="tech-js">JavaScript</strong> vanilla. Primeiros passos no desenvolvimento web.
            </div>
            <div class="tech-stack">
              <span class="tech-html">HTML</span>
              <span class="tech-css">CSS</span>
              <span class="tech-js">JavaScript</span>
              <span class="tech-github">GitHub Pages</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}
