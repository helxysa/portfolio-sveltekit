<script>
import PortfolioModal from '$lib/PortfolioModal.svelte';
import { showModal, toggleModal } from '$lib/modalStore.js';
import '../styles/main.css';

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
            description: 'Desenvolvedora de Software Júnior | 2024 · Atual',
            detalhes: [
                [
                    'Participo do levantamento de requisitos em reuniões técnicas e desenvolvo sistemas monolíticos principalmente com <strong class="tech-laravel">Laravel</strong> e <strong class="tech-adonisjs">AdonisJS</strong>, conduzindo sua manutenção e evolução contínua. Elaboro documentação técnica detalhada com Swagger para APIs. Também atuo com <strong class="tech-express">Express</strong> para microserviços e desenvolvo interfaces frontend utilizando <strong class="tech-nextjs">NextJS</strong>.'
                ]
            ]
        },
        {
            id: 4,
            title: 'MSB Tecnologia',
            description: 'Estágio em Desenvolvimento Full-Stack | 2024 · Atual',
            detalhes: [
                'Desenvolvo soluções full-stack com <strong class="tech-adonisjs">AdonisJS</strong> no backend e <strong class="tech-vuejs">VueJS</strong> no frontend, modelando bancos de dados em <strong class="tech-postgresql">PostgreSQL</strong> e participando dos processos de testes e deploy.'
            ]
        }
    ];

    let techstack = [
        { id: 1, title: 'Laravel', description: 'Framework PHP para aplicações web robustas' },
        { id: 2, title: 'AdonisJS', description: 'Framework Node.js para backend escalável' },
        { id: 3, title: 'Express', description: 'Framework minimalista para APIs Node.js' },
        { id: 4, title: 'React | NextJS', description: 'Biblioteca JavaScript/Typescript para interfaces de usuário' }
    ];

    let projetos = [
        {
            id: 1,
            title: 'Selecionado na Acelera Startup Amapá - Ciclo 2025',
            description: 'Projeto "Uso Rápido" – Sistema web para aluguel de ferramentas.',
            link: 'https://acelerastartupamapa2025.avati.com.br/'
        },
        {
            id: 2,
            title: 'Selecionado na Campus Mobile – 13ª Edição (Categoria Diversidade)',
            description: 'Projeto "MobAcesso" – Aplicativo para mobilidade urbana acessível. Validado no evento e em fase de testes.',
            link: 'https://github.com/helxysa/AppMobAcesso'
        },
    ];

    let activeSection = ''; 
    // showModal e toggleModal agora são globais via store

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
                    <span class="ml-2 text-black font-semibold text-2xl" style="text-decoration: underline; text-decoration-color: #8b5cf6;">Desenvolvedora de Software</span>
                </div>
                <div class="border-l-4 border-black pl-4 text-lg mb-8 text-center text-black">
                    Atuação em desenvolvimento full stack. Experiência em aplicações eficientes e escaláveis.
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
                    <a href="https://www.cloudskillsboost.google/public_profiles/11ea29e3-23bb-4e13-9dcd-12af7d6ffb14/badges/17889596" target="_blank" class="contact-icon" aria-label="Google Cloud Skills Boost">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <!-- Google "G" -->
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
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
                             <a href={item.link} target="_blank" class="item-link">
                                 {item.title.includes('Campus Mobile') ? 'GitHub do projeto' : 'Mais informações sobre a aceleradora'}
                             </a>
                        {/if}
                    </div>
                </div>
            {/each}
        </section>
        <footer class="right-footer">
            <span class="footer-tech">Desenvolvido com | SvelteKit · TailwindCSS · CSS |</span>
        </footer>
    </div>
</div>

<button class="floating-btn" on:click={toggleModal} aria-label="Máquina do Tempo">
    <img src="/assets/egg-ghost.gif" alt="Máquina do Tempo" class="btn-image" />
</button>

<PortfolioModal />

