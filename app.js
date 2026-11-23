// Sivise Studio — SPA Logic (Mondrian Clásico Style)

// --- Database of Projects & Blog posts ---
const contentData = {
    "abonoteatro": {
        title: "Abonoteatro al día",
        meta: "PROYECTO #1 • BOT & APP",
        color: "var(--primary-yellow)",
        body: `
            <p>Programar sirve, sobre todo, para solucionar problemas del día a día. Y gracias a una complicación, volví a programar después de muchos años, consiguiendo que más de 8.000 personas se suscribieran a mi canal de Telegram y mi primera app tuviera más de 2.000 descargas en sus pocas semanas de vida.</p>
            <p>Tras muchos años sin programar, con muchas ideas en la cabeza y con una crisis personal tremenda, este proyecto me ayudó a salir del pozo en el que estaba y me volvió a conectar con el niño que quería programar.</p>
            
            <blockquote>"Lo que empezó siendo un sideproject de automatización personal se convirtió en la fuente de información de una comunidad entera en Madrid."</blockquote>
            
            <p><strong>¿Qué es Abonoteatro?</strong><br>Abonoteatro es un bono anual en Madrid que te permite comprar entradas de cine, teatro, espectáculos y musicales por tan solo 3,50€ por entrada. Un chollo absoluto.</p>
            <p>A principios de 2023 empezamos a usarlo en casa, pero nos dimos cuenta de que era casi imposible enterarse de cuándo publicaban nuevos eventos de alta demanda antes de que se agotaran. Para solucionarlo, creé un pequeño script en Python que monitorizaba su web y enviaba alertas automáticas a un canal público de Telegram. El canal creció de forma orgánica y masiva, superando los 8.000 suscriptores.</p>
            
            <p>En verano de 2023 decidí dar el paso de crear una aplicación completa. Aprendí Flutterflow mediante cursos de la comunidad de NoCodeHackers, diseñé la app desde cero y la publiqué en las tiendas oficiales. Fue un éxito rotundo: más de 2.000 descargas en apenas dos semanas.</p>
            
            <p><strong>El cierre y los aprendizajes</strong><br>Por cuestiones de políticas de uso de datos de Abonoteatro y para no arriesgar mi suscripción personal, decidí apagar el bot y retirar la app de las tiendas de forma voluntaria. Aunque fue un final agridulce, este proyecto fue el detonante para reconectarme profesionalmente con el software y la creación de MVP digitales independientes.</p>
        `
    },
    "meninas": {
        title: "Cuadro - Lámpara \"Las Meninas\"",
        meta: "PROYECTO #2 • IMPRESIÓN 3D",
        color: "var(--primary-red)",
        body: `
            <p>El mejor regalo que se le puede hacer a alguien que adora el cuadro de "Las Meninas" es una lámpara-cuadro. Ilumina el salón y el alma.</p>
            <p>Desde que descubrí la impresión 3D hace años, llevo repitiendo la misma frase: <em>"Es la nueva revolución industrial, a la altura de lo que fue Internet"</em>. Después de mucha experimentación personal y tras adquirir mi primera impresora, empecé a fabricar piezas funcionales y artísticas.</p>
            
            <p><strong>¿Cómo funciona el proceso?</strong><br>Una litofanía es una proyección tridimensional de una imagen en escala de grises. Mediante la variación del grosor del plástico extruido, las zonas más gruesas bloquean la luz y las delgadas la dejan pasar, generando una imagen fotográfica en blanco y negro al iluminarse a contraluz.</p>
            
            <p>Para este proyecto:</p>
            <ul>
                <li>Procesé la imagen del cuadro de "Las Meninas" de Velázquez para adaptarlo a un perfil litofánico óptimo.</li>
                <li>Diseñé marcos y soportes estructurales profundos en Fusion 360 adaptados al tamaño de los marcos estándar Ribba de Ikea.</li>
                <li>Monté un sistema interno de retroiluminación LED con distribución de luz difusa para evitar puntos ciegos en la litofanía.</li>
            </ul>
            <p>El resultado es una pieza de diseño única que une las artes clásicas, el modelado digital y la fabricación aditiva.</p>
        `
    },
    "warai": {
        title: "warai - Hackaton Flutterflow IA",
        meta: "PROYECTO #3 • INTELIGENCIA ARTIFICIAL",
        color: "var(--primary-blue)",
        body: `
            <p>Que a los 42 años siendo informático aún no hubiera participado en ningún hackaton, tenía delito. Así que justo antes de pasar a la versión 4.3 de mi carrera, decidí inscribirme en el <em>"AI for Good Hackaton"</em> organizado por la comunidad global de Flutterflow.</p>
            <p>El objetivo del hackaton era crear soluciones que aportaran valor a la sociedad utilizando inteligencia artificial. Diseñé <strong>warai</strong> ("sonrisa" en japonés) como un bot de acompañamiento mental en situaciones de crisis de ansiedad leve.</p>
            
            <p><strong>El desarrollo con Inteligencia Artificial:</strong></p>
            <p>Decidí ir a por todas con la IA y dejarme guiar por ella en múltiples aspectos del branding y diseño:</p>
            <ul>
                <li>El nombre, la combinación cromática de la app y la descripción del logotipo fueron creados en base a prompts refinados con ChatGPT.</li>
                <li>El logotipo final se generó y depuró con herramientas de generación de imágenes vectoriales basadas en IA.</li>
                <li>La app hace llamadas a la API de OpenAI para analizar un prompt libre en el que el usuario describe detalladamente su estado emocional, y devuelve un mensaje de guía de respiración, calma y palabras empáticas adaptadas a la edad indicada por el usuario.</li>
            </ul>
            <p>Aunque el MVP funcionó a la perfección técnicamente, decidí no publicarla en producción porque la salud mental es un tema delicado que requiere alta precisión y consideré que la IA requería de mayor supervisión profesional. Sin embargo, demostró la viabilidad de crear prototipos de apps con IA en tiempo récord.</p>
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
