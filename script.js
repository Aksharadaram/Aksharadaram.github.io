// This is necessary to use Lucide icons with React
const e = React.createElement;

// --- Main App Logic ---
document.addEventListener('DOMContentLoaded', async () => {
    console.log("Portfolio site loading...");

    // IDEA 8: Setup theme toggle first to avoid flash
    setupThemeToggle();
    
    let portfolioData;
    
    // Fetch portfolio data from the JSON file
    try {
        const response = await fetch('portfolio-data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        portfolioData = await response.json();
        console.log("Portfolio data loaded successfully!");
    } catch (error) {
        console.error("Could not load portfolio data:", error);
        // Display an error on the page
        document.getElementById('skills-container').innerHTML = '<p class="text-red-500">Error loading skills.</p>';
        document.getElementById('projects-container').innerHTML = '<p class="text-red-500">Error loading projects.</p>';
        document.getElementById('education-container').innerHTML = '<p class="text-red-500">Error loading education.</p>';
        document.getElementById('awards-container').innerHTML = '<p class="text-red-500">Error loading awards.</p>';
        return; 
    }
    
    // Populate dynamic content now that we have the data
    loadHero(portfolioData);
    loadTypewriter();
    loadSocialIcons(portfolioData);
    loadSkills(portfolioData); 
    loadProjects(portfolioData);
    loadEducation(portfolioData); 
    loadAwards(portfolioData); 
    loadContact(portfolioData); 
    loadFooter(portfolioData);

    
    setupScrollObserver();
    setupMobileNav();
    setupModalListeners();
    // setupThemeToggle() is already called above
    
    console.log("Portfolio site loaded successfully!");
});


function loadHero(portfolioData) {
    document.getElementById('aboutText').textContent = portfolioData.about;
}


function loadTypewriter() {
    const typewriterEl = document.getElementById('typewriter-text');
    if (!typewriterEl) return;
    
    const typewriter = new Typewriter(typewriterEl, {
        strings: ['Computer Science Student', 'C++ Programmer', 'Web Developer'],
        autoStart: true,
        loop: true,
        delay: 75,
    });
}

function loadSocialIcons(portfolioData) {
    const domContainer = document.querySelector('#social-links-container');
    if (!domContainer) return;
    const root = ReactDOM.createRoot(domContainer);
    
    const { github, linkedin, email } = portfolioData.personalInfo;
    
    const SocialLink = ({ href, 'aria-label': ariaLabel, iconName }) => {
        return e(
            'a',
            { 
                href: href, 
                'aria-label': ariaLabel, 
                target: '_blank', 
                rel: 'noopener noreferrer', 
               
                className: 'text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-500' 
            },
            e(window.LucideReact[iconName], { size: 28, strokeWidth: 1.5 })
        );
    };

    const icons = e(
        React.Fragment,
        null,
        e(SocialLink, { href: github, 'aria-label': 'GitHub', iconName: 'Github' }),
        e(SocialLink, { href: linkedin, 'aria-label': 'LinkedIn', iconName: 'Linkedin' }),
        e(SocialLink, { href: `mailto:${email}`, 'aria-label': 'Email', iconName: 'Mail' })
    );
    
    root.render(icons);
}


function loadSkills(portfolioData) {
    const container = document.getElementById('skills-container');
    if (!container) return;

    
    const iconClass = "h-6 w-6 text-blue-600 dark:text-blue-500 flex-shrink-0";
    const icons = {
        languages: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${iconClass}"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
        web: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${iconClass}"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
        tools: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${iconClass}"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-1 1.73V8.5a2 2 0 0 0 .58 1.42l.52.52a2 2 0 0 1 .52 1.42V13a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 1-1.73V6.5a2 2 0 0 0-.58-1.42l-.52-.52a2 2 0 0 1-.52-1.42V4a2 2 0 0 0-2-2z"></path><path d="M5.49 18H5.48a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 0-1 1.73V22a2 2 0 0 0 .58 1.42l.52.52a2 2 0 0 1 .52 1.42V26a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 1-1.73V20a2 2 0 0 0-.58-1.42l-.52-.52a2 2 0 0 1-.52-1.42V16a2 2 0 0 0-2-2z"></path><path d="M18.51 18H18.52a2 2 0 0 0 2 2v.18a2 2 0 0 1 1 1.73l.43.25a2 2 0 0 0 1 1.73V22a2 2 0 0 0 .58 1.42l.52.52a2 2 0 0 1 .52 1.42V26a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 0 1-1.73V20a2 2 0 0 0-.58-1.42l-.52-.52a2 2 0 0 1-.52-1.42V16a2 2 0 0 0-2-2z"></path></svg>`
    };

    let html = '';
    portfolioData.skills.forEach(category => {
        let iconSvg = icons.tools; 
        if (category.category === 'Languages') iconSvg = icons.languages;
        if (category.category === 'Web Development') iconSvg = icons.web;

        html += `
            <div class="rounded-lg bg-white p-6 shadow-lg h-full dark:bg-slate-800">
                <div class="flex items-center">
                    ${iconSvg}
                    <h3 class="ml-3 text-lg font-semibold text-slate-800 dark:text-slate-100">${category.category}</h3>
                </div>
                <ul class="mt-4 space-y-3 text-base text-slate-600 dark:text-slate-300">
                    ${category.items.map(item => `
                        <li>
                            <span class="font-medium text-slate-700 dark:text-slate-200">${item.description}</span>
                            <span class="block text-sm text-blue-600 dark:text-blue-500 mt-0.5">${item.example}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    });
    container.innerHTML = html;
}


function loadProjects(portfolioData) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    let html = '';
    portfolioData.projects.forEach((project, index) => {
        const caseStudy = project.caseStudy || {};
        const safeProblem = escapeHtml(caseStudy.problem || 'N/A');
        const safeChallenge = escapeHtml(caseStudy.challenge || 'N/A');
        const safeTakeaway = escapeHtml(caseStudy.takeaway || 'N/A');

        html += `
            <div class="project-card flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-800 dark:shadow-slate-700/50 dark:hover:shadow-slate-700">
                <div class="flex-grow p-6">
                    <h3 class="text-xl font-semibold text-slate-900 dark:text-white">${project.title}</h3>
                    <p class="mt-3 text-base text-slate-600 dark:text-slate-300">${project.description}</p>
                </div>
                <div class="border-t border-slate-100 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/50">
                     <div class="mb-4 flex flex-wrap gap-2">
                        ${project.tech.map(tech => `
                            <span class="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                ${tech}
                            </span>
                        `).join('')}
                    </div>
                    <div class="flex flex-wrap items-center gap-4">
                        ${project.links.map(link => `
                            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-400">
                                ${link.name}
                                <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                            </a>
                        `).join('')}
                        
                        <button 
                            class="learn-more-btn inline-flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-500"
                            data-title="${escapeHtml(project.title)}"
                            data-problem="${safeProblem}"
                            data-challenge="${safeChallenge}"
                            data-takeaway="${safeTakeaway}"
                        >
                            Learn More
                            <svg class="ml-1 h-4 w-4" fill="none" stroke-width="1.5" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 4.5 7.5 7.5-7.5 7.5m-6-15 7.5 7.5-7.5 7.5"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}


function loadEducation(portfolioData) {
    const container = document.getElementById('education-container');
    if (!container) return;

    const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-blue-600 dark:text-blue-500 flex-shrink-0"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`;

    let html = '';
    portfolioData.education.forEach(edu => {
        html += `
            <div class="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                <div class="flex justify-between">
                    <div class="flex items-center">
                        ${iconSvg}
                        <h3 class="ml-3 text-lg font-semibold text-slate-900 dark:text-slate-100">${edu.degree}</h3>
                    </div>
                    <span class="text-sm font-medium text-slate-500 dark:text-slate-400">${edu.year}</span>
                </div>
                <p class="mt-2 text-base text-slate-600 dark:text-slate-300">${edu.institution}</p>
                <p class="mt-1 text-sm font-medium text-blue-600 dark:text-blue-500">${edu.score}</p>
                 <div class="mt-4 flex flex-wrap gap-2">
                    ${edu.coursework.map(item => `
                        <span class="inline-flex items-center rounded-full bg-slate-100 px-3 py-0.5 text-sm font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                            ${item}
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}


function loadAwards(portfolioData) {
    const container = document.getElementById('awards-container');
    if (!container || !portfolioData.awards) return;

    const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6 text-blue-600 dark:text-blue-500 flex-shrink-0"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21A3.98 3.98 0 0 1 12 18c0 .55.45 1 1 1h.03c.52-.23 1.02-.7 1.02-1.21v-2.34"></path><path d="M12 18V5m0 13a5 5 0 0 0 5-5V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v8a5 5 0 0 0 5 5z"></path></svg>`;

    let html = '';
    portfolioData.awards.forEach(award => {
        html += `
            <div class="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                <div class="flex items-center">
                    ${iconSvg}
                    <h3 class="ml-3 text-lg font-semibold text-slate-900 dark:text-slate-100">${award.title}</h3>
                </div>
                <p class="mt-2 text-base font-medium text-blue-600 dark:text-blue-500">${award.issuer}</p>
                <p class="mt-3 text-sm text-slate-600 dark:text-slate-300">${award.description}</p>
            </div>
        `;
    });
    container.innerHTML = html;
}



function loadContact(portfolioData) {
    const { github, linkedin } = portfolioData.personalInfo;
    
    // Populate GitHub
    const githubLink = document.getElementById('contact-github-link');
    if (githubLink) {
        githubLink.href = github;
    }
    
    // Populate LinkedIn
    const linkedinLink = document.getElementById('contact-linkedin-link');
    if (linkedinLink) {
        linkedinLink.href = linkedin;
    }
}


function loadFooter(portfolioData) {
    const { github, linkedin, email } = portfolioData.personalInfo;
    document.getElementById('footer-github').href = github;
    document.getElementById('footer-linkedin').href = linkedin;
    document.getElementById('footer-email').href = `mailto:${email}`; 
    document.getElementById('year').textContent = new Date().getFullYear();
}


function setupScrollObserver() {
    const sections = document.querySelectorAll('.fade-in-section');
    
    const options = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, options);

    sections.forEach(section => {
        observer.observe(section);
    });
}


function setupMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');
    if (!navToggle || !navList) return;

    navToggle.addEventListener('click', () => {
        navList.classList.toggle('hidden');
    });
}


function setupModalListeners() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('modalClose');
    const overlay = document.getElementById('modalOverlay');
    
    if (!modal || !closeBtn || !overlay) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalProblem = document.getElementById('modalProblem');
    const modalChallenge = document.getElementById('modalChallenge');
    const modalTakeaway = document.getElementById('modalTakeaway');

    const openModal = (data) => {
        modalTitle.textContent = data.title;
        modalProblem.textContent = data.problem;
        modalChallenge.textContent = data.challenge;
        modalTakeaway.textContent = data.takeaway;
        modal.classList.remove('hidden');
        modal.classList.add('flex'); 
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

   
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        projectsContainer.addEventListener('click', (event) => {
            const btn = event.target.closest('.learn-more-btn');
            if (btn) {
                const data = {
                    title: btn.dataset.title,
                    problem: btn.dataset.problem,
                    challenge: btn.dataset.challenge,
                    takeaway: btn.dataset.takeaway
                };
                openModal(data);
            }
        });
    }

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}


function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    const htmlEl = document.documentElement;

    
    function applyTheme(theme) {
        if (theme === 'dark') {
            htmlEl.classList.add('dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            localStorage.setItem('theme', 'dark');
        } else {
            htmlEl.classList.remove('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            localStorage.setItem('theme', 'light');
        }
    }

   
    const savedTheme = localStorage.getItem('theme');
    const osTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const initialTheme = savedTheme || osTheme;
    
    
    applyTheme(initialTheme);

   
    toggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}



function escapeHtml(str) {
    if (!str) return '';
    return str
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}