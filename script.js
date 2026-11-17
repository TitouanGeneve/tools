// Les fiches sont centralisées ici pour faciliter la recherche et le filtrage.
const tools = [{
        name: "Figma", category: "Design",
        description: "Conçois des interfaces et des prototypes interactifs directement dans le navigateur. Collabore en temps réel et partage facilement tes maquettes.",
        url: "https://www.figma.com",
        steps: ["Crée un compte gratuit sur Figma et ouvre un nouveau fichier Design.", "Choisis une taille d’écran et dessine tes écrans avec les formes, textes et composants.", "Relie les écrans dans l’onglet Prototype pour simuler la navigation.", "Partage le lien de consultation avec ton équipe ou ton enseignant."],
        price: "Offre gratuite, options payantes", platform: "Web, Windows, macOS", level: "Débutant",
        bts: "Maquettes et prototypes d’applications pour les projets SLAM, recueil du besoin en E5/E6 et présentation du portfolio."
      },
      {
        name: "Codewars", category: "Code & apprentissage",
        description: "Entraîne-toi à programmer avec des défis appelés kata, classés par langage et difficulté. Compare plusieurs solutions et progresse à ton rythme.",
        url: "https://www.codewars.com",
        steps: ["Crée un compte et sélectionne un langage que tu apprends.", "Choisis un kata de niveau adapté, par exemple 8 kyu pour commencer.", "Écris ta solution dans l’éditeur puis lance les tests.", "Valide le kata et consulte d’autres solutions pour découvrir de nouvelles approches."],
        price: "Gratuit, options payantes", platform: "Web", level: "Débutant à avancé",
        bts: "Réviser les bases en Python, Java, JavaScript ou C# et s’entraîner à décomposer un problème avant un TP ou une épreuve."
      },
      {
        name: "Microsoft C#", category: "Code & apprentissage",
        description: "Découvre C#, un langage moderne de l’écosystème .NET. La documentation officielle propose des tutoriels, exemples et références.",
        url: "https://dotnet.microsoft.com/fr-fr/languages/csharp",
        steps: ["Consulte les tutoriels C# officiels et choisis un parcours pour débuter.", "Installe le SDK .NET adapté à ton système et un éditeur comme Visual Studio ou VS Code.", "Crée un projet console avec la commande dotnet new console.", "Lance le programme avec dotnet run, puis expérimente avec les exemples."],
        price: "Langage et SDK gratuits", platform: "Windows, macOS, Linux, Web", level: "Débutant à avancé",
        bts: "Créer des applications et services pour les projets SLAM, apprendre la programmation orientée objet et documenter ses choix en E5/E6."
      },
      {
        name: "Syntaxe Markdown", category: "Documentation",
        description: "Markdown est une syntaxe légère pour mettre en forme du texte avec des caractères simples. Elle est utilisée dans les README, notes et documentations techniques.",
        url: "https://www.markdownguide.org",
        steps: ["Parcours le guide de démarrage pour repérer les titres, listes, liens et blocs de code.", "Crée un fichier nommé README.md dans ton projet.", "Rédige les consignes d’installation et d’utilisation avec la syntaxe Markdown.", "Prévisualise le fichier dans ton éditeur ou sur la plateforme où tu le publies."],
        price: "Gratuit", platform: "Web, Windows, macOS, Linux", level: "Débutant",
        bts: "Rédiger des README clairs, documenter des procédures en SLAM/SISR et préparer des supports ou fiches de veille pour E4/E5/E6."
      },
      {
        name: "Formspree", category: "Web & hébergement",
        description: "Reçois les messages d’un formulaire de site statique sans installer de serveur. Configure un formulaire HTML qui transmet les soumissions au service.",
        url: "https://formspree.io",
        steps: ["Crée un compte et démarre un nouveau formulaire.", "Ajoute l’adresse de réception et vérifie-la si le service le demande.", "Copie l’adresse de soumission fournie dans l’attribut action d’un formulaire HTML.", "Publie ton site et teste l’envoi avec un message non sensible."],
        price: "Offre gratuite limitée, forfaits payants", platform: "Web", level: "Intermédiaire",
        bts: "Ajouter un formulaire de contact à un projet vitrine ou portfolio et comprendre l’intégration d’un service externe côté web."
      },
      {
        name: "GitHub Education", category: "Code & apprentissage",
        description: "Le programme GitHub Education propose des ressources et avantages destinés aux étudiants et aux enseignants. L’accès aux offres partenaires dépend de l’éligibilité.",
        url: "https://education.github.com",
        steps: ["Connecte-toi avec ton compte GitHub ou crée-en un.", "Ouvre la page GitHub Education et demande la vérification de ton statut étudiant.", "Fournis les justificatifs demandés par la plateforme.", "Une fois accepté, consulte le Student Developer Pack et active uniquement les offres utiles."],
        price: "Gratuit pour les étudiants éligibles", platform: "Web", level: "Débutant",
        bts: "Découvrir des ressources de formation et des outils complémentaires pour les projets, la veille et le portfolio, selon l’éligibilité."
      },
      {
        name: "Visual Studio", category: "Éditeurs & IDE",
        description: "Un environnement de développement intégré complet, particulièrement adapté à .NET et C#. Il inclut des outils de débogage, de test et de gestion de projets.",
        url: "https://visualstudio.microsoft.com/fr",
        steps: ["Télécharge l’édition Community pour un usage individuel ou scolaire éligible.", "Dans l’installateur, sélectionne la charge de travail correspondant à ton projet, par exemple .NET.", "Crée un projet depuis l’écran de démarrage et choisis un modèle adapté.", "Écris ton code, lance-le avec F5 et utilise les points d’arrêt pour le déboguer."],
        price: "Community gratuite sous conditions, éditions payantes", platform: "Windows", level: "Débutant à avancé",
        bts: "Développer et déboguer des applications .NET en SLAM, réaliser des TP et préparer des démonstrations de projets."
      },
      {
        name: "Visual Studio Code", category: "Éditeurs & IDE",
        description: "Un éditeur de code léger et personnalisable avec extensions, terminal intégré et outils Git. Il prend en charge de nombreux langages et environnements.",
        url: "https://code.visualstudio.com",
        steps: ["Télécharge et installe VS Code pour ton système.", "Ouvre le dossier de ton projet plutôt qu’un fichier isolé.", "Installe les extensions utiles à ton langage ou à ton environnement.", "Utilise le terminal intégré pour exécuter ton projet et l’onglet Source Control pour suivre les changements."],
        price: "Gratuit", platform: "Windows, macOS, Linux, Web", level: "Débutant à avancé",
        bts: "Éditeur polyvalent pour les TP SLAM et SISR, scripts, projets web, Git, documentation et préparation de supports E4/E5/E6."
      },
      {
        name: "Notepad++", category: "Éditeurs & IDE",
        description: "Un éditeur de texte et de code léger pour Windows, avec coloration syntaxique et onglets. Il convient pour modifier rapidement des fichiers texte ou de configuration.",
        url: "https://notepad-plus-plus.org",
        steps: ["Télécharge l’installateur depuis le site officiel et installe l’application.", "Ouvre un fichier existant ou crée un nouveau document.", "Choisis le langage dans le menu Langage pour activer la coloration syntaxique.", "Enregistre le fichier avec son extension appropriée, par exemple .html ou .txt."],
        price: "Gratuit et open source", platform: "Windows", level: "Débutant",
        bts: "Modifier rapidement des scripts, fichiers de configuration et extraits de code pendant les TP, notamment en SISR."
      },
      {
        name: "GitLab", category: "Versioning",
        description: "Une plateforme de gestion de dépôts Git qui rassemble code, demandes de fusion, tickets et automatisation CI/CD. Elle accompagne les projets individuels et en équipe.",
        url: "https://gitlab.com",
        steps: ["Crée un compte et un nouveau projet GitLab.", "Clone le dépôt sur ton ordinateur ou ajoute un dépôt local existant.", "Enregistre tes changements dans des commits et envoie-les avec push.", "Utilise les issues et les merge requests pour organiser et relire le travail d’équipe."],
        price: "Offre gratuite, forfaits payants", platform: "Web, Windows, macOS, Linux", level: "Intermédiaire",
        bts: "Gérer les versions et le travail en équipe, organiser les tâches de projet et découvrir l’intégration continue en SLAM/SISR."
      },
      {
        name: "Codeberg", category: "Versioning",
        description: "Une forge collaborative à but non lucratif pour héberger des dépôts Git et contribuer à des projets open source. Elle utilise Forgejo et met l’accent sur les logiciels libres.",
        url: "https://codeberg.org",
        steps: ["Crée un compte puis un dépôt, public ou privé selon ton besoin.", "Installe Git si nécessaire et configure ton nom et ton adresse e-mail.", "Clone le dépôt ou relie-le à ton projet local avec l’adresse fournie.", "Publie tes commits et utilise les tickets ou demandes de fusion pour collaborer."],
        price: "Gratuit", platform: "Web, Windows, macOS, Linux", level: "Intermédiaire",
        bts: "Héberger des projets Git, participer à l’open source et comparer différentes forges pour sa veille technologique."
      },
      {
        name: "Domaines .tech", category: "Web & hébergement",
        description: "L’extension .tech permet de choisir une adresse web liée à la technologie ou au numérique. L’enregistrement et le renouvellement se font auprès d’un bureau d’enregistrement.",
        url: "https://get.tech",
        steps: ["Recherche un nom court, lisible et disponible sur le site.", "Compare le prix initial avec le tarif de renouvellement et les conditions.", "Choisis une durée et renseigne les coordonnées demandées.", "Configure les DNS pour relier le domaine à ton site ou à ton hébergeur."],
        price: "Payant, prix et renouvellement variables", platform: "Web", level: "Intermédiaire",
        bts: "Donner une adresse personnalisée à un portfolio ou projet web et apprendre les bases des noms de domaine et du DNS en SISR."
      },
      {
        name: "Namecheap", category: "Web & hébergement",
        description: "Un bureau d’enregistrement de noms de domaine qui propose aussi des services d’hébergement et de gestion DNS. Vérifie les tarifs de renouvellement avant de commander.",
        url: "https://www.namecheap.com",
        steps: ["Recherche un nom de domaine et vérifie sa disponibilité.", "Compare les extensions, les prix de renouvellement et les options proposées.", "Crée un compte pour enregistrer le domaine choisi.", "Configure les serveurs DNS ou enregistrements nécessaires chez ton hébergeur."],
        price: "Domaines et services payants", platform: "Web", level: "Intermédiaire",
        bts: "Acheter et configurer un domaine pour un projet ou un portfolio, puis pratiquer la gestion DNS et l’hébergement."
      },
      {
        name: "Name.com", category: "Web & hébergement",
        description: "Un service d’enregistrement de domaines et de gestion DNS. Il permet de rechercher une adresse disponible et de la relier à un site.",
        url: "https://www.name.com",
        steps: ["Recherche le domaine souhaité et vérifie sa disponibilité.", "Consulte le prix d’achat, le renouvellement et les éventuelles options.", "Enregistre le nom depuis ton compte.", "Ajoute ou modifie les entrées DNS pour pointer vers ton hébergement."],
        price: "Domaines et services payants", platform: "Web", level: "Intermédiaire",
        bts: "Mettre en pratique les notions de domaine, DNS et hébergement pour un projet web en SLAM ou un TP réseau en SISR."
      },
      {
        name: "Trello", category: "Gestion de projet",
        description: "Un outil visuel de gestion de projet basé sur des tableaux, listes et cartes. Il aide à répartir les tâches et à suivre leur avancement.",
        url: "https://trello.com",
        steps: ["Crée un espace de travail et un tableau pour ton projet.", "Ajoute des listes simples comme « À faire », « En cours » et « Terminé ».", "Crée une carte par tâche, avec un responsable et une échéance si nécessaire.", "Déplace les cartes au fil de l’avancement et fais le point avec l’équipe."],
        price: "Offre gratuite, forfaits payants", platform: "Web, Windows, macOS, iOS, Android", level: "Débutant",
        bts: "Organiser les tâches de groupe, planifier les étapes d’un projet et suivre la préparation des livrables E5/E6."
      },
      {
        name: "Git", category: "Versioning",
        description: "Git est un système de gestion de versions distribué qui garde l’historique des fichiers d’un projet. Il permet de travailler en local et de partager ensuite les changements avec une forge comme GitHub ou GitLab.",
        url: "https://git-scm.com",
        steps: ["Télécharge et installe Git pour ton système.", "Configure ton nom et ton adresse e-mail avec git config.", "Dans ton projet, lance git init ou clone un dépôt existant.", "Ajoute tes fichiers, crée un commit, puis relie le projet à un dépôt distant si tu travailles en équipe."],
        price: "Gratuit et open source", platform: "Windows, macOS, Linux", level: "Intermédiaire",
        bts: "Indispensable pour versionner les projets SLAM et SISR, travailler en équipe et conserver un historique clair pour les dossiers E5/E6."
      },
      {
        name: "GitHub Desktop", category: "Versioning",
        description: "Une application graphique pour utiliser GitHub et Git sans passer uniquement par la ligne de commande. Elle permet de consulter les changements, créer des commits et synchroniser un dépôt.",
        url: "https://desktop.github.com",
        steps: ["Télécharge et installe GitHub Desktop, puis connecte-toi à ton compte GitHub.", "Clone un dépôt existant ou crée un dépôt local.", "Modifie les fichiers dans ton éditeur et vérifie les changements affichés.", "Rédige un message de commit, valide les changements puis publie ou synchronise le dépôt."],
        price: "Gratuit", platform: "Windows, macOS", level: "Débutant",
        bts: "Prendre en main Git visuellement, sauvegarder les versions d’un projet et collaborer sur un portfolio ou un projet d’équipe."
      },
      {
        name: "GitHub", category: "Versioning",
        description: "Une plateforme d’hébergement et de collaboration autour de Git. Les dépôts, issues et demandes de fusion permettent de suivre le code et de travailler en équipe.",
        url: "https://github.com",
        steps: ["Crée un compte puis un dépôt avec un README.", "Clone le dépôt avec Git ou ouvre-le dans GitHub Desktop.", "Enregistre tes changements dans des commits et pousse-les sur le dépôt distant.", "Utilise les issues et pull requests pour proposer, suivre et relire les changements."],
        price: "Offre gratuite, options payantes", platform: "Web, Windows, macOS, Linux", level: "Débutant à avancé",
        bts: "Versionner les projets, collaborer, publier un portfolio et partager les réalisations utiles aux épreuves E4/E5/E6."
      }
    ];

    const logoFiles = {
      "Figma": "figma.svg",
      "Codewars": "codewars.svg",
      "Microsoft C#": "csharp.svg",
      "Syntaxe Markdown": "markdown.svg",
      "Formspree": "formspree.svg",
      "GitHub Education": "github.svg",
      "Visual Studio": "visualstudio.svg",
      "Visual Studio Code": "vscode.svg",
      "Notepad++": "notepadplusplus.svg",
      "GitLab": "gitlab.svg",
      "Codeberg": "codeberg.svg",
      "Domaines .tech": "gettech.ico",
      "Namecheap": "namecheap.svg",
      "Name.com": "namecom.ico",
      "Trello": "trello.svg",
      "Git": "git.svg",
      "GitHub Desktop": "github.svg",
      "GitHub": "github.svg"
    };

    function renderToolLogo(tool) {
      const file = logoFiles[tool.name];
      const tileClass = file === "github.svg" ? " tool-icon-light" : "";
      return `<span class="tool-icon${tileClass}" aria-hidden="true">
        <img class="app-logo" src="logos/${file}" alt="">
      </span>`;
    }

    const grid = document.querySelector("#tool-grid");
    const filters = document.querySelector("#filters");
    const searchInput = document.querySelector("#tool-search");
    const resultCount = document.querySelector("#result-count");
    const dialog = document.querySelector("#tool-dialog");
    const dialogContent = document.querySelector("#dialog-content");
    const backToTop = document.querySelector("#back-to-top");
    let activeCategory = "Tous";
    let previouslyFocused = null;

    const categories = ["Tous", ...new Set(tools.map((tool) => tool.category))];

    function renderFilters() {
      filters.innerHTML = categories.map((category) => `
        <button class="filter-button" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
          ${category}${category === "Tous" ? ` (${tools.length})` : ""}
        </button>
      `).join("");
    }

    function getVisibleTools() {
      const query = searchInput.value.trim().toLocaleLowerCase("fr");
      return tools.filter((tool) => {
        const matchesCategory = activeCategory === "Tous" || tool.category === activeCategory;
        const searchable = `${tool.name} ${tool.category} ${tool.description} ${tool.bts}`.toLocaleLowerCase("fr");
        return matchesCategory && searchable.includes(query);
      });
    }

    function renderTools() {
      const visibleTools = getVisibleTools();
      resultCount.textContent = `${visibleTools.length} outil${visibleTools.length > 1 ? "s" : ""}`;
      if (!visibleTools.length) {
        grid.innerHTML = '<p class="empty-state">Aucun outil ne correspond à ta recherche. Essaie un autre mot ou une autre catégorie.</p>';
        return;
      }
      grid.innerHTML = visibleTools.map((tool) => {
        const index = tools.indexOf(tool);
        return `
          <button class="tool-card" type="button" data-tool-index="${index}" aria-haspopup="dialog" aria-label="Découvrir ${tool.name}, catégorie ${tool.category}">
            <span class="card-top">
              ${renderToolLogo(tool)}
              <span class="category-tag">${tool.category}</span>
            </span>
            <span class="tool-card-title">${tool.name}</span>
            <span class="tool-card-description">${tool.description}</span>
            <span class="card-action">Voir la fiche <span aria-hidden="true">→</span></span>
          </button>
        `;
      }).join("");
    }

    function openTool(index, trigger) {
      const tool = tools[index];
      if (!tool) return;
      previouslyFocused = trigger;
      dialogContent.innerHTML = `
        <div class="dialog-heading">
          <div class="dialog-title-wrap">
            ${renderToolLogo(tool)}
            <div>
              <h2 id="dialog-title">${tool.name}</h2>
              <p class="dialog-category">${tool.category}</p>
            </div>
          </div>
          <button class="close-dialog" type="button" aria-label="Fermer la fiche">✕</button>
        </div>
        <p class="dialog-description">${tool.description}</p>
        <h3>Comment démarrer</h3>
        <ol class="steps">${tool.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
        <h3>Infos essentielles</h3>
        <dl class="facts">
          <div class="fact"><dt>Tarif</dt><dd>${tool.price}</dd></div>
          <div class="fact"><dt>Plateforme</dt><dd>${tool.platform}</dd></div>
          <div class="fact"><dt>Niveau</dt><dd>${tool.level}</dd></div>
        </dl>
        <h3>À quoi ça sert en BTS SIO ?</h3>
        <p class="usefulness">${tool.bts}</p>
        <div class="dialog-actions">
          <a class="visit-link" href="${tool.url}" target="_blank" rel="noopener noreferrer">
            Visiter le site <span aria-hidden="true">↗</span><span class="skip-link"> (ouvre un nouvel onglet)</span>
          </a>
        </div>
      `;
      dialog.showModal();
      dialog.querySelector(".close-dialog").focus();
    }

    renderFilters();
    renderTools();

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");
      if (!button) return;
      activeCategory = button.dataset.category;
      renderFilters();
      renderTools();
      filters.querySelector(`[data-category="${CSS.escape(activeCategory)}"]`).focus();
    });

    searchInput.addEventListener("input", renderTools);
    grid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-tool-index]");
      if (card) openTool(Number(card.dataset.toolIndex), card);
    });

    dialog.addEventListener("click", (event) => {
      if (event.target.closest(".close-dialog")) dialog.close();
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    });

    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    }, { passive: true });