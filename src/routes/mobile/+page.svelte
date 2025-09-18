<script>

    import PortfolioModal from '$lib/PortfolioModal.svelte';
    import { showModal, toggleModal } from '$lib/modalStore.js';
    import { onMount } from 'svelte';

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
        { id: 4, title: 'React', description: 'Biblioteca JavaScript para interfaces de usuário' }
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


    
   
</script>
<div class="container-mobile min-h-screen w-full bg-white flex flex-col items-center px-2 pb-8">
    <div class="header-mobile mt-36 w-full max-w-md mx-auto px-4 flex flex-col items-center">
        <div class="terminal-line-mobile flex items-center gap-2 text-lg">
            <span class="text-gray-700 text-xl font-mono">$</span>
            <span class="whoami-label-mobile text-violet-600 font-extrabold text-xl">whoami</span>
            <span class="text-gray-700 text-xl font-mono">&gt;</span>
            <span class="name-label-mobile font-extrabold text-black text-2xl underline">Heloysa Gama</span>
        </div>
        <div class="role-mobile text-black font-semibold text-lg mt-2 underline">Desenvolvedora de Software</div>
            
                    <div class="desc-mobile text-center text-gray-700 text-base mt-2">Atuação em desenvolvimento full stack. Experiência em aplicações eficientes e escaláveis.</div>
    </div>
    <nav class="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/60 border-b border-violet-200 shadow-sm py-3 px-2 flex flex-wrap justify-center items-center gap-2" style="overflow-x: auto; scrollbar-width: none;">
        <a href="#formacao" class="text-violet-600 font-semibold text-base px-3 py-2 rounded-lg transition hover:bg-violet-100/60 active:bg-violet-200/80">cd formação</a>
        <a href="#experiencia" class="text-violet-600 font-semibold text-base px-3 py-2 rounded-lg transition hover:bg-violet-100/60 active:bg-violet-200/80">cd experiência</a>
        <a href="#techstack" class="text-violet-600 font-semibold text-base px-3 py-2 rounded-lg transition hover:bg-violet-100/60 active:bg-violet-200/80">cd tecnologias</a>
        <a href="#projetos" class="text-violet-600 font-semibold text-base px-3 py-2 rounded-lg transition hover:bg-violet-100/60 active:bg-violet-200/80">cd projetos</a>
    </nav>
    <main class="main-mobile pt-20 w-full max-w-md mx-auto px-2">
    <section id="formacao" class="mb-8" style="scroll-margin-top: 140px;">
            <h2 class="text-lg font-bold text-black underline mb-3">Formação</h2>
            {#each formacao as item}
                <div class="bg-white/80 rounded-xl shadow-md border border-violet-100 p-5 mb-4 flex flex-col gap-2">
                    <h3 class="font-semibold text-base text-black underline">{item.title}</h3>
                    <div class="text-sm text-black font-medium">{item.description}</div>
                </div>
            {/each}
        </section>
    <section id="experiencia" class="mb-8" style="scroll-margin-top: 140px;">
            <h2 class="text-lg font-bold text-black underline mb-3">Experiência Profissional</h2>
            {#each experiencia as item}
                <div class="bg-white/80 rounded-xl shadow-md border border-violet-100 p-5 mb-4 flex flex-col gap-3">
                    <div class="flex flex-col gap-2">
                        <div class="flex flex-wrap items-baseline gap-3">
                            <span class="font-bold text-base text-black underline">{item.description.split('|')[0].trim()}</span>
                            <h3 class="font-bold text-base text-black underline">@ {item.title}</h3>
                        </div>
                        {#if item.detalhes}
                            <ul class="list-disc pl-6 text-sm text-gray-700 mt-2">
                                {#each item.detalhes as detalhe}
                                    <li>{@html detalhe}</li>
                                {/each}
                            </ul>
                        {/if}
                    </div>
                    <div class="text-xs text-black font-medium mt-2 underline">{item.description.split('|')[1] ? item.description.split('|')[1].trim() : ''}</div>
                </div>
            {/each}
        </section>
    <section id="techstack" class="mb-8" style="scroll-margin-top: 140px;">
            <h2 class="text-lg font-bold text-black underline mb-3">Tecnologias</h2>
            <div class="flex flex-wrap gap-4 justify-center">
                {#each techstack as item}
                    <div class="bg-white/80 rounded-lg shadow border border-violet-100 px-5 py-3 flex flex-col items-center min-w-[140px]">
                        <h3 class="font-semibold text-base text-black underline">{item.title}</h3>
                    </div>
                {/each}
            </div>
        </section>
    <section id="projetos" class="mb-8" style="scroll-margin-top: 140px;">
            <h2 class="text-lg font-bold text-black underline mb-3">Projetos</h2>
            {#each projetos as item}
                <div class="bg-white/80 rounded-xl shadow-md border border-violet-100 p-5 mb-4 flex flex-col gap-2">
                    <h3 class="font-semibold text-base text-black underline">{item.title}</h3>
                    <p class="text-sm text-black">{item.description}</p>
                    {#if item.link}
                        <a href={item.link} target="_blank" class="text-black underline text-sm font-medium mt-1">
                            {item.title.includes('Campus Mobile') ? 'GitHub do projeto' : 'Mais informações'}
                        </a>
                    {/if}
                </div>
            {/each}
        </section>
    </main>
    <footer class="footer-mobile w-full max-w-md mx-auto mt-8 flex flex-col items-center gap-2 text-gray-400 text-sm">
        <div class="contacts-mobile flex gap-4 justify-center mb-2">
            <a href="https://github.com/helxysa" target="_blank" class="contact-icon-mobile" aria-label="GitHub">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.5-1.1-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.18 9.18 0 0 1 2.5-.34c.85 0 1.71.11 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
                </svg>
            </a>
            <a href="https://www.linkedin.com/in/heloysasz/" target="_blank" class="contact-icon-mobile" aria-label="LinkedIn">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="4" fill="#8b5cf6"/>
                    <text x="7" y="17" font-family="Arial, Helvetica, sans-serif" font-size="11" fill="#fff" font-weight="bold">in</text>
                </svg>
            </a>
            <a href="https://www.cloudskillsboost.google/public_profiles/11ea29e3-23bb-4e13-9dcd-12af7d6ffb14/badges/17889596" target="_blank" class="contact-icon-mobile" aria-label="Google Cloud Skills Boost">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Google "G" -->
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
            </a>
            <a href="mailto:heloysagama2@gmail.com" class="contact-icon-mobile" aria-label="Email">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <polyline points="3 7 12 13 21 7"/>
                </svg>
            </a>
        </div>
        <span class="footer-author-mobile">Heloysa Gama @ 2025</span>
        <span class="footer-tech-mobile">SvelteKit · TailwindCSS · CSS</span>
    </footer>
</div>
