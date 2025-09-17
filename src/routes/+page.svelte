<script>
    let formacao = [
        {
            id: 1,
            title: 'Ciência da Computação @ Unifap',
            description: 'Atual'
        }
    ];

    let experiencia = [
        {
            id: 1,
            title: 'UNIFAP Digital',
            description: 'Professora-Monitora | Maio 2022 – Maio 2024 · 2 anos 1 mês | Macapá, Amapá, Brasil · Presencial',
            detalhes: [
                'Ministrei aulas sobre o ecossistema JavaScript moderno, abordando desde os fundamentos com <strong class="tech-html">HTML</strong>, <strong class="tech-css">CSS</strong> e <strong class="tech-js">JavaScript</strong> puro, até a construção de aplicações web completas utilizando <strong class="tech-react">React</strong> no front-end e <strong class="tech-express">Express.js</strong> no back-end. Capacitei alunos a desenvolverem soluções web do zero até aplicações complexas, promovendo autonomia e domínio das principais tecnologias.'
            ]
        },
        {
            id: 2,
            title: 'TEDPLAN',
            description: 'Desenvolvedora Frontend | Julho 2023 – Julho 2024 · 1 ano',
            detalhes: [
                'Desenvolvi interfaces frontend para um projeto de saneamento básico com <strong class="tech-nextjs">NextJS</strong>, otimizando fluxos de usuário, aprimorando SSR e refatorando componentes para maior escalabilidade.'
            ]
        },
        {
            id: 3,
            title: 'Ministério Público do Estado do Amapá',
            description: 'Desenvolvedora de Software Júnior | Atual',
            detalhes: [
                [
                    'Participo do levantamento de requisitos em reuniões técnicas e desenvolvo sistemas monolíticos principalmente com <strong class="tech-laravel">Laravel</strong> e <strong class="tech-adonisjs">AdonisJS</strong>, conduzindo sua manutenção e evolução contínua. Elaboro documentação técnica detalhada com Swagger para APIs. Também atuo com <strong class="tech-express">Express</strong> para microserviços e desenvolvo interfaces frontend utilizando <strong class="tech-nextjs">NextJS</strong>.'
                ]
            ]
        },
        {
            id: 4,
            title: 'MSB Tecnologia',
            description: 'Estágio em Desenvolvimento Full-Stack | Atual',
            detalhes: [
                'Desenvolvo soluções full-stack com <strong class="tech-adonisjs">AdonisJS</strong> no backend e <strong class="tech-vuejs">VueJS</strong> no frontend, modelando bancos de dados em <strong class="tech-postgresql">PostgreSQL</strong> e participando dos processos de testes e deploy.'
            ]
        }
    ];

    let techstack = [
        { id: 1, title: 'Laravel', description: 'Framework PHP para aplicações web robustas' },
        { id: 2, title: 'AdonisJS', description: 'Framework Node.js para backend escalável' },
        { id: 3, title: 'Express', description: 'Framework minimalista para APIs Node.js' },
        { id: 4, title: 'React', description: 'Biblioteca JavaScript para interfaces de usuário' }
    ];

    let projetos = [
        {
            id: 1,
            title: 'Campus Mobile – 13ª Edição (Categoria Diversidade)',
            description: 'Projeto "MobAcesso" – Aplicativo para mobilidade urbana acessível. Validado no evento e em fase de testes.',
            link: 'https://github.com/helxysa/AppMobAcesso'
        },
        {
            id: 2,
            title: '3º Hackathon IBRACON – 15ª Conferência Brasileira de Auditoria Independente',
            description: 'Projeto "Audite.me" – Solução em IA para automação de relatórios de sustentabilidade (CBPS 01 e 02)',
            link: ''
        }
    ];

    let activeSection = ''; 

    /**
     * @param {string} id
     */
    
    function scrollToSection(id) {
        activeSection = id;
        const el = document.querySelector(`#${id}`);
        const container = document.querySelector('.right-block');
        if (el && container) {
            const rect = el.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();
            const offset = 32;
            container.scrollTo({
                top: container.scrollTop + rect.top - containerRect.top - offset,
                behavior: 'smooth'
            });
        }
    }
</script>

<div class="container">
    <div class="left-block text-black rounded-xl font-mono flex flex-col justify-center h-full min-w-[380px] max-w-[480px]">
        <div class="flex flex-col justify-between h-full">
            <div class="flex flex-col gap-8 left-content">
                <div class="terminal-line" style="display: flex; align-items: center; justify-content: center; gap: 0.7rem; font-size: 1.6rem; font-family: 'Montserrat', sans-serif; font-weight: 700;">
                    <span style="color: #222;">$</span>
                    <span class="whoami-label" style="color: #8b5cf6; font-family: 'Montserrat', sans-serif; font-weight: 700;">whoami</span>
                    <span style="color: #222;">&gt;</span>
                    <span class="name-label" style="color: #222; font-family: 'Montserrat', sans-serif; font-weight: 700;">Heloysa Gama</span>
                </div>
                <div class="flex flex-col items-center justify-center mt-10 mb-6">
                    <span class="ml-2 text-black font-semibold text-2xl" style="text-decoration: underline; text-decoration-color: #8b5cf6;">Software Developer</span>
                </div>
                <div class="border-l-4 border-black pl-4 text-lg mb-8 text-center text-black">
                    Developing innovative web solutions with a focus on Laravel and NodeJS. Passionate about creating efficient and scalable applications.
                </div>
                <nav class="mt-10 w-full flex flex-col gap-2 items-start font-mono text-base">
                    <div class="nav-column">
                        <button class="nav-btn bg-transparent border-none p-0 text-black hover:underline cursor-pointer inline-flex items-center gap-1 {activeSection === 'formacao' ? 'active nav-anim' : ''}" on:click={() => scrollToSection('formacao')}>
                            <span class="text-black">&gt; </span>
                            <span>cd formação</span>
                        </button>
                        <button class="nav-btn bg-transparent border-none p-0 text-black hover:underline cursor-pointer inline-flex items-center gap-1 {activeSection === 'experiencia' ? 'active nav-anim' : ''}" on:click={() => scrollToSection('experiencia')}>
                            <span class="text-black">&gt; </span>
                            <span>cd experiência</span>
                        </button>
                        <button class="nav-btn bg-transparent border-none p-0 text-black hover:underline cursor-pointer inline-flex items-center gap-1 {activeSection === 'techstack' ? 'active nav-anim' : ''}" on:click={() => scrollToSection('techstack')}>
                            <span class="text-black">&gt; </span>
                            <span>cd tecnologias</span>
                        </button>
                        <button class="nav-btn bg-transparent border-none p-0 text-black hover:underline cursor-pointer inline-flex items-center gap-1 {activeSection === 'projetos' ? 'active nav-anim' : ''}" on:click={() => scrollToSection('projetos')}>
                            <span class="text-black">&gt; </span>
                            <span>cd projetos</span>
                        </button>
                    </div>
                </nav>
            </div>
            <div class="flex flex-col gap-3 mt-6 w-full items-center">
                <div class="contacts flex flex-col w-full items-center">
                    <a href="https://github.com/helxysa" target="_blank" class="contact-icon" aria-label="GitHub">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.5-1.1-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.18 9.18 0 0 1 2.5-.34c.85 0 1.71.11 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
                        </svg>
                    </a>
                    <a href="https://www.linkedin.com/in/heloysasz/" target="_blank" class="contact-icon" aria-label="LinkedIn">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="2" y="2" width="20" height="20" rx="4" fill="#8b5cf6"/>
                            <text x="7" y="17" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#fff" font-weight="bold">in</text>
                        </svg>
                    </a>
                    <a href="mailto:heloysagama2@gmail.com" class="contact-icon" aria-label="Email">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                            <rect x="3" y="5" width="18" height="14" rx="2"/>
                            <polyline points="3 7 12 13 21 7"/>
                        </svg>
                    </a>
                </div>
                <span class="footer-author-left">Heloysa Gama @ 2025</span>
            </div>
        </div>
    </div>

    <div class="right-block text-black">
        <section id="formacao" class="{activeSection === 'formacao' ? 'active-section' : ''}">
            <h2 class="formacao-title">
               <span style="text-decoration: underline;">Educação</span>
            </h2>
            {#each formacao as item}
                <div class="item item-flex">
                    <div class="item-main">
                        <h3 class="item-title">{item.title}</h3>
                    </div>
                    <div class="item-date">{item.description}</div>
                </div>
            {/each}
        </section>
        <section id="experiencia" class="{activeSection === 'experiencia' ? 'active-section' : ''}">
            <h2 class="experiencia-title">
               <span style="text-decoration: underline;">Experiência Profissional</span>
            </h2>
                    {#each experiencia as item}
                        <div class="item item-flex">
                            <div class="item-main">
                                <div style="display: inline-flex; align-items: baseline; gap: 0.6rem;">
                                    <span style="color: #8b5cf6; font-weight: bold; font-size: 1.08rem; margin-bottom: 0; text-decoration: underline;">
                                        {item.description.split('|')[0].trim()}
                                    </span>
                                    <h3 style="font-weight: bold; font-size: 1.08rem; color: #222; margin-bottom: 0;">
                                        @ {item.title}
                                    </h3>
                                    
                                </div>
                                {#if item.detalhes}
                                    <ul class="item-list">
                                        {#each item.detalhes as detalhe}
                                            <li>{@html detalhe}</li>
                                        {/each}
                                    </ul>
                                {/if}
                            </div>
                            <div class="item-date">{item.description.split('|')[1] ? item.description.split('|')[1].trim() : ''}</div>
                        </div>
                    {/each}
        </section>
        <section id="techstack" class="{activeSection === 'techstack' ? 'active-section' : ''}">
            <h2 class="techstack-title">
               <span style="text-decoration: underline;">Tecnologias</span>
            </h2>
            <div class="tech-grid">
                {#each techstack as item}
                    <div class="item">
                        <div class="item-main">
                            <h3 class="item-title tech-{item.title.toLowerCase().replace(/[^a-z]/g, '')}">{item.title}</h3>
                        </div>
                    </div>
                {/each}
            </div>
        </section>
        <section id="projetos" class="{activeSection === 'projetos' ? 'active-section' : ''}">
            <h2 class="projetos-title">
               <span style="text-decoration: underline;">Projetos</span>
            </h2>
            {#each projetos as item}
                <div class="item item-flex">
                    <div class="item-main">
                        <h3 class="item-title">{item.title}</h3>
                        <p class="item-detalhes">{item.description}</p>
                        {#if item.link}
                            <a href={item.link} target="_blank" class="item-link">GitHub do projeto</a>
                        {/if}
                    </div>
                </div>
            {/each}
        </section>
        <footer class="right-footer">
            <span class="footer-tech">SvelteKit · TailwindCSS · CSS</span>
        </footer>
    </div>
</div>

<style>
    .right-block {
        font-family: "Montserrat", sans-serif;
    }
    .right-footer {
        width: 100%;
        text-align: center;
        margin-top: 32px;
        margin-bottom: 16px;
        font-size: 0.92rem;
        color: #b6b6c7;
        opacity: 0.7;
        letter-spacing: 0.01em;
        font-family: "Montserrat", sans-serif;
    }
    .footer-tech {
        font-size: 0.92rem;
        font-weight: 400;
        color: #b6b6c7;
        opacity: 0.8;
    }
    .footer-author-left {
        font-size: 0.89rem;
        font-weight: 400;
        color: #b6b6c7;
        opacity: 0.7;
        margin-top: 8px;
        display: block;
        text-align: center;
        font-family: "Montserrat", sans-serif;
    }
    #formacao {
        margin-top: 48px;
    }
    .right-block {
        scrollbar-width: none; 
    }
    .right-block::-webkit-scrollbar {
        display: none; 
    }
    .nav-column {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        margin-top: 8px;
        margin-bottom: 0;
    }
    .nav-column .nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.2rem;
        font-size: 0.97rem;
        padding: 0;
        min-height: unset;
        line-height: 1.1;
    }
    @media (min-width: 769px) {
        .nav-column {
            gap: 0.4rem;
            margin-top: 10px;
        }
        .nav-column .nav-btn {
            font-size: 1.01rem;
            gap: 0.25rem;
        }
    }
    /* MOBILE FIRST */
    .container {
        display: flex;
        flex-direction: row;
        width: 100vw;
        height: 100vh;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        background: #fff;
        overflow: hidden;
    }

    .left-block {
        width: 40vw;
        min-width: 380px;
        max-width: 480px;
        padding: 48px 24px 16px 24px;
        box-sizing: border-box;
        border-radius: 16px;
        position: fixed;
        left: 0;
        top: 0;
        height: 100vh;
        background: #fff;
        font-size: 1rem;
        overflow: hidden;
        z-index: 2;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }
    .left-content {
        padding-top: 48px;
    }

    .right-block {
        width: 60vw;
        padding: 12px 8px;
        box-sizing: border-box;
        height: 100vh;
        overflow-y: auto;
        background: #fff;
        margin-top: 0;
    }

    .item {
        margin-bottom: 12px;
        padding: 8px;
        border: 1px solid #e5e7eb;
        border-radius: 6px;
        font-size: 0.95rem;
        background: #fff;
        box-shadow: 0 1px 4px rgba(140, 120, 200, 0.04);
    }
    .item-flex {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
    }
    .item-main {
        flex: 1;
        min-width: 0;
    }
    .item-title {
        font-size: 1.08rem;
        font-weight: 600;
        margin-bottom: 2px;
        color: #222;
        letter-spacing: 0.01em;
    }

    .tech-laravel:hover {
        color: #dc2626;
    }

    .tech-adonisjs:hover {
        color: #16a34a;
    }

    .tech-express:hover {
        color: #92400e;
    }

    .tech-react:hover {
        color: #1f2937;
    }
    .item-cargo {
        font-size: 0.98rem;
        font-weight: 500;
        color: #8b5cf6;
        margin-bottom: 6px;
        display: block;
    }
    .item-date {
        font-size: 0.93rem;
        color: #6b7280;
        font-weight: 500;
        min-width: 120px;
        text-align: right;
        margin-left: 12px;
        margin-top: 2px;
        white-space: nowrap;
    }
    .item-list {
        margin: 6px 0 0 0;
        padding-left: 18px;
        font-size: 0.95rem;
        color: #444;
    }
    .item-detalhes {
        font-size: 0.97rem;
        color: #444;
        margin-bottom: 2px;
    }
    .item-link {
        color: #8b5cf6;
        text-decoration: underline;
        font-size: 0.95rem;
        margin-top: 4px;
        display: inline-block;
    }

    .tech-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
    }

    .tech-grid .item {
        margin-bottom: 0;
        flex: 1;
        min-width: 200px;
    }

    section {
        margin-bottom: 24px;
    }

    section h2 {
        margin-bottom: 10px;
        color: #222 !important;
        font-size: 1.08rem;
        font-weight: 600;
        transition: font-size 0.2s cubic-bezier(0.4,0,0.2,1);
    }

    .section-link {
        background: #2563eb;
        color: #fff;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        font-size: 1rem;
        cursor: pointer;
        transition: background 0.2s;
        width: 100%;
        text-align: center;
    }
    .section-link:hover {
        background: #1e40af;
    }

    .custom-font {
        font-family: "Montserrat", sans-serif;
    }

    .active {
        color: #8b5cf6;
        font-weight: bold;
        text-decoration: underline;
    }
    .nav-anim {
        font-size: 1.18em !important;
        transition: font-size 0.2s cubic-bezier(0.4,0,0.2,1), color 0.2s cubic-bezier(0.4,0,0.2,1);
    }

    .active-section {
        border: 2px solid #9370db;
        padding: 10px;
        border-radius: 6px;
        background: #f9f9ff;
    }

    nav {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
        margin-top: 8px;
        margin-bottom: 0;
    }

    .nav-btn {
        padding: 2px 0;
        font-size: 0.97rem;
        min-height: 24px;
        line-height: 1.1;
    }

    .left-block .flex {
        gap: 0.5rem;
    }

    .left-block .text-3xl {
        font-size: 1.12rem;
    }

    .left-block .text-2xl {
        font-size: 0.98rem;
    }

    .border-l-4 {
        border-left-width: 3px;
        padding-left: 8px;
        font-size: 0.97rem;
        margin-bottom: 6px;
    }

    .flex-col {
        gap: 0.5rem;
    }

    .flex {
        flex-direction: column;
    }

    .font-mono {
        font-size: 0.97rem;
    }

    .contacts {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        gap: 1.6rem;
        margin-top: 8px;
        margin-bottom: 0;
    }
    .contact-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        color: #222;
        transition: color 0.2s;
    }
    .contact-icon:hover {
        color: #8b5cf6;
    }

    @media (min-width: 769px) {
        nav {
            margin-top: 12px;
            gap: 0.05rem;
        }
        .nav-btn {
            font-size: 1.03rem;
            min-height: 22px;
            padding: 1px 0;
        }
        .left-block .flex {
            gap: 0.5rem;
        }
        .contacts {
            flex-direction: row;
            gap: 1.1rem;
            margin-top: 8px;
        }
        .contacts a {
            font-size: 1.01rem;
            gap: 0.15rem;
        }
    }

    @media (min-width: 769px) {
        .container {
            display: flex;
            flex-direction: row;
            margin: 0 auto;
            height: 100vh;
            /* max-width: 1200px; */
        }
        .left-block {
            position: sticky;
            top: 0;
            width: 40%;
            min-width: 380px;
            max-width: 480px;
            height: 100vh;
            padding: 20px;
            box-sizing: border-box;
            border-radius: 16px;
            overflow: hidden;
        }
        .right-block {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            height: 100vh;
            box-sizing: border-box;
        }
        .item {
            margin-bottom: 20px;
            padding: 10px;
            border: 1px solid #ccc;
            font-size: 1rem;
            border-radius: 8px;
        }
        section {
            margin-bottom: 40px;
        }
        section h2 {
            margin-bottom: 16px;
            color: #2563eb;
            font-size: 1.5rem;
            font-weight: bold;
        }
        .active-section {
            border: 2px solid #9370db;
            padding: 32px 16px 16px 16px;
            border-radius: 8px;
            background: #fff;
            box-shadow: none;
            transition: margin-top 0.2s cubic-bezier(0.4,0,0.2,1);
        }
        #experiencia.active-section,
        #techstack.active-section,
        #projetos.active-section {
            margin-top: 48px;
        }
        .active-section h2 {
            font-size: 1.22rem;
            color: #222 !important;
        }
        @media (min-width: 769px) {
            .active-section:not(#formacao) {
                margin-top: 64px;
            }
        }
        .border-l-4 {
            border-left-width: 4px;
            padding-left: 16px;
            font-size: 1.1rem;
            margin-bottom: 18px;
        }
        .left-block .text-3xl {
            font-size: 1.8rem;
        }
        .left-block .text-2xl {
            font-size: 1.3rem;
        }
        .font-mono {
            font-size: 1.1rem;
        }
    }
</style>