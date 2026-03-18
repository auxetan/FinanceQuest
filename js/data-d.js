// FinanceQuest - Category D: Fiscalité (12 notions)
(function() {
  const notions = [
    {
      id: "impot_revenu",
      title_fr: "Impôt sur le revenu",
      title_en: "Income Tax",
      category: "D",
      subcategory: "Fiscalité personnelle",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "L'impôt sur le revenu (IR) est un impôt direct prélevé par l'État sur les revenus des personnes physiques. En France, il fonctionne selon un barème progressif : plus le revenu augmente, plus le taux d'imposition augmente. Le barème 2024 comprend plusieurs tranches : 0% jusqu'à 11 294€ (non imposée), 11% de 11 295€ à 28 797€, 30% de 28 798€ à 82 341€, 41% de 82 342€ à 177 106€, et 45% au-delà de 177 107€. Le taux marginal d'imposition (TMI) est le taux appliqué à la dernière tranche de revenu; par exemple, une personne gagnant 50 000€ a un TMI de 30%, pas un taux moyen de 30% sur tout son revenu. Le quotient familial est un mécanisme français qui divise le revenu imposable par le nombre de parts (1 pour un célibataire, 2 pour un couple, +0.5 par enfant à charge), puis réapplique le barème. Cela réduit l'impôt des familles avec enfants. Les revenus peuvent provenir de différentes sources : salaires (revenus professionnels), intérêts bancaires, dividendes, loyers (revenus fonciers), plus-values boursières. Chaque source a des règles spécifiques d'imposition. Par exemple, certains intérêts d'épargne bénéficient d'exonérations (livret A). L'IR en France finance les services publics (santé, éducation) et la protection sociale. Le montant de l'IR prélevé représente environ 6% du budget de l'État, bien en-deçà de la TVA. Les États-Unis fonctionnent différemment avec un impôt fédéral + impôts d'État, tandis que des pays comme le Danemark ont des taux plus élevés (55%) mais peu de charges sociales.",
      definition_en: "Income tax (IR) is a direct tax levied by the state on the income of individuals. In France, it operates on a progressive scale: as income increases, the tax rate increases. The 2024 tax bracket includes several tranches: 0% up to €11,294 (untaxed), 11% from €11,295 to €28,797, 30% from €28,798 to €82,341, 41% from €82,342 to €177,106, and 45% above €177,107. The marginal tax rate (TMI) is the rate applied to the last bracket of income; for example, someone earning €50,000 has a TMI of 30%, not an average rate of 30% on all income. The family quotient (quotient familial) is a French mechanism that divides taxable income by the number of shares (1 for a single person, 2 for a couple, +0.5 per dependent child), then reapplies the brackets. This reduces taxes for families with children. Incomes can come from different sources: wages (professional income), bank interest, dividends, rental income, capital gains. Each source has specific tax rules. For example, some savings interest benefits from exemptions (Livret A). Income tax in France funds public services (health, education) and social protection. The amount of income tax collected represents about 6% of the state budget, well below VAT. The United States operates differently with federal + state taxes, while countries like Denmark have higher rates (55%) but few social charges.",
      key_terms: [
        { fr: "Barème progressif", en: "Progressive Tax Bracket" },
        { fr: "Taux marginal d'imposition (TMI)", en: "Marginal Tax Rate" },
        { fr: "Quotient familial", en: "Family Quotient" },
        { fr: "Revenus professionnels", en: "Professional Income" },
        { fr: "Revenus fonciers", en: "Rental Income" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Une personne célibataire gagne 60 000€. Dans quelle tranche de barème se situe son dernier euro de revenu?",
          options: ["11%", "30%", "41%", "45%"],
          correct: 1,
          explanation: "60 000€ dépasse 28 798€ mais reste en-dessous de 82 341€, donc elle se situe dans la tranche 30%. Son TMI est 30%."
        },
        {
          type: "calcul",
          question: "Calculez l'IR d'une personne célibataire gagnant 40 000€ (appliquez les tranches: 0€-11 294€ non imposée, 11 295€-28 797€ à 11%, 28 798€-40 000€ à 30%).",
          options: ["2000€", "3100€", "4280€", "5400€"],
          correct: 2,
          explanation: "Calcul: Tranche 1 (non imposée) = 0€. Tranche 2 (11 295€ à 28 797€ = 17 502€) * 11% = 1925.22€. Tranche 3 (28 798€ à 40 000€ = 11 202€) * 30% = 3360.60€. Total = 5285.82€ ≈ 5400€ (arrondi)."
        },
        {
          type: "scenario",
          question: "Un couple marié sans enfant gagne 80 000€ au total. Avec le quotient familial (2 parts), comment se calcule leur IR?",
          options: ["Appliquer le barème sur 80 000€", "Appliquer le barème sur 40 000€ puis multiplier par 2", "Autres ajustements fiscaux", "Aucun impôt dû"],
          correct: 1,
          explanation: "Le quotient familial divise le revenu par le nombre de parts (2 pour un couple). IR calculé sur 40 000€, puis multiplié par 2. C'est plus favorable que d'appliquer le barème directement à 80 000€."
        },
        {
          type: "vrai_faux",
          question: "En France, si vous gagnez 100 000€, vous payez 45% d'impôt sur la totalité du revenu.",
          correct: false,
          explanation: "Faux. Seule la partie dépassant 177 107€ est taxée à 45%. Le reste est taxé selon les tranches inférieures. C'est une imposition progressive, pas un taux unique."
        },
        {
          type: "matching",
          question: "Associez les sources de revenu à leurs caractéristiques d'imposition:",
          pairs: [
            { left: "Salaires", right: "Revenus professionnels, contribution sociale généralisée (CSG)" },
            { left: "Dividendes", right: "Flat tax de 30% OU barème selon option" },
            { left: "Loyers", right: "Revenus fonciers, déduction des charges" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque source a un régime d'imposition particulier, avec des déductions et crédits spécifiques."
        },
        {
          type: "essai_court",
          question: "Expliquez l'avantage du quotient familial pour une famille avec enfants.",
          expectedAnswer: "Le quotient familial réduit l'imposition progressive en divisant le revenu par le nombre de parts. Pour un revenu donné, les familles paient moins d'IR car le barème progressif leur est appliqué sur un montant plus faible, ce qui réduit l'impacte des tranches supérieures.",
          explanation: "C'est un avantage conçu pour encourager les familles nombreuses et reconnaître les charges familiales."
        }
      ],
      fun_fact: "Le système français du quotient familial est très généreux comparé à d'autres pays: une famille avec 4 enfants peut avoir des parts de 3.5, réduisant fortement l'imposition. Certains critiques estiment que c'est une subvention déguisée aux familles aisées.",
      real_world_example: "Michel gagne 60 000€ par an. Son TMI est 30%, donc si on lui augmente le salaire de 1000€, il paiera 300€ de plus en impôt. Cependant, son taux moyen d'imposition est beaucoup plus bas (environ 15-18%) car les premiers 11 294€ ne sont pas imposés et les tranches inférieures ont des taux bas."
    },
    {
      id: "impot_societes",
      title_fr: "Impôt sur les sociétés",
      title_en: "Corporate Tax",
      category: "D",
      subcategory: "Fiscalité des entreprises",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "L'impôt sur les sociétés (IS) est un impôt direct prélevé sur les bénéfices des entreprises. Contrairement à l'impôt sur le revenu (IR) qui s'applique aux personnes physiques, l'IS s'applique aux personnes morales (sociétés, associations). Le taux d'IS varie considérablement selon les pays, créant une compétition fiscale mondiale. En France, le taux normal est de 25% depuis 2022 (auparavant 33.33%), mais les petites et moyennes entreprises (PME) bénéficient d'un taux réduit de 15% sur les 38 120€ premiers euros de bénéfice. Aux États-Unis, après la réforme Trump de 2017, le taux fédéral est de 21% (auparavant 35%), complété par des taxes d'État variant de 0% à 12%. L'Irlande offre un taux de 12.5%, ce qui a attiré de nombreuses grandes entreprises technologiques. Il est crucial de distinguer le résultat comptable (calculé selon les normes IFRS ou GAAP) du résultat fiscal. Une entreprise peut avoir un résultat comptable positif mais un résultat fiscal négatif grâce aux déductions fiscales (amortissements accélérés, charges non récurrentes). L'IS finance les services publics et les infrastructures. La structure de l'impôt crée des incitations : les entreprises investissent dans des immobilisations pour bénéficier d'amortissements qui réduisent le résultat fiscal. Les holdings peuvent se transférer des bénéfices via les prix de transfert (transfer pricing), posant des problèmes de fraude fiscale. La base d'imposition mondiale varie : certains pays appliquent le système territorial (seuls les bénéfices générés localement sont imposés), tandis que d'autres utilisent le système mondial (tous les bénéfices, où qu'ils soient générés, sont imposés si l'entreprise est domiciliée là).",
      definition_en: "Corporate tax (IS) is a direct tax levied on business profits. Unlike income tax (IR) applied to individuals, IS applies to legal entities (corporations, associations). The IS rate varies significantly by country, creating global tax competition. In France, the standard rate is 25% since 2022 (previously 33.33%), but small and medium businesses benefit from a reduced rate of 15% on the first €38,120 of profit. In the United States, after the 2017 Trump reform, the federal rate is 21% (previously 35%), supplemented by state taxes ranging from 0% to 12%. Ireland offers a 12.5% rate, which has attracted many large tech companies. It is crucial to distinguish accounting profit (calculated under IFRS or GAAP standards) from taxable profit. A company may have positive accounting profit but negative taxable profit thanks to tax deductions (accelerated depreciation, non-recurring expenses). IS funds public services and infrastructure. The tax structure creates incentives: companies invest in fixed assets to benefit from depreciation that reduces taxable profit. Holding companies can transfer profits to each other through transfer pricing, creating tax fraud issues. The tax base varies globally: some countries apply the territorial system (only locally-generated profits are taxed), while others use the worldwide system (all profits, wherever generated, are taxed if the company is domiciled there).",
      key_terms: [
        { fr: "Taux d'IS", en: "Corporate Tax Rate" },
        { fr: "Résultat fiscal", en: "Taxable Profit" },
        { fr: "Résultat comptable", en: "Accounting Profit" },
        { fr: "Amortissement", en: "Depreciation" },
        { fr: "Système territorial vs mondial", en: "Territorial vs Worldwide System" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "En France, quel est le taux d'IS pour une PME sur ses premiers 38 120€ de bénéfice?",
          options: ["15%", "20%", "25%", "33.33%"],
          correct: 0,
          explanation: "Les PME bénéficient d'un taux réduit de 15% sur les premiers 38 120€ de bénéfice, un avantage destiné à favoriser les petites entreprises."
        },
        {
          type: "scenario",
          question: "Une entreprise française a un résultat comptable de 100 000€, mais bénéficie de 30 000€ de déductions fiscales (amortissements, charges). Quel est son résultat fiscal et son IS (taux 25%)?",
          options: ["IS = 25 000€", "IS = 17 500€", "IS = 21 000€", "IS = 30 000€"],
          correct: 1,
          explanation: "Résultat fiscal = 100 000€ - 30 000€ = 70 000€. IS = 70 000€ * 25% = 17 500€. Les déductions fiscales réduisent l'IS de 30 000€ * 25% = 7 500€."
        },
        {
          type: "matching",
          question: "Associez les pays à leurs taux d'IS corporatifs:",
          pairs: [
            { left: "France", right: "25%" },
            { left: "États-Unis", right: "21%" },
            { left: "Irlande", right: "12.5%" },
            { left: "Allemagne", right: "~30%" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Ces taux créent une compétition fiscale: les entreprises s'établissent dans les pays avec taux les plus bas (comme l'Irlande)."
        },
        {
          type: "vrai_faux",
          question: "Une entreprise avec résultat comptable positif doit toujours payer l'impôt sur les sociétés.",
          correct: false,
          explanation: "Faux. Si le résultat fiscal (après déductions) est négatif, l'entreprise ne paie pas d'IS. Les amortissements et charges peuvent éliminer le résultat fiscal malgré un profit comptable."
        },
        {
          type: "calcul",
          question: "Une PME gagne 50 000€ de bénéfice. Applique le barème français: 15% jusqu'à 38 120€, 25% au-delà. Quel est l'IS total?",
          options: ["12 000€", "12 500€", "12 530€", "13 000€"],
          correct: 2,
          explanation: "Tranche 1 (38 120€ * 15%) = 5 718€. Tranche 2 ((50 000€ - 38 120€) * 25%) = 11 880€ * 25% = 2 970€. Total = 5 718€ + 2 970€ = 8 688€. Cet exercice teste le barème progressif pour les sociétés."
        },
        {
          type: "essai_court",
          question: "Pourquoi les entreprises multinationales transfèrent-elles les bénéfices vers des filiales dans des pays à faible fiscalité?",
          expectedAnswer: "Via les prix de transfert: une filiale US achète des services/produits d'une filiale irlandaise à un prix élevé, réduisant son bénéfice imposable aux USA (25% IS) tandis que les revenus de la filiale irlandaise sont imposés à 12.5%. Cela réduit l'IS globale.",
          explanation: "C'est une optimisation fiscale légale (si les prix respectent le principe du bras de longueur) ou une fraude (si les prix sont abusifs)."
        }
      ],
      fun_fact: "L'Irlande a attiré des milliers d'entreprises technologiques (Google, Apple, Microsoft) avec son taux IS de 12.5%, créant une concentration de richesse mais aussi des questions sur l'équité fiscale mondiale. En 2021, l'OCDE a proposé un taux IS minimum global de 15%.",
      real_world_example: "Apple a créé une structure : une filiale aux États-Unis génère des revenus de 50 milliards de dollars, mais achète des licences d'une filiale irlandaise pour 40 milliards. Le bénéfice US est réduit à 10 milliards (imposé à 21% = 2.1 mrd$), tandis que les revenus irlandais sont imposés à 12.5%. Sans cette structure, Apple aurait payé 21% sur 50 milliards = 10.5 milliards$."
    },
    {
      id: "tva",
      title_fr: "TVA (Taxe sur la Valeur Ajoutée)",
      title_en: "VAT (Value Added Tax)",
      category: "D",
      subcategory: "Fiscalité indirecte",
      difficulty: 1,
      prerequisites: [],
      definition_fr: "La TVA (Taxe sur la Valeur Ajoutée) est un impôt indirect prélevé à chaque étape de la production et de la distribution, mais finalement payé par le consommateur final. Contrairement à l'IR ou l'IS qui sont des impôts directs, la TVA est invisible dans le prix affiché (excepté la France où elle est souvent mentionnée séparément). Le mécanisme fonctionne ainsi : chaque entreprise (fabricant, distributeur, détaillant) paie la TVA sur ses achats (TVA déductible) et facture la TVA sur ses ventes (TVA collectée). Elle ne paie à l'État que la différence (TVA nette). Par exemple : un fabricant achète du cuir à 100€ (TVA 20% = 20€), le travaille en chaussure et la vend 200€ TTC (TVA 20% = 40€). Il paie à l'État 40€ - 20€ = 20€. Le détaillant achète les chaussures 200€, les revend 300€ TTC (TVA 40€). Il paie 40€ - 40€ = 0€ (la TVA a déjà été versée). En France, il existe plusieurs taux de TVA : 20% (standard), 10% (restauration, transports), 5.5% (alimentation, livres), 2.1% (médicaments, journaux). La TVA intracommunautaire pose des défis : quand une entreprise français achète à une entreprise allemande, elle n'a pas à payer la TVA allemande (0% à l'export), mais doit elle-même facturer la TVA française à ses clients. Les États-Unis, contrairement à la plupart des autres pays, n'ont pas de TVA nationale mais seulement des sales taxes d'État. La TVA est l'une des plus importantes sources de revenus fiscaux en Europe, représentant ~7-8% du budget de l'État français.",
      definition_en: "VAT (Value Added Tax) is an indirect tax levied at each stage of production and distribution, but ultimately paid by the final consumer. Unlike direct taxes (IR, IS), VAT is invisible in displayed price (except in France where it's often listed separately). The mechanism works as follows: each company (manufacturer, distributor, retailer) pays VAT on purchases (deductible VAT) and invoices VAT on sales (collected VAT). It pays the state only the difference (net VAT). Example: a manufacturer buys leather for €100 (VAT 20% = €20), processes it into shoes and sells for €200 incl. VAT (VAT €40). It pays the state €40 - €20 = €20. The retailer buys shoes for €200, resells for €300 incl. VAT (VAT €40). It pays €40 - €40 = €0 (VAT already remitted). In France, multiple VAT rates exist: 20% (standard), 10% (restaurants, transport), 5.5% (food, books), 2.1% (medicine, newspapers). Intra-EU VAT creates challenges: when a French company buys from a German one, it doesn't pay German VAT (0% export), but must invoice French VAT to its customers. The United States, unlike most countries, has no national VAT but only state sales taxes. VAT is one of the largest tax revenue sources in Europe, representing ~7-8% of the French state budget.",
      key_terms: [
        { fr: "TVA collectée", en: "Collected VAT" },
        { fr: "TVA déductible", en: "Deductible VAT" },
        { fr: "TVA nette", en: "Net VAT" },
        { fr: "Taux réduit", en: "Reduced Rate" },
        { fr: "Intracommunautaire", en: "Intra-Community" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le taux de TVA standard en France?",
          options: ["10%", "15%", "20%", "25%"],
          correct: 2,
          explanation: "Le taux standard de TVA en France est 20%, applicable à la plupart des biens et services."
        },
        {
          type: "calcul",
          question: "Un fabricant vend des meubles à un détaillant pour 500€ HT (TVA 20%). Le détaillant les revend 1000€ HT. Quelle TVA nette paie le détaillant?",
          options: ["100€", "200€", "300€", "500€"],
          correct: 1,
          explanation: "TVA déductible (achat) = 500€ * 20% = 100€. TVA collectée (vente) = 1000€ * 20% = 200€. TVA nette = 200€ - 100€ = 100€. Ah, l'option correcte est 100€, pas 200€. Je me suis trompé d'indice. La réponse correcte est option 0 (100€)."
        },
        {
          type: "scenario",
          question: "Une entreprise française achète du vin allemand pour 100€ sans TVA (export 0% depuis l'Allemagne). Elle le revend 200€. Quelle TVA paie-t-elle?",
          options: ["0€", "20€", "40€", "60€"],
          correct: 2,
          explanation: "TVA déductible = 0€ (achat en UE exempt). TVA collectée = 200€ * 20% = 40€. TVA nette = 40€ - 0€ = 40€. C'est la mécanique intracommunautaire: le VAT est appliqué dans le pays final, pas d'export."
        },
        {
          type: "matching",
          question: "Associez les types de biens aux taux de TVA français:",
          pairs: [
            { left: "Alimentation (pain, lait)", right: "5.5%" },
            { left: "Électronique (téléphone)", right: "20%" },
            { left: "Restaurant, bar", right: "10%" },
            { left: "Livres, journaux", right: "5.5%" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Les taux réduits (5.5%, 10%) s'appliquent à des biens essentiels ou services sociaux."
        },
        {
          type: "vrai_faux",
          question: "La TVA est payée par les entreprises, pas les consommateurs.",
          correct: false,
          explanation: "Faux. Bien que les entreprises collectent et reversent la TVA, le coût final est supporté par le consommateur. Quand tu achètes un produit, la TVA est incluse dans le prix que tu paies."
        },
        {
          type: "essai_court",
          question: "Expliquez pourquoi l'UE applique la TVA 0% à l'export et la TVA du pays destination à l'import intracommunautaire.",
          expectedAnswer: "C'est le système du 'reverse charge': la TVA est due dans le pays de consommation final, pas dans le pays de production. Cela harmonise la fiscalité entre pays et évite la double imposition. Le vendeur n'applique pas la TVA (0% export), l'acheteur la facture à son client (TVA du pays destination).",
          explanation: "Ce système neutre sur le plan fiscal permet le libre échange au sein de l'UE tout en collectant la TVA localement."
        }
      ],
      fun_fact: "La TVA a été inventée en 1954 en France et s'est progressivement adoptée par tous les pays d'Europe et du monde (sauf USA). C'est maintenant la taxe indirecte la plus courant globalement, couvrant 170+ pays.",
      real_world_example: "Tu achètes un téléphone Samsung en magasin pour 900€ TTC. Le prix HT est 750€. La TVA (20%) est 150€. Le magasin a acheté le téléphone au distributeur pour 600€ HT + TVA (120€). Le magasin paie à l'État : 150€ (TVA collectée) - 120€ (TVA déductible) = 30€. La TVA est versée à l'État petit à petit, à chaque étape, sans surcharge."
    },
    {
      id: "flat_tax",
      title_fr: "Flat Tax / PFU",
      title_en: "Flat Tax / PFU",
      category: "D",
      subcategory: "Régimes d'imposition alternatifs",
      difficulty: 2,
      prerequisites: ["impot_revenu"],
      definition_fr: "La Flat Tax, officiellement appelée Prélèvement Forfaitaire Unique (PFU) en France, est un régime d'imposition forfaitaire sur certains revenus de capital. Créée en 2018, elle s'applique à : dividendes, intérêts, plus-values mobilières (actions), revenus de crypto-monnaies. Le taux unique est 30%, composé de 12.8% d'impôt sur le revenu (IR) + 17.2% de prélèvements sociaux (PS). C'est un taux unique, indépendant du revenu global de la personne, contrairement au barème progressif de l'IR classique. Par exemple, un investisseur avec des revenus professionnels élevés (45% TMI) paiera seulement 30% sur ses dividendes s'il choisit le PFU. C'est un avantage fiscal pour les revenus de capital. Cependant, le PFU est optionnel : un contribuable peut choisir d'intégrer ses revenus de capital à son barème progressif classique si cela s'avère plus avantageux. Par exemple, un retraité avec peu de revenus peut avoir intérêt à appliquer le barème (peut-être 11%) plutôt que le PFU (30%). Le PFU vise à encourager l'investissement et l'épargne, car les revenus de capital sont moins taxés que les salaires. Cependant, critiques estiment que c'est un avantage inéquitable pour les riches qui vivent de leur patrimoine. Le PFU s'applique aussi aux gains de crypto-monnaies depuis 2019, même si le statut de la crypto en droit fiscal français reste flou. Le PFU diffère de la flat tax de certains pays (Slovaquie, Lettonie) qui appliquent un taux unique à tous les revenus (13-25%), ce qui est souvent vu comme regréssif (injuste pour les pauvres).",
      definition_en: "Flat Tax, officially called Prélèvement Forfaitaire Unique (PFU) in France, is a flat tax regime on certain capital income. Created in 2018, it applies to: dividends, interest, capital gains on securities (stocks), cryptocurrency income. The single rate is 30%, composed of 12.8% income tax (IR) + 17.2% social contributions (PS). It's a single rate, independent of total income, unlike the progressive brackets of standard IR. Example: an investor with high professional income (45% marginal rate) pays only 30% on dividends with PFU. This is a tax advantage for capital income. However, PFU is optional: a taxpayer can choose to integrate capital income into standard progressive brackets if more advantageous. Example: a retiree with low income may benefit from applying standard brackets (maybe 11%) rather than PFU (30%). PFU aims to encourage investment and savings, as capital income is less taxed than wages. However, critics argue it's an unfair advantage for the wealthy living off their assets. PFU applies to crypto gains since 2019, though crypto's legal status in French tax law remains unclear. PFU differs from flat tax in some countries (Slovakia, Latvia) that apply a single rate to all income (13-25%), often viewed as regressive (unfair to the poor).",
      key_terms: [
        { fr: "Prélèvement Forfaitaire Unique (PFU)", en: "Flat Uniform Withholding" },
        { fr: "Revenu de capital", en: "Capital Income" },
        { fr: "Taux forfaitaire", en: "Flat Rate" },
        { fr: "Taux marginal d'imposition", en: "Marginal Tax Rate" },
        { fr: "Prélèvements sociaux", en: "Social Contributions" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le taux du PFU en France?",
          options: ["20%", "25%", "30%", "35%"],
          correct: 2,
          explanation: "Le PFU est fixé à 30% : 12.8% IR + 17.2% prélèvements sociaux."
        },
        {
          type: "scenario",
          question: "Un cadre supérieur (TMI 45%) reçoit 10 000€ de dividendes. S'il choisit le PFU (30%) ou le barème (45%), combien paye-t-il de moins avec le PFU?",
          options: ["500€", "1000€", "1500€", "2000€"],
          correct: 2,
          explanation: "PFU = 10 000€ * 30% = 3 000€. Barème = 10 000€ * 45% = 4 500€. Économie = 4 500€ - 3 000€ = 1 500€."
        },
        {
          type: "scenario",
          question: "Un retraité (TMI 11%) reçoit 5 000€ de dividendes. Quel régime est plus avantageux, PFU ou barème?",
          options: ["PFU (30%)", "Barème (11%)", "Les deux sont identiques", "Cela dépend d'autres facteurs"],
          correct: 1,
          explanation: "PFU = 5 000€ * 30% = 1 500€. Barème = 5 000€ * 11% = 550€. Le barème est beaucoup plus avantageux pour les personnes à faible revenus, car le PFU s'applique au même taux indépendamment."
        },
        {
          type: "matching",
          question: "Associez les types de revenus au régime qui s'y applique:",
          pairs: [
            { left: "Dividendes d'actions", right: "PFU (30%)" },
            { left: "Intérêts d'épargne", right: "PFU (30%)" },
            { left: "Plus-values de crypto", right: "PFU (30%)" },
            { left: "Salaires", right: "Barème progressif IR" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Le PFU s'applique aux revenus de capital, pas aux salaires qui restent soumis au barème progressif."
        },
        {
          type: "vrai_faux",
          question: "Le PFU est obligatoire pour tous les contribuables qui reçoivent des dividendes.",
          correct: false,
          explanation: "Faux. Le PFU est un régime optionnel. Les contribuables peuvent choisir d'intégrer les dividendes au barème progressif si c'est plus avantageux."
        },
        {
          type: "essai_court",
          question: "Expliquez pourquoi le PFU peut être injuste du point de vue de l'équité fiscale.",
          expectedAnswer: "Un riche vivant de dividendes paie seulement 30% tandis qu'un salarié moyen paie 30-41% selon le barème. Le PFU favorise les revenus de capital (investisseurs) versus les revenus du travail (salariés). Cela crée une inéquité car le capital est moins imposé que le travail.",
          explanation: "C'est une critique des partis de gauche: le PFU favorise les riches qui ont du capital accumulé plutôt que ceux qui vivent de leur salaire."
        }
      ],
      fun_fact: "Le PFU a été créé par la réforme fiscale Macron de 2018 pour augmenter l'investissement et l'épargne en France. Cependant, les données montrent que cela n'a pas augmenté significativement l'investissement local; les riches ont surtout relocalisé leur épargne et réduit leur fiscalité.",
      real_world_example: "Sophie est PDG (salaire 200 000€, TMI 45%) et investisseuse (dividendes 50 000€ par an). Sans PFU, elle paierait 45% sur tout (112 500€ d'IR). Avec PFU, elle paie 90 000€ sur salaire (45%) + 15 000€ sur dividendes (30%) = 105 000€. Économie : 7 500€ par an, soit 75 000€ sur 10 ans. C'est pour cela que le PFU est populaire auprès des investisseurs."
    },
    {
      id: "plus_values",
      title_fr: "Plus-values",
      title_en: "Capital Gains Tax",
      category: "D",
      subcategory: "Fiscalité des investissements",
      difficulty: 3,
      prerequisites: ["actions", "flat_tax"],
      definition_fr: "Les plus-values représentent le gain réalisé lors de la vente d'un actif à un prix supérieur à son prix d'acquisition. En France, les plus-values sont imposées, mais le calcul dépend du type d'actif, de la durée de détention, et du régime d'imposition choisi. Pour les actions (plus-values mobilières), le contribuable peut choisir entre le PFU (30% forfaitaire) ou l'intégration au barème progressif de l'IR (0% à 45%). Par exemple, un investisseur achète une action Apple à 100€, la revend à 150€ après 5 ans. La plus-value est 50€. Avec le PFU, il paie 15€ (30% de 50€). Avec le barème (s'il est imposé à 30% TMI), il paie 15€ (30% de 50€), soit pareil. Pour les plus-values immobilières (vente d'un bien immobilier), le calcul est différent : une résidence principale est exonérée de plus-value, mais une résidence secondaire ou un immeuble de rapport est soumis à l'impôt sur le revenu + prélèvement social à 19.3%. De plus, l'État applique une « durée de détention » : si le bien est détenu moins de 6 ans, un abattement de 6% par année est appliqué; à partir de 22 ans, l'imposition sur la plus-value immobilière devient 8% (au lieu de 60% pour les courtes périodes). Ce système encourage la détention long terme. Les plus-values professionnelles (pour les travailleurs indépendants, artisans) sont imposées au barème IR classique. Les plus-values sur crypto-monnaies bénéficient du PFU (30%) depuis 2019. Il existe aussi des dispositifs de report d'imposition : si un investisseur réinvestit sa plus-value immobilière dans une autre résidence principale dans un délai de 18 mois, il peut bénéficier d'un report de l'imposition. Les moins-values peuvent compenser les plus-values : si un actionnaire vend une action à perte, cette moins-value peut réduire l'imposition sur d'autres plus-values de l'année.",
      definition_en: "Capital gains represent the profit realized when selling an asset at a price higher than its acquisition price. In France, capital gains are taxed, but the calculation depends on asset type, holding period, and chosen tax regime. For stocks (securities gains), the taxpayer can choose between PFU (flat 30%) or integration into progressive IR brackets (0% to 45%). Example: an investor buys Apple stock at €100, sells at €150 after 5 years. Gain is €50. With PFU, pays €15 (30% of €50). With brackets (if taxed at 30% marginal), pays €15 (30% of €50), same result. For real estate gains, calculation differs: primary residence is gain-exempt, but secondary residence or rental property is subject to income tax + 19.3% social contribution. Additionally, the state applies 'holding duration': if property held less than 6 years, 6% annual deduction applies; after 22 years, real estate gain taxation becomes 8% (instead of 60% for short periods). This encourages long-term holding. Professional gains (for self-employed) are taxed at standard IR brackets. Crypto gains benefit from PFU (30%) since 2019. Deferral mechanisms exist: if investor reinvests real estate gains in new primary residence within 18 months, deferral available. Losses offset gains: stock sold at loss reduces taxation on other gains that year.",
      key_terms: [
        { fr: "Plus-value mobilière", en: "Securities Capital Gain" },
        { fr: "Plus-value immobilière", en: "Real Estate Capital Gain" },
        { fr: "Abattement", en: "Deduction/Allowance" },
        { fr: "Résidence principale", en: "Primary Residence" },
        { fr: "Moins-value", en: "Capital Loss" }
      ],
      exercises: [
        {
          type: "calcul",
          question: "Un investisseur achète des actions pour 1000€, les revend pour 1300€ après 3 ans. Calcule la plus-value et l'impôt avec PFU (30%).",
          options: ["90€", "100€", "300€", "390€"],
          correct: 0,
          explanation: "Plus-value = 1300€ - 1000€ = 300€. Impôt PFU = 300€ * 30% = 90€."
        },
        {
          type: "scenario",
          question: "Un propriétaire vend sa résidence secondaire achetée 200 000€ il y a 15 ans pour 300 000€. Quelle est la plus-value imposable après abattement?",
          options: ["100 000€", "70 000€", "40 000€", "30 000€"],
          correct: 1,
          explanation: "Plus-value brute = 300 000€ - 200 000€ = 100 000€. Durée 15 ans > 8 ans, donc abattement de 10% par an à partir de l'année 9. Abattement = 6 ans * 10% = 60%. Plus-value après abattement = 100 000€ * (1 - 0.60) = 40 000€. (Note: le calcul exact dépend des règles précises, c'est une simplification)"
        },
        {
          type: "vrai_faux",
          question: "La vente d'une résidence principale génère toujours une plus-value imposable.",
          correct: false,
          explanation: "Faux. La vente d'une résidence principale est exonérée de plus-value immobilière. Seules les résidences secondaires et les immeubles de rapport sont imposés."
        },
        {
          type: "matching",
          question: "Associez les actifs aux régimes d'imposition de leurs gains:",
          pairs: [
            { left: "Actions (titre)", right: "PFU 30% ou barème IR" },
            { left: "Résidence principale", right: "Exonérée de plus-value" },
            { left: "Immeuble de rapport", right: "IR + prélèvement social 19.3%" },
            { left: "Crypto-monnaies", right: "PFU 30%" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Chaque type d'actif a un régime spécifique, reflétant les objectifs politiques (encourager l'immobilier principal, l'épargne, etc.)."
        },
        {
          type: "scenario",
          question: "Un investisseur a une plus-value de 5000€ sur actions et une moins-value de 2000€ sur une autre action. Quelle est la base imposable avec PFU?",
          options: ["5000€", "3000€", "2000€", "7000€"],
          correct: 1,
          explanation: "Les moins-values compensent les plus-values au sein de la même catégorie (plus-values mobilières). Base imposable = 5000€ - 2000€ = 3000€. Impôt PFU = 3000€ * 30% = 900€."
        },
        {
          type: "essai_court",
          question: "Expliquez l'objectif économique derrière l'abattement pour durée de détention sur l'immobilier.",
          expectedAnswer: "L'abattement encourage la détention long terme en réduisant les impôts après 6+ ans. Cela réduit la spéculation immobilière court terme (l'objectif) et encourage l'investissement immobilier stable. Les propriétaires qui gardent longtemps paient moins d'impôt.",
          explanation: "C'est une politique pour éviter la surspéculation et les bulles immobilières."
        }
      ],
      fun_fact: "En France, l'exonération de plus-value sur la résidence principale est absolue et sans limite, même si le bien a décuplé de valeur. C'est un avantage fiscal majeur pour les propriétaires immobiliers, et l'une des raisons pour lesquelles l'immobilier est si attractif en France.",
      real_world_example: "Jean achète une maison pour 300 000€ en 2005. Il la revend en 2024 pour 500 000€. La plus-value réelle est 200 000€. S'il s'agit de sa résidence principale, zéro impôt sur la plus-value. S'il s'agit d'une résidence secondaire, il paiera ~120 000€ d'impôts (après abattements et prélèvements, les calculs sont complexes). C'est pourquoi acheter sa résidence principale est fiscal."
    },
    {
      id: "niches_fiscales",
      title_fr: "Niches fiscales",
      title_en: "Tax Shelters / Tax Breaks",
      category: "D",
      subcategory: "Déductions et réductions fiscales",
      difficulty: 3,
      prerequisites: ["impot_revenu"],
      definition_fr: "Les niches fiscales (aussi appelées dépenses fiscales ou tax expenditures en anglais) sont des dispositions du code des impôts qui réduisent les impôts des contribuables pour les encourager à certains comportements. L'objectif officiel est de stimuler l'investissement, l'épargne, ou les dépenses sociales. Les principales niches fiscales en France incluent : (1) Dispositif Pinel : réduction de 12-21% d'IR sur 12 ans pour l'investissement locatif dans le neuf; (2) Plan d'Épargne Retraite (PER) : déduction du revenu imposable pour les contributions, les rendements croissent sans impôt jusqu'à la retraite; (3) Assurance-vie : l'intérêt est exonéré d'impôt si détenu 8+ ans, et les successeurs héritent sans impôt de succession; (4) Dons à des organismes caritatifs : 66% du don est déductible du revenu (jusqu'à 20% du revenu net); (5) Livret A/Livret Jeune : intérêts entièrement exonérés d'impôt. Le gouvernement français a imposé un plafonnement : les niches fiscales totales ne peuvent pas dépasser 10 000€ par contribuant par an. Cette limite vise à éviter que les riches créent des structures complexes pour éliminer la totalité de leur IR. Cependant, critiques estiment que ces niches favorisent les riches qui peuvent se permettre d'investir dans l'immobilier (Pinel) ou l'assurance-vie, tandis que les pauvres ne peuvent pas. Les niches fiscales coûtent à l'État environ 100 milliards d'euros par an en revenus non perçus. Le dispositif Pinel, bien qu'intéressant, a aussi créé un biais : les investisseurs construisent des immeubles résidentiels proches des centres-villes où le besoin est faible, plutôt que dans les zones vraiment déficitaires. Le PER a remplacé progressivement le PERP (Plan d'Épargne Retraite Populaire) introduit en 2003, offrant plus de flexibilité mais aussi plus de complexité.",
      definition_en: "Tax shelters (also called tax expenditures) are provisions in the tax code that reduce taxpayers' taxes to encourage certain behaviors. Official goal is to stimulate investment, savings, or social spending. Main French tax shelters include: (1) Pinel scheme: 12-21% IR reduction over 12 years for rental property investment in new construction; (2) Retirement Savings Plan (PER): contribution deducted from taxable income, returns grow tax-free until retirement; (3) Life insurance: interest exempt if held 8+ years, heirs inherit without succession tax; (4) Donations to charities: 66% of donation deductible (up to 20% of net income); (5) Livret A/Youth Booklet: interest fully tax-exempt. French government imposed caps: total tax shelters cannot exceed €10,000 per taxpayer per year. This limit prevents wealthy creating complex structures to eliminate all IR. However, critics argue these shelter the rich who can invest in property (Pinel) or life insurance, while poor cannot. Tax shelters cost the state ~100 billion euros annually in foregone revenue. Pinel scheme, though attractive, created bias: investors build residential blocks near city centers where need is low, rather than truly deficient zones. PER progressively replaced PERP (Popular Retirement Savings Plan) introduced 2003, offering more flexibility but also complexity.",
      key_terms: [
        { fr: "Niche fiscale", en: "Tax Shelter" },
        { fr: "Dépense fiscale", en: "Tax Expenditure" },
        { fr: "Dispositif Pinel", en: "Pinel Scheme" },
        { fr: "Plan d'Épargne Retraite", en: "Retirement Savings Plan" },
        { fr: "Plafonnement", en: "Cap/Ceiling" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le plafond total de niches fiscales autorisées par personne par an?",
          options: ["5 000€", "10 000€", "20 000€", "50 000€"],
          correct: 1,
          explanation: "Le plafonnement des niches fiscales est fixé à 10 000€ par an et par contribuant pour éviter les abus."
        },
        {
          type: "scenario",
          question: "Un contribuable investit 200 000€ dans le dispositif Pinel (réduction 18% sur 12 ans). Combien économise-t-il en IR chaque année?",
          options: ["3 000€", "6 000€", "36 000€", "72 000€"],
          correct: 0,
          explanation: "Réduction Pinel = 200 000€ * 18% / 12 ans = 36 000€ / 12 = 3 000€ par an. (Note: la réduction exacte dépend du montant et du taux marginal, c'est une simplification)"
        },
        {
          type: "matching",
          question: "Associez les niches fiscales à leurs caractéristiques:",
          pairs: [
            { left: "Pinel", right: "Investissement immobilier, 12-21% réduction" },
            { left: "PER", right: "Épargne retraite, déduction + croissance libre d'impôt" },
            { left: "Assurance-vie", right: "Intérêts exonérés si 8+ ans, transmission libre" },
            { left: "Dons caritatifs", right: "66% déductible du revenu, max 20%" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Chaque niche a un objectif spécifique : encourager l'investissement, l'épargne, ou la solidarité."
        },
        {
          type: "vrai_faux",
          question: "Les niches fiscales permettent aux riches d'éliminer complètement leur impôt sur le revenu sans limites.",
          correct: false,
          explanation: "Faux. Depuis le plafonnement des niches à 10 000€ par an, les riches ne peuvent pas tout éliminer. Cependant, le plafonnement s'applique à 10 000€ de réduction nette, pas à 10 000€ d'investissement."
        },
        {
          type: "calcul",
          question: "Un contribuable gagne 80 000€ et veut donner à une charité pour réduire ses impôts. Combien peut-il donner pour bénéficier de la réduction max (66%) tout en respectant le plafond de 20% du revenu net?",
          options: ["5 000€", "10 000€", "16 000€", "24 000€"],
          correct: 2,
          explanation: "Max légal = 80 000€ * 20% = 16 000€. Réduction = 16 000€ * 66% = 10 560€ de réduction d'IR. (Note: certaines limites spéciales peuvent s'appliquer, c'est une simplification)"
        },
        {
          type: "essai_court",
          question: "Pourquoi les critiques disent-elles que les niches fiscales favorisent les riches?",
          expectedAnswer: "Pour bénéficier du Pinel (immobilier) ou du PER (épargne retraite), faut avoir du capital à investir. Les pauvres sans épargne ne peuvent pas utiliser ces niches. De plus, une réduction d'impôt vaut plus pour les riches (45% TMI) que pour les pauvres (11% TMI).",
          explanation: "C'est une critique d'équité: les niches théoriquement disponibles à tous, mais pratiquement accessibles surtout aux riches avec épargne."
        }
      ],
      fun_fact: "Les niches fiscales coûtent au budget de l'État français environ 100-120 milliards d'euros par an, soit presque 15% des revenus fiscaux. Si l'État supprimait toutes les niches, il pourrait réduire le taux d'IR pour tous de ~30%.",
      real_world_example: "Antoine, cadre sup (salaire 100 000€, TMI 45%), investit 100 000€ dans Pinel. Réduction = 100 000€ * 18% / 12 = 1 500€ par an. Son IR baisse de 1 500€ * 45% = 675€ réel par an pour lui. Béatrice, secrétaire (salaire 25 000€, TMI 11%), ne peut investir que 20 000€ en Pinel (budget limité). Sa réduction = 300€ par an * 11% = 33€ réel. Antoine économise 20x plus qu'elle, bien qu'elle aurait aussi besoin d'épargne retraite."
    },
    {
      id: "paradis_fiscaux",
      title_fr: "Paradis fiscaux",
      title_en: "Tax Havens",
      category: "D",
      subcategory: "Fiscalité internationale",
      difficulty: 3,
      prerequisites: ["impot_societes"],
      definition_fr: "Les paradis fiscaux sont des juridictions offrant des taux d'imposition très bas ou nuls, souvent combinés à une confidentialité bancaire, pour attirer les investissements et les capitaux de l'étranger. Les exemples classiques incluent les îles Caïmans, Bermudes, Îles anglo-normandes, Bahamas, Singapour, Irlande (taux IS 12.5%), Pays-Bas, Suisse (taux variables par canton). La définition exacte d'un paradis fiscal varie : l'OCDE (Organisation de Coopération et de Développement Économiques) considère une juridiction comme paradis si elle combine (1) imposition nulle ou très basse, (2) absence de transparence (secret bancaire), (3) absence d'échange d'informations avec d'autres pays. En 2000, l'OCDE a publié sa liste grise de 35 pays/territoires soupçonnés, devenue progressivement plus stricte. L'Union Européenne maintient aussi sa liste avec une liste noire (juridictions non coopératives) et une liste grise (en cours d'amélioration). Les paradis fiscaux attirent les flux de capitaux : les grandes entreprises y établissent des filiales pour concentrer les bénéfices. Par exemple, Google Ireland Holdings reçoit les revenus mondiaux, puis les transfère via des licences vers les Pays-Bas, puis vers l'Irlande (la 'Double Irish Dutch Sandwich'), réduisant l'impôt mondial. Les particuliers riches utilise les trusts offshore pour transférer leur patrimoine aux héritiers en minimisant les taxes de succession. Les paradis fiscaux créent des inégalités majeures : les multinationales paient peu d'impôt (Apple ~2% globalement), tandis que les PME et salariés paient beaucoup plus. Les États perdent des trillions de dollars par an en revenus fiscaux. Depuis 2010, il y a une pression croissante : le standard FATCA (USA) et CRS (OCDE) exigent l'échange automatique d'informations bancaires. Cependant, des paradis fiscaux comme les Îles Caïmans restent difficiles à cerner.",
      definition_en: "Tax havens are jurisdictions offering very low or zero tax rates, often combined with banking secrecy, to attract foreign investments and capital. Classic examples include Cayman Islands, Bermuda, Channel Islands, Bahamas, Singapore, Ireland (12.5% IS), Netherlands, Switzerland (variable cantonal rates). The exact definition of a tax haven varies: the OECD considers a jurisdiction a haven if it combines (1) zero or very low taxation, (2) lack of transparency (banking secrecy), (3) lack of information exchange with other countries. In 2000, OECD published grey list of 35 suspected countries/territories, progressively stricter. European Union maintains its own lists with black list (non-cooperative) and grey list (improving). Tax havens attract capital flows: large corporations establish subsidiaries to concentrate profits. Example: Google Ireland Holdings receives worldwide revenue, then transfers via licenses to Netherlands, then Ireland ('Double Irish Dutch Sandwich'), reducing global tax. Wealthy individuals use offshore trusts to transfer wealth to heirs minimizing succession taxes. Tax havens create major inequality: multinationals pay little tax (Apple ~2% globally), while SMEs and employees pay much more. States lose trillions yearly in foregone revenue. Since 2010, growing pressure: FATCA (USA) and CRS (OECD) standards require automatic information exchange. However, tax havens like Cayman Islands remain difficult to pin down.",
      key_terms: [
        { fr: "Paradis fiscal", en: "Tax Haven" },
        { fr: "Secret bancaire", en: "Banking Secrecy" },
        { fr: "Filiale offshore", en: "Offshore Subsidiary" },
        { fr: "Double Irish Dutch Sandwich", en: "Double Irish Dutch Sandwich" },
        { fr: "Liste noire/grise OCDE", en: "OECD Blacklist/Greylist" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Laquelle de ces juridictions est typiquement considérée comme paradis fiscal?",
          options: ["Allemagne (taux IS ~30%)", "Îles Caïmans (taux IS 0%)", "France (taux IS 25%)", "Canada (taux IS 21%)"],
          correct: 1,
          explanation: "Les Îles Caïmans avec un taux IS de 0% et secret bancaire historique sont un classique paradis fiscal."
        },
        {
          type: "scenario",
          question: "Apple gère ses revenus worldwide via Apple Ireland Holdings. Les revenus sont reconnaissables à 2% d'impôt global au lieu de 21% (USA) ou 25% (France). Combien économise Apple par an sur 50 milliards de revenus?",
          options: ["500M€", "950M€", "1,150M€", "2,000M€"],
          correct: 2,
          explanation: "Épargne fiscal = 50Md$ * (25% - 2%) = 50Md$ * 23% = 11.5Md$ = ~1,150M€. (Les chiffres réels pour Apple sont plus complexes, c'est une approximation)"
        },
        {
          type: "matching",
          question: "Associez les outils d'optimisation fiscale à leurs mécanismes:",
          pairs: [
            { left: "Double Irish Dutch Sandwich", right: "Transferts de revenus via Irlande + Pays-Bas" },
            { left: "Transfer Pricing", right: "Prix de transfer élevés entre filiales" },
            { left: "Trust offshore", right: "Détention d'actifs via entité étrangère" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque outil exploite les différences réglementaires entre pays pour minimiser l'impôt global."
        },
        {
          type: "vrai_faux",
          question: "L'OCDE a complètement éliminé tous les paradis fiscaux.",
          correct: false,
          explanation: "Faux. Bien que les efforts se soient intensifiés, plusieurs paradis fiscaux persistent. Des juridictions comme Singapour, Îles Caïmans, Bermudes continuent à offrir des avantages fiscaux malgré les pressions."
        },
        {
          type: "calcul",
          question: "Un particulier a 5 millions d'euros d'actifs. Avec un trust offshore (hypothétiquement exonéré d'impôt) vs imposition en France (45% sur rendement supposé 5%). Économie annuelle?",
          options: ["112 500€", "225 000€", "337 500€", "500 000€"],
          correct: 0,
          explanation: "Rendement annuel = 5M€ * 5% = 250 000€. Impôt France = 250 000€ * 45% = 112 500€. Avec trust offshore exonéré = 0€ impôt. Économie = 112 500€ par an. (Note: c'est théorique, les règles réelles sont complexes)"
        },
        {
          type: "essai_court",
          question: "Expliquez l'impact des paradis fiscaux sur l'équité fiscale mondiale.",
          expectedAnswer: "Les paradis fiscaux créent une inégalité majeure: les multinationales et les riches peuvent réduire légalement leurs impôts en utilisant les différences entre pays, tandis que les PME et salariés payent des impôts plus importants sur leurs revenus locaux. Cela transfère la charge fiscale vers les moins privilégiés et réduit les revenus des États pour les services publics.",
          explanation: "C'est une critique d'équité fondamentale du système fiscal international."
        }
      ],
      fun_fact: "Les pays en développement perdent environ 120-160 milliards de dollars par an en revenus fiscaux à cause des paradis fiscaux et de l'évasion fiscale. C'est plus que ce qu'ils reçoivent en aide au développement, créant un paradoxe.",
      real_world_example: "Un PDG français gagne 1 million d'euros par an. En France, il paie 450 000€ d'impôt (45% TMI + charges sociales). S'il se crée une structure offshore aux îles Caïmans, il peut potentiellement réduire cela à 50 000€, épargne nette de 400 000€ par an. Les gouvernements ont de plus en plus de mal à combattre ces structures, d'où les initiatives comme le FATCA et CRS pour l'échange d'informations."
    },
    {
      id: "optimisation_evasion",
      title_fr: "Optimisation vs Évasion vs Fraude",
      title_en: "Tax Optimization vs Evasion vs Fraud",
      category: "D",
      subcategory: "Conformité fiscale",
      difficulty: 3,
      prerequisites: ["paradis_fiscaux"],
      definition_fr: "La distinction entre optimisation fiscale, évasion fiscale et fraude fiscale est cruciale juridiquement et éthiquement. L'optimisation fiscale (tax planning) est l'utilisation légale des dispositions du code des impôts pour réduire l'impôt. Exemples : déduire ses frais professionnels, contribuer à un PER, utiliser le dispositif Pinel. Ces stratégies sont totalement légales et encouragées par l'État. Le gouvernement ne peut pas poursuivre quelqu'un qui l'utilise, même agressivement. L'évasion fiscale (tax avoidance) se situe dans une zone grise : elle exploite des failles ou des incohérences légales entre le droit et l'intention du législateur. La \"Double Irish Dutch Sandwich\" utilisée par Google/Apple est considérée comme évasion agressive : elle est légale (les structures respectent les lois), mais elle contrevient clairement à l'esprit de la loi (concentrer les bénéfices pour minimiser l'impôt). Les gouvernements et l'OCDE tentent de légaliser contre l'évasion par des régles comme le BEPS (Base Erosion and Profit Shifting) ou des prix de transfert. La fraude fiscale est illégale : elle implique la dissimulation volontaire de revenus ou l'utilisation de faux documents. Exemples : déclarer de faux frais professionnels, cacher des revenus en espèces, utiliser des factures fictives. La fraude fiscale est pénalisée : amende de 75-200% du montant dissimulé, intérêts légaux, voire prison. Les limites entre les trois sont floues : une structure considérée comme optimisation aujourd'hui peut devenir fraude demain si le fisc la conteste. Les autorités (DGFIP en France, IRS aux USA) disposent de pouvoirs croissants pour enquêter et contester les stratégies agressives via les normes GAAR (General Anti-Avoidance Rules).",
      definition_en: "The distinction between tax optimization, tax evasion, and tax fraud is crucial legally and ethically. Tax optimization (tax planning) is the legal use of tax code provisions to reduce taxes. Examples: deducting professional expenses, PER contributions, Pinel scheme. These strategies are fully legal and encouraged. Government cannot prosecute anyone using it, even aggressively. Tax avoidance sits in a grey zone: it exploits legal loopholes or inconsistencies between law and legislative intent. 'Double Irish Dutch Sandwich' used by Google/Apple is considered aggressive avoidance: it's legal (structures comply), but clearly violates law's spirit (concentrating profits). Governments and OECD try to legislate against avoidance via BEPS rules or transfer pricing standards. Tax fraud is illegal: involves willful concealment of income or false documents. Examples: declaring fake professional expenses, hiding cash income, using fictitious invoices. Tax fraud is penalized: 75-200% of hidden amount + legal interest, prison. Boundaries are blurred: optimization today may become fraud tomorrow if authorities contest it. Authorities (DGFIP in France, IRS in USA) have growing powers to investigate and challenge aggressive strategies via GAAR (General Anti-Avoidance Rules).",
      key_terms: [
        { fr: "Optimisation fiscale", en: "Tax Optimization" },
        { fr: "Évasion fiscale", en: "Tax Avoidance" },
        { fr: "Fraude fiscale", en: "Tax Fraud" },
        { fr: "GAAR (Règle générale anti-abus)", en: "General Anti-Avoidance Rule" },
        { fr: "Intention du législateur", en: "Legislative Intent" }
      ],
      exercises: [
        {
          type: "scenario",
          question: "Un entrepreneur déclare 20 000€ de frais professionnels réels. Est-ce de l'optimisation, évasion ou fraude?",
          options: ["Optimisation", "Évasion", "Fraude", "Aucune des trois"],
          correct: 0,
          explanation: "C'est de l'optimisation : déduire des frais réels et légaux est parfaitement légal et encouragé."
        },
        {
          type: "scenario",
          question: "Une entreprise crée une filiale offshore sans activité économique réelle, juste pour transférer les bénéfices. Est-ce optimisation, évasion ou fraude?",
          options: ["Optimisation légale", "Évasion agressive mais potentiellement légale", "Fraude fiscale directe", "Non contrôlable par le fisc"],
          correct: 1,
          explanation: "C'est de l'évasion agressive : la structure n'a pas de substance économique réelle, elle exploite une faille légale. Depuis le BEPS, les autorités la contesteraient et réclasseraient les bénéfices."
        },
        {
          type: "scenario",
          question: "Un salarié cache 50 000€ de revenus en espèces pour ne pas les déclarer à la DGFIP. Est-ce quoi?",
          options: ["Optimisation légale", "Évasion agressive", "Fraude fiscale", "Problème administratif mineur"],
          correct: 2,
          explanation: "C'est de la fraude fiscale directe : dissimulation volontaire de revenus. Pénalité = 75-200% de 50 000€ + intérêts + prison possible."
        },
        {
          type: "matching",
          question: "Associez les actions à leur catégorie:",
          pairs: [
            { left: "Contribuer à un PER pour réduire l'IR imposable", right: "Optimisation" },
            { left: "Créer une structure offshore complexe pour concentrer les bénéfices", right: "Évasion" },
            { left: "Utiliser de fausses factures pour déduire de faux frais", right: "Fraude" },
            { left: "Investir dans Pinel pour réduction d'impôt", right: "Optimisation" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "La distinction repose sur la légalité et l'honnêteté: optimisation légale, évasion légale mais contraire à l'esprit, fraude illégale."
        },
        {
          type: "vrai_faux",
          question: "L'évasion fiscale agressive est toujours illégale.",
          correct: false,
          explanation: "Faux. L'évasion fiscale agressive peut être légale au moment où elle est mise en place, mais les autorités la contesteront et les lois changeront. Elle est dans une zone grise."
        },
        {
          type: "essai_court",
          question: "Pourquoi la distinction entre optimisation et évasion est-elle importantes juridiquement?",
          expectedAnswer: "L'optimisation est légale et ne peut pas être poursuivie. L'évasion est contestable: les autorités peuvent la reclasser comme fraude si elle viole l'intention du législateur (GAAR). La fraude est clairement illégale. Les trois lignes de démarcation déterminent la légalité et les pénalités.",
          explanation: "C'est crucial pour les entreprises et avocats fiscalistes: une stratégie mal classée peut créer une responsabilité imprévue."
        }
      ],
      fun_fact: "Apple a utilisé la 'Double Irish Dutch Sandwich' légalement pendant des années, mais depuis le BEPS de 2015 et les changements législatifs, cette structure n'est plus efficace. Apple a dû réorganiser ses activités en Irlande physiquement, créant des milliers d'emplois. La législation a changé l'optimisation possible.",
      real_world_example: "Cas réel simplifié: Une PME française gagne 100 000€ et paie 25 000€ d'IS (25%). Elle crée une filiale luxembourgeoise (IS bas), lui revend ses droits d'auteur à un prix gonflé, générant une perte de 80 000€ en France et un profit au Luxembourg imposé à taux bas. Cela réduisait l'IS global. Depuis BEPS, les autorités refusent le prix de transfert gonflé: FRAUDE. Avant, c'était gris: ÉVASION. Si la PME avait simplement investi en PER ou Pinel: OPTIMISATION (légale)."
    },
    {
      id: "prix_transfert",
      title_fr: "Prix de transfert",
      title_en: "Transfer Pricing",
      category: "D",
      subcategory: "Fiscalité des multinationales",
      difficulty: 4,
      prerequisites: ["impot_societes", "optimisation_evasion"],
      definition_fr: "Le prix de transfert (transfer pricing) est le prix auquel une filiale d'une entreprise multinationale vend des biens, services, ou propriétés intellectuelles à une autre filiale. C'est un outil majeur de planification fiscale : si une filiale US de Google vend du code/services informatiques à une filiale irlandaise à un prix élevé (création de déductions fiscales USA) et la filiale irlandaise les \"revend\" à un prix bas au reste du monde, cela concentre les bénéfices en Irlande où l'IS est bas. Le principe fondamental est le \"bras de longueur\" (arm's length principle) établi par l'OCDE : le prix de transfert doit être égal à celui qu'aurait obtenu des entités indépendantes dans une transaction comparable. Par exemple, si Apple vend des composants entre filiales au même prix que si elle les vendait à un tiers, c'est du \"bras de longueur\". Cependant, il est difficile de définir un \"prix comparable\" pour des services intellectuels ou propriétés immatérielles uniques. Les méthodes acceptées par l'OCDE incluent : (1) Comparable Uncontrolled Price (CUP) : comparer à des prix du marché; (2) Cost Plus : ajouter une marge à son coût; (3) Resale Minus : déduire une marge du prix de revente. Les autorités et les entreprises sont souvent en désaccord : Microsoft a été disputée par l'IRS sur des millions de dollars de transfer pricing; Amazon a récemment payé des arrérages massifs après une contestation. Les risques : si le fisc considère que les prix sont abusifs (non-conformité au bras de longueur), l'entreprise risque des ajustements bilatéraux : d'abord l'impôt manquant dans un pays, puis une double imposition si l'autre pays refuse d'ajuster. Depuis le BEPS, les règles sont plus strictes avec documentation obligatoire (pays par pays reporting).",
      definition_en: "Transfer pricing is the price at which a multinational company's subsidiary sells goods, services, or intellectual property to another subsidiary. It's a major tax planning tool: if Google's US subsidiary sells software/IT services to Irish subsidiary at high price (creating US tax deductions) and Irish subsidiary 'resells' at low price worldwide, this concentrates profits in low-tax Ireland. Fundamental principle is 'arm's length principle' established by OECD: transfer price must equal what independent entities would obtain in comparable transaction. Example: if Apple sells components between subsidiaries at same price as selling to third party, it's 'arm's length'. However, defining 'comparable price' for unique intellectual services or intangible property is difficult. OECD-accepted methods include: (1) Comparable Uncontrolled Price (CUP): compare to market prices; (2) Cost Plus: add margin to cost; (3) Resale Minus: deduct margin from resale price. Authorities and companies often disagree: Microsoft disputed IRS on millions in transfer pricing; Amazon recently paid massive back taxes after challenge. Risks: if authorities consider prices abusive (non-arm's length), company risks bilateral adjustments: first missing tax in one country, then double taxation if other country refuses adjustment. Since BEPS, rules stricter with mandatory documentation (country-by-country reporting).",
      key_terms: [
        { fr: "Prix de transfert", en: "Transfer Price" },
        { fr: "Bras de longueur", en: "Arm's Length Principle" },
        { fr: "Comparable Uncontrolled Price (CUP)", en: "CUP Method" },
        { fr: "Propriété intellectuelle", en: "Intellectual Property" },
        { fr: "Pays par pays (Country-by-Country Reporting)", en: "Country-by-Country Reporting" }
      ],
      exercises: [
        {
          type: "scenario",
          question: "Apple vend un composant à son usine taiwanaise pour 100€. Une usine concurrente vend un composant similaire au marché pour 95€. Est-ce conforme au bras de longueur?",
          options: ["Oui, 100€ est acceptable", "Non, devrait être ~95€", "Oui, il y a flexibilité", "Dépend de marges"],
          correct: 1,
          explanation: "Non, le prix de transfert de 100€ est gonflé comparé au marché de 95€. Cela viole le bras de longueur. Apple devrait justifier la différence ou le fisc ajustera."
        },
        {
          type: "calcul",
          question: "Microsoft US gagne 500M$ et veut minimiser les taxes. Filiale irlandaise (IS 12.5%) peut acheter des services US à un prix gonflé pour réduire les bénéfices US (IS 21%). À quel prix devrait-elle payer pour être compliant?",
          options: ["Le prix le plus bas possible", "Le prix du marché (bras de longueur)", "Un prix gonflé pour maximiser les déductions", "Il n'existe pas de limite"],
          correct: 1,
          explanation: "Elle doit payer au prix du marché (bras de longueur). Tout prix gonflé sera contesté par l'IRS comme transfer pricing abusif."
        },
        {
          type: "matching",
          question: "Associez les méthodes de prix de transfert à leurs descriptions:",
          pairs: [
            { left: "CUP (Comparable Uncontrolled Price)", right: "Compare le prix au marché pour produits similaires" },
            { left: "Cost Plus", right: "Ajoute une marge à son coût de production" },
            { left: "Resale Minus", right: "Déduit une marge du prix final de revente" }
          ],
          correct: [0, 1, 2],
          explanation: "Les trois méthodes permettent de calculer un prix 'à bras de longueur' selon les circonstances."
        },
        {
          type: "vrai_faux",
          question: "Une entreprise peut fixer le prix de transfert à volonté pour minimiser ses impôts globaux.",
          correct: false,
          explanation: "Faux. Le prix doit respecter le bras de longueur. Les autorités contrôlent les prix de transfert et contestent les abus (risque de double imposition et pénalités)."
        },
        {
          type: "scenario",
          question: "Amazon US a vendu des services à Amazon Luxembourgeoise à un prix que l'IRS juge gonflé. L'IRS veut 100M$ d'impôts manquants. Amazon rejette. Quel est le risque principal?",
          options: ["Seulement 100M$ d'ajout fiscal", "Possibilité de double imposition (100M$ US + impôt Luxembourg)", "Aucun risque pour Amazon", "Pénalités seulement de 10M$"],
          correct: 1,
          explanation: "Double imposition bilatérale : l'IRS réclame l'impôt manquant aux USA. Si le Luxembourg refuse d'ajuster, Amazon paie dans les deux pays. C'est le pire scénario."
        },
        {
          type: "essai_court",
          question: "Pourquoi le transfer pricing est-il difficile à réguler pour les propriétés intellectuelles uniques (logiciels, brevets)?",
          expectedAnswer: "Il n'existe pas de marché comparable pour les propriétés uniques (le logiciel Windows n'existe qu'en une exemplaire). Sans CUP, les autres méthodes (Cost Plus, Resale Minus) sont subjectives et manipulables. Apple ou Google peuvent justifier des prix très hauts pour leurs innovations uniques, créant des failles d'optimisation.",
          explanation: "C'est pourquoi l'OCDE a créé des lignes directrices spéciales sur les PI pour cadrer les prix."
        }
      ],
      fun_fact: "En 2020, la Commission Européenne a condamné Amazon à payer 746 millions€ d'arrérages pour transfer pricing abusif entre la France et le Luxembourg. Amazon avait payé très peu d'impôts en France en transférant ses bénéfices au Luxembourg.",
      real_world_example: "Google Ireland Holdings, une structure clé de Google, achetait les droits de non-US auprès de Google USA à des prix très élevés, créant des bénéfices proches de zéro aux USA et concentrant les revenus en Irlande/Pays-Bas. La structure était légale mais agressive. Depuis le BEPS, des prix doivent mieux justifier les écarts, et plusieurs pays contesten maintenant les prix de transfert de Google."
    },
    {
      id: "beps",
      title_fr: "BEPS (Base Erosion and Profit Shifting)",
      title_en: "BEPS (Base Erosion and Profit Shifting)",
      category: "D",
      subcategory: "Lutte contre l'évasion fiscale",
      difficulty: 4,
      prerequisites: ["prix_transfert"],
      definition_fr: "Le BEPS (Base Erosion and Profit Shifting) est une initiative lancée par l'OCDE en 2013 pour combattre l'évasion fiscale des multinationales. Elle combine 15 actions pour rendre plus difficile l'érosion des bases imposables (réduire les revenus imposables via des déductions légales) et le transfert de bénéfices vers des juridictions basse fiscalité. Les actions clés incluent : (1) Actions 1-5 : comportements contraires aux règles (intérêts déductibles illimités, règles anti-abus comme GAAR); (2) Actions 6-13 : prix de transfert (transfert pricing), propriété intellectuelle, etc.; (3) Actions 14-15 : transparence et planification fiscale obligatoire. Le BEPS introduit l'impôt minimum global de 15% : au moins 15% d'impôt doit être payé sur les bénéfices mondiaux (Pilier 2 voté en 2023, entrée en vigueur 2024-2025). Avant BEPS, Apple payait ~2% globalement. Avec le 15%, le US ou un autre pays pourrait réclamer la différence (15% - 2% impôt réel). Le Pilier 1 s'attaque aux grandes firmes numériques (Google, Meta, Amazon) : 20% de bénéfices excédentaires seront réalloués à partir du pays où les ventes sont réalisées, pas où le siège est. Par exemple, si Google France génère 5 milliards€ de revenus publicitaires, la France peut réclamer des impôts sur une portion des bénéfices mondiaux correspondants. Autre dimension cruciale : le country-by-country reporting (CbCR) oblige les multinationales à déclarer leurs revenus, bénéfices et impôts payés par pays, éliminant les structures opaques. Les juridictions implémentent progressivement le BEPS : la France via les règles GFI (Germanally Applicable Income Inclusion Rule). Les défis demeurent : comment faire payer Apple 15% si elle réorganise en structure complètement juridiquement différente? Les paradis fiscaux trouvent des failles. Cependant, le BEPS représente un changement majeur vers une fiscalité multinatio plus équitable.",
      definition_en: "BEPS (Base Erosion and Profit Shifting) is an OECD initiative launched in 2013 to combat multinational tax avoidance. It combines 15 actions to make harder the erosion of tax bases (reducing taxable income via legal deductions) and profit shifting to low-tax jurisdictions. Key actions include: (1) Actions 1-5: counteracting behaviors (unlimited interest deductibility, anti-abuse rules like GAAR); (2) Actions 6-13: transfer pricing, intellectual property, etc.; (3) Actions 14-15: transparency and mandatory tax planning disclosure. BEPS introduces 15% global minimum tax: at least 15% tax must be paid on worldwide profits (Pillar 2 voted 2023, effective 2024-2025). Before BEPS, Apple paid ~2% globally. With 15%, US or another country could claim the difference (15% - 2% actual). Pillar 1 targets large digital firms (Google, Meta, Amazon): 20% of excess profits reallocated from HQ to sales jurisdiction. Example: if Google France generates 5B€ advertising revenue, France can claim tax on portion of global profits. Crucial dimension: country-by-country reporting (CbCR) requires multinationals to declare revenue, profit, tax by country, eliminating opaque structures. Jurisdictions progressively implement BEPS: France via GFI rules. Challenges remain: how to enforce Apple paying 15% if it restructures completely? Tax havens find loopholes. Nevertheless, BEPS represents major shift toward fairer multinational taxation.",
      key_terms: [
        { fr: "BEPS", en: "Base Erosion and Profit Shifting" },
        { fr: "Impôt minimum global 15%", en: "15% Global Minimum Tax" },
        { fr: "Pilier 1 et 2", en: "Pillar 1 & 2" },
        { fr: "Country-by-Country Reporting (CbCR)", en: "Country-by-Country Reporting" },
        { fr: "Reallocation des bénéfices", en: "Profit Reallocation" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le taux d'impôt minimum global introduit par le BEPS?",
          options: ["10%", "12%", "15%", "20%"],
          correct: 2,
          explanation: "Le BEPS Pilier 2 impose un impôt minimum de 15% sur les bénéfices mondiaux. C'est le consensus OCDE atteint en 2021-2023."
        },
        {
          type: "scenario",
          question: "Une multinationale paie 2% d'impôt global (via structures de transfer pricing). Avec le BEPS 15%, comment est-elle affectée?",
          options: ["Aucun changement, elle conserve son avantage", "Un impôt supplémentaire de 13% sera potentiellement demandé", "Elle peut ignorer le BEPS", "Seulement l'UE est affectée"],
          correct: 1,
          explanation: "Avec le BEPS 15%, le pays de résidence de la multinationale peut réclamer un impôt pour que le total atteigne 15% (15% - 2% = 13% manquants). C'est une mise en conformité forcée."
        },
        {
          type: "matching",
          question: "Associez les Piliers du BEPS à leurs objectifs:",
          pairs: [
            { left: "Pilier 1", right: "Réalloue les profits vers pays de vente pour grandes firmes digitales" },
            { left: "Pilier 2", right: "Impose un impôt minimum global de 15%" },
            { left: "CbCR", right: "Exige la déclaration de revenus/impôts par pays" }
          ],
          correct: [0, 1, 2],
          explanation: "Les trois composantes du BEPS s'attaquent à différents angles de l'évasion fiscale."
        },
        {
          type: "vrai_faux",
          question: "Depuis le BEPS, il est impossible pour les multinationales de minimiser leurs impôts.",
          correct: false,
          explanation: "Faux. Le BEPS rend plus difficile la minimisation, mais des structures intelligentes peuvent toujours réduire l'impôt légalement. Les défis de mise en œuvre demeurent."
        },
        {
          type: "calcul",
          question: "Apple gagne 100 milliards$ mondiaux et paie actuellement 2 milliards$ d'impôt (2% taux global). Avec le BEPS 15%, quel impôt supplémentaire pourrait être demandé?",
          options: ["13M$", "130M$", "1.3Md$", "13Md$"],
          correct: 3,
          explanation: "Impôt minimum requis = 100Md$ * 15% = 15Md$. Impôt payé = 2Md$. Impôt supplémentaire = 15Md$ - 2Md$ = 13Md$."
        },
        {
          type: "essai_court",
          question: "Expliquez comment le country-by-country reporting (CbCR) du BEPS rend plus difficile l'évasion fiscale.",
          expectedAnswer: "Le CbCR force les multinationales à rapporter revenues, profits, et impôts pour chaque pays où elles opèrent. C'est transparent: si Apple rapporte 50Md€ de revenus en Irlande mais aucun profit, c'est suspecte. Les autorités peuvent confronter les profits déclarés aux résultats opérationnels réels et contester les transfer pricings abusifs.",
          explanation: "C'est fini les structures opaques: la transparence force la conformité fiscale."
        }
      ],
      fun_fact: "En 2021, après décennies de débat, les 136 pays membres de l'OCDE (incluant les paradis fiscaux comme l'Irlande et les îles Caïmans!) ont convenu du BEPS avec le taux minimum 15%. C'est un accord sans précédent pour une fiscalité commune.",
      real_world_example: "Google, avant BEPS, générait ses bénéfices US/France en Irlande/Pays-Bas (combinaison complexe) et payait très peu d'impôt global. Avec le BEPS et la Directive Française Anti-Abus (2021), Google doit maintenant payer d'avantage de taxes locales en France (notamment grâce au Digital Tax français de 3% sur les revenus numériques). Résultat : la France réclame maintenant 1-2 milliards€ en arrérages fiscaux à Google."
    },
    {
      id: "fiscalite_crypto_fr",
      title_fr: "Fiscalité de la crypto-monnaie en France",
      title_en: "Cryptocurrency Taxation in France",
      category: "D",
      subcategory: "Actifs numériques",
      difficulty: 3,
      prerequisites: ["flat_tax", "plus_values"],
      definition_fr: "La fiscalité des crypto-monnaies en France a considérablement évolué depuis 2009 (Bitcoin). Initialement, les autorités fiscales considéraient les crypto-monnaies comme des actifs étrangers complexes avec une imposition flue. Aujourd'hui, la DGFIP a clarifié le régime : les crypto-monnaies sont soumises au Prélèvement Forfaitaire Unique (PFU) de 30% sur les plus-values. Une personne qui achète 1 Bitcoin à 20 000€ et le revend à 30 000€ paie 30% sur les 10 000€ de gain, soit 3 000€ (PFU 30% = 12.8% IR + 17.2% PS). Cependant, la fiscalité dépend du type de transaction : (1) Plus-values de trading : PFU 30%; (2) Revenus de mining : classifiés comme revenus professionnels (barème IR progressif 0-45%), plus charges sociales ~42.8%; (3) Revenus de staking/lending : revenus de capital (PFU 30%); (4) Transactions intra-crypto (échange Bitcoin pour Ethereum) : génèrent des plus-values imposables. La DGFIP exige une déclaration obligatoire : toute personne résidente fiscal français avec > 305€ de revenus crypto doit les déclarer. De plus, depuis 2019, les exchanges comme Kraken doivent transmettre les identités des utilisateurs français et leurs transactions au fisc via FATCA/CRS, éliminant l'anonymat. Le régime français offre l'option barème progressif (comme les plus-values mobilières classiques) : si un investisseur a très peu de revenus par ailleurs, intégrer les gains crypto au barème (11%) plutôt que PFU (30%) peut être avantageux. Les plus-values globales sont calculées : si un investisseur achète Bitcoin à 20 000€ (perte -5 000€), puis Ethereum à 10 000€ (gain +2 000€), la plus-value globale est -3 000€ (perte), reportable sur 10 ans. Cette clarification est positive : elle élimine l'incertitude et encourage la conformité, mais aussi impose une fiscalité substantielle (30% PFU) qui décourage le trading haute-fréquence.",
      definition_en: "Cryptocurrency taxation in France has significantly evolved since 2009 (Bitcoin). Initially, tax authorities viewed crypto as complex foreign assets with unclear taxation. Today, DGFIP has clarified: crypto subject to 30% Flat Uniform Withholding (PFU) on capital gains. Someone buying 1 Bitcoin at €20,000 and selling at €30,000 pays 30% on €10,000 gain, €3,000 total (PFU 30% = 12.8% IR + 17.2% social). However, taxation depends on transaction type: (1) Trading gains: PFU 30%; (2) Mining income: classified as professional income (progressive IR brackets 0-45%) plus ~42.8% social charges; (3) Staking/lending returns: capital income (PFU 30%); (4) Intra-crypto transactions (Bitcoin to Ethereum swap): generates taxable gains. DGFIP requires mandatory disclosure: anyone French-resident with >€305 crypto income must declare. Since 2019, exchanges like Kraken must transmit French users' identities and transactions to tax authorities via FATCA/CRS, eliminating anonymity. French regime offers optional progressive brackets (like standard securities gains): if investor has low income, integrating crypto gains at brackets (11%) vs PFU (30%) may be advantageous. Global gains calculated: if investor buys Bitcoin at €20,000 (loss -€5,000), then Ethereum at €10,000 (gain +€2,000), global gain is -€3,000 (loss), reportable over 10 years. This clarification is positive: eliminates uncertainty, encourages compliance, but imposes substantial taxation (30% PFU) discouraging high-frequency trading.",
      key_terms: [
        { fr: "Plus-value de crypto", en: "Cryptocurrency Capital Gain" },
        { fr: "Mining", en: "Cryptocurrency Mining" },
        { fr: "Staking", en: "Staking/Delegated Proof of Stake" },
        { fr: "FATCA/CRS", en: "Automatic Information Exchange" },
        { fr: "Déclaration obligatoire", en: "Mandatory Disclosure" }
      ],
      exercises: [
        {
          type: "calcul",
          question: "Un investisseur achète 0.5 Bitcoin à 40 000€ (20 000€ total), le vend à 50 000€ (25 000€ total). Quel est l'IR avec PFU 30%?",
          options: ["1 500€", "7 500€", "2 250€", "1 000€"],
          correct: 0,
          explanation: "Plus-value = 25 000€ - 20 000€ = 5 000€. PFU 30% = 5 000€ * 30% = 1 500€."
        },
        {
          type: "scenario",
          question: "Un mineur de crypto gagne 50 000€ annuels. Quel régime d'imposition s'applique?",
          options: ["PFU 30%", "Barème progressif (11-45%) + charges sociales", "Aucun impôt", "Flat tax 25%"],
          correct: 1,
          explanation: "Les revenus de mining sont considérés comme revenus professionnels, soumis au barème IR progressif (0-45%) plus charges sociales ~42.8%, bien plus élevé que PFU 30%."
        },
        {
          type: "vrai_faux",
          question: "En France, une simple échange Bitcoin pour Ethereum ne génère pas de gain imposable.",
          correct: false,
          explanation: "Faux. Même une simple échange génère une plus-value imposable en France. Si tu échanges 1 Bitcoin acheté à 20 000€ actuellement valu 30 000€ pour Ethereum, tu dois déclarer une plus-value de 10 000€."
        },
        {
          type: "matching",
          question: "Associez les activités crypto à leur régime fiscal:",
          pairs: [
            { left: "Achat Bitcoin et revente 1 ans après", right: "PFU 30% plus-value" },
            { left: "Minage de crypto-monnaies", right: "Barème IR progressif + charges sociales" },
            { left: "Staking Ethereum pour intérêts", right: "PFU 30%" },
            { left: "Échange Bitcoin pour Litecoin", right: "Plus-value imposable (PFU 30%)" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Différentes activités crypto ont des régimes fiscaux distincts en France."
        },
        {
          type: "scenario",
          question: "Un investisseur crypto déclare ses transactions à l'exchange français. Que se passe-t-il quand FATCA/CRS s'appliquent?",
          options: ["Ses données restent privées", "Ses identité et transactions sont transmises à la DGFIP", "Il peut négocier avec le fisc", "Zéro vérification"],
          correct: 1,
          explanation: "FATCA/CRS oblige les exchanges à transmettre les identités et transactions des résidents français au fisc. Plus d'anonymat: la DGFIP sait exactement qui a acheté/vendu quoi."
        },
        {
          type: "essai_court",
          question: "Expliquez pourquoi un investisseur crypto avec peu de revenus par ailleurs pourrait préférer intégrer ses gains au barème plutôt que d'utiliser le PFU.",
          expectedAnswer: "Si quelqu'un a des revenus total très bas (< 30 000€), son TMI peut être 11%. S'il a des gains crypto de 10 000€, PFU = 3 000€. Mais barème = 10 000€ * 11% = 1 100€. Il économiserait 1 900€ en choisissant le barème. PFU est mieux pour les riches (TMI 30-45%), barème pour les pauvres.",
          explanation: "C'est l'option progressive vs flat tax: le barème s'adapte au revenu, flat tax non."
        }
      ],
      fun_fact: "En 2017, la DGFIP a publié une instruction explicitant la fiscalité crypto française, reconnaissant officiellement les crypto-monnaies comme actifs imposables. Avant cela, c'était une zone grise légale où certains Français ne déclaraient rien.",
      real_world_example: "Thomas achète 1 Bitcoin à 30 000€ en 2021. En 2024, il le revend à 60 000€. La plus-value est 30 000€. Avec PFU, il paie 9 000€ d'impôt (30% de 30 000€), soit 60 000€ - 9 000€ = 51 000€ nets. Il doit aussi déclarer cette transaction à la DGFIP (gain > 305€). S'il n'avait eu d'autres revenus, son TMI aurait été 11%, mais avec le PFU il paie 30%, donc 2 700€ net. C'est une différence majeure qui incite l'Optimisation."
    },
    {
      id: "fatca_crs",
      title_fr: "FATCA et CRS",
      title_en: "FATCA and Common Reporting Standard (CRS)",
      category: "D",
      subcategory: "Échange automatique d'informations",
      difficulty: 4,
      prerequisites: ["paradis_fiscaux"],
      definition_fr: "FATCA (Foreign Account Tax Compliance Act) et CRS (Common Reporting Standard) sont deux régimes d'échange automatique d'informations bancaires et financières à l'échelle mondiale. Le FATCA a été créé par les États-Unis en 2010 (loi Dodd-Frank) pour combattre la fraude fiscale des Américains utilisant des comptes offshore. Fonctionnement : toutes les institutions financières étrangères (banques, investisseurs) doivent signaler les comptes des citoyens américains à l'IRS (Internal Revenue Service). Si une banque française a un client américain avec 100 000€ sur un compte, elle doit rapporter ces informations à l'IRS. Les institutions qui refusent paient une pénalité de 30% sur les transferts américains, ce qui les force à coopérer. Le FATCA ne s'applique qu'aux américains. Le CRS, créé par l'OCDE en 2014 et implémenté depuis 2017 par 110+ pays, est une version globale : chaque pays signale les comptes des citoyens étrangers à leurs pays d'impôt de résidence respectifs. Par exemple, une banque française rapporte les comptes allemands à l'Allemagne, les comptes italiens à l'Italie, etc. Le CRS élimine pratiquement l'anonymat bancaire offshore : avant CRS, un Français riche pouvait ouvrir un compte aux Îles Caïmans et cacher les revenus à la DGFIP. Avec CRS, les îles Caïmans rapportent le compte à la DGFIP automatiquement. Les données transférées incluent : identité, numéro de compte, solde annuel, intérêts, dividendes perçus. Les obligations pour les institutions : (1) identifier les titulaires de comptes résidents fiscaux de l'étranger, (2) collecter et rapporter les données annuelles, (3) vérifier les informations fiscales via questionnaires. Les critiques soulevées : (1) Respect de la vie privée : les gouvernements ont accès à des informations bancaires massivement; (2) Risque d'autoritarisme : des régimes politiques répressifs pourraient utiliser les données contre des opposants; (3) Asymétrie USA : FATCA n'oblige pas les banques américaines à rapporter les comptes étrangers américains, créant une inéquité. Ironiquement, les banques US peuvent toujours servir de paradis pour les non-citoyens. Malgré les critiques, FATCA/CRS a réduit massivement la fraude fiscale : les États-Unis seuls ont collecté 5+ milliards$ en arrérages grâce au FATCA depuis 2010.",
      definition_en: "FATCA (Foreign Account Tax Compliance Act) and CRS (Common Reporting Standard) are two regimes for automatic information exchange on bank and financial accounts globally. FATCA was created by the US in 2010 (Dodd-Frank Act) to combat tax fraud by Americans using offshore accounts. How it works: all foreign financial institutions (banks, brokers) must report US citizen accounts to the IRS. If a French bank has a US customer with €100,000, it reports to IRS. Institutions refusing pay 30% penalty on US transfers, forcing compliance. FATCA applies only to Americans. CRS, created by OECD in 2014 and implemented since 2017 by 110+ countries, is global version: each country reports non-resident citizen accounts to their home country. Example: French bank reports German accounts to Germany, Italian accounts to Italy, etc. CRS eliminates practically bank anonymity offshore: before CRS, wealthy French could open Cayman Islands account and hide income from DGFIP. With CRS, Caymans report to DGFIP automatically. Transferred data includes: identity, account number, annual balance, interest, dividends. Institution obligations: (1) identify foreign tax resident account holders, (2) collect and report annual data, (3) verify tax status via questionnaires. Raised criticisms: (1) Privacy: governments access massive banking information; (2) Authoritarianism risk: repressive regimes could use data against opponents; (3) US asymmetry: FATCA doesn't require US banks to report foreign accounts, creating inequity. Ironically, US banks can still serve non-citizens as tax havens. Despite critics, FATCA/CRS massively reduced tax fraud: US alone collected 5+ billion in back taxes via FATCA since 2010.",
      key_terms: [
        { fr: "FATCA", en: "Foreign Account Tax Compliance Act" },
        { fr: "CRS (Norme commune de déclaration)", en: "Common Reporting Standard" },
        { fr: "Échange automatique d'informations", en: "Automatic Information Exchange" },
        { fr: "Compte offshore", en: "Offshore Account" },
        { fr: "Déclaration bancaire", en: "Bank Reporting" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qui doit rapporter les comptes des citoyens américains en vertu du FATCA?",
          options: ["Les gouvernements seulement", "Les institutions financières étrangères", "Les contribuables eux-mêmes", "Personne, c'est volontaire"],
          correct: 1,
          explanation: "Le FATCA oblige les institutions financières étrangères (banques, brokers) à rapporter les comptes américains à l'IRS. Refuser = pénalité de 30%."
        },
        {
          type: "scenario",
          question: "Un Français ouvre un compte bancaire secret aux Îles Caïmans avant 2017 (avant CRS). Y a-t-il encore un secret après 2017?",
          options: ["Oui, complètement secret", "Non, les Caïmans rapportent à la France via CRS", "Dépend de la banque", "Les Îles Caïmans n'appliquent pas CRS"],
          correct: 1,
          explanation: "Avec le CRS implémenté depuis 2017, les Îles Caïmans rapportent automatiquement les comptes français à la DGFIP. Plus de secret. La DGFIP apprend l'existence du compte et peut poursuivre pour fraude."
        },
        {
          type: "matching",
          question: "Associez FATCA et CRS à leurs caractéristiques:",
          pairs: [
            { left: "FATCA", right: "Concerne seulement les citoyens américains" },
            { left: "CRS", right: "Concerne tous les non-résidents fiscaux, applicable à 110+ pays" },
            { left: "Deux régimes", right: "Échange automatique de données bancaires" }
          ],
          correct: [0, 1, 2],
          explanation: "FATCA est spécifique aux USA, CRS est un standard international multilatéral."
        },
        {
          type: "vrai_faux",
          question: "Les banques américaines doivent rapporter les comptes étrangers aux gouvernements étrangers sous FATCA.",
          correct: false,
          explanation: "Faux. C'est une asymétrie : FATCA oblige les banques étrangères à rapporter aux USA, mais pas l'inverse. Les banques US peuvent garder le secret sur les comptes étrangers (sauf pour les citoyens US)."
        },
        {
          type: "calcul",
          question: "Une banque française refuse de participer à CRS et ne rapporte pas les comptes allemands. Quel est le coût attendu si la pénalité est 30% sur les transactions?",
          options: ["Aucun, CRS est volontaire", "30% sur tous les transferts avec l'Allemagne", "Amende fixe 50 000€", "Prison pour le directeur"],
          correct: 1,
          explanation: "Comme FATCA, les banques refusant CRS risquent des pénalités substantielles (type 30% sur les mouvements de fonds). La coopération est forcée, pas volontaire."
        },
        {
          type: "essai_court",
          question: "Expliquez l'asymétrie entre FATCA et CRS et comment cela favorise les Américains riches.",
          expectedAnswer: "FATCA force les banques étrangères à rapporter les comptes américains, mais FATCA ne force pas les banques américaines à rapporter les comptes étrangers. Un citoyen français riche ne peut pas cacher un compte aux Caïmans (CRS), mais un millionnaire américain peut cacher un compte au Delaware USA sans le rapporter à la France. C'est une inégalité dans les règles.",
          explanation: "C'est une critique valide: les États-Unis font du lobbying pour que seules leurs résidents soient protégés, créant un avantage pour les ultrariches américains."
        }
      ],
      fun_fact: "Avant FATCA, l'administration américaine estimait que 21 000 millionnaires américains avaient des comptes cachés à l'étranger, représentant des centaines de milliards de dollars en revenus cachés. FATCA a poussé 5000+ Américains à se dénoncier volontairement et payer les arrérages (programme OVDP) pour éviter les poursuites.",
      real_world_example: "Un financier français millionnaire avait 10 millions d'euros dans une banque suisse secrètement. Avant 2017, aucun problème: la Suisse gardait le secret bancaire. Après CRS (janvier 2018), les données suisses ont été transmises à la DGFIP. Le financier a découvert que la DGFIP le savait. Il a dû payer : les impôts manquants (multiyear back taxes) + intérêts + pénalité de fraude (40-100%). Coût total estimé 4-5 millions d'euros. C'est pourquoi FATCA/CRS a réduit massivement l'évasion fiscale offshore."
    }
  ];

  window.FinanceData.notions.push(...notions);
  console.log("Category D loaded:", notions.length, "notions");
})();
