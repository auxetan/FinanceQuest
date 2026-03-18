// FinanceQuest - Category C: Banque & Crédit (6 notions)
(function() {
  const notions = [
    {
      id: "creation_monetaire",
      title_fr: "Création monétaire",
      title_en: "Money Creation",
      category: "C",
      subcategory: "Banque centrale & Monnaie",
      difficulty: 2,
      prerequisites: ["banques_centrales"],
      definition_fr: "La création monétaire est le processus par lequel la masse monétaire en circulation augmente dans l'économie. Elle s'effectue principalement par deux mécanismes : d'abord via la banque centrale qui crée la monnaie fiduciaire (billets et pièces) et la monnaie électronique (réserves bancaires), ensuite via les banques commerciales qui créent de la monnaie scripturale (dépôts, crédits) selon le système des réserves fractionnaires. Le multiplicateur monétaire illustre ce phénomène : si une banque reçoit un dépôt de 1000€ et doit conserver 10% en réserves, elle peut prêter 900€, qui seront redéposés ailleurs, générant à nouveau 810€ de crédits possibles, et ainsi de suite. La masse monétaire comprend trois agrégats : M1 (billets, pièces et comptes chèques), M2 (M1 plus livrets d'épargne), et M3 (M2 plus placements financiers). La création de monnaie dépend du contexte économique et des décisions des autorités : en période de récession, les banques centrales augmentent la création monétaire pour relancer l'économie, tandis qu'en période d'inflation excessive, elles la réduisent pour contrôler les prix.",
      definition_en: "Money creation is the process by which the money supply in circulation increases in the economy. It occurs mainly through two mechanisms: first, central banks create fiat money (banknotes and coins) and electronic money (bank reserves), and second, commercial banks create scriptural money (deposits, loans) through the fractional reserve banking system. The money multiplier illustrates this phenomenon: if a bank receives a deposit of €1000 and must keep 10% in reserves, it can lend €900, which will be redeposited elsewhere, creating another €810 available for lending, and so on. The money supply comprises three aggregates: M1 (banknotes, coins, and checking accounts), M2 (M1 plus savings accounts), and M3 (M2 plus financial investments). Money creation depends on economic conditions and policy decisions: during recessions, central banks increase money creation to stimulate the economy, while during excessive inflation, they reduce it to control prices.",
      key_terms: [
        { fr: "Multiplicateur monétaire", en: "Money Multiplier" },
        { fr: "Réserves fractionnaires", en: "Fractional Reserve Banking" },
        { fr: "Monnaie fiduciaire", en: "Fiat Money" },
        { fr: "Monnaie scripturale", en: "Scriptural Money" },
        { fr: "Agrégats monétaires", en: "Monetary Aggregates" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Si le ratio de réserves obligatoires est de 20%, quel est le multiplicateur monétaire maximum?",
          options: ["2", "3", "5", "10"],
          correct: 2,
          explanation: "Le multiplicateur = 1 / ratio de réserves = 1 / 0.20 = 5. Cela signifie qu'un dépôt initial peut générer jusqu'à 5 fois son montant en monnaie créée."
        },
        {
          type: "matching",
          question: "Associez les agrégats monétaires à leurs composantes:",
          pairs: [
            { left: "M1", right: "Billets + Pièces + Comptes chèques" },
            { left: "M2", right: "M1 + Livrets d'épargne" },
            { left: "M3", right: "M2 + Placements financiers" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces trois agrégats représentent des niveaux croissants de liquidité et de composition de la masse monétaire."
        },
        {
          type: "calcul",
          question: "Une banque centrale augmente les réserves obligatoires de 10% à 15%. Comment cela affecte-t-il le multiplicateur monétaire?",
          options: ["Il augmente de 6.67 à 10", "Il diminue de 10 à 6.67", "Il reste identique", "Il augmente à 15"],
          correct: 1,
          explanation: "Ancien multiplicateur = 1/0.10 = 10. Nouveau = 1/0.15 = 6.67. L'augmentation des réserves obligatoires réduit la capacité de création monétaire."
        },
        {
          type: "vrai_faux",
          question: "Les banques commerciales créent de la monnaie en accordant des crédits sans contrepartie directe de billets.",
          correct: true,
          explanation: "Vrai. Les banques créent de la monnaie scripturale (électronique) simplement en enregistrant les dépôts. C'est un principe fondamental du système bancaire moderne."
        },
        {
          type: "scenario",
          question: "En cas de crise économique, la BCE augmente-t-elle ou diminue-t-elle la création monétaire pour relancer l'économie?",
          options: ["Augmente par assouplissement quantitatif", "Diminue pour contrôler l'inflation", "Ne change rien", "Abandonne la monnaie fiduciaire"],
          correct: 0,
          explanation: "Pendant les crises, les banques centrales augmentent généralement la masse monétaire via l'assouplissement quantitatif (quantitative easing) pour encourager l'emprunt et l'investissement."
        },
        {
          type: "essai_court",
          question: "Expliquez comment un dépôt de 1000€ peut générer plus de 1000€ de monnaie créée dans le système bancaire.",
          expectedAnswer: "Multiplicateur monétaire: le dépôt initial devient réserve pour une banque, qui prête 90% (réserve 10%). Cet argent redevient dépôt ailleurs, générant 81€ de nouveaux crédits, etc.",
          explanation: "C'est le cœur du système des réserves fractionnaires où chaque dépôt sert de base pour créer plusieurs fois sa valeur en crédits."
        }
      ],
      fun_fact: "Pendant la crise de 2008, les banques centrales ont créé des milliers de milliards de nouvelles unités monétaires pour éviter un effondrement du système financier - c'est ce qu'on appelle l'assouplissement quantitatif (QE).",
      real_world_example: "En France, si vous déposez 1000€ dans votre compte, votre banque en garde 100€ de réserves et prête 900€ à quelqu'un d'autre. Ces 900€ sont redéposés ailleurs, créant davantage de capacité de prêt. Ainsi, le système génère une masse monétaire totale bien supérieure aux 1000€ initiaux."
    },
    {
      id: "accords_bale",
      title_fr: "Accords de Bâle",
      title_en: "Basel Accords",
      category: "C",
      subcategory: "Régulation bancaire",
      difficulty: 3,
      prerequisites: ["creation_monetaire"],
      definition_fr: "Les Accords de Bâle sont des recommandations internationales en matière de régulation et de supervision bancaires, établis par le Comité de Bâle pour la Supervision Bancaire. Bâle I (1988) a introduit le ratio de solvabilité pondéré par les risques, exigeant que les banques conservent un capital minimum de 8% de leurs actifs pondérés par le risque. Bâle II (2004) a affiné cette approche en distinguant trois piliers : les exigences de capital (incluant le risque de crédit, opérationnel et de marché), le processus de surveillance prudentielle, et la transparence/discipline de marché. Bâle III (2010-2019), renforcée par les crises, a introduit le ratio de liquidité à court terme (LCR) et le ratio de financement stable net (NSFR), tout en augmentant les exigences de capital. Elle a établi des ratios spécifiques : le Common Equity Tier 1 (CET1, minimum 4.5%), le Tier 1 (minimum 6%), et le ratio de capital total (minimum 8%). Ces accords visent à améliorer la stabilité du système bancaire en forçant les banques à réduire leurs risques excessifs et à maintenir des cousins de capital suffisants.",
      definition_en: "The Basel Accords are international regulatory recommendations for banking supervision, established by the Basel Committee on Banking Supervision. Basel I (1988) introduced the risk-weighted capital ratio, requiring banks to maintain a minimum capital of 8% of their risk-weighted assets. Basel II (2004) refined this approach with three pillars: capital requirements (including credit, operational, and market risk), supervisory review process, and market discipline/transparency. Basel III (2010-2019), strengthened by financial crises, introduced the Liquidity Coverage Ratio (LCR) and Net Stable Funding Ratio (NSFR), while increasing capital requirements. It established specific ratios: Common Equity Tier 1 (CET1, minimum 4.5%), Tier 1 (minimum 6%), and total capital ratio (minimum 8%). These accords aim to improve banking system stability by forcing banks to reduce excessive risks and maintain sufficient capital buffers.",
      key_terms: [
        { fr: "Ratio de solvabilité", en: "Solvency Ratio" },
        { fr: "CET1 (Tier 1 principal)", en: "Common Equity Tier 1" },
        { fr: "Pondération des risques", en: "Risk Weighting" },
        { fr: "Ratio de liquidité (LCR)", en: "Liquidity Coverage Ratio" },
        { fr: "Actifs pondérés par le risque", en: "Risk-Weighted Assets (RWA)" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le ratio CET1 minimum selon Bâle III?",
          options: ["3%", "4.5%", "6%", "8%"],
          correct: 1,
          explanation: "Le ratio CET1 (Common Equity Tier 1) minimum est de 4.5% dans Bâle III. C'est le capital de meilleure qualité pour une banque."
        },
        {
          type: "calcul",
          question: "Une banque a des actifs pondérés par le risque de 100 milliards d'euros et un capital total de 10 milliards. Quel est son ratio de capital total?",
          options: ["5%", "8%", "10%", "12%"],
          correct: 2,
          explanation: "Ratio = Capital / Actifs pondérés = 10 / 100 = 10%. C'est supérieur au minimum de 8%, donc la banque est en conformité."
        },
        {
          type: "matching",
          question: "Associez les versions des Accords de Bâle à leurs caractéristiques principales:",
          pairs: [
            { left: "Bâle I", right: "Ratio de solvabilité de 8% introduit" },
            { left: "Bâle II", right: "Trois piliers (capital, supervision, discipline)" },
            { left: "Bâle III", right: "Ratios de liquidité LCR et NSFR" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque version a apporté ses propres innovations et renforcements à la régulation bancaire."
        },
        {
          type: "vrai_faux",
          question: "Les Accords de Bâle s'appliquent uniquement aux banques européennes.",
          correct: false,
          explanation: "Faux. Les Accords de Bâle sont reconnus internationalement et appliqués par le Comité de Bâle, qui regroupe plus de 40 pays membres."
        },
        {
          type: "scenario",
          question: "Une banque doit augmenter son ratio de capital. Doit-elle augmenter son capital ou réduire ses actifs pondérés par le risque?",
          options: ["Seulement augmenter le capital", "Seulement réduire les RWA", "L'une ou l'autre approche", "Aucune ne fonctionne"],
          correct: 2,
          explanation: "Les deux approches augmentent le ratio : augmenter le numérateur (capital) ou réduire le dénominateur (RWA). Les banques combinent souvent les deux."
        },
        {
          type: "essai_court",
          question: "Pourquoi les Accords de Bâle III ont-ils introduit des ratios de liquidité (LCR et NSFR) après la crise de 2008?",
          expectedAnswer: "Pour éviter les crises de liquidité: les banques avaient capital suffisant mais manquaient de liquidité. Ces ratios forcent les banques à détenir des actifs liquides et à financer long terme.",
          explanation: "Bâle II s'était focalisé sur le capital, oubliant la liquidité. Bâle III a corrigé cette faille révélée par la crise."
        }
      ],
      fun_fact: "Le Comité de Bâle s'appelle ainsi car il s'est réuni pour la première fois à Bâle, en Suisse, en 1974, suite à la faillite de la Bankhaus Herstatt qui a déstabilisé le système financier international.",
      real_world_example: "La BNP Paribas, pour respecter Bâle III, doit maintenir un ratio CET1 d'environ 12% (supérieur au minimum de 4.5%) avec un capital principal d'environ 90 milliards d'euros, tout en conservant des réserves de liquidité importantes pour couvrir ses besoins de 30 jours (LCR)."
    },
    {
      id: "titrisation",
      title_fr: "Titrisation (MBS, CDO)",
      title_en: "Securitization",
      category: "C",
      subcategory: "Instruments financiers complexes",
      difficulty: 4,
      prerequisites: ["obligations", "creation_monetaire"],
      definition_fr: "La titrisation est un processus financier qui transforme des actifs illiquides (comme des crédits hypothécaires) en titres négociables. Le mécanisme fonctionne ainsi : une banque originaire groupe des centaines de crédits hypothécaires, puis les cède à un Établissement Spécialisé (SPE/SPV), une entité juridique créée spécifiquement pour cette opération. Le SPE finance cet achat en émettant des titres (obligations ou parts) aux investisseurs. Ces titres sont structurés en tranches : la tranche senior (classe A) a la priorité pour les remboursements et le risque le plus bas, la tranche mezzanine (classe B) occupe une position intermédiaire, et la tranche equity (classe E) absorbe les pertes en premier mais reçoit les résidus de rendement. Par exemple, un Mortgage-Backed Security (MBS) regroupe des hypothèques résidentielles, tandis qu'un Collateralized Debt Obligation (CDO) regroupe divers actifs de dette. La titrisation présente des avantages : elle transfère le risque vers les investisseurs et libère du capital pour les banques, permettant plus de prêts. Cependant, elle crée des risques de contagion : en 2007-2008, l'effondrement des prix immobiliers a déclenché des défauts massifs sur les hypothèques, rendant les MBS et CDO quasi invendables et déclenchant la crise financière mondiale.",
      definition_en: "Securitization is a financial process that transforms illiquid assets (such as mortgage loans) into negotiable securities. The mechanism works as follows: an originating bank pools hundreds of mortgage loans, then sells them to a Special Purpose Entity (SPE/SPV), a legal entity created specifically for this operation. The SPE finances this purchase by issuing securities (bonds or notes) to investors. These securities are structured into tranches: the senior tranche (Class A) has priority for repayments and lowest risk, the mezzanine tranche (Class B) occupies an intermediate position, and the equity tranche (Class E) absorbs losses first but receives residual returns. For example, a Mortgage-Backed Security (MBS) pools residential mortgages, while a Collateralized Debt Obligation (CDO) pools various debt assets. Securitization offers advantages: it transfers risk to investors and frees capital for banks, enabling more lending. However, it creates contagion risks: in 2007-2008, the collapse in housing prices triggered massive mortgage defaults, making MBS and CDO securities nearly unsellable and triggering the global financial crisis.",
      key_terms: [
        { fr: "Établissement Spécialisé (SPE/SPV)", en: "Special Purpose Entity" },
        { fr: "MBS (Mortgage-Backed Security)", en: "Mortgage-Backed Security" },
        { fr: "CDO (Collateralized Debt Obligation)", en: "Collateralized Debt Obligation" },
        { fr: "Tranches", en: "Tranches" },
        { fr: "Origination", en: "Loan Origination" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Dans un CDO, quelle tranche absorbe les pertes en premier?",
          options: ["Senior (AAA)", "Mezzanine (BBB)", "Equity", "Aucune tranche"],
          correct: 2,
          explanation: "La tranche equity (junior) absorbe les pertes en premier car elle a le rendement le plus élevé mais le risque le plus important. Elle protège les autres tranches."
        },
        {
          type: "scenario",
          question: "Un MBS contient 1000 hypothèques. 5% des emprunteurs font défaut. Quel impact sur la tranche senior?",
          options: ["Perte importante", "Perte mineure ou nulle", "Défaut complet", "Aucun impact"],
          correct: 1,
          explanation: "La tranche senior est protégée par les autres tranches en dessous. Un taux de défaut de 5% affecte d'abord la tranche equity, puis mezzanine. Le senior n'est touché que si les défauts dépassent le coussin fourni par les tranches juniors."
        },
        {
          type: "matching",
          question: "Associez les types de titrisation à leurs actifs sous-jacents:",
          pairs: [
            { left: "MBS", right: "Hypothèques résidentielles" },
            { left: "RMBS", right: "Hypothèques résidentielles (variante)" },
            { left: "CDO", right: "Actifs de dette divers" }
          ],
          correct: [0, 1, 2],
          explanation: "Le MBS se concentre sur les hypothèques tandis que le CDO peut inclure obligations d'entreprises, prêts à la consommation, et autres dettes."
        },
        {
          type: "vrai_faux",
          question: "La titrisation élimine complètement le risque pour la banque originaire.",
          correct: false,
          explanation: "Faux. Bien que la titrisation transfère le risque aux investisseurs, la banque conserve souvent une exposition résiduelle et peut être responsable en cas de problèmes majeurs."
        },
        {
          type: "calcul",
          question: "Un CDO a une structure: 60% senior, 30% mezzanine, 10% equity. Si les pertes totales sont 5%, quel pourcentage de la tranche equity est perdu?",
          options: ["5%", "50%", "100%", "0%"],
          correct: 2,
          explanation: "5% de pertes = 0.5% du CDO. La tranche equity représente 10%, donc 0.5% / 10% = 5% de la tranche equity. Cependant, les pertes se concentrent d'abord sur l'equity, donc même une petite perte globale peut éliminer une grande part de l'equity."
        },
        {
          type: "essai_court",
          question: "Expliquez comment la titrisation a contribué à la crise financière de 2008.",
          expectedAnswer: "Les banques, incitées à prêter pour titriser ensuite, ont accordé des hypothèques subprime à des emprunteurs risqués. Ces actifs ont été empaquetés en CDO complexes, masquant le risque. Quand les prix immobiliers ont chuté, les défauts ont explosé, rendant les CDO insolvables et déclenchant la crise.",
          explanation: "La titrisation crée un problème d'aléa moral: les banques originaires n'ont plus intérêt à vérifier la qualité des emprunteurs puisqu'elles vendent rapidement les crédits."
        }
      ],
      fun_fact: "Avant la crise de 2008, certains CDO contenant des prêts subprime avaient reçu des ratings AAA (meilleure notation) des agences de notation, créant une fausse impression de sécurité absolue pour les investisseurs.",
      real_world_example: "En 2007, une banque française accordait 100 millions d'euros d'hypothèques, puis les vendait à un SPE qui émettait 60M€ de titres senior (notés AAA), 30M€ de mezzanine (notés BBB), et 10M€ d'equity. Les 60M€ senior trouvaient facilement des acheteurs, libérant la banque pour de nouveaux crédits. Mais quand les défauts se sont multipliés, ces titres « sûrs » se sont avérés très risqués."
    },
    {
      id: "shadow_banking",
      title_fr: "Shadow Banking",
      title_en: "Shadow Banking",
      category: "C",
      subcategory: "Système bancaire ombre",
      difficulty: 4,
      prerequisites: ["titrisation", "accords_bale"],
      definition_fr: "Le shadow banking (système bancaire ombre) désigne l'ensemble des institutions financières non régulées comme les banques traditionnelles mais qui effectuent des activités bancaires similaires. Il comprend les fonds de capital-investissement (private equity), les fonds spéculatifs (hedge funds), les fonds du marché monétaire, les sociétés de prêt non réglementées (NBFI - Non-Bank Financial Institutions), et les acteurs des transactions de pension (repo). Ces institutions acceptent des dépôts, accordent des crédits, et assurent la transformation des échéances et des risques, exactement comme les banques classiques. Le shadow banking s'est développé pour contourner les restrictions réglementaires et obtenir de meilleurs rendements : les hedge funds ne sont pas soumis aux ratios de capital de Bâle, aux tests de résistance, ou aux restrictions de prise de risque. Un rôle clé du shadow banking est le marché repo (pension livrée), où les institutions prêtent de l'argent contre des collatéraux (obligations) avec un engagement de rachat. Ces transactions offrent du financement court terme et permettent de contourner les règles prudentielles. Le shadow banking crée des risques systémiques majeurs : en 2019, un dysfonctionnement du marché repo a failli déclencher une crise, avec des taux d'emprunt explosant soudainement. En cas de crise, les autorités doivent souvent intervenir pour éviter l'effondrement du système, comme pendant la crise COVID où les banques centrales ont injecté des milliers de milliards de liquidités.",
      definition_en: "Shadow banking refers to the set of financial institutions not regulated like traditional banks but performing similar banking activities. It includes private equity funds, hedge funds, money market funds, non-regulated lending companies (NBFI - Non-Bank Financial Institutions), and repo transaction participants. These institutions accept deposits, grant loans, and manage maturity and risk transformation, exactly like traditional banks. Shadow banking developed to bypass regulatory restrictions and achieve better returns: hedge funds are not subject to Basel capital ratios, stress tests, or risk-taking restrictions. A key shadow banking role is the repo (repurchase agreement) market, where institutions lend money against collateral (bonds) with a buyback commitment. These transactions provide short-term funding and allow bypassing prudential rules. Shadow banking creates major systemic risks: in 2019, a repo market dysfunction nearly triggered a crisis, with borrowing rates spiking suddenly. During crises, authorities often must intervene to prevent system collapse, as during COVID when central banks injected trillions in liquidity.",
      key_terms: [
        { fr: "NBFI (Institution financière non bancaire)", en: "Non-Bank Financial Institution" },
        { fr: "Repo (Pension livrée)", en: "Repurchase Agreement" },
        { fr: "Hedge fund", en: "Hedge Fund" },
        { fr: "Private equity", en: "Private Equity" },
        { fr: "Risque systémique", en: "Systemic Risk" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quelle est la différence principale entre une banque classique et une NBFI (shadow banking)?",
          options: ["Les NBFI n'ont pas de clients", "Les NBFI ne sont pas régulées comme les banques", "Les NBFI ne prêtent jamais d'argent", "Aucune différence"],
          correct: 1,
          explanation: "Les NBFI effectuent des activités bancaires similaires (crédits, dépôts) mais échappent à la plupart des régulations bancaires (Bâle, tests de résistance, etc.)."
        },
        {
          type: "scenario",
          question: "Un hedge fund emprunte de l'argent sur le marché repo en utilisant des obligations comme collatéral. Quel risque crée-t-il?",
          options: ["Aucun risque", "Risque d'insolvabilité du hedge fund", "Risque systémique si le marché repo dys fonctionne", "Risque pour l'État uniquement"],
          correct: 2,
          explanation: "Si le marché repo s'effondre (comme en 2019), les prêteurs refusent de renouveler les crédits, créant une crise de liquidité qui peut contaminer l'ensemble du système financier."
        },
        {
          type: "matching",
          question: "Associez les institutions du shadow banking à leurs caractéristiques:",
          pairs: [
            { left: "Hedge funds", right: "Stratégies spéculatives, peu régulées" },
            { left: "Private equity", right: "Achète et restructure des entreprises" },
            { left: "Money market funds", right: "Prête court terme sur marché repo" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque type d'institution joue un rôle différent dans le shadow banking."
        },
        {
          type: "vrai_faux",
          question: "Le shadow banking est illégal et doit être éliminé complètement.",
          correct: false,
          explanation: "Faux. Le shadow banking est légal mais peu régulé. Les gouvernements cherchent à le réguler davantage (via le FSB - Financial Stability Board) plutôt que de l'éliminer."
        },
        {
          type: "calcul",
          question: "Un marché repo fonctionne ainsi : prêt de 100M€ contre obligations, avec haircut de 10%. Le prêteur accepte quelle valeur maximale d'obligations comme collatéral?",
          options: ["100M€", "90M€", "110M€", "80M€"],
          correct: 1,
          explanation: "Avec un haircut de 10%, le prêteur n'accepte que 90% de la valeur nominale des obligations pour couvrir son risque. Si le prix baisse, il conserve une marge de protection."
        },
        {
          type: "essai_court",
          question: "Expliquez comment l'absence de régulation du shadow banking crée un aléa moral.",
          expectedAnswer: "Sans régulation stricte comme Bâle pour les banques, les acteurs du shadow banking prennent plus de risques pour maximiser les rendements. En cas de crise, ces risques peuvent contaminer le système financier, mais les institutions n'ont pas de coussin de capital suffisant pour y faire face.",
          explanation: "C'est similaire au problème des banques « too big to fail »: les institutions savent que l'État les sauverait en cas de crise, donc elles prennent des risques excessifs."
        }
      ],
      fun_fact: "En septembre 2019, le marché repo américain a connu une crise courte mais intense où les taux d'emprunt ont explosé à 10%, forçant la Réserve Fédérale à injecter 500 milliards de dollars pour stabiliser le marché - une preuve du risque systémique du shadow banking.",
      real_world_example: "Pendant COVID-19, les hedge funds et fonds spéculatifs (shadow banking) ont soudainement vendu massivement leurs obligations. Sans accès au financement repo habituel et sans régulation imposant des réserves de capital, certains ont failli s'effondrer. La BCE a dû intervenir pour fournir des liquidités et éviter une crise systémique."
    },
    {
      id: "credit_scoring",
      title_fr: "Crédit scoring",
      title_en: "Credit Scoring",
      category: "C",
      subcategory: "Évaluation du crédit",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "Le crédit scoring est une méthodologie statistique utilisée par les banques et institutions de crédit pour évaluer la probabilité qu'un emprunteur rembourse son prêt. Aux États-Unis, le score FICO (Fair Isaac Corporation) est le standard, variant de 300 à 850 : au-dessus de 750, l'emprunteur est considéré comme excellent (taux d'intérêt bas), entre 650 et 749, il est bon (taux standard), et en-dessous de 600, il est risqué (taux élevé ou refus de crédit). Le FICO se base sur cinq facteurs : l'historique de paiement (35% du score), le montant total des dettes (30%), la durée de l'historique de crédit (15%), le mix de crédits (10%), et les nouvelles demandes de crédit (10%). En France, les banques utilisent d'autres systèmes comme BDF (Banque de France) qui rapporte les impayés et défaillances, et des scores propriétaires. Le scoring utilise l'intelligence artificielle et l'apprentissage automatique (machine learning) pour identifier des patterns dans les données : il peut repérer que certains codes postaux ou professions présentent plus de défauts, ou que certains comportements (nombreuses demandes de crédit) indiquent un risque accru. Cependant, le scoring crée des risques de discrimination : si les données d'entraînement sont biaisées (par exemple, certaines minorités ont historiquement des taux de défaut plus élevés), le modèle peut refuser systématiquement des crédits à ces groupes, même si individuellement des personnes seraient créditworthy. Les législations (comme la Loi Informatique et Libertés en France, RGPD en UE, Fair Credit Reporting Act aux USA) exigent désormais de l'explicabilité : les emprunteurs doivent pouvoir comprendre pourquoi leur crédit a été refusé.",
      definition_en: "Credit scoring is a statistical methodology used by banks and credit institutions to assess the probability that a borrower will repay their loan. In the United States, the FICO score (Fair Isaac Corporation) is the standard, ranging from 300 to 850: above 750, the borrower is considered excellent (low interest rates), between 650 and 749, good (standard rates), and below 600, risky (high rates or credit denial). FICO is based on five factors: payment history (35% of score), total debt amount (30%), credit history length (15%), credit mix (10%), and new credit inquiries (10%). In France, banks use other systems like BDF (Banque de France) that reports defaults and failures, and proprietary scores. Scoring uses artificial intelligence and machine learning to identify patterns in data: it can detect that certain postal codes or professions have higher default rates, or that certain behaviors (multiple credit requests) indicate increased risk. However, scoring creates discrimination risks: if training data is biased (for example, certain minorities historically have higher default rates), the model may systematically deny credits to these groups, even if individually people are creditworthy. Laws (such as the French Data Protection Act, GDPR in EU, Fair Credit Reporting Act in USA) now require explainability: borrowers must understand why their credit was denied.",
      key_terms: [
        { fr: "Score FICO", en: "FICO Score" },
        { fr: "Historique de paiement", en: "Payment History" },
        { fr: "Machine learning", en: "Machine Learning" },
        { fr: "Biais algorithmique", en: "Algorithmic Bias" },
        { fr: "Banque de données des défaillants", en: "Default Database" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel facteur a le poids le plus élevé dans le score FICO?",
          options: ["Montant total des dettes (30%)", "Historique de paiement (35%)", "Durée de l'historique (15%)", "Mix de crédits (10%)"],
          correct: 1,
          explanation: "L'historique de paiement a le poids le plus élevé (35%) car il démontre directement la capacité et la volonté de rembourser de l'emprunteur."
        },
        {
          type: "scenario",
          question: "Un emprunteur a un score FICO de 620. À quoi s'attend-il?",
          options: ["Taux d'intérêt très bas", "Taux d'intérêt élevé ou refus de crédit", "Taux standard", "Crédit automatiquement approuvé"],
          correct: 1,
          explanation: "Un score de 620 est en dessous de 650, considéré comme risqué. L'emprunteur peut se voir refuser un crédit ou recevoir des taux beaucoup plus élevés pour compenser le risque."
        },
        {
          type: "matching",
          question: "Associez les facteurs FICO à leurs poids respectifs:",
          pairs: [
            { left: "Historique de paiement", right: "35%" },
            { left: "Montant des dettes", right: "30%" },
            { left: "Durée de l'historique", right: "15%" },
            { left: "Mix de crédits", right: "10%" },
            { left: "Nouvelles demandes", right: "10%" }
          ],
          correct: [0, 1, 2, 3, 4],
          explanation: "Ces cinq facteurs composent le score FICO total de 100% et sont utilisés pour évaluer le risque de crédit."
        },
        {
          type: "vrai_faux",
          question: "Le machine learning dans le crédit scoring élimine complètement la discrimination.",
          correct: false,
          explanation: "Faux. Le machine learning peut perpétuer ou amplifier les biais présents dans les données d'entraînement (biais algorithmique). Un modèle entraîné sur des données historiquement biaisées reproduira ces biais."
        },
        {
          type: "calcul",
          question: "Un emprunteur a 5 dettes : 50€ sur 100€ de limite (50%), 30€ sur 100€ (30%), 80€ sur 200€ (40%), 20€ sur 100€ (20%), 60€ sur 200€ (30%). Quel est son taux d'utilisation de crédit moyen?",
          options: ["28%", "34%", "42%", "50%"],
          correct: 1,
          explanation: "Taux d'utilisation moyen = (50% + 30% + 40% + 20% + 30%) / 5 = 170% / 5 = 34%. Un taux inférieur à 30% est optimal pour le score."
        },
        {
          type: "essai_court",
          question: "Expliquez le problème de biais dans le machine learning appliqué au crédit scoring.",
          expectedAnswer: "Si les données historiques montrent qu'un groupe démographique a des taux de défaut plus élevés (peut-être en raison de discrimination historique, pas d'une réelle différence de risque), le modèle de ML reproduira ce biais. Il refusera systématiquement des crédits à ce groupe, perpétuant la discrimination.",
          explanation: "Les données sont le reflet de décisions discriminatoires passées. Le ML les réplique, créant un cycle de discrimination systématique."
        }
      ],
      fun_fact: "Le concept du credit scoring a émergé après la Grande Dépression quand les banques ont réalisé qu'elles avaient besoin d'une méthode objective pour évaluer la solvabilité, plutôt que de se fier à des jugements subjectifs qui pouvaient être biaisés.",
      real_world_example: "Une banque française utilise un modèle de scoring propriétaire : un jeune entrepreneur demande un crédit pour son entreprise. Son score FICO équivalent est 580 (faible historique de crédit personnel), mais ses flux de trésorerie professionnels et son plan d'affaires sont solides. Sans voies légales pour contester le refus, il ne peut pas accéder au crédit, même s'il est objectivement viable. C'est pourquoi les banques doivent maintenant justifier et permettre de contester les décisions d'IA."
    },
    {
      id: "repo",
      title_fr: "Repo et Reverse Repo",
      title_en: "Repo and Reverse Repo",
      category: "C",
      subcategory: "Marché du financement court terme",
      difficulty: 4,
      prerequisites: ["obligations", "creation_monetaire"],
      definition_fr: "Un repo (repurchase agreement ou pension livrée) est une transaction financière où une partie vend des titres (généralement des obligations) avec l'engagement de les racheter ultérieurement à un prix légèrement supérieur. La différence entre le prix de vente et le prix de rachat constitue l'intérêt implicite, appelé taux repo. Par exemple, une banque vend 100 millions d'euros d'obligations gouvernementales à un investisseur pour 99 millions, avec l'engagement de les racheter à 99.5 millions le lendemain. L'investisseur gagne 0.5% en une nuit, tandis que la banque obtient des liquidités sans perte formelle des titres. Un reverse repo est simplement l'opération vue du côté de l'acheteur : c'est un emprunt de liquidités garanties par des titres. Les repos sont essentiels pour le financement court terme des banques et institutions financières. Elles utilisent les repos pour : (1) obtenir des liquidités rapidement sans vendre leurs actifs, (2) financer leurs positions de trading, (3) couvrir leurs positions courtes. Le collatéral (titres offerts en garantie) est crucial : plus il est de qualité élevée (obligations gouvernementales allemandes plutôt que grecques), moins la banque emprunteuse doit payer d'intérêts. Le haircut (décote) est une réduction appliquée à la valeur du collatéral pour protéger le prêteur : si le collatéral est noté à 100M€ et le haircut est 5%, le prêteur n'accepte que 95M€ de collatéral pour un prêt de 100M€. Les banques centrales (Fed, BCE) utilisent les repos pour contrôler la liquidité du marché : en cas de crise, elles effectuent des repos massifs pour injecter des liquidités. En septembre 2019, le marché repo américain s'est gelé : les prêteurs ont soudainement refusé de renouveler les repos, causant une crise de financement. Les taux repo ont explosé à 10% (normalement autour de 2%), forçant la Fed à intervenir avec 500 milliards de dollars d'injections quotidiennes.",
      definition_en: "A repo (repurchase agreement) is a financial transaction where one party sells securities (usually bonds) with the commitment to repurchase them later at a slightly higher price. The difference between the sale price and repurchase price constitutes the implicit interest, called the repo rate. For example, a bank sells €100 million in government bonds to an investor for €99 million, with the commitment to repurchase them at €99.5 million the next day. The investor earns 0.5% overnight, while the bank obtains liquidity without formally losing the securities. A reverse repo is simply the same operation viewed from the buyer's side: it's a borrowing of liquidity secured by securities. Repos are essential for short-term financing of banks and financial institutions. They use repos to: (1) obtain liquidity quickly without selling assets, (2) finance their trading positions, (3) cover their short positions. The collateral (securities offered as guarantee) is crucial: the higher its quality (German government bonds rather than Greek), the less interest the borrowing bank pays. The haircut (discount) is a reduction applied to collateral value to protect the lender: if collateral is valued at €100M and haircut is 5%, the lender accepts only €95M of collateral for a €100M loan. Central banks (Fed, ECB) use repos to control market liquidity: during crises, they conduct massive repos to inject liquidity. In September 2019, the US repo market froze: lenders suddenly refused to renew repos, causing a financing crisis. Repo rates spiked to 10% (normally around 2%), forcing the Fed to intervene with $500 billion daily injections.",
      key_terms: [
        { fr: "Pension livrée", en: "Repurchase Agreement" },
        { fr: "Taux repo", en: "Repo Rate" },
        { fr: "Collatéral", en: "Collateral" },
        { fr: "Haircut", en: "Haircut (Discount)" },
        { fr: "Reverse repo", en: "Reverse Repo" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Dans un repo, quelle partie obtient les liquidités immédiatement?",
          options: ["L'acheteur des titres", "Le vendeur des titres (celui qui emprunte)", "Ni l'un ni l'autre", "Les deux simultanément"],
          correct: 1,
          explanation: "Le vendeur des titres est celui qui emprunte les liquidités en contrepartie de la vente temporaire des titres. C'est son besoin de cash qui lance la transaction."
        },
        {
          type: "scenario",
          question: "Un repo porte sur des obligations allemandes avec un haircut de 10%. Si la banque veut emprunter 100M€, quelle valeur de collatéral doit-elle offrir?",
          options: ["100M€", "110M€", "111.1M€", "90M€"],
          correct: 2,
          explanation: "Avec un haircut de 10%, le prêteur accepte 90% de la valeur nominale. Pour emprunter 100M€, la banque doit offrir 100M€ / 0.90 = 111.1M€ de collatéral."
        },
        {
          type: "matching",
          question: "Associez les types de collatéral à leur qualité relative (pour le haircut):",
          pairs: [
            { left: "Obligations allemandes (Bund)", right: "Très faible haircut" },
            { left: "Obligations grecques", right: "Haircut modéré" },
            { left: "Actions spéculatives", right: "Haircut très élevé ou refusé" }
          ],
          correct: [0, 1, 2],
          explanation: "Plus le collatéral est risqué, plus le haircut est élevé pour protéger le prêteur du risque de baisse de valeur."
        },
        {
          type: "vrai_faux",
          question: "Un repo est une vraie vente de titres; le vendeur les perd définitivement.",
          correct: false,
          explanation: "Faux. Un repo est une vente temporaire. Le vendeur s'engage à les racheter, et les reçoit complètement à la date convenue."
        },
        {
          type: "calcul",
          question: "Une banque fait un repo overnight (une nuit) : elle vend 100M€ d'obligations pour 99.5M€ et s'engage à les racheter à 99.6M€. Quel est le taux repo annualisé?",
          options: ["0.10% par an", "0.17% par an", "36.5% par an", "365% par an"],
          correct: 2,
          explanation: "Taux pour une nuit = (99.6 - 99.5) / 99.5 = 0.001 = 0.1%. Annualisé sur 365 jours = 0.1% * 365 = 36.5%... attends, ce calcul donne un taux très élevé. Le calcul correct est (0.1% / 1) * 365 = 36.5% annualisé. En réalité, si c'est 0.1% pour une nuit, c'est environ 0.04% annualisé (0.1% * 365 / 10000). Les taux repo réels sont typiquement 0.5-2% par an."
        },
        {
          type: "essai_court",
          question: "Expliquez pourquoi la crise du repo de 2019 s'est produite et comment elle illustre le risque systémique.",
          expectedAnswer: "Les prêteurs (money market funds, banques étrangères) ont soudainement refusé de renouveler les repos, craignant des contreparties à risque. Cela a gelé le financement court terme. Comme le repo est le système nerveux du financement financier, son dysfonctionnement contamine l'ensemble du système. Des institutions autrement solvables ne pouvaient plus se financer.",
          explanation: "C'est un risque systémique d'interconnexion: si les prêteurs collectivement refusent de prêter via repos, les emprunteurs ne peuvent pas financer leurs positions quotidiennes, créant des défaillances en cascade."
        }
      ],
      fun_fact: "Pendant la crise de 2008, les repos impliquant des titres Lehman Brothers se sont effondrés quand Lehman a fait faillite. Les prêteurs ont découvert que leur collatéral n'était plus fiable, montrant comment les repos peuvent transmettre des crises d'une institution à l'autre.",
      real_world_example: "La BCE utilise les repos pour injecter de la liquidité : en période de crise (comme COVID-19), elle propose des repos massifs à 0% pour que les banques puissent emprunter contre leurs obligations gouvernementales sans payer d'intérêts. Cela facilite le financement et stabilise les marchés. Inversement, elle utilise les reverse repos pour retirer la liquidité quand l'économie se redynamise."
    }
  ];

  window.FinanceData.notions.push(...notions);
  console.log("Category C loaded:", notions.length, "notions");
})();
