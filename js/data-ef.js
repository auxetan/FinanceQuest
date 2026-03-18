// FinanceQuest - Categories E & F: Droit & Régulation + Finance d'entreprise (16 notions)
(function() {
  const notions = [
    // CATEGORY E - DROIT & RÉGULATION (8 notions)
    {
      id: "antitrust",
      title_fr: "Droit antitrust et politique de concurrence",
      title_en: "Antitrust Law and Competition Policy",
      category: "E",
      subcategory: "Droit",
      difficulty: 3,
      prerequisites: [],
      definition_fr: "Le droit antitrust (ou droit de la concurrence) est l'ensemble des règles juridiques visant à prévenir et à sanctionner les pratiques anticoncurrentielles et les concentrations susceptibles de restreindre la concurrence sur un marché. Aux États-Unis, la Sherman Act de 1890 constitue le fondement du droit antitrust, complétée par le Clayton Act de 1914 qui cible les comportements discriminatoires et les fusions-acquisitions. En Europe, les articles 101 et 102 du Traité sur le fonctionnement de l'Union européenne (TFUE) prohibent respectivement les ententes entre entreprises et l'abus de position dominante. Le contrôle des concentrations s'effectue via le Règlement (CE) n°139/2004 qui soumet les opérations de fusion dépassant certains seuils à l'approbation de la Commission européenne. Les autorités antitrust disposent de pouvoirs d'investigation importants, peuvent imposer des mesures comportementales ou structurelles, et prononcer des amendes substantielles pouvant atteindre 10% du chiffre d'affaires mondial.",
      definition_en: "Antitrust law (or competition law) comprises the legal rules designed to prevent and sanction anticompetitive practices and concentrations likely to restrict competition in a market. In the United States, the Sherman Act of 1890 forms the foundation of antitrust law, supplemented by the Clayton Act of 1914 which targets discriminatory conduct and mergers. In Europe, Articles 101 and 102 of the Treaty on the Functioning of the European Union (TFEU) prohibit cartels and abuse of dominance respectively. Merger control operates through Regulation (EC) 139/2004 which subjects concentrations exceeding certain thresholds to European Commission approval. Antitrust authorities possess substantial investigative powers, can impose behavioral or structural remedies, and impose significant fines reaching 10% of worldwide turnover.",
      key_terms: [
        { fr: "entente", en: "cartel" },
        { fr: "position dominante", en: "dominance" },
        { fr: "seuil de notification", en: "notification threshold" },
        { fr: "clément", en: "leniency" },
        { fr: "amendes pecuniaires", en: "pecuniary fines" },
        { fr: "contrôle des concentrations", en: "merger control" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel acte législatif forme le fondement du droit antitrust américain ?",
          question_en: "Which legislative act forms the foundation of US antitrust law?",
          options: [
            { text_fr: "Clayton Act", text_en: "Clayton Act", correct: false },
            { text_fr: "Sherman Act", text_en: "Sherman Act", correct: true },
            { text_fr: "FTC Act", text_en: "FTC Act", correct: false },
            { text_fr: "Robinson-Patman Act", text_en: "Robinson-Patman Act", correct: false }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Le Règlement (CE) 139/2004 s'applique à toutes les fusions sans restriction de seuil.",
          statement_en: "Regulation (EC) 139/2004 applies to all mergers without threshold restrictions.",
          correct: false,
          explanation_fr: "Le règlement s'applique uniquement aux concentrations dépassant les seuils de chiffre d'affaires définis (EUR 5 milliards de CA combiné).",
          explanation_en: "The regulation applies only to concentrations exceeding defined turnover thresholds (EUR 5 billion combined turnover)."
        },
        {
          type: "association",
          question_fr: "Associez les dispositions aux juridictions:",
          question_en: "Match the provisions to the jurisdictions:",
          pairs: [
            { item_fr: "Sherman Act", item_en: "Sherman Act", match_fr: "États-Unis", match_en: "United States" },
            { item_fr: "Art. 101 TFUE", item_en: "Art. 101 TFEU", match_fr: "Union européenne", match_en: "European Union" },
            { item_fr: "Competition Act", item_en: "Competition Act", match_fr: "Canada", match_en: "Canada" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Trois compagnies aériennes fixent secrètement les prix des billets sur les routes transpacifiques. Quel article TFUE s'applique ?",
          question_en: "Three airlines secretly fix ticket prices on transpacific routes. Which TFEU article applies?",
          answer_fr: "Article 101 TFUE (ententes)",
          answer_en: "Article 101 TFEU (cartels)"
        },
        {
          type: "texte_trous",
          text_fr: "Le Clayton Act de ___ cible notamment les ___ potentiellement ___ et les pratiques ___.",
          text_en: "The Clayton Act of ___ targets notably ___ potentially ___ and ___ practices.",
          blanks: [
            { answer_fr: "1914", answer_en: "1914" },
            { answer_fr: "fusions", answer_en: "mergers" },
            { answer_fr: "anticoncurrentielles", answer_en: "anticompetitive" },
            { answer_fr: "discriminatoires", answer_en: "discriminatory" }
          ]
        }
      ],
      fun_fact: "La Sherman Act a été promulguée en 1890, bien avant la création de la Federal Trade Commission (1914), ce qui en fait l'une des lois antitrust les plus anciennes du monde encore en vigueur.",
      real_world_example: "En 2020, l'UE a infligé une amende record de 750 millions d'euros à Aspen Pharma pour abus de position dominante en maintenant artificiellement les prix des médicaments anticancéreux."
    },
    {
      id: "abus_position",
      title_fr: "Abus de position dominante",
      title_en: "Abuse of Dominance",
      category: "E",
      subcategory: "Droit",
      difficulty: 3,
      prerequisites: ["antitrust"],
      definition_fr: "L'abus de position dominante interdit à une entreprise en position dominante sur un marché pertinent d'exploiter cette situation de manière déloyale. Une position dominante existe généralement lorsqu'une entreprise détient une part de marché supérieure à 40-50%, mais le pourcentage exact dépend du contexte et de la structure du marché. L'abus peut prendre diverses formes : pratiques tarifaires excessives, refus de servir les clients, discrimination entre partenaires commerciaux, pratiques d'éviction, ou obligations de compatibilité restrictives. L'article 102 du TFUE interdit ces abus. La délimitation du marché pertinent (géographique et de produit) est cruciale pour établir la position dominante. Les autorités de concurrence examinent des critères tels que la part de marché, les barrières à l'entrée, le pouvoir continu d'augmenter les prix, et l'absence de concurrence significative. Les sanctions peuvent inclure des amendes jusqu'à 10% du chiffre d'affaires mondial et des ordonnances de cessation.",
      definition_en: "Abuse of dominance prohibits an undertaking in a dominant position on a relevant market from exploiting that situation in an unfair manner. A dominant position generally exists when an undertaking holds a market share exceeding 40-50%, but the exact percentage depends on context and market structure. Abuse can take various forms: excessive pricing, refusal to serve customers, discrimination between commercial partners, exclusionary practices, or restrictive compatibility obligations. Article 102 TFEU prohibits such abuses. Defining the relevant market (geographic and product) is crucial for establishing dominance. Competition authorities examine criteria such as market share, barriers to entry, ability to sustain price increases, and absence of significant competition. Sanctions can include fines up to 10% of worldwide turnover and cease-and-desist orders.",
      key_terms: [
        { fr: "marché pertinent", en: "relevant market" },
        { fr: "barrières à l'entrée", en: "barriers to entry" },
        { fr: "refus de servir", en: "refusal to supply" },
        { fr: "discrimination", en: "discrimination" },
        { fr: "clause exclusive", en: "exclusive clause" },
        { fr: "pratique d'éviction", en: "exclusionary conduct" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel pourcentage de part de marché établit généralement une position dominante ?",
          question_en: "What market share percentage generally establishes dominance?",
          options: [
            { text_fr: "Au-dessus de 20%", text_en: "Above 20%", correct: false },
            { text_fr: "Au-dessus de 40-50%", text_en: "Above 40-50%", correct: true },
            { text_fr: "Au-dessus de 80%", text_en: "Above 80%", correct: false },
            { text_fr: "Au-dessus de 100%", text_en: "Above 100%", correct: false }
          ]
        },
        {
          type: "scenario",
          question_fr: "Google fixe le coût par clic pour les annonces 25% plus haut pour les nouveaux concurrents. Quel abus est possible ?",
          question_en: "Google sets cost-per-click for ads 25% higher for new competitors. What abuse is possible?",
          answer_fr: "Discrimination tarifaire / pratique d'éviction",
          answer_en: "Price discrimination / exclusionary conduct"
        },
        {
          type: "vrai_faux",
          statement_fr: "Une part de marché de 35% suffit toujours à établir une position dominante.",
          statement_en: "A 35% market share always establishes dominance.",
          correct: false,
          explanation_fr: "La part de marché doit généralement dépasser 40-50%, mais le contexte du marché est décisif.",
          explanation_en: "Market share must generally exceed 40-50%, but market context is decisive."
        },
        {
          type: "association",
          question_fr: "Associez les formes d'abus:",
          question_en: "Match the forms of abuse:",
          pairs: [
            { item_fr: "Refus de servir", item_en: "Refusal to supply", match_fr: "Empêcher concurrents d'accéder aux inputs", match_en: "Prevent competitors from accessing inputs" },
            { item_fr: "Prix excessif", item_en: "Excessive pricing", match_fr: "Exploiter les clients captifs", match_en: "Exploit captive customers" },
            { item_fr: "Vente liée", item_en: "Tying", match_fr: "Conditionner accès produit A à achat produit B", match_en: "Condition access to product A on purchase of product B" }
          ]
        },
        {
          type: "calcul",
          question_fr: "Un marché compte 5 entreprises avec parts de marché: 42%, 28%, 15%, 10%, 5%. Laquelle pourrait être en position dominante ?",
          question_en: "A market has 5 firms with market shares: 42%, 28%, 15%, 10%, 5%. Which could be in a dominant position?",
          answer_fr: "L'entreprise avec 42% (au-dessus du seuil de 40-50%)",
          answer_en: "The firm with 42% (above the 40-50% threshold)"
        }
      ],
      fun_fact: "Google a reçu une amende de 4,3 milliards d'euros en 2018 de la part de la Commission européenne pour abus de position dominante dans les services de recherche mobile, la plus grande amende antitrust jamais infligée à l'époque.",
      real_world_example: "En 2019, la Commission européenne a condamné Intel à payer 110 millions d'euros pour avoir versé des remises exclusives à des fabricants de PC pour qu'ils réduisent ou éliminent les offres de processeurs concurrents d'AMD."
    },
    {
      id: "regulateurs",
      title_fr: "Les autorités de régulation financière",
      title_en: "Financial Regulatory Authorities",
      category: "E",
      subcategory: "Régulation",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "Les autorités de régulation financière sont des organismes indépendants chargés de superviser les marchés financiers, les institutions de crédit, et les assureurs pour assurer la stabilité financière et la protection des consommateurs. Aux États-Unis, la Securities and Exchange Commission (SEC) régule les marchés des valeurs mobilières et les sociétés cotées, la Commodity Futures Trading Commission (CFTC) supervise les marchés de dérivés, et la Federal Reserve supervise les banques de taille systémique. En Europe, l'Autorité bancaire européenne (ABE), l'Autorité des marchés financiers européenne (ESMA) et l'Autorité européenne des assurances et des pensions professionnelles (AEAPP) coordonnent la régulation au niveau européen, tandis que chaque État membre dispose de régulateurs nationaux comme l'Autorité des marchés financiers (AMF) en France, la Financial Conduct Authority (FCA) au Royaume-Uni, et la BaFin en Allemagne. Ces autorités disposent de pouvoirs de surveillance, d'investigation et de sanction, incluant les audits, inspections, demandes de documentation, et impositions d'amendes.",
      definition_en: "Financial regulatory authorities are independent bodies tasked with supervising financial markets, credit institutions, and insurers to ensure financial stability and consumer protection. In the United States, the Securities and Exchange Commission (SEC) regulates securities markets and public companies, the Commodity Futures Trading Commission (CFTC) supervises derivative markets, and the Federal Reserve supervises systemically important banks. In Europe, the European Banking Authority (EBA), European Securities and Markets Authority (ESMA) and European Insurance and Occupational Pensions Authority (EIOPA) coordinate regulation at the European level, while each member state has national regulators such as the Autorité des marchés financiers (AMF) in France, the Financial Conduct Authority (FCA) in the United Kingdom, and BaFin in Germany. These authorities possess supervisory, investigative and sanctioning powers, including audits, inspections, information requests, and fines.",
      key_terms: [
        { fr: "régulation prudentielle", en: "prudential regulation" },
        { fr: "protection des consommateurs", en: "consumer protection" },
        { fr: "surveillance du marché", en: "market surveillance" },
        { fr: "stress tests", en: "stress tests" },
        { fr: "capital réglementaire", en: "regulatory capital" },
        { fr: "conformité", en: "compliance" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quelle est l'autorité de régulation des valeurs mobilières aux États-Unis ?",
          question_en: "What is the securities regulator in the United States?",
          options: [
            { text_fr: "Federal Reserve", text_en: "Federal Reserve", correct: false },
            { text_fr: "SEC", text_en: "SEC", correct: true },
            { text_fr: "OCC", text_en: "OCC", correct: false },
            { text_fr: "FDIC", text_en: "FDIC", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les régulateurs à leurs juridictions:",
          question_en: "Match regulators to their jurisdictions:",
          pairs: [
            { item_fr: "AMF", item_en: "AMF", match_fr: "France", match_en: "France" },
            { item_fr: "FCA", item_en: "FCA", match_fr: "Royaume-Uni", match_en: "United Kingdom" },
            { item_fr: "BaFin", item_en: "BaFin", match_fr: "Allemagne", match_en: "Germany" },
            { item_fr: "SEC", item_en: "SEC", match_fr: "États-Unis", match_en: "United States" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "L'ESMA est le régulateur européen unique pour tous les services financiers.",
          statement_en: "ESMA is the single European regulator for all financial services.",
          correct: false,
          explanation_fr: "L'ESMA régule les marchés de valeurs mobilières; l'ABE supervise le secteur bancaire; l'AEAPP supervise les assurances.",
          explanation_en: "ESMA regulates securities markets; EBA supervises banking; EIOPA supervises insurance."
        },
        {
          type: "texte_trous",
          text_fr: "La ___ régule les marchés des valeurs mobilières aux États-Unis, tandis que la ___ supervise les ___ de taille systémique.",
          text_en: "The ___ regulates securities markets in the US, while the ___ supervises systemically ___ banks.",
          blanks: [
            { answer_fr: "SEC", answer_en: "SEC" },
            { answer_fr: "Federal Reserve", answer_en: "Federal Reserve" },
            { answer_fr: "banques", answer_en: "important" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une banque française doit rendre compte à la fois à l'AMF et à l'ABE. Pourquoi ?",
          question_en: "A French bank must report to both AMF and EBA. Why?",
          answer_fr: "AMF est le régulateur national français; ABE coordonne la régulation bancaire au niveau européen.",
          answer_en: "AMF is the French national regulator; EBA coordinates banking regulation at European level."
        }
      ],
      fun_fact: "La SEC a été créée en 1934 suite au krach boursier de 1929, avec comme premier président Joseph P. Kennedy (père du futur président JFK).",
      real_world_example: "En 2023, la FCA au Royaume-Uni a lancé une enquête approfondie sur les pratiques de rémunération des traders dans les grands établissements de trading algorithmique pour combattre les comportements de marché déloyaux."
    },
    {
      id: "mifid",
      title_fr: "MiFID II - Directive sur les marchés d'instruments financiers",
      title_en: "MiFID II - Markets in Financial Instruments Directive",
      category: "E",
      subcategory: "Régulation",
      difficulty: 4,
      prerequisites: ["regulateurs"],
      definition_fr: "MiFID II (Directive 2014/65/UE) est le cadre réglementaire européen gouvernant les services d'investissement et les marchés de valeurs mobilières, entrée en vigueur le 3 janvier 2018. Elle établit des normes strictes de transparence, de protection des investisseurs, et de gouvernance des produits financiers. Les dispositions clés incluent : (1) l'obligation de best execution, où les prestataires doivent exécuter les ordres clients au meilleur prix possible en tenant compte du volume, du prix et de la rapidité ; (2) les règles de transparence pré-négociation et post-négociation exigeant la publication des prix acheteur-vendeur et des transactions ; (3) la classification des clients (retail, professionnel, éligible) avec protection graduée ; (4) le product governance imposant aux producteurs d'assurance une approbation formelle par un comité avant lancement ; (5) les obligations de conseil en investissement avec recommandations personnalisées justifiées ; (6) l'interdiction des provisions cachées et de la rémunération à la performance sans transparence. MiFID II s'applique à tous les prestataires de services d'investissement opérant dans l'UE, avec des dérogations limitées pour certains acteurs.",
      definition_en: "MiFID II (Directive 2014/65/EU) is the European regulatory framework governing investment services and securities markets, effective January 3, 2018. It establishes strict standards for transparency, investor protection, and financial product governance. Key provisions include: (1) best execution obligation requiring service providers to execute client orders at the best possible price considering volume, price and speed; (2) pre- and post-trade transparency rules requiring publication of bid-ask spreads and transactions; (3) client classification (retail, professional, eligible) with graduated protection; (4) product governance requiring insurance producers to obtain formal committee approval before launch; (5) investment advice obligations with personalized recommendations justified; (6) prohibition of hidden commissions and performance-based compensation without transparency. MiFID II applies to all investment service providers operating in the EU, with limited exemptions for certain actors.",
      key_terms: [
        { fr: "best execution", en: "best execution" },
        { fr: "transparence", en: "transparency" },
        { fr: "gouvernance de produits", en: "product governance" },
        { fr: "classification client", en: "client classification" },
        { fr: "données de marché", en: "market data" },
        { fr: "venue de négociation", en: "trading venue" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quand MiFID II est-elle entrée en vigueur ?",
          question_en: "When did MiFID II come into effect?",
          options: [
            { text_fr: "3 janvier 2016", text_en: "January 3, 2016", correct: false },
            { text_fr: "3 janvier 2018", text_en: "January 3, 2018", correct: true },
            { text_fr: "3 janvier 2020", text_en: "January 3, 2020", correct: false },
            { text_fr: "3 janvier 2022", text_en: "January 3, 2022", correct: false }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Sous MiFID II, un prestataire peut ignorer les règles de best execution si le client est professionnel.",
          statement_en: "Under MiFID II, a provider can ignore best execution rules if the client is professional.",
          correct: false,
          explanation_fr: "L'obligation de best execution s'applique à tous les clients, bien que les protections pour clients professionnels soient moins strictes.",
          explanation_en: "Best execution obligation applies to all clients, though protections for professional clients are less stringent."
        },
        {
          type: "association",
          question_fr: "Associez les obligations MiFID II:",
          question_en: "Match MiFID II obligations:",
          pairs: [
            { item_fr: "Best execution", item_en: "Best execution", match_fr: "Exécution au meilleur prix possible", match_en: "Execution at best possible price" },
            { item_fr: "Gouvernance de produits", item_en: "Product governance", match_fr: "Approbation avant lancement de produits", match_en: "Approval before product launch" },
            { item_fr: "Transparence", item_en: "Transparency", match_fr: "Publication des prix et des transactions", match_en: "Publication of prices and transactions" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une banque reçoit un ordre d'achat d'actions à meilleur marché. Elle a deux venues avec prix différents. Quel est son obligation ?",
          question_en: "A bank receives a buy order for shares at market price. It has two venues with different prices. What is its obligation?",
          answer_fr: "Exécuter chez la venue offrant le meilleur prix (best execution)",
          answer_en: "Execute at the venue offering the best price (best execution)"
        },
        {
          type: "texte_trous",
          text_fr: "MiFID II classe les clients en trois catégories : ___, ___ et ___. Chaque catégorie reçoit un niveau de protection ___.",
          text_en: "MiFID II classifies clients into three categories: ___, ___ and ___. Each category receives a ___ level of protection.",
          blanks: [
            { answer_fr: "retail", answer_en: "retail" },
            { answer_fr: "professionnel", answer_en: "professional" },
            { answer_fr: "éligible", answer_en: "eligible" },
            { answer_fr: "différencié", answer_en: "differentiated" }
          ]
        }
      ],
      fun_fact: "MiFID II a généré plus de 1,5 million de pages de documentation réglementaire lors de sa mise en œuvre, ce qui en ferait l'une des directives les plus complexes jamais adoptées par l'UE.",
      real_world_example: "En 2021, l'ESMA a publié des lignes directrices sur la gouvernance des produits suite aux constatations d'abus dans la commercialisation de produits structurés mal adaptés aux clients de détail."
    },
    {
      id: "mica",
      title_fr: "MiCA - Règlement sur les crypto-actifs",
      title_en: "MiCA - Markets in Crypto-Assets Regulation",
      category: "E",
      subcategory: "Régulation",
      difficulty: 3,
      prerequisites: ["regulateurs"],
      definition_fr: "MiCA (Règlement (UE) 2023/1114) est le premier cadre réglementaire complet de l'UE pour les crypto-actifs, applicable à partir du 30 décembre 2023. Il classe les crypto-actifs en trois catégories : (1) les crypto-actifs non réglementés (autres que stablecoins et jetons adossés à des actifs) ; (2) les stablecoins, conçus pour maintenir une valeur stable grâce à des mécanismes de soutien (par exemple, réserves en euros) ; (3) les jetons adossés à des actifs, maintenus stables par un panier d'actifs variés. MiCA définit les exigences pour les émetteurs, les prestataires de services en crypto-actifs (CASP), et les bourses de crypto-actifs. Les prestataires doivent obtenir une autorisation et se conformer à des normes strictes incluant la gouvernance, la gestion des risques, les exigences de capital, la protection des consommateurs, et la prévention du blanchiment de capitaux. Les stablecoins importants (>EUR 30 millions en circulation) sont soumis à des exigences renforcées incluant la détention de réserves complètes et la supervision directe par les autorités bancaires centrales. MiCA impose également des exigences de transparence, des restrictions de publicité, et des obligations de signalement aux autorités compétentes.",
      definition_en: "MiCA (Regulation (EU) 2023/1114) is the EU's first comprehensive regulatory framework for crypto-assets, applicable from December 30, 2023. It classifies crypto-assets into three categories: (1) unregulated crypto-assets (other than stablecoins and asset-referenced tokens); (2) stablecoins, designed to maintain stable value through support mechanisms (e.g., euro reserves); (3) asset-referenced tokens, maintained stable through a basket of diverse assets. MiCA defines requirements for issuers, crypto-asset service providers (CASP), and crypto-asset exchanges. Providers must obtain authorization and comply with strict standards including governance, risk management, capital requirements, consumer protection, and anti-money laundering. Significant stablecoins (>EUR 30 million in circulation) are subject to enhanced requirements including full reserve backing and direct supervision by central banking authorities. MiCA also imposes transparency requirements, advertising restrictions, and mandatory reporting obligations to competent authorities.",
      key_terms: [
        { fr: "crypto-actif", en: "crypto-asset" },
        { fr: "stablecoin", en: "stablecoin" },
        { fr: "jeton adossé à des actifs", en: "asset-referenced token" },
        { fr: "CASP", en: "CASP" },
        { fr: "réserves de soutien", en: "reserve backing" },
        { fr: "autorisation MiCA", en: "MiCA authorization" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "À partir de quelle date MiCA est-elle applicable dans l'UE ?",
          question_en: "From what date is MiCA applicable in the EU?",
          options: [
            { text_fr: "30 décembre 2022", text_en: "December 30, 2022", correct: false },
            { text_fr: "30 décembre 2023", text_en: "December 30, 2023", correct: true },
            { text_fr: "30 décembre 2024", text_en: "December 30, 2024", correct: false },
            { text_fr: "30 décembre 2025", text_en: "December 30, 2025", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les types de crypto-actifs:",
          question_en: "Match the types of crypto-assets:",
          pairs: [
            { item_fr: "Stablecoin", item_en: "Stablecoin", match_fr: "Adossé à des euros en réserve", match_en: "Backed by euros in reserve" },
            { item_fr: "Jeton adossé", item_en: "Asset-referenced token", match_fr: "Adossé à un panier d'actifs", match_en: "Backed by a basket of assets" },
            { item_fr: "Crypto-actif", item_en: "Crypto-asset", match_fr: "Pas de mécanisme de stabilisation", match_en: "No stabilization mechanism" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Un stablecoin de EUR 50 millions est soumis aux exigences renforcées de MiCA.",
          statement_en: "A stablecoin of EUR 50 million is subject to MiCA enhanced requirements.",
          correct: true,
          explanation_fr: "Les stablecoins importants (>EUR 30 millions) doivent avoir des réserves complètes et une supervision bancaire directe.",
          explanation_en: "Significant stablecoins (>EUR 30 million) must have full reserves and direct banking supervision."
        },
        {
          type: "scenario",
          question_fr: "Une startup émet un stablecoin adossé 100% à des euros. Doit-elle obtenir une autorisation MiCA ?",
          question_en: "A startup issues a stablecoin 100% backed by euros. Must it obtain MiCA authorization?",
          answer_fr: "Oui, tous les émetteurs de stablecoins doivent obtenir une autorisation CASP.",
          answer_en: "Yes, all stablecoin issuers must obtain CASP authorization."
        },
        {
          type: "calcul",
          question_fr: "Un stablecoin circule pour EUR 25 millions, puis pour EUR 35 millions. À quel moment les exigences renforcées s'appliquent-elles ?",
          question_en: "A stablecoin circulates for EUR 25 million, then EUR 35 million. When do enhanced requirements apply?",
          answer_fr: "À partir de EUR 35 millions (dépassement du seuil de EUR 30 millions)",
          answer_en: "From EUR 35 million (exceeding the EUR 30 million threshold)"
        }
      ],
      fun_fact: "MiCA est le premier régime réglementaire majeur au monde à couvrir l'ensemble de l'écosystème des crypto-actifs, servi de modèle pour d'autres juridictions envisageant une régulation similaire.",
      real_world_example: "Tether (USDT), le stablecoin le plus utilisé au monde avec plus de EUR 70 milliards en circulation, doit se conformer à MiCA s'il souhaite servir les clients européens, ce qui a conduit à une plus grande transparence sur ses réserves de soutien."
    },
    {
      id: "delit_initie",
      title_fr: "Délit d'initié et market abuse",
      title_en: "Insider Trading and Market Abuse",
      category: "E",
      subcategory: "Droit",
      difficulty: 3,
      prerequisites: ["regulateurs", "actions"],
      definition_fr: "Le délit d'initié est l'exploitation d'informations non publiques matérielles (MNPI - Material Non-Public Information) dans le but d'obtenir un avantage sur les marchés financiers. Une MNPI est une information qui n'est pas accessible au public et qui pourrait influencer les décisions d'investissement si elle était connue. Les auteurs du délit sont généralement les insiders : dirigeants, administrateurs, employés d'une entreprise, ou tiers ayant accès à l'information confidentielle. Le délit d'initié implique deux rôles : le tipper (celui qui divulgue l'information) et le tippee (celui qui reçoit l'information et l'utilise). Aux États-Unis, la Section 10(b) de la Securities Exchange Act de 1934 interdit le délit d'initié, appliquée via la Règle 10b-5 par la SEC. En Europe, la Directive Abus de Marché (MAD) et le Règlement Abus de Marché (MAR) encadrent cette infraction. Les sanctions incluent des amendes civiles, les disgorgement des profits, les poursuites criminelles avec emprisonnement possible, l'interdiction des marchés, et les dégâts réputationnels. Les obligations de divulgation et de trading windows (périodes autorisées de transactions) sont des mécanismes de prévention.",
      definition_en: "Insider trading is the exploitation of material non-public information (MNPI) to gain an advantage in financial markets. MNPI is information not accessible to the public that could influence investment decisions if known. Authors of insider trading are typically insiders: executives, directors, employees of a company, or third parties with access to confidential information. Insider trading involves two roles: the tipper (who discloses information) and the tippee (who receives and uses information). In the United States, Section 10(b) of the Securities Exchange Act of 1934 prohibits insider trading, enforced via Rule 10b-5 by the SEC. In Europe, the Market Abuse Directive (MAD) and Market Abuse Regulation (MAR) govern this offense. Sanctions include civil fines, disgorgement of profits, criminal prosecution with possible imprisonment, market bans, and reputational damage. Disclosure obligations and trading windows (authorized trading periods) are prevention mechanisms.",
      key_terms: [
        { fr: "MNPI (information matérielle non-publique)", en: "MNPI (Material Non-Public Information)" },
        { fr: "tipper", en: "tipper" },
        { fr: "tippee", en: "tippee" },
        { fr: "trading window", en: "trading window" },
        { fr: "disgorgement", en: "disgorgement" },
        { fr: "Market Abuse Regulation", en: "Market Abuse Regulation" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel acte américain interdit principalement le délit d'initié ?",
          question_en: "What US act primarily prohibits insider trading?",
          options: [
            { text_fr: "Clayton Act", text_en: "Clayton Act", correct: false },
            { text_fr: "Securities Exchange Act de 1934", text_en: "Securities Exchange Act of 1934", correct: true },
            { text_fr: "Sherman Act", text_en: "Sherman Act", correct: false },
            { text_fr: "Dodd-Frank Act", text_en: "Dodd-Frank Act", correct: false }
          ]
        },
        {
          type: "scenario",
          question_fr: "Un directeur financier apprend que sa société sera acquise demain. Il achète des actions avant l'annonce. Quel rôle joue-t-il ?",
          question_en: "A CFO learns his company will be acquired tomorrow. He buys shares before the announcement. What role does he play?",
          answer_fr: "Insider (personne ayant accès à l'information matérielle non-publique)",
          answer_en: "Insider (person with access to material non-public information)"
        },
        {
          type: "vrai_faux",
          statement_fr: "Seul l'achat d'actions basé sur des informations privilégiées constitue un délit d'initié.",
          statement_en: "Only buying shares based on privileged information constitutes insider trading.",
          correct: false,
          explanation_fr: "La vente d'actions est également un délit d'initié si elle est basée sur des MNPI (par exemple, vendre avant une mauvaise nouvelle).",
          explanation_en: "Selling shares can also be insider trading if based on MNPI (e.g., selling before bad news)."
        },
        {
          type: "association",
          question_fr: "Associez les acteurs:",
          question_en: "Match the actors:",
          pairs: [
            { item_fr: "Tipper", item_en: "Tipper", match_fr: "Celui qui divulgue l'information", match_en: "One who discloses information" },
            { item_fr: "Tippee", item_en: "Tippee", match_fr: "Celui qui reçoit l'information", match_en: "One who receives information" },
            { item_fr: "Insider", item_en: "Insider", match_fr: "Accès naturel à l'information", match_en: "Natural access to information" }
          ]
        },
        {
          type: "texte_trous",
          text_fr: "Martha Stewart a été condamnée en 2004 pour ___ suite à son vente d'actions ___ basée sur des informations non-___.",
          text_en: "Martha Stewart was convicted in 2004 for ___ following her sale of ___ shares based on non-___ information.",
          blanks: [
            { answer_fr: "délit d'initié", answer_en: "insider trading" },
            { answer_fr: "ImClone", answer_en: "ImClone" },
            { answer_fr: "publiques", answer_en: "public" }
          ]
        }
      ],
      fun_fact: "Martha Stewart a purgé 5 mois de prison à Alderson Federal Prison Camp en Virginie-Occidentale pour délit d'initié en 2004, ce qui l'a temporairement transformée en martyre du marché mais n'a pas endommagé sa marque à long terme.",
      real_world_example: "En 2015, le Département de Justice américain a condamné Steve Cohen, fondateur du fonds spéculatif SAC Capital, à payer 1,8 milliard de dollars (le plus gros règlement pour un fonds spéculatif) et à fermer SAC Capital suite à plusieurs accusations de délit d'initié systématique par ses traders."
    },
    {
      id: "aml_kyc",
      title_fr: "AML/KYC - Lutte contre le blanchiment de capitaux",
      title_en: "AML/KYC - Anti-Money Laundering and Know Your Customer",
      category: "E",
      subcategory: "Régulation",
      difficulty: 3,
      prerequisites: ["regulateurs"],
      definition_fr: "AML/KYC (Anti-Money Laundering/Know Your Customer) est le cadre réglementaire international visant à prévenir le blanchiment de capitaux (LCB), le financement du terrorisme (FT), et les abus financiers. Le KYC (Connaître son client) exige que les institutions financières identifient et authentifient leurs clients, évaluent les risques, et documentent l'origine des fonds. La diligence raisonnable (DD) comprend l'examen des informations clients, l'analyse des structures de propriété, et le dépistage contre les listes de sanctions. La diligence raisonnable renforcée (DD+) s'applique aux clients à haut risque, aux personnalités politiquement exposées (PEP), et aux juridictions à risque élevé. Les obligations déclaratives incluent la communication des transactions suspectes (SAR - Suspicious Activity Report), la déclaration des transferts de fonds, et la fourniture d'informations aux autorités. Le Groupe d'Action Financière (GAFI) établit les normes internationales à travers les recommandations FATF. Les sanctions incluent les amendes (BNP Paribas a payé 8,9 milliards de dollars en 2014), les interdictions de faire affaire, et les poursuites criminelles. La 5ème Directive (AMLD5) en Europe renforce les obligations incluant la transparence accrue sur les bénéficiaires finaux.",
      definition_en: "AML/KYC (Anti-Money Laundering/Know Your Customer) is the international regulatory framework aimed at preventing money laundering (AML), terrorist financing (FT), and financial abuse. KYC (Know Your Customer) requires financial institutions to identify and authenticate customers, assess risks, and document source of funds. Due diligence (DD) includes examination of customer information, analysis of ownership structures, and screening against sanctions lists. Enhanced due diligence (EDD) applies to high-risk customers, politically exposed persons (PEPs), and high-risk jurisdictions. Reporting obligations include communication of suspicious transactions (SAR - Suspicious Activity Report), wire transfer reporting, and provision of information to authorities. The Financial Action Task Force (FATF) establishes international standards through FATF recommendations. Sanctions include fines (BNP Paribas paid $8.9 billion in 2014), prohibitions from doing business, and criminal prosecution. The 5th Directive (AMLD5) in Europe strengthens obligations including increased transparency on beneficial owners.",
      key_terms: [
        { fr: "KYC", en: "KYC" },
        { fr: "diligence raisonnable", en: "due diligence" },
        { fr: "personnalité politiquement exposée", en: "politically exposed person" },
        { fr: "rapport d'activité suspecte", en: "suspicious activity report" },
        { fr: "bénéficiaire final", en: "beneficial owner" },
        { fr: "GAFI", en: "FATF" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est le principal cadre international AML/KYC ?",
          question_en: "What is the main international AML/KYC framework?",
          options: [
            { text_fr: "GAFI (Groupe d'Action Financière)", text_en: "FATF (Financial Action Task Force)", correct: true },
            { text_fr: "SEC", text_en: "SEC", correct: false },
            { text_fr: "BIS (Banque des Règlements Internationaux)", text_en: "BIS (Bank for International Settlements)", correct: false },
            { text_fr: "Banque mondiale", text_en: "World Bank", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les termes AML/KYC:",
          question_en: "Match AML/KYC terms:",
          pairs: [
            { item_fr: "KYC", item_en: "KYC", match_fr: "Identifier et authentifier clients", match_en: "Identify and authenticate customers" },
            { item_fr: "SAR", item_en: "SAR", match_fr: "Rapport d'activité suspecte", match_en: "Suspicious activity report" },
            { item_fr: "PEP", item_en: "PEP", match_fr: "Personnalité politiquement exposée", match_en: "Politically exposed person" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "KYC s'applique uniquement aux transactions de plus de EUR 10 000.",
          statement_en: "KYC applies only to transactions over EUR 10,000.",
          correct: false,
          explanation_fr: "KYC s'applique à l'établissement de la relation client, indépendamment du montant de la transaction.",
          explanation_en: "KYC applies to customer relationship establishment regardless of transaction amount."
        },
        {
          type: "scenario",
          question_fr: "Une banque reçoit un transfert de fonds de EUR 500 000 provenant d'une juridiction à haut risque sans explication claire. Quel est son devoir ?",
          question_en: "A bank receives a EUR 500,000 transfer from a high-risk jurisdiction with no clear explanation. What is its duty?",
          answer_fr: "Effectuer une diligence raisonnable renforcée et potentiellement déposer un rapport d'activité suspecte (SAR)",
          answer_en: "Perform enhanced due diligence and potentially file a suspicious activity report (SAR)"
        },
        {
          type: "texte_trous",
          text_fr: "BNP Paribas a été condamnée à payer ___ de dollars en 2014 pour violations ___. Les autorités ont établi des violations de ___ envers des pays sanctionnés.",
          text_en: "BNP Paribas was fined ___ dollars in 2014 for ___ violations. Authorities established ___ violations toward sanctioned countries.",
          blanks: [
            { answer_fr: "8,9 milliards", answer_en: "8.9 billion" },
            { answer_fr: "AML/KYC", answer_en: "AML/KYC" },
            { answer_fr: "AML/KYC", answer_en: "AML/KYC" }
          ]
        }
      ],
      fun_fact: "L'amende de BNP Paribas de 8,9 milliards de dollars reste l'une des plus importantes jamais imposées pour violations AML, établissant un précédent strict pour la conformité mondiale.",
      real_world_example: "En 2023, la FCA au Royaume-Uni a infligé une amende de EUR 226 millions à Barclays pour défaillances graves dans les contrôles AML/KYC, démontrant l'application continue de ces normes strictes par les régulateurs modernes."
    },
    {
      id: "dodd_frank",
      title_fr: "Loi Dodd-Frank - Réforme financière post-crise",
      title_en: "Dodd-Frank Act - Post-Crisis Financial Reform",
      category: "E",
      subcategory: "Régulation",
      difficulty: 4,
      prerequisites: ["regulateurs", "crise_2008"],
      definition_fr: "La Dodd-Frank Wall Street Reform and Consumer Protection Act (2010) est une loi américaine majeure promulguée suite à la crise financière de 2008, conçue pour renforcer la stabilité financière et la protection des consommateurs. Ses éléments clés incluent : (1) la Règle Volcker, interdisant aux banques commerciales de s'engager dans le proprietary trading (trading pour leur propre compte) tout en permettant le hedge et les market-making ; (2) la création du Consumer Financial Protection Bureau (CFPB), agence indépendante chargée de protéger les consommateurs contre les pratiques financières déloyales ; (3) les stress tests et les Comprehensive Capital Analysis and Review (CCAR) pour évaluer la résilience des grandes banques ; (4) la résolution ordonnée des institutions financières défaillantes via l'Orderly Liquidation Authority (OLA) ; (5) les normes de compensation pour limiter les incitations à la prise de risque excessive ; (6) la régulation des produits dérivés via les centrales de contrepartie et les dépositaires centraux ; (7) l'identifiant unique (LEI) pour les entités financières ; (8) les exigences de couverture de liquidité et de fonds propres renforcées. Des portions controversées ont été assouplies sous l'administration Trump (2017-2021), notamment la Règle Volcker.",
      definition_en: "The Dodd-Frank Wall Street Reform and Consumer Protection Act (2010) is a major US law enacted following the 2008 financial crisis, designed to strengthen financial stability and consumer protection. Key elements include: (1) the Volcker Rule, prohibiting commercial banks from proprietary trading while allowing hedging and market-making; (2) creation of the Consumer Financial Protection Bureau (CFPB), an independent agency tasked with protecting consumers against unfair financial practices; (3) stress tests and Comprehensive Capital Analysis and Review (CCAR) to assess resilience of large banks; (4) orderly resolution of failing financial institutions via the Orderly Liquidation Authority (OLA); (5) compensation standards to limit incentives for excessive risk-taking; (6) derivatives regulation through central counterparties and central depositories; (7) unique identifier (LEI) for financial entities; (8) strengthened liquidity coverage and capital requirements. Controversial portions were eased under the Trump administration (2017-2021), particularly the Volcker Rule.",
      key_terms: [
        { fr: "Règle Volcker", en: "Volcker Rule" },
        { fr: "proprietary trading", en: "proprietary trading" },
        { fr: "stress test", en: "stress test" },
        { fr: "CFPB", en: "CFPB" },
        { fr: "Orderly Liquidation Authority", en: "Orderly Liquidation Authority" },
        { fr: "risque systémique", en: "systemic risk" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "En quelle année la Dodd-Frank a-t-elle été promulguée ?",
          question_en: "In what year was Dodd-Frank enacted?",
          options: [
            { text_fr: "2008", text_en: "2008", correct: false },
            { text_fr: "2009", text_en: "2009", correct: false },
            { text_fr: "2010", text_en: "2010", correct: true },
            { text_fr: "2011", text_en: "2011", correct: false }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "La Règle Volcker interdit complètement le trading pour les banques commerciales.",
          statement_en: "The Volcker Rule completely prohibits trading for commercial banks.",
          correct: false,
          explanation_fr: "La Règle Volcker interdit le proprietary trading, mais permet le hedge et le market-making.",
          explanation_en: "The Volcker Rule prohibits proprietary trading but allows hedging and market-making."
        },
        {
          type: "association",
          question_fr: "Associez les éléments Dodd-Frank:",
          question_en: "Match Dodd-Frank elements:",
          pairs: [
            { item_fr: "Volcker Rule", item_en: "Volcker Rule", match_fr: "Interdiction du proprietary trading", match_en: "Prohibition of proprietary trading" },
            { item_fr: "CFPB", item_en: "CFPB", match_fr: "Protection des consommateurs", match_en: "Consumer protection" },
            { item_fr: "Stress tests", item_en: "Stress tests", match_fr: "Évaluation de la résilience bancaire", match_en: "Assessment of bank resilience" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une grande banque doit faire un stress test annuel. À quel cadre Dodd-Frank répond-elle ?",
          question_en: "A large bank must conduct an annual stress test. Which Dodd-Frank framework does it follow?",
          answer_fr: "CCAR (Comprehensive Capital Analysis and Review)",
          answer_en: "CCAR (Comprehensive Capital Analysis and Review)"
        },
        {
          type: "calcul",
          question_fr: "Une banque engage EUR 500 millions en proprietary trading. Est-ce conforme à la Règle Volcker ?",
          question_en: "A bank engages EUR 500 million in proprietary trading. Is this compliant with the Volcker Rule?",
          answer_fr: "Non, le proprietary trading est interdit sous la Règle Volcker.",
          answer_en: "No, proprietary trading is prohibited under the Volcker Rule."
        }
      ],
      fun_fact: "La Dodd-Frank Act compte plus de 2 300 pages et a généré plus de 30 000 pages de règles d'application, ce qui en ferait l'une des lois les plus complexes jamais écrites.",
      real_world_example: "En 2020, le Federal Reserve a assoupli certaines exigences de la Règle Volcker suite à la pandémie de COVID-19 pour permettre aux banques de mieux fonctionner en tant que market-makers lors de la volatilité des marchés."
    },

    // CATEGORY F - FINANCE D'ENTREPRISE (8 notions)
    {
      id: "bilan",
      title_fr: "Le bilan comptable",
      title_en: "Balance Sheet",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "Le bilan (balance sheet) est un état financier fondamental présentant la situation patrimoniale d'une entreprise à une date donnée, structuré selon l'équation : Actif = Passif + Capitaux Propres. L'actif (assets) représente l'ensemble des ressources contrôlées par l'entreprise générant des avantages économiques futurs, divisé en actif courant (liquidités, créances, stocks convertibles en liquidités dans les 12 mois) et actif non-courant (immobilisations corporelles, incorporelles, financières). Le passif (liabilities) comprend les obligations financières envers les tiers, également divisé en passif courant (dettes à court terme exigibles dans les 12 mois) et passif non-courant (dettes à long terme). Les capitaux propres (equity) représentent la part du patrimoine appartenant aux actionnaires, incluant le capital social, les réserves, et les résultats non distribués. Des ratios clés comme le fonds de roulement (actif courant - passif courant) mesurent la liquidité, le ratio de solvabilité (capitaux propres / actif total) évalue la solidité financière, et le ratio de levier (passif / capitaux propres) mesure l'endettement. Le bilan évolutif permet l'analyse des tendances et de la structure financière au fil du temps.",
      definition_en: "The balance sheet is a fundamental financial statement presenting a company's financial position at a given date, structured according to the equation: Assets = Liabilities + Equity. Assets represent all resources controlled by the company generating future economic benefits, divided into current assets (cash, receivables, inventory convertible to cash within 12 months) and non-current assets (tangible, intangible, financial property, plant and equipment). Liabilities comprise financial obligations to third parties, also divided into current liabilities (short-term debt due within 12 months) and non-current liabilities (long-term debt). Equity represents the portion of assets belonging to shareholders, including share capital, reserves, and retained earnings. Key ratios such as working capital (current assets - current liabilities) measure liquidity, the solvency ratio (equity / total assets) assesses financial strength, and the leverage ratio (liabilities / equity) measures indebtedness. Comparative balance sheets enable analysis of trends and financial structure over time.",
      key_terms: [
        { fr: "actif courant", en: "current assets" },
        { fr: "actif non-courant", en: "non-current assets" },
        { fr: "passif courant", en: "current liabilities" },
        { fr: "capitaux propres", en: "equity" },
        { fr: "fonds de roulement", en: "working capital" },
        { fr: "ratio de solvabilité", en: "solvency ratio" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quelle est l'équation fondamentale du bilan ?",
          question_en: "What is the fundamental balance sheet equation?",
          options: [
            { text_fr: "Actif = Passif - Capitaux Propres", text_en: "Assets = Liabilities - Equity", correct: false },
            { text_fr: "Actif = Passif + Capitaux Propres", text_en: "Assets = Liabilities + Equity", correct: true },
            { text_fr: "Passif = Actif + Capitaux Propres", text_en: "Liabilities = Assets + Equity", correct: false },
            { text_fr: "Capitaux Propres = Actif - Passif + Dettes", text_en: "Equity = Assets - Liabilities + Debt", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les éléments du bilan:",
          question_en: "Match balance sheet elements:",
          pairs: [
            { item_fr: "Actif courant", item_en: "Current assets", match_fr: "Convertible en 12 mois", match_en: "Convertible within 12 months" },
            { item_fr: "Passif courant", item_en: "Current liabilities", match_fr: "Exigible dans 12 mois", match_en: "Due within 12 months" },
            { item_fr: "Capitaux propres", item_en: "Equity", match_fr: "Actif - Passif", match_en: "Assets - Liabilities" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Les stocks sont classés en actif non-courant.",
          statement_en: "Inventory is classified as non-current assets.",
          correct: false,
          explanation_fr: "Les stocks sont classés en actif courant car convertibles en liquidités dans les 12 mois.",
          explanation_en: "Inventory is classified as current assets as it converts to cash within 12 months."
        },
        {
          type: "calcul",
          question_fr: "Une entreprise a actif total EUR 1 000, passif EUR 400. Quel est l'équité ?",
          question_en: "A company has total assets EUR 1,000, liabilities EUR 400. What is equity?",
          answer_fr: "EUR 600 (1000 - 400)",
          answer_en: "EUR 600 (1000 - 400)"
        },
        {
          type: "scenario",
          question_fr: "Une entreprise a EUR 200 d'actif courant et EUR 150 de passif courant. Quel est son fonds de roulement ?",
          question_en: "A company has EUR 200 current assets and EUR 150 current liabilities. What is its working capital?",
          answer_fr: "EUR 50 (200 - 150)",
          answer_en: "EUR 50 (200 - 150)"
        }
      ],
      fun_fact: "Le bilan comptable a été formalisé au XIVe siècle par les moines-comptables de Venise, qui l'utilisaient pour vérifier que leurs livres étaient équilibrés, d'où vient le terme 'bilan' (balance).",
      real_world_example: "En 2023, Apple présentait un bilan de plus de USD 352 milliards d'actifs, avec une capitalisation boursière surpassant ce chiffre en raison de la valeur des actifs intangibles et du potentiel de bénéfices futurs."
    },
    {
      id: "compte_resultat",
      title_fr: "Le compte de résultat",
      title_en: "Income Statement",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 2,
      prerequisites: ["bilan"],
      definition_fr: "Le compte de résultat (income statement ou profit and loss statement) est un état financier mesurant la performance économique d'une entreprise sur une période donnée, présenté selon la structure : Revenus - Charges = Résultat Net. Le chiffre d'affaires (revenue/CA) représente le total des ventes de biens ou services, constituant le point de départ. Les charges d'exploitation (cost of goods sold - COGS) incluent les coûts directs de production (matières premières, main-d'œuvre directe). La marge brute (revenue - COGS) mesure la profitabilité de base avant les charges opérationnelles. L'EBITDA (Earnings Before Interest, Taxes, Depreciation, Amortization) représente le résultat d'exploitation avant intérêts, impôts, dépréciations et amortissements, utilisé pour comparer la rentabilité opérationnelle entre entreprises. Les charges opérationnelles (frais de vente, administration, recherche) sont déduites pour obtenir le résultat opérationnel. Les éléments financiers (intérêts sur dettes, plus-values/moins-values) et l'impact fiscal produisent le résultat net (net income). Les marges (brute, opérationnelle, nette) expriment ces résultats en pourcentage du CA et permettent le benchmarking. L'analyse de la structure des charges expose les moteurs de rentabilité.",
      definition_en: "The income statement (or profit and loss statement) is a financial statement measuring a company's economic performance over a period, structured as: Revenue - Expenses = Net Income. Revenue (sales) represents total sales of goods or services, the starting point. Cost of goods sold (COGS) includes direct production costs (raw materials, direct labor). Gross margin (revenue - COGS) measures basic profitability before operating expenses. EBITDA (Earnings Before Interest, Taxes, Depreciation, Amortization) represents operating income before interest, taxes, depreciation, and amortization, used to compare operating profitability across companies. Operating expenses (selling, general, administrative, research) are deducted to obtain operating income. Financial items (interest on debt, gains/losses) and tax impact produce net income. Margins (gross, operating, net) express these results as a percentage of revenue, enabling benchmarking. Analysis of expense structure exposes drivers of profitability.",
      key_terms: [
        { fr: "chiffre d'affaires", en: "revenue" },
        { fr: "coût des ventes", en: "cost of goods sold" },
        { fr: "marge brute", en: "gross margin" },
        { fr: "EBITDA", en: "EBITDA" },
        { fr: "résultat d'exploitation", en: "operating income" },
        { fr: "résultat net", en: "net income" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Que signifie EBITDA ?",
          question_en: "What does EBITDA stand for?",
          options: [
            { text_fr: "Earnings Before Interest, Taxes, Depreciation, Amortization", text_en: "Earnings Before Interest, Taxes, Depreciation, Amortization", correct: true },
            { text_fr: "Earnings Before Income Tax and Dividends", text_en: "Earnings Before Income Tax and Dividends", correct: false },
            { text_fr: "Estimated Budget For Total Depreciation Assessment", text_en: "Estimated Budget For Total Depreciation Assessment", correct: false },
            { text_fr: "Expenses Before Income Tax Deductions", text_en: "Expenses Before Income Tax Deductions", correct: false }
          ]
        },
        {
          type: "calcul",
          question_fr: "Chiffre d'affaires EUR 1 000, COGS EUR 600. Quelle est la marge brute en % ?",
          question_en: "Revenue EUR 1,000, COGS EUR 600. What is the gross margin %?",
          answer_fr: "40% ((1000 - 600) / 1000)",
          answer_en: "40% ((1000 - 600) / 1000)"
        },
        {
          type: "association",
          question_fr: "Associez les éléments du compte de résultat:",
          question_en: "Match income statement elements:",
          pairs: [
            { item_fr: "COGS", item_en: "COGS", match_fr: "Coûts directs de production", match_en: "Direct production costs" },
            { item_fr: "EBITDA", item_en: "EBITDA", match_fr: "Résultat avant intérêts et impôts", match_en: "Earnings before interest and tax" },
            { item_fr: "Marge nette", item_en: "Net margin", match_fr: "Résultat net / CA", match_en: "Net income / Revenue" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une entreprise dégade EBITDA positif mais résultat net négatif. Pourquoi ?",
          question_en: "A company has positive EBITDA but negative net income. Why?",
          answer_fr: "Charges financières (intérêts), impôts, ou dépréciations élevées qui dépassent l'EBITDA.",
          answer_en: "High financial charges (interest), taxes, or depreciation exceeding EBITDA."
        },
        {
          type: "vrai_faux",
          statement_fr: "EBITDA est identique au résultat net d'exploitation.",
          statement_en: "EBITDA is identical to net operating income.",
          correct: false,
          explanation_fr: "EBITDA exclut l'amortissement et la dépréciation que le résultat opérationnel inclut.",
          explanation_en: "EBITDA excludes depreciation and amortization included in operating income."
        }
      ],
      fun_fact: "L'EBITDA a été populariséà la fin des années 1980-1990 par les banquiers impliqués dans les montages LBO (leveraged buyouts) pour montrer une rentabilité apparente malgré des niveaux d'endettement très élevés.",
      real_world_example: "Netflix en 2023 avait un chiffre d'affaires de USD 33 milliards avec une marge EBITDA d'environ 23%, démontrant comment les entreprises technologiques modernes gèrent les coûts pour une rentabilité élevée."
    },
    {
      id: "flux_tresorerie",
      title_fr: "Le flux de trésorerie (cash flow)",
      title_en: "Cash Flow Statement",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 3,
      prerequisites: ["compte_resultat"],
      definition_fr: "Le flux de trésorerie (cash flow statement) mesure les mouvements réels de trésorerie d'une entreprise sur une période, structuré en trois activités : (1) Flux opérationnel (operating cash flow - OCF) : trésorerie générée par les activités core, déterminée en ajustant le résultat net pour les éléments non-monétaires (amortissements, dépréciations) et les variations du besoin en fonds de roulement. L'OCF reflète la capacité à générer de la trésorerie sans dépendre du résultat comptable ; (2) Flux d'investissement (investing cash flow) : trésorerie utilisée pour acquérir ou vendre des actifs non-courants (immobilisations, acquisitions d'entreprises). Un flux d'investissement négatif indique des investissements de croissance ; (3) Flux de financement (financing cash flow) : trésorerie liée à l'émission ou remboursement de dettes et capitaux propres (dividendes, achats d'actions). Le flux de trésorerie libre (free cash flow - FCF) égale OCF moins les dépenses d'investissement (capex), représentant la trésorerie disponible après investissements, cruciale pour évaluer la durabilité de dividendes. Les différences entre résultat net et OCF révèlent la qualité des bénéfices. Un OCF positif mais résultat net négatif indique une entreprise techniquement rentable malgré les pertes comptables.",
      definition_en: "The cash flow statement measures a company's actual cash movements over a period, structured in three activities: (1) Operating cash flow (OCF): cash generated from core activities, determined by adjusting net income for non-cash items (depreciation, amortization) and working capital changes. OCF reflects the ability to generate cash independent of accounting results; (2) Investing cash flow: cash used to acquire or sell non-current assets (property, business acquisitions). Negative investing cash flow indicates growth investments; (3) Financing cash flow: cash related to issuing or repaying debt and equity (dividends, share buybacks). Free cash flow (FCF) equals OCF minus capital expenditures (capex), representing cash available after investments, crucial for assessing dividend sustainability. Differences between net income and OCF reveal earnings quality. Positive OCF but negative net income indicates a technically solvent company despite accounting losses.",
      key_terms: [
        { fr: "flux opérationnel", en: "operating cash flow" },
        { fr: "flux d'investissement", en: "investing cash flow" },
        { fr: "flux de financement", en: "financing cash flow" },
        { fr: "flux de trésorerie libre", en: "free cash flow" },
        { fr: "dépenses d'investissement", en: "capital expenditures" },
        { fr: "besoin en fonds de roulement", en: "working capital" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est le composant clé du flux opérationnel ?",
          question_en: "What is the key component of operating cash flow?",
          options: [
            { text_fr: "Acquisitions d'actifs", text_en: "Asset acquisitions", correct: false },
            { text_fr: "Trésorerie générée par l'exploitation", text_en: "Cash generated from operations", correct: true },
            { text_fr: "Dividendes payés", text_en: "Dividends paid", correct: false },
            { text_fr: "Émission de dettes", text_en: "Debt issuance", correct: false }
          ]
        },
        {
          type: "calcul",
          question_fr: "Flux opérationnel EUR 500M, capex EUR 150M. Quel est le FCF ?",
          question_en: "Operating cash flow EUR 500M, capex EUR 150M. What is FCF?",
          answer_fr: "EUR 350M (500 - 150)",
          answer_en: "EUR 350M (500 - 150)"
        },
        {
          type: "association",
          question_fr: "Associez les types de flux:",
          question_en: "Match flow types:",
          pairs: [
            { item_fr: "Flux opérationnel", item_en: "Operating cash flow", match_fr: "Salaires, achats de stock", match_en: "Salaries, inventory purchases" },
            { item_fr: "Flux d'investissement", item_en: "Investing cash flow", match_fr: "Achat d'immobilisations, M&A", match_en: "Asset purchases, M&A" },
            { item_fr: "Flux de financement", item_en: "Financing cash flow", match_fr: "Dividendes, emprunts bancaires", match_en: "Dividends, bank loans" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une entreprise a résultat net EUR 100M mais flux opérationnel EUR 200M. Qu'explique cette différence ?",
          question_en: "A company has net income EUR 100M but operating cash flow EUR 200M. What explains the difference?",
          answer_fr: "Les éléments non-monétaires (amortissements, dépréciations) ou les améliorations du fonds de roulement.",
          answer_en: "Non-cash items (depreciation, amortization) or improvements in working capital."
        },
        {
          type: "vrai_faux",
          statement_fr: "Un flux de trésorerie libre négatif signifie que l'entreprise fait faillite.",
          statement_en: "Negative free cash flow means the company is bankrupt.",
          correct: false,
          explanation_fr: "Un FCF négatif peut être normal pour une entreprise en forte croissance qui investit massivement; cela n'indique pas la faillite.",
          explanation_en: "Negative FCF can be normal for a high-growth company heavily investing; it doesn't indicate bankruptcy."
        }
      ],
      fun_fact: "Steve Jobs et Warren Buffett considéraient le flux de trésorerie libre comme plus important que le bénéfice comptable, car il représente la trésorerie réelle disponible pour les investisseurs.",
      real_world_example: "Tesla a généré un flux de trésorerie opérationnel positif de USD 13,3 milliards en 2023 tout en investissant massivement (capex de USD 13,5 milliards) dans l'expansion de ses usines, montrant comment le FCF capture la véritable santé financière."
    },
    {
      id: "wacc",
      title_fr: "WACC - Coût moyen pondéré du capital",
      title_en: "WACC - Weighted Average Cost of Capital",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 4,
      prerequisites: ["actions", "obligations"],
      definition_fr: "Le WACC (Weighted Average Cost of Capital) est le coût moyen du capital finançant une entreprise, pondérant le coût des fonds propres et de la dette selon leurs proportions respectives dans la structure de capital. La formule est : WACC = (E/V × Re) + (D/V × Rd × (1-Tc)), où E = valeur fonds propres, D = valeur dette, V = valeur totale (E+D), Re = coût des fonds propres, Rd = coût de la dette, Tc = taux d'impôt. Le coût des fonds propres (Re) est estimé via le CAPM (Capital Asset Pricing Model) : Re = Rf + β × (Rm - Rf), où Rf = taux sans risque, β = bêta (sensibilité systématique), Rm = rendement du marché. Le coût de la dette est le taux d'intérêt moyen pondéré des emprunts, ajusté pour l'avantage fiscal (déductibilité des intérêts). Le WACC représente le rendement minimum qu'une entreprise doit générer pour satisfaire tous ses créanciers et actionnaires. Les entreprises évaluent les projets en comparant leur rendement attendu au WACC : un rendement > WACC crée de la valeur. Le WACC varie avec la structure de capital, la prime de risque du marché, et l'environnement de taux d'intérêt. Une structure de capital optimale minimise le WACC.",
      definition_en: "WACC (Weighted Average Cost of Capital) is the average cost of capital financing a company, weighting the cost of equity and debt by their respective proportions in the capital structure. The formula is: WACC = (E/V × Re) + (D/V × Rd × (1-Tc)), where E = equity value, D = debt value, V = total value (E+D), Re = cost of equity, Rd = cost of debt, Tc = tax rate. Cost of equity (Re) is estimated via CAPM (Capital Asset Pricing Model): Re = Rf + β × (Rm - Rf), where Rf = risk-free rate, β = beta (systematic sensitivity), Rm = market return. Cost of debt is the weighted average interest rate on borrowings, adjusted for tax benefit (deductibility of interest). WACC represents the minimum return a company must generate to satisfy all creditors and shareholders. Companies evaluate projects by comparing expected return to WACC: return > WACC creates value. WACC varies with capital structure, market risk premium, and interest rate environment. An optimal capital structure minimizes WACC.",
      key_terms: [
        { fr: "coût des fonds propres", en: "cost of equity" },
        { fr: "coût de la dette", en: "cost of debt" },
        { fr: "CAPM", en: "CAPM" },
        { fr: "bêta", en: "beta" },
        { fr: "taux sans risque", en: "risk-free rate" },
        { fr: "structure optimale de capital", en: "optimal capital structure" }
      ],
      exercises: [
        {
          type: "calcul",
          question_fr: "Taux sans risque 2%, prime de marché 6%, bêta 1.5. Quel est Re (CAPM) ?",
          question_en: "Risk-free rate 2%, market premium 6%, beta 1.5. What is Re (CAPM)?",
          answer_fr: "11% (2% + 1.5 × 6%)",
          answer_en: "11% (2% + 1.5 × 6%)"
        },
        {
          type: "qcm",
          question_fr: "Qu'est-ce que le bêta en CAPM ?",
          question_en: "What is beta in CAPM?",
          options: [
            { text_fr: "Sensibilité systématique du titre au marché", text_en: "Systematic sensitivity of security to market", correct: true },
            { text_fr: "Rendement attendu de la sécurité", text_en: "Expected return of security", correct: false },
            { text_fr: "Écart-type de la sécurité", text_en: "Standard deviation of security", correct: false },
            { text_fr: "Ratio de levier financier", text_en: "Financial leverage ratio", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les éléments WACC:",
          question_en: "Match WACC elements:",
          pairs: [
            { item_fr: "Re", item_en: "Re", match_fr: "Coût des fonds propres", match_en: "Cost of equity" },
            { item_fr: "Rd", item_en: "Rd", match_fr: "Coût de la dette", match_en: "Cost of debt" },
            { item_fr: "β", item_en: "β", match_fr: "Bêta (sensibilité systématique)", match_en: "Beta (systematic sensitivity)" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Un projet offre rendement 12%, WACC 10%. Devrait-il être accepté ?",
          question_en: "A project offers return 12%, WACC 10%. Should it be accepted?",
          answer_fr: "Oui, car 12% > 10% crée de la valeur.",
          answer_en: "Yes, as 12% > 10% creates value."
        },
        {
          type: "vrai_faux",
          statement_fr: "Une augmentation du bêta réduit le coût des fonds propres.",
          statement_en: "An increase in beta reduces the cost of equity.",
          correct: false,
          explanation_fr: "Une augmentation du bêta augmente le coût des fonds propres car elle augmente le risque systématique.",
          explanation_en: "An increase in beta increases the cost of equity as it increases systematic risk."
        }
      ],
      fun_fact: "Le CAPM a été développé par William Sharpe dans les années 1960, pour lequel il a reçu le Prix Nobel d'Économie en 1990, et reste le modèle le plus utilisé par les praticiens pour estimer le coût du capital.",
      real_world_example: "En 2023, le WACC des grandes tech (comme Apple, Microsoft) se situe autour de 6-8%, comparé à 8-12% pour les entreprises plus risquées, reflétant les différences de structure de capital et de risque systématique."
    },
    {
      id: "dcf",
      title_fr: "DCF - Discounted Cash Flow valuation",
      title_en: "DCF - Discounted Cash Flow Valuation",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 4,
      prerequisites: ["wacc", "flux_tresorerie"],
      definition_fr: "La méthode DCF (Discounted Cash Flow) évalue une entreprise en projetant ses flux de trésorerie futurs et en les actualisant au présent à un taux reflétant le risque. La structure comprend : (1) Projections de flux opérationnels sur 5-10 ans basées sur des hypothèses de croissance du chiffre d'affaires, marge EBITDA, capex, et besoin en fonds de roulement ; (2) Valeur terminale (terminal value) évaluant l'entreprise au-delà de la période de projection, généralement calculée via la perpétuité (FCF final × (1 + g) / (WACC - g)) où g est le taux de croissance perpétuel (~2-3%) ; (3) Actualisation des flux et valeur terminale au taux de WACC pour obtenir la valeur d'entreprise ; (4) Calcul de l'equity value en soustrayant la dette nette. La sensibilité du DCF aux hypothèses est élevée, notamment au WACC et au taux de croissance terminal. Les scénarios de base/pessimiste/optimiste évaluent la plage de valeurs. La valeur DCF par action se détermine en divisant l'equity value par le nombre d'actions en circulation. Le DCF est préféré pour les entreprises en croissance stable avec des flux libres prévisibles ; il est moins fiable pour les start-ups sans historique.",
      definition_en: "The DCF (Discounted Cash Flow) method values a company by projecting future cash flows and discounting them to present value at a risk-appropriate rate. The structure includes: (1) Projections of operating cash flows over 5-10 years based on assumptions on revenue growth, EBITDA margin, capex, and working capital; (2) Terminal value assessing the company beyond the projection period, typically calculated via perpetuity (final FCF × (1 + g) / (WACC - g)) where g is perpetual growth rate (~2-3%); (3) Discounting flows and terminal value at WACC rate to obtain enterprise value; (4) Calculating equity value by subtracting net debt. DCF sensitivity to assumptions is high, particularly to WACC and terminal growth rate. Base/pessimistic/optimistic scenarios assess value range. DCF value per share is determined by dividing equity value by shares outstanding. DCF is preferred for stable-growth companies with predictable free flows; less reliable for startups without history.",
      key_terms: [
        { fr: "flux de trésorerie futurs", en: "future cash flows" },
        { fr: "taux d'actualisation", en: "discount rate" },
        { fr: "valeur terminale", en: "terminal value" },
        { fr: "perpétuité", en: "perpetuity" },
        { fr: "valeur d'entreprise", en: "enterprise value" },
        { fr: "sensibilité", en: "sensitivity" }
      ],
      exercises: [
        {
          type: "calcul",
          question_fr: "FCF année 5 = EUR 100M, WACC 8%, g = 3%. Valeur terminale ?",
          question_en: "Year 5 FCF = EUR 100M, WACC 8%, g = 3%. Terminal value?",
          answer_fr: "EUR 2 000M (100 × 1.03 / (0.08 - 0.03) = 103 / 0.05)",
          answer_en: "EUR 2,000M (100 × 1.03 / (0.08 - 0.03) = 103 / 0.05)"
        },
        {
          type: "qcm",
          question_fr: "Quelle est la période typique de projection DCF ?",
          question_en: "What is the typical DCF projection period?",
          options: [
            { text_fr: "2-3 ans", text_en: "2-3 years", correct: false },
            { text_fr: "5-10 ans", text_en: "5-10 years", correct: true },
            { text_fr: "20-30 ans", text_en: "20-30 years", correct: false },
            { text_fr: "Pas de limite", text_en: "No limit", correct: false }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "La valeur terminale représente 30-40% typiquement de la valeur DCF.",
          statement_en: "Terminal value typically represents 30-40% of DCF value.",
          correct: false,
          explanation_fr: "La valeur terminale représente souvent 70-90% de la valeur DCF totale, ce qui rend le DCF sensible aux hypothèses de taux de croissance terminal.",
          explanation_en: "Terminal value typically represents 70-90% of total DCF value, making DCF highly sensitive to terminal growth assumptions."
        },
        {
          type: "scenario",
          question_fr: "Un analyste augmente le WACC de 8% à 10%. Comment cela affecte le DCF ?",
          question_en: "An analyst increases WACC from 8% to 10%. How does this affect DCF?",
          answer_fr: "La valeur DCF diminue car les flux futurs sont actualisés à un taux plus élevé.",
          answer_en: "DCF value decreases as future flows are discounted at a higher rate."
        },
        {
          type: "association",
          question_fr: "Associez les composants DCF:",
          question_en: "Match DCF components:",
          pairs: [
            { item_fr: "Flux opérationnels", item_en: "Operating flows", match_fr: "Années 1-5/10", match_en: "Years 1-5/10" },
            { item_fr: "Valeur terminale", item_en: "Terminal value", match_fr: "Au-delà de l'année 10", match_en: "Beyond year 10" },
            { item_fr: "WACC", item_en: "WACC", match_fr: "Taux d'actualisation", match_en: "Discount rate" }
          ]
        }
      ],
      fun_fact: "Le DCF est la méthode préférée de Warren Buffett pour évaluer les entreprises, qu'il appelle 'intrinsic value' - la valeur actuelle de tous les flux de trésorerie futurs d'une entreprise.",
      real_world_example: "Lors de l'IPO de Alibaba en 2014, les analystes avaient des évaluations DCF allant de USD 120 à USD 220 par action, reflétant la sensibilité du modèle aux hypothèses de croissance en Chine."
    },
    {
      id: "ma",
      title_fr: "M&A - Fusions et acquisitions",
      title_en: "M&A - Mergers and Acquisitions",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 4,
      prerequisites: ["dcf", "bilan"],
      definition_fr: "Les M&A (Mergers & Acquisitions) sont des transactions stratégiques où deux entreprises se combinent ou l'une acquiert l'autre pour créer de la valeur. Une fusion (merger) combine deux entités en une seule; une acquisition (acquisition) implique une entreprise acquérant une autre. Les M&A peuvent être amicales (friendly) avec l'accord du conseil d'administration de la cible, ou hostiles (hostile) sans consentement, utilisant des offres publiques d'achat (OPA). Les synergies justifient l'acquisition : synergies de revenu (croisement clientèle, gains de marché), synergies de coûts (économies d'échelle, réductions de redondance), synergies financières (avantages fiscaux, levier). L'analyse de sensibilité (due diligence) examine les actifs, passifs, risques juridiques, opérationnels et financiers. Le price-to-earnings (P/E) multiplie le bénéfice pour déterminer le prix offert. Les transactions accretive augmentent le bénéfice par action (EPS) immédiatement; les transactions dilutive réduisent l'EPS à court terme mais créent une valeur long-terme. Les couts de restructuration, intégration et synergies non réalisées sont des risques. Les pouvoirs réglementaires antitrust peuvent bloquer l'opération si elle restreint la concurrence. Les fonds stratégiques, banques, et fonds de capital-investissement financent les M&A.",
      definition_en: "M&A (Mergers & Acquisitions) are strategic transactions where two companies combine or one acquires another to create value. A merger combines two entities into one; an acquisition involves one company purchasing another. M&A can be friendly with target board approval or hostile without consent, using tender offers. Synergies justify acquisition: revenue synergies (customer cross-sell, market gains), cost synergies (economies of scale, redundancy reduction), financial synergies (tax benefits, leverage). Due diligence examines assets, liabilities, legal, operational and financial risks. Price-to-earnings (P/E) multiplies earnings to determine offer price. Accretive transactions increase earnings per share (EPS) immediately; dilutive transactions reduce short-term EPS but create long-term value. Restructuring costs, integration challenges, and unrealized synergies are risks. Antitrust regulators may block deals if competition is restricted. Strategic funds, banks, and private equity firms finance M&A.",
      key_terms: [
        { fr: "fusion", en: "merger" },
        { fr: "acquisition", en: "acquisition" },
        { fr: "OPA", en: "tender offer" },
        { fr: "synergies", en: "synergies" },
        { fr: "due diligence", en: "due diligence" },
        { fr: "accretif/dilutif", en: "accretive/dilutive" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Qu'est-ce qu'une M&A amicale ?",
          question_en: "What is a friendly M&A?",
          options: [
            { text_fr: "Acquisition sans accord du conseil", text_en: "Acquisition without board approval", correct: false },
            { text_fr: "Acquisition avec accord du conseil cible", text_en: "Acquisition with target board approval", correct: true },
            { text_fr: "Fusion de banques", text_en: "Bank merger", correct: false },
            { text_fr: "Acquisition par OPA", text_en: "Acquisition via tender offer", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les types de synergies:",
          question_en: "Match synergy types:",
          pairs: [
            { item_fr: "Synergies de revenu", item_en: "Revenue synergies", match_fr: "Croisement clientèle, gains de marché", match_en: "Customer cross-sell, market gains" },
            { item_fr: "Synergies de coûts", item_en: "Cost synergies", match_fr: "Économies d'échelle, réductions de redondance", match_en: "Economies of scale, redundancy reduction" },
            { item_fr: "Synergies financières", item_en: "Financial synergies", match_fr: "Avantages fiscaux, levier", match_en: "Tax benefits, leverage" }
          ]
        },
        {
          type: "scenario",
          question_fr: "Une acquisition réduit l'EPS à court terme mais crée des synergies de coûts. Est-elle accretif ou dilutif ?",
          question_en: "An acquisition reduces short-term EPS but creates cost synergies. Is it accretive or dilutive?",
          answer_fr: "Dilutive à court terme, potentiellement accretif long-terme.",
          answer_en: "Dilutive short-term, potentially accretive long-term."
        },
        {
          type: "vrai_faux",
          statement_fr: "Les acquisitions hostiles nécessitent l'approbation du conseil d'administration de la cible.",
          statement_en: "Hostile acquisitions require approval of the target's board of directors.",
          correct: false,
          explanation_fr: "Les acquisitions hostiles contournent le conseil en offrant directement aux actionnaires via une OPA.",
          explanation_en: "Hostile acquisitions bypass the board by offering directly to shareholders via a tender offer."
        },
        {
          type: "calcul",
          question_fr: "Entreprise A bénéfice EUR 100M, WACC 10%. Synergies de coûts EUR 20M. Valeur des synergies (perpétuité) ?",
          question_en: "Company A profit EUR 100M, WACC 10%. Cost synergies EUR 20M. Value of synergies (perpetuity)?",
          answer_fr: "EUR 200M (20M / 0.10)",
          answer_en: "EUR 200M (20M / 0.10)"
        }
      ],
      fun_fact: "L'acquisition de WhatsApp par Facebook (Meta) pour USD 19 milliards en 2014 a été historiquement élevée car l'entreprise n'avait pas de modèle de bénéfices clair à l'époque, justifiée par la valeur stratégique et les synergies potentielles.",
      real_world_example: "En 2022, Elon Musk a acquis Twitter pour USD 44 milliards, transformant l'entreprise privée avec des réductions de coûts drastiques et des synergies opérationnelles, mais aussi des pertes significatives de revenus publicitaires initialement."
    },
    {
      id: "private_equity",
      title_fr: "Private Equity et LBO",
      title_en: "Private Equity and LBO",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 4,
      prerequisites: ["ma", "dcf"],
      definition_fr: "Le Private Equity (PE) est un modèle d'investissement où des fonds spécialisés acquièrent des entreprises non cotées (ou les retirent de la cote), les restructurent pour créer de la valeur, puis les revendent ou les introduisent en bourse après 4-7 ans typiquement. Un Leveraged Buyout (LBO) est une acquisition financée principalement par de la dette (souvent 60-80% du prix) et peu de capitaux propres de la part du fonds PE. Cette structure de levier amplifie les rendements : si l'entreprise génère retours > coût de la dette, le retour sur equity est accru. Les rendements visés sont typiquement 20-30% IRR (Internal Rate of Return) annuels. Les sources de création de valeur incluent : (1) amélioration opérationnelle (optimisation des coûts, restructuration) ; (2) expansion revenue (acquisitions addifiées, pénétration de marché) ; (3) augmentation de multiples (P/E, EBITDA) via amélioration de qualité ; (4) dividendes en récupération (dividend recaps). Le carried interest (carried) est la part des profits (généralement 20%) que les gestionnaires conservent, incitant l'alignement d'intérêts. La J-curve décrit comment les retours des fonds PE commencent négatifs (due aux frais et restructuration) avant de s'améliorer. Le vintage year est l'année de fermeture du fonds, utilisé pour comparer les performances. Le dry powder est le capital non investi des fonds, marqueur de l'activité future.",
      definition_en: "Private Equity (PE) is an investment model where specialized funds acquire unlisted companies (or delist them), restructure them to create value, then resell or take them public after typically 4-7 years. A Leveraged Buyout (LBO) is an acquisition financed primarily by debt (often 60-80% of price) with limited equity from the PE fund. This leverage structure amplifies returns: if the company generates returns > cost of debt, equity return is enhanced. Target returns are typically 20-30% IRR (Internal Rate of Return) annually. Value creation sources include: (1) operational improvement (cost optimization, restructuring); (2) revenue expansion (add-on acquisitions, market penetration); (3) multiple expansion (P/E, EBITDA multiples) through quality improvement; (4) dividend recapitalizations. Carried interest (carry) is the share of profits (typically 20%) managers keep, aligning incentives. The J-curve describes how PE fund returns start negative (due to fees and restructuring) before improving. Vintage year is fund closing year, used to benchmark performance. Dry powder is uninvested capital of funds, indicator of future activity.",
      key_terms: [
        { fr: "LBO (Leveraged Buyout)", en: "LBO (Leveraged Buyout)" },
        { fr: "carried interest", en: "carried interest" },
        { fr: "J-curve", en: "J-curve" },
        { fr: "vintage year", en: "vintage year" },
        { fr: "dry powder", en: "dry powder" },
        { fr: "IRR", en: "IRR" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est le rendement typiquement visé par les fonds PE ?",
          question_en: "What return is typically targeted by PE funds?",
          options: [
            { text_fr: "5-10% annuel", text_en: "5-10% annually", correct: false },
            { text_fr: "20-30% IRR annuel", text_en: "20-30% IRR annually", correct: true },
            { text_fr: "50-100% annuel", text_en: "50-100% annually", correct: false },
            { text_fr: "1-5% annuel", text_en: "1-5% annually", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les termes PE:",
          question_en: "Match PE terms:",
          pairs: [
            { item_fr: "Carried interest", item_en: "Carried interest", match_fr: "Part des profits du gestionnaire", match_en: "Manager's profit share" },
            { item_fr: "J-curve", item_en: "J-curve", match_fr: "Retours initialement négatifs", match_en: "Initially negative returns" },
            { item_fr: "Dry powder", item_en: "Dry powder", match_fr: "Capital non investi", match_en: "Uninvested capital" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Un LBO finance une acquisition avec principalement des capitaux propres.",
          statement_en: "An LBO finances an acquisition primarily with equity.",
          correct: false,
          explanation_fr: "Un LBO finance principalement avec de la dette (souvent 60-80%) et peu d'équité.",
          explanation_en: "An LBO finances primarily with debt (often 60-80%) and minimal equity."
        },
        {
          type: "scenario",
          question_fr: "Un fonds PE acquiert entreprise pour EUR 1B avec EUR 200M équité, EUR 800M dette. Si EBITDA augmente 20%, comment cela affecte les retours ?",
          question_en: "A PE fund buys company for EUR 1B with EUR 200M equity, EUR 800M debt. If EBITDA increases 20%, how does this affect returns?",
          answer_fr: "Les retours augmentent significativement car le levier amplifie les gains d'EBITDA sur le petit capital investi.",
          answer_en: "Returns increase significantly as leverage amplifies EBITDA gains on small invested capital."
        },
        {
          type: "calcul",
          question_fr: "Fonds PE investit EUR 100M en equity, acquisition valeur EUR 500M (avec EUR 400M dette). Exit valeur EUR 800M après 5 ans. Quel est le retour multiple ?",
          question_en: "PE fund invests EUR 100M equity, acquisition value EUR 500M (with EUR 400M debt). Exit value EUR 800M after 5 years. What is return multiple?",
          answer_fr: "3x MOIC (Multiple of Invested Capital) : (800M - 400M dette) / 100M = 400M / 100M = 4x equity return",
          answer_en: "3x MOIC (Multiple of Invested Capital): (800M - 400M debt) / 100M = 400M / 100M = 4x equity return"
        }
      ],
      fun_fact: "KKR, Blackstone et Apollo Management gèrent chacun plus de USD 400 milliards en actifs sous gestion en 2023, ce qui en fait les plus grands acteurs du PE au monde.",
      real_world_example: "En 2013, la société de PE Apollo Management a acheté Caesars Entertainment pour USD 20 milliards via LBO, puis l'a restructurée et revenue pour USD 28 milliards en 2021, générant des retours d'environ 3.5x pour les investisseurs."
    },
    {
      id: "esg",
      title_fr: "ESG - Critères Environnementaux, Sociaux et de Gouvernance",
      title_en: "ESG - Environmental, Social and Governance Criteria",
      category: "F",
      subcategory: "Finance d'entreprise",
      difficulty: 3,
      prerequisites: ["bilan"],
      definition_fr: "ESG (Environmental, Social, Governance) est un cadre d'évaluation mesurant la performance extra-financière d'une entreprise au-delà des rendements financiers. Les critères environnementaux (E) évaluent l'impact climatique, l'empreinte carbone, l'utilisation des ressources, la gestion des déchets, la transition énergétique. Les critères sociaux (S) examinent la gestion des ressources humaines, la diversité, les conditions de travail, les relations communautaires, la responsabilité de la chaîne d'approvisionnement. Les critères de gouvernance (G) analysent la structure du conseil d'administration, l'indépendance, la rémunération des dirigeants, la transparence, la prévention de la corruption. L'Agenda 2030 des Nations unies établit 17 Objectifs de Développement Durable (ODD) alignant l'action ESG. L'UE a développé la Taxonomie de l'UE classifiant les activités en durables/transitoires/non-durables basée sur DNSH (Do No Significant Harm). Les obligations vertes financent des projets verts et offrent des rendements généralement inférieurs aux obligations conventionnelles. Le greenwashing est le risque que les entreprises exagèrent leurs engagements ESG sans résultats réels. L'article 9 du Règlement (UE) 2019/2088 classifie les produits financiers par impact ESG. Les critères ESG influencent désormais les notations de crédit, les rendements d'actions, et les décisions d'investissement.",
      definition_en: "ESG (Environmental, Social, Governance) is a framework measuring a company's non-financial performance beyond financial returns. Environmental criteria (E) assess climate impact, carbon footprint, resource use, waste management, energy transition. Social criteria (S) examine human resources management, diversity, working conditions, community relations, supply chain responsibility. Governance criteria (G) analyze board structure, independence, executive compensation, transparency, corruption prevention. The UN 2030 Agenda establishes 17 Sustainable Development Goals (SDGs) aligning ESG action. The EU developed the EU Taxonomy classifying activities as sustainable/transitional/non-sustainable based on DNSH (Do No Significant Harm). Green bonds finance green projects and offer returns typically lower than conventional bonds. Greenwashing is the risk companies exaggerate ESG commitments without real results. Article 9 of Regulation (EU) 2019/2088 classifies financial products by ESG impact. ESG criteria now influence credit ratings, equity returns, and investment decisions.",
      key_terms: [
        { fr: "ESG", en: "ESG" },
        { fr: "obligation verte", en: "green bond" },
        { fr: "Taxonomie de l'UE", en: "EU Taxonomy" },
        { fr: "greenwashing", en: "greenwashing" },
        { fr: "DNSH", en: "DNSH" },
        { fr: "Objectifs de Développement Durable", en: "Sustainable Development Goals" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Que mesure le critère 'E' en ESG ?",
          question_en: "What does the 'E' criterion in ESG measure?",
          options: [
            { text_fr: "Efficacité économique", text_en: "Economic efficiency", correct: false },
            { text_fr: "Impact environnemental", text_en: "Environmental impact", correct: true },
            { text_fr: "Efficacité énergétique", text_en: "Energy efficiency", correct: false },
            { text_fr: "Équité salariale", text_en: "Wage equity", correct: false }
          ]
        },
        {
          type: "association",
          question_fr: "Associez les critères ESG:",
          question_en: "Match ESG criteria:",
          pairs: [
            { item_fr: "E (Environnement)", item_en: "E (Environment)", match_fr: "Empreinte carbone, gestion des ressources", match_en: "Carbon footprint, resource management" },
            { item_fr: "S (Social)", item_en: "S (Social)", match_fr: "Diversité, conditions de travail", match_en: "Diversity, working conditions" },
            { item_fr: "G (Gouvernance)", item_en: "G (Governance)", match_fr: "Structure du conseil, transparence", match_en: "Board structure, transparency" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "Les obligations vertes offrent toujours des rendements plus élevés que les obligations conventionnelles.",
          statement_en: "Green bonds always offer higher yields than conventional bonds.",
          correct: false,
          explanation_fr: "Les obligations vertes offrent généralement des rendements inférieurs ou égaux aux obligations conventionnelles.",
          explanation_en: "Green bonds typically offer equal or lower yields than conventional bonds."
        },
        {
          type: "scenario",
          question_fr: "Une entreprise annonce 100% énergie renouvelable d'ici 2025 mais ne change rien. Qu'est-ce que c'est ?",
          question_en: "A company announces 100% renewable energy by 2025 but makes no changes. What is this?",
          answer_fr: "Greenwashing (exagération des engagements ESG sans résultats réels)",
          answer_en: "Greenwashing (exaggeration of ESG commitments without real results)"
        },
        {
          type: "texte_trous",
          text_fr: "L'article 9 du Règlement (UE) 2019/___ classifie les produits financiers par ___. La Taxonomie de l'UE définit les activités ___ basées sur DNSH.",
          text_en: "Article 9 of Regulation (EU) 2019/___ classifies financial products by ___. The EU Taxonomy defines ___ activities based on DNSH.",
          blanks: [
            { answer_fr: "2088", answer_en: "2088" },
            { answer_fr: "impact ESG", answer_en: "ESG impact" },
            { answer_fr: "durables", answer_en: "sustainable" }
          ]
        }
      ],
      fun_fact: "Les actifs gérés selon des critères ESG ont dépassé USD 35 trillions en 2020, soit plus de 1/3 de tous les actifs sous gestion mondiaux, montrant l'adoption massive des investissements durables.",
      real_world_example: "En 2023, BlackRock (plus grand gestionnaire d'actifs) a annoncé un retrait de certains secteurs non alignés ESG (charbon, pétrole) de ses portefeuilles, influençant significativement les stratégies d'investissement mondiales."
    }
  ];

  if (window.FinanceData && window.FinanceData.notions) {
    window.FinanceData.notions.push(...notions);
    console.log("Categories E+F loaded:", notions.length, "notions");
  } else {
    console.warn("FinanceData not initialized yet");
  }
})();
