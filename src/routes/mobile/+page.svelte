<script>
    let formacao = [
        { id: 1, title: 'Bacharelado em Ciência da Computação', description: 'Universidade X, 2015-2019' },
        { id: 2, title: 'Curso de Svelte', description: 'Plataforma Y, 2023' }
    ];
    let experiencia = [
        { id: 1, title: 'Frontend Developer', description: 'Empresa A, 2020-2022' },
        { id: 2, title: 'Software Engineer', description: 'Empresa B, 2022-presente' }
    ];
    let techstack = [
        { id: 1, title: 'Svelte', description: 'Framework principal para projetos frontend' },
        { id: 2, title: 'TypeScript', description: 'Tipagem estática para JavaScript' },
        { id: 3, title: 'TailwindCSS', description: 'Estilização rápida e responsiva' }
    ];
    let projetos = [
        { id: 1, title: 'Projeto 1', description: 'Descrição do projeto 1.' },
        { id: 2, title: 'Projeto 2', description: 'Descrição do projeto 2.' },
        { id: 3, title: 'Projeto 3', description: 'Descrição do projeto 3.' },
        { id: 4, title: 'Projeto 4', description: 'Descrição do projeto 4.' },
        { id: 5, title: 'Projeto 5', description: 'Descrição do projeto 5.' }
    ];
    let activeSection = '';
    function scrollToSection(id) {
        activeSection = id;
        const el = document.querySelector(`#${id}`);
        if (el) {
            const offset = 24;
            window.scrollTo({
                top: window.scrollY + el.getBoundingClientRect().top - offset,
                behavior: 'smooth'
            });
        }
    }
</script>

<div class="mobile-container">
    <header class="mobile-header">
        <span class="text-black">$</span>
        <span class="text-black font-bold text-xl">whoami @ Heloysa Gama</span>
        <span class="text-black">&gt;</span>
        <div class="text-black font-semibold text-lg mt-2">Software Engineer</div>
    </header>
    <div class="mobile-desc">
        <div class="border-l-4 border-black pl-3 text-base text-black">
            Developing innovative web solutions with a focus on Laravel and NodeJS. Passionate about creating efficient and scalable applications.
        </div>
    </div>
    <nav class="mobile-nav">
        <button class="nav-btn-mobile {activeSection === 'formacao' ? 'active' : ''}" on:click={() => scrollToSection('formacao')}>$ cd formação &gt;</button>
        <button class="nav-btn-mobile {activeSection === 'experiencia' ? 'active' : ''}" on:click={() => scrollToSection('experiencia')}>$ cd experiência &gt;</button>
        <button class="nav-btn-mobile {activeSection === 'techstack' ? 'active' : ''}" on:click={() => scrollToSection('techstack')}>$ cd techstack &gt;</button>
        <button class="nav-btn-mobile {activeSection === 'projetos' ? 'active' : ''}" on:click={() => scrollToSection('projetos')}>$ cd projetos &gt;</button>
    </nav>
    <section id="formacao" class="mobile-section {activeSection === 'formacao' ? 'active-section' : ''}">
        <h2>Formação</h2>
        {#each formacao as item}
            <div class="item-mobile">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </div>
        {/each}
    </section>
    <section id="experiencia" class="mobile-section {activeSection === 'experiencia' ? 'active-section' : ''}">
        <h2>Experiência</h2>
        {#each experiencia as item}
            <div class="item-mobile">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </div>
        {/each}
    </section>
    <section id="techstack" class="mobile-section {activeSection === 'techstack' ? 'active-section' : ''}">
        <h2>Tech Stack</h2>
        {#each techstack as item}
            <div class="item-mobile">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </div>
        {/each}
    </section>
    <section id="projetos" class="mobile-section {activeSection === 'projetos' ? 'active-section' : ''}">
        <h2>Projetos</h2>
        {#each projetos as item}
            <div class="item-mobile">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
            </div>
        {/each}
    </section>
    <footer class="mobile-footer">
        <a href="https://github.com/seuusuario" target="_blank" aria-label="GitHub">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.5-1.1-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.18 9.18 0 0 1 2.5-.34c.85 0 1.71.11 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>
        </a>
        <a href="https://linkedin.com/in/seuusuario" target="_blank" aria-label="LinkedIn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="20" height="20" rx="4" fill="#8b5cf6"/><text x="7" y="17" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#fff" font-weight="bold">in</text></svg>
        </a>
        <a href="mailto:seu@email.com" aria-label="Email">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>
        </a>
    </footer>
</div>

<style>
    .mobile-container {
        font-family: "Montserrat", sans-serif;
        background: #fff;
        color: #222;
        padding: 0;
        margin: 0;
        min-height: 100vh;
        width: 100vw;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .mobile-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 32px;
        margin-bottom: 12px;
    }
    .mobile-desc {
        margin-bottom: 18px;
        width: 90vw;
        max-width: 480px;
    }
    .mobile-nav {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        margin-bottom: 18px;
        width: 90vw;
        max-width: 480px;
    }
    .nav-btn-mobile {
        background: transparent;
        border: none;
        color: #8b5cf6;
        font-weight: bold;
        font-size: 1.05rem;
        text-align: left;
        padding: 6px 0;
        cursor: pointer;
        transition: color 0.2s, font-size 0.2s;
    }
    .nav-btn-mobile.active {
        color: #222;
        font-size: 1.15rem;
    }
    .mobile-section {
        width: 90vw;
        max-width: 480px;
        margin-bottom: 24px;
        background: #f9f9ff;
        border-radius: 8px;
        padding: 18px 10px;
        border: 2px solid #e5e7eb;
    }
    .mobile-section.active-section {
        border: 2px solid #9370db;
        background: #fff;
    }
    .item-mobile {
        margin-bottom: 12px;
        padding: 8px;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        font-size: 0.98rem;
    }
    .mobile-footer {
        display: flex;
        gap: 1.2rem;
        margin-top: 32px;
        margin-bottom: 16px;
    }
    .mobile-footer a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        color: #222;
        transition: color 0.2s;
    }
    .mobile-footer a:hover {
        color: #8b5cf6;
    }
</style>
