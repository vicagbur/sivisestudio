// Sivise Studio — SPA Logic (Mondrian Clásico Style)

// --- Database of Projects & Blog posts (Migrado 1:1 con textos e imágenes originales) ---
const contentData = {
    "guti-tenia-razon": {
        title: "Guti tenía razón",
        meta: "BLOG 2026 • MANIFIESTO \"HAZ\"",
        color: "var(--primary-red)",
        body: `
            <img src="img/blog_guti_1.jpg" alt="Guti tenía razón - HAZ" style="width:100%; max-height:380px; object-fit:cover; border:3px solid #0C0D0F; margin-bottom:20px;">
            <p>José María Gutiérrez Hernández, aka Guti, siempre tuvo razón. De manera muy sutil, el mejor consejo que me podían haber dado siempre estuvo detrás de este grandísimo jugador. Literalmente. Porque no hay mejor consejo que decirle a alguien <strong>"HAZ"</strong>.</p>
            <p>Por muchas ideas que apuntes en libretas Moleskines, en páginas de Notion o en Apple Notes, hasta que no lo lleves a cabo, hasta que no lo hagas, será sólo una idea. Y sería una pena gastar la única vida que tenemos en no hacer las cosas que se nos ocurren. Porque es mucho mejor fallar, equivocarse, fracasar llevando a cabo una idea que tuviste un día, que tener siempre la duda de <em>"y si…?"</em>.</p>
            <p>Así que este 2026 me imprimí un letrero para mi escritorio con tres letras que me recordaran que ante la duda, hay que hacer.</p>
            <img src="img/blog_guti_2.jpg" alt="Letrero impreso en 3D HAZ" style="width:100%; max-height:340px; object-fit:cover; border:3px solid #0C0D0F; margin:18px 0;">
            <p>¿Es la solución a todo? Evidentemente no, pero tampoco tenemos nada que perder. Y paralizarnos, no hacer nada, dejar que las ideas se olviden en un papel no va a cambiar el mundo.</p>
            <blockquote>"Así que ante la duda, haz caso a Guti y HAZ."</blockquote>
        `
    },
    "abonoteatro": {
        title: "Abonoteatro al día",
        meta: "PROYECTO #1 • BOT & APP",
        color: "var(--primary-yellow)",
        body: `
            <img src="img/blog_abonoteatro.png" alt="Abonoteatro al día" style="width:100%; max-height:320px; object-fit:cover; border:3px solid #0C0D0F; margin-bottom:20px;">
            <p>Tras muchos años sin programar, con muchas ideas en la cabeza y con una crisis personal tremenda, este proyecto me ayudó a salir del pozo en el que estaba y me volvió a conectar con el niño que quería programar.</p>
            <p><a href="https://www.abonoteatro.com/" target="_blank" rel="noopener noreferrer"><strong>Abonoteatro</strong></a> es un bono que hay en Madrid que, una vez lo adquieres, te permite comprar entradas de cine, teatro, magia, musicales por tan sólo 3,50€. Un chollo.</p>
            <p>A principios de 2023 empezamos a usarlo, pero nos encontramos con que era difícil enterarse de las novedades que iban publicando, así que hice un pequeño programa en Python para monitorizar su web integrado con un bot de Telegram para que me avisara de las novedades en un canal público. Lo que empezó siendo un sideproject personal, se convirtió en la fuente de información de más de <strong>8.000 suscriptores</strong> del canal de Telegram.</p>
            <p>En verano de 2023, me tuve que llevar de vacaciones mi pequeña Raspberry porque no podía dejar a tanta gente tirada sin saber si habían sacado entradas para Malinche. Y ese verano decidí que era el momento de dar el paso. Gracias a los cursos de <a href="https://nocodehackers.es/" target="_blank" rel="noopener noreferrer"><strong>NoCodeHackers</strong></a>, monté una web en Framer para divulgar el proyecto (y pedir algo de colaboración económica que los servidores no se pagan solos). Y creé mi primera app en Flutterflow, diseñada y desarrollada desde 0 por mí. Todo un logro.</p>
            <p>La app tuvo bastante buena acogida, con más de <strong>2.000 descargas</strong> en apenas dos semanas. Pero finalmente, tuve que "apagar" la app y el bot porque estaba infringiendo las normas de Abonoteatro y poniendo en riesgo mi suscripción, además de perjudicando a todos los abonados que no habían encontrado ni mi app ni mi canal.</p>
            <blockquote>"Y aunque ese fue el último capítulo del bot que se hizo mayor y se convirtió en una app, este proyecto fue el detonante de que algo dentro de mí hiciera 'click'."</blockquote>
        `
    },
    "meninas": {
        title: "Cuadro - Lámpara \"Las Meninas\"",
        meta: "PROYECTO #2 • IMPRESIÓN 3D",
        color: "var(--primary-red)",
        body: `
            <img src="img/blog_meninas.jpg" alt="Cuadro lámpara Las Meninas" style="width:100%; max-height:380px; object-fit:cover; border:3px solid #0C0D0F; margin-bottom:20px;">
            <p>Desde que descubrí la impresión 3D hace años, llevo repitiendo el mismo discurso: <em>"Es la nueva revolución, a la altura de Internet"</em>. Evidentemente nadie me ha hecho ni caso a esa frase lapidaria, pero yo sigo erre que erre. Hasta que por fin, conseguí tener una impresora 3D y hacer magia con ella.</p>
            <p>Una de las primeras cosas que hice fue una litofanía, que es… <a href="https://es.wikipedia.org/wiki/Litofan%C3%ADa" target="_blank" rel="noopener noreferrer"><strong>Mejor pásate por la Wikipedia que lo explican mejor que yo</strong></a>. Y como no sabía de qué hacerla, pensé en probar con el cuadro de "Las Meninas" y, si me salía bien, meterlo en un marco del Ikea, con una tira LED y <em>voilà</em>, aquí tenemos mi primer cuadro-lámpara.</p>
            <p>Si quieres hacerte una, prueba a entrar <a href="https://3dwork.io/litofania/" target="_blank" rel="noopener noreferrer"><strong>en esta web</strong></a> para generar la tuya.</p>
        `
    },
    "warai": {
        title: "warai - Hackaton Flutterflow IA",
        meta: "PROYECTO #3 • INTELIGENCIA ARTIFICIAL",
        color: "var(--primary-blue)",
        body: `
            <img src="img/blog_warai.png" alt="Logo de warai" style="width:220px; display:block; margin:0 auto 20px; border:3px solid #0C0D0F;">
            <p>Tenía muchas ganas de probar a hacer una app integrada con la IA. Y cuando vi el anuncio del hackaton de Flutterflow no dudé en que era la excusa perfecta para hacer una pequeña prueba de concepto. Y puestos a tener que usar la IA en la app, probé a usarla para mucho más: tanto el logo, como los colores y el nombre de la app están elegidos tras preguntarle a ChatGPT.</p>
            <p>Tenía claro que quería usar la app para ayudar en el tema de la salud mental. En momentos en los que uno tiene un ataque de ansiedad, necesitas respirar y escuchar buenas palabras que te ayuden y te guíen para salir de ahí. Así que con esa intención desarrollé <strong>warai</strong>. "warai" significa sonrisa en japonés, que es un símbolo universal de la felicidad o del humor. Y esa sonrisa también está reflejada en el logo.</p>
            <p>La app consiste en una serie de preguntas rápidas y una más larga en la que el usuario puede contestar cómo se siente. La app le intentará calmar y guiar, dándole comprensión, y en un lenguaje propio de la edad del usuario.</p>
            <p>No llegué a publicar la app pese a que el MVP funcionaba perfectamente porque creo que el tema de la salud mental es algo con lo que no se debe jugar, y la IA necesitaba más entrenamiento para que sus respuestas fueran confiables. Quizás en el futuro, warai nos acompañe en esos momentos tan chungos.</p>
        `
    },
    "expositor-friends": {
        title: "Expositor Friends",
        meta: "PROYECTO #4 • DISEÑO 3D & IMPRESIÓN",
        color: "var(--primary-red)",
        body: `
            <p>Expositor a medida diseñado para albergar elementos coleccionables, figuras y tazas de la icónica serie de televisión <em>Friends</em>.</p>
            <p>Este proyecto requirió un minucioso trabajo de modelado en CAD (Fusion 360), prestando especial atención a las tolerancias de los encajes físicos, el cálculo del peso que soportaría la estructura y el uso optimizado de soportes de filamento PLA.</p>
            <p><strong>Detalles estéticos:</strong><br>El expositor incluye relieves y formas inspirados en el famoso marco amarillo que decora la mirilla de la puerta del apartamento de Monica, sirviendo como pieza de exposición a la vez que objeto de decoración de alta gama para los fanáticos de la serie.</p>
        `
    },
    "expositor-mario-kart": {
        title: "Expositor Mario Kart",
        meta: "PROYECTO #5 • DISEÑO 3D & IMPRESIÓN",
        color: "var(--primary-yellow)",
        body: `
            <p>Diseño y fabricación aditiva de un expositor temático modular para entusiastas de las consolas de Nintendo, específicamente de la saga de carreras <em>Mario Kart</em>.</p>
            <p>El expositor cuenta con ranuras específicas para guardar mandos inalámbricos, cartuchos de Nintendo Switch y figuras Amiibo decorativas en una sola estructura unificada.</p>
            <p><strong>Optimización de impresión:</strong><br>Diseñado bajo el principio de "diseño para fabricación aditiva" (DfAM) para poder imprimirse con la menor cantidad de filamento de soporte residual posible, reduciendo el residuo plástico y mejorando el acabado superficial final de las juntas y relieves temáticos.</p>
        `
    },
    "build-in-public": {
        title: "El Reto 2024: #buildinpublic",
        meta: "BLOG • MANIFIESTO",
        color: "var(--primary-blue)",
        body: `
            <p><strong>12 meses, 12 proyectos.</strong> Ese es el manifiesto y el gran reto personal y profesional que me propuse para este año. Trabajar bajo la filosofía #buildinpublic significa construir proyectos digitales en abierto, compartiendo con el mundo las métricas, aciertos, tecnologías utilizadas y, sobre todo, los fracasos del camino.</p>
            
            <p><strong>¿Por qué desarrollar en público?</strong></p>
            <ul>
                <li><strong>Foco y accountability:</strong> Exponer públicamente lo que vas a hacer te fuerza a cumplir los plazos autoimpuestos y te aleja de la trampa del perfeccionismo innecesario.</li>
                <li><strong>Validación temprana:</strong> Al hablar sobre el producto desde el primer día, consigues feedback de usuarios reales antes incluso de haber tirado la primera línea de código.</li>
                <li><strong>Comunidad:</strong> Ayuda a tejer redes con otros desarrolladores independientes, creadores NoCode e indie hackers en España y Latinoamérica.</li>
            </ul>
            
            <p>A lo largo de este año he aprendido a balancear el código tradicional (Python, JS) con herramientas ágiles NoCode (Framer, Flutterflow) y de modelado físico en 3D. Este portfolio es el escaparate interactivo de este viaje.</p>
        `
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // --- Mobile Menu Selectors ---
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
    
    // --- Drawer Selectors ---
    const drawer = document.getElementById("drawer");
    const drawerOverlay = document.getElementById("drawer-overlay");
    const drawerClose = document.getElementById("drawer-close");
    const drawerTitle = document.getElementById("drawer-title");
    const drawerMeta = document.getElementById("drawer-meta");
    const drawerBody = document.getElementById("drawer-body");
    const drawerHeaderBar = document.getElementById("drawer-header-bar");
    
    // --- Contact Form Selectors ---
    const contactForm = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success-msg");
    const errorMsg = document.getElementById("form-error-msg");

    // --- Navigation Links for Scroll Spy ---
    const sections = document.querySelectorAll("section, header");
    const navItems = document.querySelectorAll(".nav-links a:not(.nav-cta)");

    // ==========================================
    // 1. Mobile Menu Functionality
    // ==========================================
    const toggleMobileMenu = () => {
        const isOpen = mobileNav.classList.toggle("open");
        mobileMenuToggle.classList.toggle("open");
        document.body.style.overflow = isOpen ? "hidden" : "";
    };

    const closeMobileMenu = () => {
        mobileNav.classList.remove("open");
        mobileMenuToggle.classList.remove("open");
        document.body.style.overflow = "";
    };

    mobileMenuToggle.addEventListener("click", toggleMobileMenu);
    
    mobileNavLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });


    // ==========================================
    // 2. Drawer Open / Close / Hash Routing
    // ==========================================
    const openDrawer = (projectKey) => {
        const data = contentData[projectKey];
        if (!data) return;

        // Populate drawer content
        drawerTitle.textContent = data.title;
        drawerMeta.innerHTML = data.meta;
        drawerHeaderBar.style.backgroundColor = data.color;
        drawerBody.innerHTML = data.body;

        // Open drawer with transitions
        drawerOverlay.classList.add("active");
        drawer.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll

        // Update URL hash without causing a page jump
        if (window.location.hash !== `#proyecto-${projectKey}`) {
            history.pushState(null, null, `#proyecto-${projectKey}`);
        }
    };

    const closeDrawer = () => {
        drawerOverlay.classList.remove("active");
        drawer.classList.remove("active");
        
        // Restore body overflow if mobile nav isn't open
        if (!mobileNav.classList.contains("open")) {
            document.body.style.overflow = "";
        }

        // Reset hash back to portfolio section to preserve position
        history.pushState(null, null, "#proyectos");
    };

    // Card click events
    document.querySelectorAll("[data-project]").forEach(card => {
        card.addEventListener("click", () => {
            const projectKey = card.getAttribute("data-project");
            openDrawer(projectKey);
        });
    });

    drawerClose.addEventListener("click", closeDrawer);
    drawerOverlay.addEventListener("click", closeDrawer);

    // Escape key listener to close drawer
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("active")) {
            closeDrawer();
        }
    });

    // Hash change routing logic
    const handleHashChange = () => {
        const hash = window.location.hash;
        if (hash.startsWith("#proyecto-")) {
            const projectKey = hash.replace("#proyecto-", "");
            openDrawer(projectKey);
        } else if (hash === "#proyectos" && drawer.classList.contains("active")) {
            closeDrawer();
        }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Trigger on initial page load if direct link is used
    handleHashChange();


    // ==========================================
    // 2.5 Blog Category Filter Buttons (Proyectos / Reflexiones / Aficiones)
    // ==========================================
    const catBtns = document.querySelectorAll(".blog-cat-btn");
    const portfolioCards = document.querySelectorAll("#portfolio-grid > [data-category]");
    const filterBar = document.getElementById("portfolio-filter-bar");
    const filterLabel = document.getElementById("portfolio-filter-label");
    const resetFilterBtn = document.getElementById("btn-reset-filter");

    const applyCategoryFilter = (category) => {
        portfolioCards.forEach(card => {
            const match = !category || card.getAttribute("data-category") === category;
            card.style.display = match ? "" : "none";
        });
        if (filterBar && filterLabel) {
            if (category) {
                filterLabel.textContent = `Mostrando categoría: ${category.toUpperCase()}`;
                filterBar.style.display = "flex";
            } else {
                filterBar.style.display = "none";
            }
        }
    };

    catBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const cat = btn.getAttribute("data-filter");
            applyCategoryFilter(cat);
            document.getElementById("portfolio-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    resetFilterBtn?.addEventListener("click", () => applyCategoryFilter(null));

    // ==========================================
    // 3. Scroll Spy (Active Navigation Links)
    // ==========================================
    const scrollSpy = () => {
        let currentSectionId = "inicio";
        const scrollPosition = window.scrollY + 160; // Offset for fixed navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            const href = item.getAttribute("href");
            if (href === `#${currentSectionId}`) {
                item.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", scrollSpy);
    scrollSpy(); // Initial call


    // ==========================================
    // 4. Contact Form Real (FormSubmit.co AJAX -> info@sivisestudio.es, 0 €/mes)
    // ==========================================
    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Protección anti-spam (honeypot)
            const honey = document.getElementById("form-honey");
            if (honey && honey.value) return;

            const submitBtn = contactForm.querySelector(".submit-btn");
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Enviando...";
            submitBtn.disabled = true;

            successMsg.style.display = "none";
            errorMsg.style.display = "none";

            const payload = {
                name: document.getElementById("form-name").value.trim(),
                email: document.getElementById("form-email").value.trim(),
                message: document.getElementById("form-message").value.trim(),
                _subject: "Nueva consulta desde www.sivisestudio.es",
                _template: "table",
                _captcha: "false"
            };

            try {
                const resp = await fetch("https://formsubmit.co/ajax/info@sivisestudio.es", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                });
                const data = await resp.json();
                if (resp.ok && (data.success === "true" || data.success === true)) {
                    successMsg.style.display = "block";
                    contactForm.reset();
                } else {
                    errorMsg.style.display = "block";
                }
            } catch (_err) {
                errorMsg.style.display = "block";
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
