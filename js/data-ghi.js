// FinanceQuest - Categories G, H, I (18 notions)
(function() {
  const notions = [
    // ========== CATEGORY G: MACRO FINANCE & GÉOPOLITIQUE ==========
    {
      id: "bretton_woods",
      title_fr: "Accords de Bretton Woods",
      title_en: "Bretton Woods Agreement",
      category: "G",
      subcategory: "International Monetary System",
      difficulty: 3,
      prerequisites: ["banques_centrales"],
      definition_fr: "Les accords de Bretton Woods, négociés en juillet 1944 dans le New Hampshire, ont établi un nouveau système monétaire international après la Seconde Guerre mondiale. Ce système reposait sur un régime de taux de change fixes où chaque monnaie était convertible en or à un taux garanti, l'once d'or valant 35 dollars américains. Les États-Unis s'engageaient à convertir les dollars en or sur demande, faisant du dollar américain la monnaie de référence mondiale, également appelée « monnaie de réserve ». Le système de Bretton Woods a créé deux institutions majeures : le Fonds monétaire international (FMI) pour surveiller la stabilité monétaire et la Banque mondiale pour promouvoir le développement économique. Cependant, le système s'est avéré insoutenable à cause du déficit commercial américain croissant et des sorties massives d'or. En 1971, le président Richard Nixon a annoncé la fin de la convertibilité du dollar en or, événement connu sous le nom de « Nixon Shock », marquant l'effondrement de Bretton Woods. Aujourd'hui, le Système monétaire international (SMI) utilise des taux de change flottants et le dollar américain reste la principale réserve mondiale, mais sans garantie de convertibilité en or.",
      definition_en: "The Bretton Woods Agreement, negotiated in July 1944 in New Hampshire, established a new international monetary system after World War II. This system was based on a fixed exchange rate regime where each currency was convertible into gold at a guaranteed rate, with one ounce of gold worth 35 US dollars. The United States committed to converting dollars into gold on demand, making the US dollar the world's reference currency and 'reserve currency'. The Bretton Woods system created two major institutions: the International Monetary Fund (IMF) to monitor monetary stability and the World Bank to promote economic development. However, the system proved unsustainable due to growing US trade deficits and massive gold outflows. In 1971, President Richard Nixon announced the end of the dollar's convertibility into gold, an event known as 'Nixon Shock', marking Bretton Woods' collapse. Today, the International Monetary System (IMS) uses floating exchange rates and the US dollar remains the primary world reserve, but without a guarantee of convertibility into gold.",
      key_terms: [
        { fr: "étalon-or", en: "gold standard" },
        { fr: "taux de change fixe", en: "fixed exchange rate" },
        { fr: "monnaie de réserve", en: "reserve currency" },
        { fr: "convertibilité", en: "convertibility" },
        { fr: "Nixon Shock", en: "Nixon Shock" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "En quelle année les accords de Bretton Woods ont-ils été signés?",
          question_en: "In which year were the Bretton Woods agreements signed?",
          options: ["1941", "1944", "1947", "1950"],
          correct: 1,
          explanation_fr: "Les accords ont été négociés en juillet 1944 à Bretton Woods, New Hampshire.",
          explanation_en: "The agreements were negotiated in July 1944 in Bretton Woods, New Hampshire."
        },
        {
          type: "vrai_faux",
          statement_fr: "Sous Bretton Woods, l'or était convertible en dollars à 35 dollars l'once.",
          statement_en: "Under Bretton Woods, gold was convertible into dollars at 35 dollars per ounce.",
          correct: true,
          explanation_fr: "C'est exact. Le taux de change était fixé à 35 dollars par once d'or.",
          explanation_en: "Correct. The exchange rate was fixed at 35 dollars per ounce of gold."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "FMI", left_en: "IMF", right_fr: "Surveillance monétaire", right_en: "Monetary surveillance" },
            { left_fr: "Banque mondiale", left_en: "World Bank", right_fr: "Développement économique", right_en: "Economic development" },
            { left_fr: "Nixon Shock", left_en: "Nixon Shock", right_fr: "Fin de la convertibilité or", right_en: "End of gold convertibility" }
          ]
        },
        {
          type: "timeline",
          events: [
            { year: 1944, event_fr: "Accords de Bretton Woods", event_en: "Bretton Woods Agreement" },
            { year: 1945, event_fr: "Création du FMI et BM", event_en: "IMF and World Bank created" },
            { year: 1971, event_fr: "Nixon Shock - fin convertibilité or", event_en: "Nixon Shock - end of gold convertibility" }
          ]
        }
      ],
      fun_fact: "Le système de Bretton Woods a pu fonctionner 27 ans malgré sa fragilité intrinsèque. Les États-Unis possédaient plus de 20,000 tonnes d'or en 1945, mais seulement 8,000 tonnes en 1971, moment où Nixon a décidé de fermer la 'fenêtre d'or'.",
      real_world_example: "Aujourd'hui, les réserves d'or des banques centrales restent importantes (les États-Unis détiennent 8,133 tonnes, l'Allemagne 3,359 tonnes) comme symbole de force monétaire, même sans lien direct au système de change. Les économistes débattent encore si un retour à l'étalon-or serait bénéfique ou désastreux."
    },
    {
      id: "qe",
      title_fr: "Assouplissement quantitatif (Quantitative Easing)",
      title_en: "Quantitative Easing (QE)",
      category: "G",
      subcategory: "Monetary Policy",
      difficulty: 3,
      prerequisites: ["politique_monetaire", "banques_centrales"],
      definition_fr: "L'assouplissement quantitatif (QE) est une politique monétaire non-conventionnelle utilisée par les banques centrales lorsque les taux d'intérêt directeurs approchent de zéro et que la politique monétaire classique devient inefficace. La banque centrale achète directement des actifs à long terme sur les marchés financiers, typiquement des obligations d'État, des obligations d'entreprises, et parfois des actions ou immobilier, en injectant de la monnaie nouvelle dans l'économie. Ces achats visent à augmenter la masse monétaire, réduire les rendements des obligations, encourager les investisseurs à chercher des actifs plus risqués (effet de portefeuille), et stimuler l'inflation et la croissance économique. La Banque centrale européenne a lancé son programme QE en 2015, achetant environ 2.600 milliards d'euros d'actifs. La Réserve fédérale américaine a également utilisé le QE massif pendant la crise financière 2008-2009 et la pandémie COVID-19. Cependant, le QE a des effets secondaires : gonflement des prix d'actifs, creusement des inégalités, réduction des revenus des épargnants, et risque d'inflation future. Le 'taper tantrum' de 2013 a montré la fragilité des marchés lorsque la Fed a annoncé la réduction de ses achats QE.",
      definition_en: "Quantitative Easing (QE) is an unconventional monetary policy used by central banks when official interest rates approach zero and conventional monetary policy becomes ineffective. The central bank directly purchases long-term assets from financial markets, typically government bonds, corporate bonds, and sometimes stocks or real estate, injecting new money into the economy. These purchases aim to increase the money supply, reduce bond yields, encourage investors to seek riskier assets (portfolio effect), and stimulate inflation and economic growth. The European Central Bank launched its QE program in 2015, purchasing approximately 2.6 trillion euros of assets. The US Federal Reserve also used massive QE during the 2008-2009 financial crisis and COVID-19 pandemic. However, QE has side effects: asset price inflation, widening inequality, reduced savers' income, and future inflation risk. The 'taper tantrum' of 2013 demonstrated market fragility when the Fed announced QE purchase reductions.",
      key_terms: [
        { fr: "assouplissement quantitatif", en: "quantitative easing" },
        { fr: "bilan de la banque centrale", en: "central bank balance sheet" },
        { fr: "effet de portefeuille", en: "portfolio effect" },
        { fr: "taper tantrum", en: "taper tantrum" },
        { fr: "transmission monétaire", en: "monetary transmission" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est l'objectif principal du QE?",
          question_en: "What is the main objective of QE?",
          options: [
            "Augmenter les taux d'intérêt",
            "Injecter de la monnaie dans l'économie",
            "Réduire la masse monétaire",
            "Augmenter la valeur des dépôts bancaires"
          ],
          correct: 1,
          explanation_fr: "Le QE consiste à injecter de la monnaie nouvelle via l'achat d'actifs financiers.",
          explanation_en: "QE consists of injecting new money through the purchase of financial assets."
        },
        {
          type: "texte_trous",
          text_fr: "La Banque centrale européenne a lancé son programme QE en _____ en achetant des _____. Le 'taper tantrum' en _____ a montré la réaction négative des marchés.",
          text_en: "The European Central Bank launched its QE program in _____ by purchasing _____. The 'taper tantrum' in _____ showed the markets' negative reaction.",
          blanks: [
            { answer_fr: "2015", answer_en: "2015" },
            { answer_fr: "obligations", answer_en: "bonds" },
            { answer_fr: "2013", answer_en: "2013" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "La banque centrale achète 500 milliards d'euros d'obligations d'État. Quels seront les effets attendus sur l'économie?",
          scenario_en: "The central bank purchases 500 billion euros of government bonds. What will be the expected effects on the economy?",
          answer_fr: "Injection de liquidités, réduction des rendements obligataires, augmentation des prix d'actifs, encouragement à l'investissement, stimulus économique potentiel.",
          answer_en: "Injection of liquidity, reduction of bond yields, increase in asset prices, encouragement of investment, potential economic stimulus."
        }
      ],
      fun_fact: "La BCE a accumulé un bilan de plus de 7.000 milliards d'euros via le QE, devenant l'une des plus grandes entreprises détentrices d'actifs au monde. En comparaison, le PIB de l'Allemagne est d'environ 4.000 milliards d'euros.",
      real_world_example: "Pendant la pandémie COVID-19, la Fed a acheté plus de 3 billions de dollars d'actifs en seulement quelques mois, doublant effectivement son bilan de plus de 4 billions en 2020. Cela a contribué à la stabilité financière mais a également alimenté l'inflation record de 2021-2022."
    },
    {
      id: "crise_2008",
      title_fr: "Crise financière de 2008",
      title_en: "2008 Financial Crisis",
      category: "G",
      subcategory: "Financial Crisis",
      difficulty: 3,
      prerequisites: ["titrisation", "obligations"],
      definition_fr: "La crise financière de 2008 est l'une des plus graves crises économiques depuis la Grande Dépression, originant de l'effondrement du marché immobilier américain et se propageant à l'ensemble du système financier mondial. La crise a débuté avec les prêts hypothécaires à risque (subprimes), accordés à des emprunteurs non-solvables. Ces hypothèques ont été titrisées et vendues mondialement sous forme de titres adossés à des créances hypothécaires (MBS), masquant le risque sous-jacent. Lorsque les prix immobiliers ont chuté et que les défauts de paiement ont augmenté, la valeur de ces titres s'est effrondrée. La banque d'investissement Lehman Brothers, l'une des plus importantes, a déclaré faillite le 15 septembre 2008, déclenchant une crise de confiance systémique et un 'credit crunch' où les banques ont arrêté de se prêter mutuellement. Le gouvernement américain a dû intervenir avec le plan de renflouement TARP (Troubled Asset Relief Program) de 700 milliards de dollars. La contagion s'est étendue globalement : les marchés boursiers ont chuté de 50-60%, le chômage a augmenté dramatiquement, et l'industrie automobile a failli disparaître. Le concept 'too big to fail' ('trop gros pour faillir') a été utilisé pour justifier les renflouements de banques jugées essentielles pour la stabilité du système.",
      definition_en: "The 2008 financial crisis is one of the most severe economic crises since the Great Depression, originating from the collapse of the US real estate market and spreading throughout the global financial system. The crisis began with risky mortgages (subprimes), granted to non-creditworthy borrowers. These mortgages were securitized and sold worldwide as mortgage-backed securities (MBS), masking underlying risks. When housing prices fell and defaults increased, the value of these securities collapsed. Investment bank Lehman Brothers, one of the largest, filed for bankruptcy on September 15, 2008, triggering systemic credit crisis and a 'credit crunch' where banks stopped lending to each other. The US government had to intervene with the TARP (Troubled Asset Relief Program) bailout of 700 billion dollars. Contagion spread globally: stock markets fell 50-60%, unemployment rose dramatically, and the automotive industry nearly disappeared. The concept of 'too big to fail' was used to justify bailouts of banks deemed essential to system stability.",
      key_terms: [
        { fr: "hypothèques subprime", en: "subprime mortgages" },
        { fr: "titrisation", en: "securitization" },
        { fr: "crise de confiance", en: "confidence crisis" },
        { fr: "credit crunch", en: "credit crunch" },
        { fr: "trop gros pour faillir", en: "too big to fail" }
      ],
      exercises: [
        {
          type: "timeline",
          events: [
            { year: 2000, event_fr: "Boom immobilier américain", event_en: "US real estate boom" },
            { year: 2006, event_fr: "Pics des prix immobiliers", event_en: "Housing price peaks" },
            { year: 2007, event_fr: "Premiers défauts subprime", event_en: "First subprime defaults" },
            { year: 2008, event_fr: "Faillite de Lehman Brothers", event_en: "Lehman Brothers bankruptcy" },
            { year: 2009, event_fr: "Adoption du TARP et relance", event_en: "TARP adoption and stimulus" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "La titrisation des hypothèques subprimes a distribué le risque de manière sécuritaire à travers le système financier.",
          statement_en: "The securitization of subprime mortgages safely distributed risk throughout the financial system.",
          correct: false,
          explanation_fr: "Faux. La titrisation a masqué le risque mais ne l'a pas éliminé, créant une illusion de sécurité et propageant le risque de manière dangereuse.",
          explanation_en: "False. Securitization masked risk but did not eliminate it, creating a false sense of safety and spreading risk dangerously."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "Lehman Brothers", left_en: "Lehman Brothers", right_fr: "Faillite majeure", right_en: "Major bankruptcy" },
            { left_fr: "TARP", left_en: "TARP", right_fr: "Plan de renflouement", right_en: "Bailout program" },
            { left_fr: "Subprimes", left_en: "Subprimes", right_fr: "Prêts à risque", right_en: "Risky loans" }
          ]
        },
        {
          type: "calcul",
          question_fr: "Si le montant du TARP était de 700 milliards de dollars et qu'il représentait 5% du PIB américain d'alors, quel était approximativement le PIB américain?",
          question_en: "If the TARP amount was 700 billion dollars and represented 5% of the US GDP at the time, what was approximately the US GDP?",
          answer_fr: "14 trillions de dollars (700 ÷ 0,05)",
          answer_en: "14 trillion dollars (700 ÷ 0.05)"
        }
      ],
      fun_fact: "Lehman Brothers, fondée en 1844, a survécu à la Grande Dépression, à deux guerres mondiales et à plusieurs crises financières, mais pas à la crise de 2008. Sa faillite reste la plus importante en termes d'actifs dans l'histoire américaine.",
      real_world_example: "Les banques comme JPMorgan Chase, Bank of America et Citigroup ont reçu des milliards de dollars de renflouement public, tandis que des millions d'Américains ont perdu leurs maisons via des saisies. Dix ans après, les inégalités avaient augmenté et les responsables du krach n'avaient pas été poursuivis en justice."
    },
    {
      id: "fmi_bm",
      title_fr: "Fonds monétaire international et Banque mondiale",
      title_en: "International Monetary Fund and World Bank",
      category: "G",
      subcategory: "International Institutions",
      difficulty: 2,
      prerequisites: ["bretton_woods"],
      definition_fr: "Le Fonds monétaire international (FMI) et la Banque mondiale (BM) sont deux organisations créées lors des accords de Bretton Woods en 1944 pour gérer le système monétaire international et promouvoir le développement économique. Le FMI, basé à Washington, surveille la stabilité monétaire internationale, fournit des prêts d'urgence aux pays en difficulté de balance des paiements, et offre des conseils de politique économique. Le FMI utilise les Droits de tirage spéciaux (DTS), une monnaie de réserve internationale, pour les transactions internationales. En contrepartie de ses prêts, le FMI impose des conditions strictes appelées 'conditionnalité', souvent basées sur l'ajustement structurel : privatisations, réductions des dépenses publiques, dérégulation, et augmentation des taxes. La Banque mondiale, également basée à Washington, est composée de l'International Bank for Reconstruction and Development (BIRD) pour les pays à revenus moyens/hauts, et l'International Development Association (IDA) pour les pays les plus pauvres. La BM accorde des prêts et des dons pour financer des projets de développement : infrastructures, santé, éducation. Cependant, le FMI et la BM font l'objet de critiques pour imposer des politiques néolibérales qui auraient aggravé la pauvreté et la dépendance de certains pays, particulièrement pendant les crises asiatiques et latino-américaines des années 1990-2000.",
      definition_en: "The International Monetary Fund (IMF) and World Bank (WB) are two organizations created during the 1944 Bretton Woods agreements to manage the international monetary system and promote economic development. The IMF, based in Washington, monitors international monetary stability, provides emergency loans to countries with balance of payments difficulties, and offers economic policy advice. The IMF uses Special Drawing Rights (SDRs), an international reserve currency, for international transactions. In return for its loans, the IMF imposes strict conditions called 'conditionality', often based on structural adjustment: privatizations, public spending reductions, deregulation, and tax increases. The World Bank, also based in Washington, comprises the International Bank for Reconstruction and Development (IBRD) for middle/high-income countries, and the International Development Association (IDA) for the poorest countries. The WB grants loans and donations to finance development projects: infrastructure, health, education. However, the IMF and WB face criticism for imposing neoliberal policies that allegedly worsened poverty and dependency in some countries, particularly during Asian and Latin American crises of the 1990s-2000s.",
      key_terms: [
        { fr: "Droits de tirage spéciaux (DTS)", en: "Special Drawing Rights (SDR)" },
        { fr: "conditionnalité", en: "conditionality" },
        { fr: "ajustement structurel", en: "structural adjustment" },
        { fr: "BIRD", en: "IBRD" },
        { fr: "IDA", en: "IDA" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est le rôle principal du FMI?",
          question_en: "What is the main role of the IMF?",
          options: [
            "Financer les projets de développement dans les pays pauvres",
            "Surveiller la stabilité monétaire internationale",
            "Construire des barrages et routes",
            "Émettre le dollar américain"
          ],
          correct: 1,
          explanation_fr: "Le FMI surveille la stabilité monétaire et fournit des prêts d'urgence aux pays en difficulté.",
          explanation_en: "The IMF monitors monetary stability and provides emergency loans to countries in difficulty."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "FMI", left_en: "IMF", right_fr: "Stabilité monétaire", right_en: "Monetary stability" },
            { left_fr: "BIRD", left_en: "IBRD", right_fr: "Pays à revenus moyens/hauts", right_en: "Middle/high-income countries" },
            { left_fr: "IDA", left_en: "IDA", right_fr: "Pays les plus pauvres", right_en: "Poorest countries" }
          ]
        },
        {
          type: "vrai_faux",
          statement_fr: "La conditionnalité du FMI ne comprend jamais de réductions des dépenses publiques.",
          statement_en: "IMF conditionality never includes public spending reductions.",
          correct: false,
          explanation_fr: "Faux. La conditionnalité impose souvent des réductions des dépenses publiques (ajustement structurel).",
          explanation_en: "False. Conditionality often includes public spending reductions (structural adjustment)."
        }
      ],
      fun_fact: "Les Droits de tirage spéciaux (DTS) du FMI sont composés d'un panier de cinq devises : dollar américain (44%), euro (31%), yuan chinois (11%), yen japonais (9%) et livre sterling (5%), reflétant l'importance économique relative de chaque pays.",
      real_world_example: "Lors de la crise financière asiatique de 1997, le FMI a imposé des conditions strictes à la Thaïlande, l'Indonésie et la Corée du Sud qui ont peut-être aggravé les crises. Le débat persiste sur l'efficacité des politiques d'ajustement structurel du FMI."
    },
    {
      id: "dette_souveraine",
      title_fr: "Dette souveraine",
      title_en: "Sovereign Debt",
      category: "G",
      subcategory: "Government Finance",
      difficulty: 3,
      prerequisites: ["obligations", "pib_pnb"],
      definition_fr: "La dette souveraine est la dette contractée par un gouvernement national auprès de créanciers (nationaux ou étrangers) pour financer ses dépenses publiques. Elle est généralement émise sous forme d'obligations d'État achetées par des investisseurs, des banques, d'autres gouvernements, ou la banque centrale. La dette souveraine est un indicateur clé de la santé financière d'un État. Le ratio dette/PIB (dette souveraine divisée par le Produit intérieur brut) mesure la capacité d'un gouvernement à rembourser sa dette : un ratio élevé (supérieur à 100%) indique un endettement important relatif à la taille de l'économie. Les agences de notation de crédit (Standard & Poor's, Moody's, Fitch) évaluent la solvabilité d'un gouvernement et attribuent une note de crédit (AAA pour les plus sûrs, jusqu'à CCC ou moins pour les plus risqués). Un spread de crédit souverain est la différence de rendement entre les obligations d'un gouvernement et les obligations sans risque (comme les bons du Trésor américain) : un spread élevé indique un risque perçu plus grand. La crise grecque de 2009-2015 illustre les problèmes de durabilité de la dette souveraine : la Grèce avait menti sur son déficit budgétaire, son ratio dette/PIB a explosé à 175%, et le pays a dû accepter des plans de renflouement sévères avec des conditions d'austérité imposées par l'UE et le FMI.",
      definition_en: "Sovereign debt is debt contracted by a national government with creditors (national or foreign) to finance public expenditures. It is typically issued as government bonds purchased by investors, banks, other governments, or the central bank. Sovereign debt is a key indicator of a state's financial health. The debt-to-GDP ratio (sovereign debt divided by Gross Domestic Product) measures a government's ability to repay its debt: a high ratio (above 100%) indicates significant debt relative to the economy's size. Credit rating agencies (Standard & Poor's, Moody's, Fitch) assess government solvency and assign credit ratings (AAA for the safest, down to CCC or lower for the riskiest). A sovereign credit spread is the difference in yield between a government's bonds and risk-free bonds (like US Treasury bonds): a high spread indicates greater perceived risk. The Greek debt crisis of 2009-2015 illustrates sovereign debt sustainability problems: Greece had lied about its budget deficit, its debt-to-GDP ratio exploded to 175%, and the country had to accept severe bailout programs with austerity conditions imposed by the EU and IMF.",
      key_terms: [
        { fr: "ratio dette/PIB", en: "debt-to-GDP ratio" },
        { fr: "agences de notation", en: "rating agencies" },
        { fr: "spread de crédit", en: "credit spread" },
        { fr: "durabilité de la dette", en: "debt sustainability" },
        { fr: "austérité", en: "austerity" }
      ],
      exercises: [
        {
          type: "calcul",
          question_fr: "Un pays a une dette de 2.000 milliards d'euros et un PIB de 1.000 milliards d'euros. Quel est son ratio dette/PIB?",
          question_en: "A country has debt of 2,000 billion euros and GDP of 1,000 billion euros. What is its debt-to-GDP ratio?",
          answer_fr: "200% (2.000 ÷ 1.000 = 2 = 200%)",
          answer_en: "200% (2,000 ÷ 1,000 = 2 = 200%)"
        },
        {
          type: "vrai_faux",
          statement_fr: "Un ratio dette/PIB de 150% signifie que le gouvernement ne peut pas rembourser sa dette.",
          statement_en: "A debt-to-GDP ratio of 150% means the government cannot repay its debt.",
          correct: false,
          explanation_fr: "Faux. Un ratio élevé indique un endettement significatif, mais le remboursement dépend d'autres facteurs comme la croissance économique, les taux d'intérêt et la confiance des investisseurs.",
          explanation_en: "False. A high ratio indicates significant debt, but repayment depends on other factors like economic growth, interest rates, and investor confidence."
        },
        {
          type: "qcm",
          question_fr: "Que signifie une note de crédit AAA?",
          question_en: "What does an AAA credit rating mean?",
          options: [
            "Le pays a une très haute probabilité de défaut",
            "Le pays a la plus haute solvabilité possible",
            "Le pays a une légère risque de défaut",
            "Le pays a un ratio dette/PIB supérieur à 100%"
          ],
          correct: 1,
          explanation_fr: "AAA est la meilleure note, indiquant une probabilité très faible de défaut.",
          explanation_en: "AAA is the best rating, indicating a very low probability of default."
        },
        {
          type: "scenario",
          scenario_fr: "La Grèce a dû accepter des plans de renflouement avec conditions d'austérité. Quels étaient les objectifs de cette austérité?",
          scenario_en: "Greece had to accept bailout programs with austerity conditions. What were the objectives of austerity?",
          answer_fr: "Réduire le déficit budgétaire, diminuer le ratio dette/PIB, restaurer la confiance des investisseurs, et rendre la dette souveraine soutenable.",
          answer_en: "Reduce the budget deficit, decrease the debt-to-GDP ratio, restore investor confidence, and make sovereign debt sustainable."
        }
      ],
      fun_fact: "Le Japon a un ratio dette/PIB d'environ 260%, le plus élevé des pays développés, mais a une très bonne note de crédit (A+) car sa dette est principalement détenue par des résidents japonais et la Banque du Japon. En revanche, les créanciers étrangers considèrent que les dettes d'autres pays avec des ratios plus bas sont plus risquées.",
      real_world_example: "En 2024, les États-Unis ont une dette fédérale dépassant 34 billions de dollars avec un ratio dette/PIB supérieur à 120%. Cependant, la note de crédit américaine reste stable car le dollar américain est la monnaie de réserve mondiale et les États-Unis peuvent emprunter en leur propre monnaie."
    },
    {
      id: "petrodollar",
      title_fr: "Pétrodollar et géopolitique monétaire",
      title_en: "Petrodollar and Monetary Geopolitics",
      category: "G",
      subcategory: "Geopolitics & Currency",
      difficulty: 4,
      prerequisites: ["bretton_woods"],
      definition_fr: "Le pétrodollar est le système monétaire international basé sur l'utilisation du dollar américain pour le commerce pétrolier mondial. En 1974, suite au choc pétrolier, les États-Unis ont conclu un accord secret avec l'Arabie saoudite (l'OPEP) : l'Arabie saoudite accepterait de vendre son pétrole exclusivement en dollars américains, et en retour, les États-Unis fourniraient protection militaire à la famille royale saoudienne. Cet accord a consolidé le rôle du dollar comme monnaie de réserve mondiale même après la fin de l'étalon-or Bretton Woods. Depuis, tout producteur de pétrole qui souhaite vendre du brut doit l'exprimer en dollars, ce qui crée une demande constante de dollars sur les marchés mondiaux et renforce sa position. Le 'recyclage pétrolier' désigne comment les pétrodollars accumulés par les pays pétroliers retournent aux marchés financiers américains et occidentaux sous forme d'investissements. Cependant, depuis les années 2010, la domination du pétrodollar est contestée : la Chine négocie des contrats pétroliers en yuan, l'Inde achète du pétrole en roupies, et les pays du BRICS (Brésil, Russie, Inde, Chine, Afrique du Sud) promeuvent une dédollarisation progressive du commerce international. La Chine, en tant que plus grand importateur de pétrole, souhaite transformer le yuan en monnaie de réserve pour les transactions pétrolières. Ces changements géopolitiques menacent la suprématie monétaire américaine et les implications économiques et géopolitiques sont considérables.",
      definition_en: "The petrodollar is the international monetary system based on using the US dollar for global oil trade. In 1974, following the oil shock, the United States made a secret agreement with Saudi Arabia (OPEC): Saudi Arabia would agree to sell its oil exclusively in US dollars, and in return, the United States would provide military protection to the Saudi royal family. This agreement consolidated the dollar's role as the world's reserve currency even after the end of Bretton Woods' gold standard. Since then, any oil producer wishing to sell crude must express it in dollars, creating constant demand for dollars on global markets and strengthening its position. 'Petrodollar recycling' describes how petrodollars accumulated by oil-producing countries return to American and Western financial markets as investments. However, since the 2010s, the petrodollar's dominance has been challenged: China negotiates oil contracts in yuan, India buys oil in rupees, and BRICS countries (Brazil, Russia, India, China, South Africa) promote gradual dedollarization of international trade. China, as the world's largest oil importer, seeks to transform the yuan into a reserve currency for oil transactions. These geopolitical changes threaten American monetary supremacy with considerable economic and geopolitical implications.",
      key_terms: [
        { fr: "pétrodollar", en: "petrodollar" },
        { fr: "accord US-Saoudien", en: "US-Saudi agreement" },
        { fr: "recyclage pétrolier", en: "petrodollar recycling" },
        { fr: "dédollarisation", en: "dedollarization" },
        { fr: "BRICS", en: "BRICS" }
      ],
      exercises: [
        {
          type: "timeline",
          events: [
            { year: 1944, event_fr: "Accord de Bretton Woods (étalon-or)", event_en: "Bretton Woods Agreement (gold standard)" },
            { year: 1971, event_fr: "Nixon Shock - fin convertibilité or", event_en: "Nixon Shock - end of gold convertibility" },
            { year: 1974, event_fr: "Accord US-Saoudien - Pétrodollar", event_en: "US-Saudi Agreement - Petrodollar" },
            { year: 2010, event_fr: "Début de la contestation du pétrodollar", event_en: "Beginning of petrodollar challenge" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "La Chine achète 100 barils de pétrole à l'Arabie saoudite en yuan au lieu de dollars. Quels seraient les impacts sur le système pétrodollar?",
          scenario_en: "China buys 100 barrels of oil from Saudi Arabia in yuan instead of dollars. What would be the impacts on the petrodollar system?",
          answer_fr: "Réduction de la demande de dollars, affaiblissement du dollar, montée en puissance du yuan, changement dans l'équilibre géopolitique, remise en question de la suprématie monétaire américaine."
        },
        {
          type: "vrai_faux",
          statement_fr: "Le pétrodollar a été créé en 1944 lors de l'accord de Bretton Woods.",
          statement_en: "The petrodollar was created in 1944 during the Bretton Woods agreement.",
          correct: false,
          explanation_fr: "Faux. Le pétrodollar a été créé en 1974 via l'accord US-Saoudien, 30 ans après Bretton Woods.",
          explanation_en: "False. The petrodollar was created in 1974 via the US-Saudi agreement, 30 years after Bretton Woods."
        },
        {
          type: "qcm",
          question_fr: "Quel est l'avantage principal du pétrodollar pour les États-Unis?",
          question_en: "What is the main advantage of the petrodollar for the United States?",
          options: [
            "Augmenter les prix du pétrole",
            "Maintenir la demande mondiale de dollars",
            "Réduire les importations pétrolières",
            "Éliminer les taux de change"
          ],
          correct: 1,
          explanation_fr: "Le pétrodollar crée une demande constante de dollars sur les marchés mondiaux, renforçant la position du dollar comme monnaie de réserve.",
          explanation_en: "The petrodollar creates constant demand for dollars on global markets, strengthening the dollar's position as a reserve currency."
        }
      ],
      fun_fact: "L'accord secret US-Saoudien sur le pétrodollar n'a été confirmé officiellement qu'en 2016 par les documents déclassifiés du gouvernement américain. Pendant 42 ans, c'était un accord 'officieux' qui façonnait néanmoins l'économie mondiale.",
      real_world_example: "En 2023, le roi Salman d'Arabie saoudite a accepté de rejoindre les BRICS, signalant un possible changement dans l'alliance géopolitique. Simultanément, la Chine a signé un accord de 400 milliards de dollars avec l'Iran pour importer du pétrole en yuan. Ces mouvements constituent une menace directe à la suprématie du pétrodollar."
    },

    // ========== CATEGORY H: NOTIONS AVANCÉES ==========
    {
      id: "black_scholes",
      title_fr: "Modèle Black-Scholes",
      title_en: "Black-Scholes Model",
      category: "H",
      subcategory: "Advanced Derivatives",
      difficulty: 5,
      prerequisites: ["options_call_put", "les_grecs"],
      definition_fr: "Le modèle Black-Scholes est une formule mathématique fondamentale pour évaluer le prix des options financières européennes (c.-à-d., exercables uniquement à la date d'expiration). Développé par Fischer Black, Myron Scholes et Robert Merton en 1973, ce modèle a révolutionné le trading d'options et a valu aux auteurs le prix Nobel d'économie en 1997. La formule Black-Scholes utilise plusieurs paramètres : le prix du sous-jacent (S), le prix d'exercice (K), le temps jusqu'à l'expiration (T), le taux d'intérêt sans risque (r), et la volatilité de l'actif (σ). La valeur d'un call est calculée comme C = S·N(d1) - K·e^(-rT)·N(d2), où N(d1) et N(d2) sont les valeurs cumulées de la distribution normale. Ces termes représentent respectivement la probabilité ajustée que l'option finisse in-the-money et le facteur d'actualisation. Le modèle repose sur des hypothèses simplificatrices : pas de dividendes, pas de coûts de transaction, volatilité constante, et marchés efficients. Malgré ses limitations, Black-Scholes reste le standard de l'industrie pour les traders d'options. Le modèle a ses limites : il suppose une volatilité constante alors qu'en réalité la volatilité varie ('smile de volatilité'), il ne s'applique qu'aux options européennes et nécessite un raffinement pour les options américaines. Les variations du modèle comme le modèle de Merton incluent des sauts de prix.",
      definition_en: "The Black-Scholes model is a fundamental mathematical formula for pricing European options (i.e., exercisable only at the expiration date). Developed by Fischer Black, Myron Scholes, and Robert Merton in 1973, this model revolutionized options trading and earned the authors the Nobel Prize in Economics in 1997. The Black-Scholes formula uses several parameters: underlying price (S), strike price (K), time to expiration (T), risk-free interest rate (r), and asset volatility (σ). The value of a call is calculated as C = S·N(d1) - K·e^(-rT)·N(d2), where N(d1) and N(d2) are the cumulative values of the normal distribution. These terms represent respectively the adjusted probability that the option will finish in-the-money and the discount factor. The model relies on simplifying assumptions: no dividends, no transaction costs, constant volatility, and efficient markets. Despite its limitations, Black-Scholes remains the industry standard for options traders. The model has limitations: it assumes constant volatility when in reality volatility varies ('volatility smile'), it only applies to European options and requires refinement for American options. Model variations like Merton's model include price jumps.",
      key_terms: [
        { fr: "formule Black-Scholes", en: "Black-Scholes formula" },
        { fr: "N(d1) et N(d2)", en: "N(d1) and N(d2)" },
        { fr: "volatilité implicite", en: "implied volatility" },
        { fr: "smile de volatilité", en: "volatility smile" },
        { fr: "option européenne", en: "European option" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Qui a remporté le prix Nobel d'économie en 1997 pour le modèle Black-Scholes?",
          question_en: "Who won the Nobel Prize in Economics in 1997 for the Black-Scholes model?",
          options: [
            "Fischer Black et Myron Scholes",
            "Myron Scholes et Robert Merton",
            "Fischer Black et Robert Merton",
            "Tous les trois"
          ],
          correct: 1,
          explanation_fr: "Fischer Black est décédé en 1995, donc seuls Scholes et Merton ont reçu le Nobel en 1997 (posthume pour Black).",
          explanation_en: "Fischer Black died in 1995, so only Scholes and Merton received the Nobel in 1997 (posthumously for Black)."
        },
        {
          type: "vrai_faux",
          statement_fr: "Le modèle Black-Scholes suppose une volatilité constante dans le temps.",
          statement_en: "The Black-Scholes model assumes constant volatility over time.",
          correct: true,
          explanation_fr: "C'est une des hypothèses clés du modèle, bien que cette hypothèse soit souvent violée en réalité.",
          explanation_en: "This is one of the model's key assumptions, although this assumption is often violated in reality."
        },
        {
          type: "texte_trous",
          text_fr: "La formule Black-Scholes pour un call est C = S·_____(d1) - K·_____ (rT)·_____(d2). Les paramètres principaux sont le prix du sous-jacent S, le prix d'exercice K, le temps jusqu'à l'expiration T, le taux d'intérêt sans risque r, et la volatilité σ.",
          text_en: "The Black-Scholes formula for a call is C = S·_____(d1) - K·_____ (rT)·_____(d2). The main parameters are underlying price S, strike price K, time to expiration T, risk-free rate r, and volatility σ.",
          blanks: [
            { answer_fr: "N", answer_en: "N" },
            { answer_fr: "e^-", answer_en: "e^-" },
            { answer_fr: "N", answer_en: "N" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "La volatilité implicite d'une option augmente. Selon Black-Scholes, cela rend le call plus cher ou moins cher?",
          scenario_en: "The implied volatility of an option increases. According to Black-Scholes, does this make the call more or less expensive?",
          answer_fr: "Plus cher. Une volatilité plus élevée augmente la valeur du call car il y a plus de chance que l'option finisse dans-la-monnaie."
        }
      ],
      fun_fact: "Le modèle Black-Scholes a eu tellement d'impact que Fischer Black a dit qu'il était 'trop dangereux' de le rendre public, de peur que les traders l'utilisent pour créer des bulles spéculatives. Ironiquement, le modèle est devenu universel dans l'industrie.",
      real_world_example: "Les traders d'options modernes utilisent toujours le modèle Black-Scholes pour évaluer les options, bien qu'ils appliquent des ajustements pour tenir compte du smile de volatilité et d'autres imperfections du marché réel. Les volatilités implicites observées sur le marché diffèrent des prédictions du modèle pure."
    },
    {
      id: "vix",
      title_fr: "Indice de volatilité (VIX)",
      title_en: "Volatility Index (VIX)",
      category: "H",
      subcategory: "Risk Indicators",
      difficulty: 4,
      prerequisites: ["options_call_put"],
      definition_fr: "Le VIX (Volatility Index), également connu comme l'« indice de peur », est un indice de volatilité implicite 30 jours calculé par le Chicago Board Options Exchange (CBOE) basé sur les prix des options S&P 500. Le VIX mesure les attentes du marché concernant la volatilité future : un VIX élevé indique que les investisseurs s'attendent à une forte volatilité (et donc du risque), tandis qu'un VIX faible indique des attentes de stabilité. Le calcul du VIX n'utilise pas le modèle Black-Scholes direct, mais plutôt les prix de marché observés des options call et put out-of-the-money du S&P 500, générant une volatilité implicite pondérée. Un VIX supérieur à 30 signale typiquement une volatilité extrême et une peur du marché significative, tandis qu'un VIX inférieur à 15 indique une confiance et une stabilité. Le VIX présente une 'mean reversion' : après des pics extrêmes, il tend à revenir vers sa moyenne historique (environ 15-20). Cela a créé des opportunités de trading : les traders shorting la volatilité (vendant des options ou des positions VIX courtes) peuvent profiter du retour à la normale, mais s'exposent à des risques énormes si la volatilité augmente davantage. Des produits dérivés comme VIXY et UVXY permettent de trader la volatilité directement. Le VIX a une corrélation négative avec les rendements boursiers : quand le S&P 500 baisse, le VIX augmente généralement. Pendant la pandémie COVID-19, le VIX a atteint 82.69 en mars 2020, le pic depuis 2008.",
      definition_en: "The VIX (Volatility Index), also known as the 'fear index', is a 30-day implied volatility index calculated by the Chicago Board Options Exchange (CBOE) based on S&P 500 option prices. The VIX measures market expectations about future volatility: a high VIX indicates investors expect high volatility (and therefore risk), while a low VIX indicates expectations of stability. The VIX calculation doesn't use the Black-Scholes model directly, but rather observed market prices of out-of-the-money call and put options on the S&P 500, generating weighted implied volatility. A VIX above 30 typically signals extreme volatility and significant market fear, while a VIX below 15 indicates confidence and stability. The VIX exhibits 'mean reversion': after extreme peaks, it tends to return toward its historical average (approximately 15-20). This has created trading opportunities: traders shorting volatility (selling options or short VIX positions) can profit from return to normal, but expose themselves to enormous risks if volatility increases further. Derivative products like VIXY and UVXY allow direct trading of volatility. The VIX has negative correlation with stock returns: when the S&P 500 falls, the VIX typically rises. During the COVID-19 pandemic, the VIX reached 82.69 in March 2020, the peak since 2008.",
      key_terms: [
        { fr: "indice de peur", en: "fear index" },
        { fr: "volatilité implicite", en: "implied volatility" },
        { fr: "mean reversion", en: "mean reversion" },
        { fr: "VIXY/UVXY", en: "VIXY/UVXY" },
        { fr: "corrélation négative", en: "negative correlation" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Que signifie un VIX de 35?",
          question_en: "What does a VIX of 35 mean?",
          options: [
            "Les investisseurs s'attendent à une faible volatilité",
            "Les investisseurs s'attendent à une volatilité extrême",
            "Le S&P 500 a augmenté de 35%",
            "Les obligations d'État rapportent 3.5%"
          ],
          correct: 1,
          explanation_fr: "Un VIX supérieur à 30 signale une volatilité extrême et une peur significative du marché.",
          explanation_en: "A VIX above 30 signals extreme volatility and significant market fear."
        },
        {
          type: "vrai_faux",
          statement_fr: "Le VIX tend à rester constant dans le temps sans fluctuations.",
          statement_en: "The VIX tends to remain constant over time without fluctuations.",
          correct: false,
          explanation_fr: "Faux. Le VIX fluctue constamment selon les conditions du marché et présente une mean reversion vers sa moyenne.",
          explanation_en: "False. The VIX constantly fluctuates according to market conditions and exhibits mean reversion toward its average."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "VIX < 15", left_en: "VIX < 15", right_fr: "Faible peur, confiance", right_en: "Low fear, confidence" },
            { left_fr: "VIX > 30", left_en: "VIX > 30", right_fr: "Peur extrême, volatilité", right_en: "Extreme fear, volatility" },
            { left_fr: "S&P 500 baisse", left_en: "S&P 500 falls", right_fr: "VIX augmente généralement", right_en: "VIX typically rises" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "Le VIX passe de 15 à 60 en une semaine. Qu'est-ce que cela signifie pour les investisseurs?",
          scenario_en: "The VIX rises from 15 to 60 in one week. What does this mean for investors?",
          answer_fr: "Choc du marché, peur massive, correction ou crash attendu. Les prix des options augmentent drastiquement. Les investisseurs risqués quittent le marché. Mean reversion suggests eventual stabilization, mais la transition peut être violente."
        }
      ],
      fun_fact: "Le VIX a atteint 82.69 en mars 2020 (pandémie COVID-19), 80.86 en octobre 2008 (crise financière), et 40 en février 2018 (correction flash). Ces pics reflètent les plus grandes crises ou paniques du marché.",
      real_world_example: "Les fonds de couverture (hedge funds) shorting la volatilité ont réalisé des bénéfices énormes en 2017-2019 quand le VIX était bas (environ 10-15), mais ont subi des pertes catastrophiques en février 2018 quand le VIX a sauté à 40 en quelques jours. Ce cas illustre le risque de asymétrique : les petits gains constants peuvent être détruits en minutes."
    },
    {
      id: "produits_structures",
      title_fr: "Produits structurés",
      title_en: "Structured Products",
      category: "H",
      subcategory: "Complex Derivatives",
      difficulty: 5,
      prerequisites: ["options_call_put", "obligations"],
      definition_fr: "Les produits structurés sont des instruments financiers complexes combinant des obligations (ou d'autres dettes) avec des options ou d'autres dérivés pour créer des profils de rendement personnalisés. Ils sont conçus pour offrir un rendement potentiel plus élevé que les obligations simples, tout en limitant le risque de perte en capital. Un autocall est un produit structuré qui verse automatiquement le capital plus un coupon défini si un certain niveau de rendement du sous-jacent est atteint à des dates prédéfinies. Par exemple, un autocall sur le S&P 500 peut payer 3% annuellement si le S&P 500 ne baisse pas de plus de 20%. Un reverse convertible est une obligation avec un coupon élevé (par exemple 8%) mais convertible en actions du sous-jacent si le prix baisse sous un niveau barrière, transformant le détenteur en actionnaire involontaire. Un produit phoenix (ou 'resurrection') remet à zéro les barrières lors de chaque coupon versé, prolongeant potentiellement l'exposition au risque. Les options barrière sont des options dont le payoff dépend si le prix du sous-jacent dépasse ou reste sous un seuil prédéfini. Un 'worst-of' est une option qui dépend du pire rendement parmi plusieurs sous-jacents, réduisant ainsi la valeur intrinsèque. Les produits structurés ont des características appétissantes pour les investisseurs retail : rendements élevés, protection du capital (partielle), expositions exotiques. Cependant, ils sont très risqués : la complexité rend difficile la compréhension du vrai profil de risque, les frais sont élevés et cachés, et la liquidité peut être faible. Pendant la crise financière 2008, les produits structurés adossés à des hypothèques ont causé des pertes énormes.",
      definition_en: "Structured products are complex financial instruments combining bonds (or other debt) with options or other derivatives to create customized return profiles. They are designed to offer potentially higher returns than simple bonds while limiting downside capital loss risk. An autocall is a structured product that automatically pays capital plus a defined coupon if a certain underlying return level is reached on predefined dates. For example, an autocall on the S&P 500 might pay 3% annually if the S&P 500 falls no more than 20%. A reverse convertible is a bond with a high coupon (e.g., 8%) but convertible into shares of the underlying if the price falls below a barrier level, turning the holder into an involuntary shareholder. A phoenix product (or 'resurrection') resets barriers at each coupon payment, potentially extending risk exposure. Barrier options are options whose payoff depends on whether the underlying price exceeds or stays below a predefined threshold. A 'worst-of' is an option depending on the worst return among multiple underlyings, reducing intrinsic value. Structured products have appealing characteristics for retail investors: high returns, capital protection (partial), exotic exposures. However, they are very risky: complexity makes it difficult to understand true risk profile, fees are high and hidden, and liquidity can be low. During the 2008 financial crisis, mortgage-backed structured products caused enormous losses.",
      key_terms: [
        { fr: "autocall", en: "autocall" },
        { fr: "reverse convertible", en: "reverse convertible" },
        { fr: "produit phoenix", en: "phoenix product" },
        { fr: "option barrière", en: "barrier option" },
        { fr: "worst-of", en: "worst-of" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Qu'est-ce qu'un autocall?",
          question_en: "What is an autocall?",
          options: [
            "Une obligation ordinaire sans options",
            "Un produit qui rembourse automatiquement si des conditions sont remplies",
            "Une option d'achat simple sans barrière",
            "Un fonds d'investissement autogestionnaire"
          ],
          correct: 1,
          explanation_fr: "Un autocall verse automatiquement le capital et un coupon si certaines conditions sont atteintes aux dates prédéfinies.",
          explanation_en: "An autocall automatically pays capital and coupon if certain conditions are met on predefined dates."
        },
        {
          type: "scenario",
          scenario_fr: "Un investisseur achète un reverse convertible avec un coupon de 8% et une barrière à 70% du prix initial. Le sous-jacent baisse de 40%. Que se passe-t-il?",
          scenario_en: "An investor buys a reverse convertible with an 8% coupon and a barrier at 70% of initial price. The underlying falls 40%. What happens?",
          answer_fr: "Le produit est activé (knock-in). L'investisseur devient actionnaire au lieu de recevoir son capital. Il perd 40% du principal au-delà du coupon gagné (profondeur de baisse = 40% > barrière de 30%)."
        },
        {
          type: "vrai_faux",
          statement_fr: "Les produits structurés offrent des rendements élevés sans risques supplémentaires.",
          statement_en: "Structured products offer high returns without additional risks.",
          correct: false,
          explanation_fr: "Faux. Les produits structurés offrent des rendements potentiellement élevés mais avec des risques de perte bien réels et compliqués.",
          explanation_en: "False. Structured products offer potentially high returns but with real and complicated loss risks."
        }
      ],
      fun_fact: "Les produits structurés sont particulièrement populaires en Suisse et en Allemagne, où ils représentent une part importante des portefeuilles retail. Cependant, les scandinaves et les Anglais les utilisent moins, après avoir appris les leçons des années 2008.",
      real_world_example: "Pendant la crise COVID-19, certains autocalls sur le STOXX Europe 600 ont été 'knocked out', forçant les investisseurs à rester en actions au moment où le marché bottoming. D'autres avaient des barrières tellement serrées que le moindre choc les activait."
    },
    {
      id: "spac",
      title_fr: "SPAC (Special Purpose Acquisition Company)",
      title_en: "SPAC (Special Purpose Acquisition Company)",
      category: "H",
      subcategory: "Capital Markets",
      difficulty: 4,
      prerequisites: ["ipo"],
      definition_fr: "Un SPAC (Special Purpose Acquisition Company), ou 'blank check company', est une société cotée en bourse créée spécifiquement dans le but d'acquérir une autre entreprise. Un SPAC a une structure simple : des sponsors (investisseurs riches/fonds) créent une coquille vide cotée, levant des capitaux auprès d'investisseurs publics via une introduction en bourse (IPO). L'argent est placé dans un compte en fiducie ('trust account'). Le SPAC a généralement 18-24 mois pour identifier et acquérir une entreprise cible. Une fois l'acquisition conclue, le SPAC fusionne avec la cible, et l'entreprise devient publique via le SPAC au lieu d'une IPO traditionnelle. Les avantages du SPAC : processus plus rapide (moins de régulation que l'IPO), moins cher, et les sponsors obtiennent des actions à rendement très élevé ('founder shares'). Les investisseurs en SPAC reçoivent également des warrants (droit d'acheter une action à un prix fixe), créant un levier. Le processus de 'de-SPAC' (fusion SPAC-cible) est censé créer de la valeur. Cependant, les SPAC sont controversés : les sponsors prennent une participation importante sans risque (dilution des investisseurs publics), les frais de transaction sont élevés, et beaucoup de SPAC n'accélèrent l'IPO que pour éviter la réglementation ('blank checks' peut signifier 'pas de limite'). En 2020-2021, les SPAC ont explosé (plus de 600 créés), mais depuis 2022, le mouvement s'est ralenti en raison de performance décevante et de l'intérêt accru de la SEC.",
      definition_en: "A SPAC (Special Purpose Acquisition Company), or 'blank check company', is a publicly listed company created specifically to acquire another company. A SPAC has a simple structure: sponsors (wealthy investors/funds) create an empty shell listed on the exchange, raising capital from public investors through an initial public offering (IPO). The money is placed in a trust account. The SPAC typically has 18-24 months to identify and acquire a target company. Once the acquisition is completed, the SPAC merges with the target, and the company goes public via the SPAC instead of a traditional IPO. SPAC advantages: faster process (less regulation than IPO), less expensive, and sponsors get highly rewarding shares ('founder shares'). SPAC investors also receive warrants (right to buy shares at a fixed price), creating leverage. The 'de-SPAC' process (SPAC-target merger) is supposed to create value. However, SPACs are controversial: sponsors take significant stakes without risk (dilution of public investors), transaction fees are high, and many SPACs accelerated IPOs only to avoid regulation ('blank checks' can mean 'no limits'). In 2020-2021, SPACs exploded (600+ created), but since 2022, the movement has slowed due to disappointing performance and increased SEC interest.",
      key_terms: [
        { fr: "blank check company", en: "blank check company" },
        { fr: "sponsor", en: "sponsor" },
        { fr: "trust account", en: "trust account" },
        { fr: "de-SPAC", en: "de-SPAC" },
        { fr: "warrant", en: "warrant" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel est le délai typique qu'un SPAC a pour acquérir une entreprise cible?",
          question_en: "What is the typical timeframe a SPAC has to acquire a target company?",
          options: ["6-12 mois", "18-24 mois", "3-5 ans", "Aucune limite"],
          correct: 1,
          explanation_fr: "Un SPAC a généralement 18-24 mois pour identifier et acquérir une entreprise cible.",
          explanation_en: "A SPAC typically has 18-24 months to identify and acquire a target company."
        },
        {
          type: "vrai_faux",
          statement_fr: "Les sponsors d'un SPAC prennent le même risque que les investisseurs publics.",
          statement_en: "SPAC sponsors take the same risk as public investors.",
          correct: false,
          explanation_fr: "Faux. Les sponsors reçoivent des actions à rendement très élevé sans risque (ou peu de risque), tandis que les investisseurs publics supportent le vrai risque.",
          explanation_en: "False. Sponsors receive high-reward shares with no (or little) risk, while public investors bear the actual risk."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "Blank check company", left_en: "Blank check company", right_fr: "Coquille vide cotée", right_en: "Empty shell listed" },
            { left_fr: "Trust account", left_en: "Trust account", right_fr: "Compte en fiducie pour capitaux", right_en: "Fiduciary account for capital" },
            { left_fr: "De-SPAC", left_en: "De-SPAC", right_fr: "Fusion SPAC-cible", right_en: "SPAC-target merger" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "Un SPAC lève 500 millions de dollars et les sponsors reçoivent 20% des actions gratuitement. Après une de-SPAC réussie, la valeur monte à 1 milliard. Combien valent les parts des sponsors?",
          scenario_en: "A SPAC raises 500 million dollars and sponsors receive 20% of shares for free. After a successful de-SPAC, the value rises to 1 billion. How much are the sponsors' shares worth?",
          answer_fr: "200 millions de dollars (20% de 1 milliard). Les sponsors doublent leur investissement sans risque, tandis que les investisseurs publics triplent leur argent mais après diluton (frais, warrants, etc.)."
        }
      ],
      fun_fact: "Le boom des SPAC en 2020-2021 a vu des personnalités célèbres comme Colin Kaepernick, Bill Ackman (Pershing Square) et Serena Williams devenir sponsors. Cependant, beaucoup de ces SPAC ont affiché des rendements décevants après la fusion.",
      real_world_example: "Virgin Galactic s'est fait connaître du public via un SPAC en 2019 (Social Capital Hedosophia). Cependant, depuis le de-SPAC, l'action a chuté de 99% de son pic, décevant les investisseurs publics tandis que les sponsors avaient déjà capté leur valeur."
    },
    {
      id: "cbdc",
      title_fr: "Monnaies numériques des banques centrales (CBDC)",
      title_en: "Central Bank Digital Currencies (CBDC)",
      category: "H",
      subcategory: "Digital Finance",
      difficulty: 3,
      prerequisites: ["banques_centrales", "creation_monetaire"],
      definition_fr: "Les monnaies numériques des banques centrales (CBDC pour Central Bank Digital Currency) sont des versions numériques des monnaies fiduciaires classiques, émises et contrôlées directement par les banques centrales. Contrairement aux cryptomonnaies décentralisées comme Bitcoin, une CBDC reste une monnaie d'État avec la garantie et la régulation d'une banque centrale. Il existe deux types principaux de CBDC : les CBDC de détail (retail CBDC), accessibles aux individus comme remplaçant numérique des billets et pièces, et les CBDC de gros (wholesale CBDC), utilisées par les banques et institutions pour les règlements interbancaires. La Chine a lancé l'e-yuan (Digital Currency Electronic Payment, DCEP) qui est le plus avancé au monde, testé massivement depuis 2020 et utilisé pour les transactions commerciales et les salaires. La Banque centrale européenne prépare l'euro numérique pour 2026-2027. Les CBDC offrent des avantages : augmentation de l'efficacité des paiements, réduction des coûts de transaction, meilleure transmission de la politique monétaire. Cependant, les CBDC soulèvent d'énormes préoccupations : perte de vie privée (traçabilité complète des transactions), contrôle gouvernemental excessif (gels de compte, surveillance), risque de substitution des dépôts bancaires par des CBDC (disintermediation), et implications géopolitiques (la Chine pourrait utiliser l'e-yuan pour contester la domination du dollar américain). La transition vers les CBDC reste complexe car elle nécessite une infrastructure numérique robuste et un changement culturel majeur.",
      definition_en: "Central Bank Digital Currencies (CBDC) are digital versions of classic fiat currencies, issued and controlled directly by central banks. Unlike decentralized cryptocurrencies like Bitcoin, a CBDC remains a state currency with the guarantee and regulation of a central bank. There are two main types of CBDC: retail CBDC, accessible to individuals as a digital replacement for cash, and wholesale CBDC, used by banks and institutions for interbank settlements. China launched the e-yuan (Digital Currency Electronic Payment, DCEP), the world's most advanced, extensively tested since 2020 and used for commercial transactions and wages. The European Central Bank is preparing the digital euro for 2026-2027. CBDCs offer advantages: increased payment efficiency, reduced transaction costs, better monetary policy transmission. However, CBDCs raise enormous concerns: loss of privacy (complete transaction traceability), excessive government control (account freezing, surveillance), risk of substitution of bank deposits by CBDC (disintermediation), and geopolitical implications (China could use the e-yuan to challenge US dollar dominance). The transition to CBDCs remains complex as it requires robust digital infrastructure and major cultural change.",
      key_terms: [
        { fr: "CBDC", en: "CBDC" },
        { fr: "e-yuan", en: "e-yuan" },
        { fr: "CBDC de détail", en: "retail CBDC" },
        { fr: "CBDC de gros", en: "wholesale CBDC" },
        { fr: "disintermediation", en: "disintermediation" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel pays a lancé la CBDC la plus avancée?",
          question_en: "Which country launched the most advanced CBDC?",
          options: ["États-Unis", "Chine", "Zone euro", "Japon"],
          correct: 1,
          explanation_fr: "La Chine a lancé l'e-yuan (DCEP), la CBDC la plus avancée au monde, testée massivement depuis 2020.",
          explanation_en: "China launched the e-yuan (DCEP), the world's most advanced CBDC, extensively tested since 2020."
        },
        {
          type: "vrai_faux",
          statement_fr: "Les CBDC offrent une complete vie privée dans les transactions.",
          statement_en: "CBDCs offer complete privacy in transactions.",
          correct: false,
          explanation_fr: "Faux. Les CBDC permettent une traçabilité complète de toutes les transactions, levant des préoccupations majeures sur la vie privée.",
          explanation_en: "False. CBDCs enable complete traceability of all transactions, raising major privacy concerns."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "Retail CBDC", left_en: "Retail CBDC", right_fr: "Utilisée par les particuliers", right_en: "Used by individuals" },
            { left_fr: "Wholesale CBDC", left_en: "Wholesale CBDC", right_fr: "Utilisée par les banques", right_en: "Used by banks" },
            { left_fr: "Disintermediation", left_en: "Disintermediation", right_fr: "Remplacement des dépôts bancaires", right_en: "Replacement of bank deposits" }
          ]
        }
      ],
      fun_fact: "L'e-yuan chinois est programmable : la banque centrale peut ajouter des restrictions comme 'cet e-yuan ne peut être dépensé que dans le secteur de l'alimentation' ou expirer après une date. Cela donne au gouvernement un contrôle sans précédent sur la monnaie.",
      real_world_example: "En 2022, le Canada a considéré l'utilisation d'une CBDC pour geler les comptes des manifestants anti-restrictions COVID. Bien qu'abandonnée, cette episode a montré le potentiel de contrôle politique des CBDC."
    },
    {
      id: "algo_trading",
      title_fr: "Trading algorithmique (Algo Trading)",
      title_en: "Algorithmic Trading (Algo Trading)",
      category: "H",
      subcategory: "Market Technology",
      difficulty: 4,
      prerequisites: ["analyse_technique"],
      definition_fr: "Le trading algorithmique (algo trading) est le processus d'utilisation d'algorithmes informatiques pour exécuter automatiquement des ordres de bourse basés sur des critères prédéfinis, sans intervention manuelle. Les algorithmes analysent les données de marché, identifient les opportunités et exécutent les transactions à des vitesses impossibles pour les humains (millisecondes à microsecondes). Le trading haute fréquence (HFT) est un sous-segment du algo trading où les algorithmes effectuent des milliers d'ordres par seconde, exploitant des inefficacités microscopiques du marché. Le 'latency arbitrage' consiste à exploiter les délais de transmission de l'information entre différents marchés ou venues d'échange : si une action est cotée sur deux bourses, un algorithme ultra-rapide peut acheter sur la bourse la moins chère et vendre sur la plus chère avant que l'information ne se propage. Le market making algorithmique fournit de la liquidité en plaçant continu des ordres d'achat et vente très proches du prix, capturant le spread. La co-location est une pratique où les traders louent des serveurs à proximité des serveurs de l'échange pour minimiser la latence. Le flash crash du 6 mai 2010 a montré les risques du algo trading : le S&P 500 a chuté de 1.000 points (9%) en minutes avant de revenir, causé par des algorithmes défaillants qui ont déclenché une cascade de vendeurs. Depuis, la SEC a imposé des règles de coupe-circuit et des tests de stress. Le algo trading représente actuellement 60-73% du volume des transactions aux États-Unis, dominant les marchés. Les critiques pointent que le algo trading amplifie la volatilité, réduit la stabilité du marché et crée une course à la technologie coûteuse qui avantage les gros joueurs.",
      definition_en: "Algorithmic trading (algo trading) is the process of using computer algorithms to automatically execute stock orders based on predefined criteria, without manual intervention. Algorithms analyze market data, identify opportunities, and execute trades at speeds impossible for humans (milliseconds to microseconds). High-Frequency Trading (HFT) is a sub-segment of algo trading where algorithms perform thousands of orders per second, exploiting microscopic market inefficiencies. 'Latency arbitrage' involves exploiting information transmission delays between different markets or exchanges: if a stock trades on two exchanges, an ultra-fast algorithm can buy on the cheaper exchange and sell on the more expensive one before information spreads. Algorithmic market making provides liquidity by continuously placing buy and sell orders very close to the price, capturing the spread. Co-location is a practice where traders rent servers near exchange servers to minimize latency. The May 6, 2010 flash crash demonstrated algo trading risks: the S&P 500 fell 1,000 points (9%) in minutes before recovering, caused by failing algorithms triggering a cascade of sellers. Since then, the SEC has imposed circuit breaker rules and stress tests. Algo trading currently represents 60-73% of US trading volume, dominating markets. Critics point out that algo trading amplifies volatility, reduces market stability, and creates a costly technology race favoring large players.",
      key_terms: [
        { fr: "trading algorithmique", en: "algorithmic trading" },
        { fr: "trading haute fréquence (HFT)", en: "high-frequency trading (HFT)" },
        { fr: "latency arbitrage", en: "latency arbitrage" },
        { fr: "market making", en: "market making" },
        { fr: "co-location", en: "co-location" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quel événement a montré les risques majeurs du algo trading?",
          question_en: "Which event demonstrated major risks of algo trading?",
          options: [
            "Crise de 2008",
            "Flash crash du 6 mai 2010",
            "Crise COVID-19 2020",
            "Krach de 1987"
          ],
          correct: 1,
          explanation_fr: "Le flash crash du 6 mai 2010 a montré comment les algorithmes défaillants pouvaient déclencher une cascade de ventes et une volatilité extrême.",
          explanation_en: "The May 6, 2010 flash crash showed how failing algorithms could trigger a cascade of sales and extreme volatility."
        },
        {
          type: "vrai_faux",
          statement_fr: "Le algo trading représente moins de 10% du volume des transactions actuelles.",
          statement_en: "Algo trading represents less than 10% of current trading volume.",
          correct: false,
          explanation_fr: "Faux. Le algo trading représente actuellement 60-73% du volume des transactions aux États-Unis, dominant les marchés.",
          explanation_en: "False. Algo trading currently represents 60-73% of US trading volume, dominating markets."
        },
        {
          type: "scenario",
          scenario_fr: "Un algorithme détecte qu'une action est cotée 100$ sur l'échange A et 100.01$ sur l'échange B. Il achète 1.000 actions sur A et vend sur B. Combien gagne l'algorithme?",
          scenario_en: "An algorithm detects that a stock is quoted at $100 on exchange A and $100.01 on exchange B. It buys 1,000 shares on A and sells on B. How much does the algorithm make?"
        },
        {
          type: "texte_trous",
          text_fr: "Le trading haute fréquence (HFT) est un type de _____ qui exécute des milliers d'ordres par _____. La technique du _____ exploite les délais de transmission entre marchés. La _____ est une pratique où les traders louent des serveurs près des serveurs de l'échange.",
          text_en: "High-frequency trading (HFT) is a type of _____ that executes thousands of orders per _____. _____ exploits transmission delays between markets. _____ is a practice where traders rent servers near exchange servers.",
          blanks: [
            { answer_fr: "algo trading", answer_en: "algo trading" },
            { answer_fr: "seconde", answer_en: "second" },
            { answer_fr: "latency arbitrage", answer_en: "latency arbitrage" },
            { answer_fr: "Co-location", answer_en: "Co-location" }
          ]
        }
      ],
      fun_fact: "Les meilleures firmes de HFT dépensent des millions pour obtenir une latence plus basse de quelques microsecondes. Certaines ont creusé des tunnels souterrains ou loué des routes privées pour les cables optiques pour gagner quelques nanosecondes par rapport à leurs concurrents.",
      real_world_example: "En 2021, une analyse a montré que Citadel Securities, l'une des plus grandes firmes de market making algorithmique, exécutait environ 400 millions d'ordres par jour, générant des spreads minuscules (centièmes de cent) mais cumulativement énormes. Pendant ce temps, les investisseurs retail paient toujours des spreads plus larges."
    },

    // ========== CATEGORY I: PRATIQUES ILLÉGALES / ZONES GRISES ==========
    {
      id: "schema_ponzi",
      title_fr: "Schéma de Ponzi",
      title_en: "Ponzi Scheme",
      category: "I",
      subcategory: "Fraud",
      difficulty: 2,
      prerequisites: [],
      definition_fr: "Un schéma de Ponzi (ou 'pyramide financière') est une arnaque qui crée une illusion de rendements impressionnants en utilisant l'argent des nouveaux investisseurs pour payer les rendements promis aux anciens investisseurs. Le schéma fonctionne comme suit : un promoteur promet des rendements anormalement élevés et garantis (par exemple 20% annuels), impossibles à obtenir sur les marchés légitimes. Les premiers investisseurs reçoivent effectivement leurs rendements promis, créant une confiance et une réputation trompeuse. Cette succès attire de nouveaux investisseurs, dont l'argent paie les rendements des anciens, créant une pyramide. Tant que de nouveaux investisseurs arrivent, le schéma fonctionne. Cependant, puisqu'il n'y a pas de vrai rendement généré (ou très peu), la croissance ralentit inévitablement. Quand le flux de nouveaux investisseurs sèche, le schéma s'écroule, et les derniers investisseurs perdent tout. Le terme 'Ponzi' vient de Charles Ponzi qui a exécuté une arnaque célèbre en 1920 avec des timbres-poste. Bernard Madoff a géré le plus grand schéma de Ponzi de l'histoire, volant environ 65 milliards de dollars aux investisseurs pendant 17 ans, s'effondrant en 2008. Les signes d'alerte d'un schéma de Ponzi : rendements constants inprévisibles, pression pour recruter de nouveaux investisseurs, manque de transparence, reluctance à fournir des documents, promesses de revenus garantis.",
      definition_en: "A Ponzi scheme (or 'financial pyramid') is a scam that creates an illusion of impressive returns by using money from new investors to pay promised returns to old investors. The scheme works as follows: a promoter promises abnormally high and guaranteed returns (e.g., 20% annually), impossible to obtain on legitimate markets. Early investors actually receive their promised returns, creating misleading trust and reputation. This success attracts new investors, whose money pays the returns of the old ones, creating a pyramid. As long as new investors arrive, the scheme works. However, since no real return is generated (or very little), growth inevitably slows. When new investor flow dries up, the scheme collapses, and last investors lose everything. The term 'Ponzi' comes from Charles Ponzi who executed a famous scam in 1920 with postage stamps. Bernard Madoff ran the largest Ponzi scheme in history, stealing approximately 65 billion dollars from investors over 17 years, collapsing in 2008. Red flags for a Ponzi scheme: consistent unrealistic returns, pressure to recruit new investors, lack of transparency, reluctance to provide documents, promises of guaranteed income.",
      key_terms: [
        { fr: "pyramide financière", en: "financial pyramid" },
        { fr: "rendements garantis", en: "guaranteed returns" },
        { fr: "Charles Ponzi", en: "Charles Ponzi" },
        { fr: "Bernard Madoff", en: "Bernard Madoff" },
        { fr: "signes d'alerte", en: "red flags" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Comment un schéma de Ponzi paie-t-il les rendements promis?",
          question_en: "How does a Ponzi scheme pay promised returns?",
          options: [
            "À partir de revenus réels d'investissements",
            "À partir de l'argent des nouveaux investisseurs",
            "À partir des emprunts auprès des banques",
            "À partir des ventes d'actifs"
          ],
          correct: 1,
          explanation_fr: "Un schéma de Ponzi utilise l'argent des nouveaux investisseurs pour payer les rendements des anciens, sans générer de vrai rendement.",
          explanation_en: "A Ponzi scheme uses money from new investors to pay returns to old ones, without generating real returns."
        },
        {
          type: "vrai_faux",
          statement_fr: "Un schéma de Ponzi peut fonctionner indéfiniment tant qu'il y a une croissance continue.",
          statement_en: "A Ponzi scheme can operate indefinitely as long as there is continuous growth.",
          correct: false,
          explanation_fr: "Faux. Le schéma s'effondre inévitablement quand la croissance ralentit ou que le flux de nouveaux investisseurs sèche.",
          explanation_en: "False. The scheme inevitably collapses when growth slows or new investor flow dries up."
        },
        {
          type: "association",
          pairs: [
            { left_fr: "Charles Ponzi", left_en: "Charles Ponzi", right_fr: "Arnaque des timbres-poste 1920", right_en: "Postage stamp scam 1920" },
            { left_fr: "Bernard Madoff", left_en: "Bernard Madoff", right_fr: "65 milliards $ volés", right_en: "$65 billion stolen" },
            { left_fr: "Signes d'alerte", left_en: "Red flags", right_fr: "Rendements inprévisibles, manque de transparence", right_en: "Unrealistic returns, lack of transparency" }
          ]
        },
        {
          type: "scenario",
          scenario_fr: "Un investisseur vous propose un placement avec 15% de rendement annuel garanti, sans risque. C'est un schéma de Ponzi? Pourquoi?",
          scenario_en: "An investor offers you an investment with 15% guaranteed annual return, risk-free. Is this a Ponzi scheme? Why?",
          answer_fr: "Très probablement. Les rendements sans risque n'existent pas sur les marchés légitimes. 15% garanti est un signe d'alerte majeur. Les obligations sûres (bons du Trésor) rapportent 4-5%, pas 15%."
        }
      ],
      fun_fact: "Bernard Madoff a réussi à frauder pendant 17 ans en utilisant une stratégie simple : il offrait des rendements constants (stable) mais modérément élevés (environ 10-12%), ce qui les rendait plausibles aux yeux des investisseurs sophistiqués. Il a même eu une crédibilité suffisante pour être nommé au conseil de la NASDAQ.",
      real_world_example: "En 2020, OneCoin, une cryptomonnaie frauduleuse, s'est effrondrée après avoir arnaqué environ 4 milliards de dollars. La fondatrice Ruja Ignatova, surnommée 'The Crypto Queen', a promis des rendements astronomiques basés sur une cryptomonnaie fictive."
    },
    {
      id: "pump_dump",
      title_fr: "Manipulation de cours (Pump & Dump)",
      title_en: "Market Manipulation (Pump & Dump)",
      category: "I",
      subcategory: "Fraud",
      difficulty: 2,
      prerequisites: ["actions"],
      definition_fr: "Le pump & dump (littéralement 'gonfler et jeter') est une stratégie de manipulation de cours où des participants gonflent artificiellement le prix d'une action (généralement une petite capitalisation ou penny stock), puis la vendent massivement une fois le prix élevé, profitant du déclin. Le processus commence avec une 'pompe' : les manipulateurs, utilisant des coordinations secrètes ou des réseaux sociaux, achètent une action à faible capitalisation et diffusent des informations trompeuses, des rumeurs ou des exagérations pour attirer les investisseurs retail enthousiastes. À mesure que plus d'investisseurs achètent (FOMO - 'fear of missing out'), le prix monte. Une fois que le prix atteint un sommet et que l'intérêt public diminue, les manipulateurs 'dumpy' (vendent massivement), encaissant leurs profits et laissant les derniers investisseurs avec des pertes énormes. Les penny stocks (actions à moins de 5$) sont les cibles favorites car elles ont une faible liquidité, peu d'analyse d'experts et une volatilité extrême. Les réseaux sociaux, en particulier Discord, Telegram, et Twitter, ont rendu le pump & dump plus facile et plus courant. Le film 'The Wolf of Wall Street' (2013) immortalise cette pratique : Jordan Belfort utilisait des salles d'appels pour faire du pump & dump sur des penny stocks. Techniquement, le pump & dump est illégal en tant que manipulation de marché, mais les auteurs utilisent souvent l'anonymat des réseaux sociaux et des comptes de trading offshore pour éviter la détection. La SEC poursuit activement ces cas, mais les preuves sont souvent difficiles à établir.",
      definition_en: "Pump & dump (literally 'inflate and throw') is a price manipulation strategy where participants artificially inflate a stock price (usually a small cap or penny stock), then sell it in bulk once the price is high, profiting from the decline. The process begins with a 'pump': manipulators, using secret coordination or social media, buy a low-cap stock and spread misleading information, rumors, or exaggerations to attract enthusiastic retail investors. As more investors buy (FOMO - 'fear of missing out'), the price rises. Once the price reaches a peak and public interest wanes, manipulators 'dump' (sell in bulk), cashing their profits and leaving last investors with huge losses. Penny stocks (stocks below $5) are favorite targets because they have low liquidity, little expert analysis, and extreme volatility. Social media, particularly Discord, Telegram, and Twitter, has made pump & dump easier and more common. The movie 'The Wolf of Wall Street' (2013) immortalizes this practice: Jordan Belfort used boiler rooms to pump & dump penny stocks. Technically, pump & dump is illegal as market manipulation, but perpetrators often use social media anonymity and offshore trading accounts to avoid detection. The SEC actively prosecutes these cases, but evidence is often difficult to establish.",
      key_terms: [
        { fr: "pump & dump", en: "pump & dump" },
        { fr: "penny stock", en: "penny stock" },
        { fr: "FOMO", en: "FOMO" },
        { fr: "manipulation de marché", en: "market manipulation" },
        { fr: "réseaux sociaux", en: "social media" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quelle est la première étape d'un pump & dump?",
          question_en: "What is the first step in a pump & dump scheme?",
          options: [
            "Vendre massivement l'action",
            "Acheter l'action et diffuser des informations trompeuses",
            "Payer les influenceurs pour promouvoir",
            "Acheter des obligations du gouvernement"
          ],
          correct: 1,
          explanation_fr: "La première étape (la 'pump') est d'acheter l'action et de diffuser des informations trompeuses pour augmenter le prix.",
          explanation_en: "The first step (the 'pump') is to buy the stock and spread misleading information to increase the price."
        },
        {
          type: "vrai_faux",
          statement_fr: "Les penny stocks sont rarement les cibles du pump & dump.",
          statement_en: "Penny stocks are rarely targets for pump & dump schemes.",
          correct: false,
          explanation_fr: "Faux. Les penny stocks sont les cibles favorites car elles ont une faible liquidité et une volatilité extrême.",
          explanation_en: "False. Penny stocks are favorite targets because they have low liquidity and extreme volatility."
        },
        {
          type: "scenario",
          scenario_fr: "Un message Discord dit 'Action XYZ va exploser! Achetez maintenant avant le grand annonce!' Qu'est-ce que c'est?",
          scenario_en: "A Discord message says 'Stock XYZ is going to explode! Buy now before the big announcement!' What is this?",
          answer_fr: "Un potentiel pump & dump. Les signes d'alerte : promesses d'augmentation de prix, pression d'acheter rapidement, manque de fondamentaux clairs, diffusion sur réseaux sociaux."
        }
      ],
      fun_fact: "Le film 'The Wolf of Wall Street' était basé sur la vie réelle de Jordan Belfort, qui a admis avoir participé à des pump & dump massifs. Il a purgé 22 mois de prison et paie toujours des amendes pour les fraudes.",
      real_world_example: "En 2021, le subreddit r/WallStreetBets a organisé (involontairement ou pas) un pump massif de GameStop et AMC, non pas pour arnaquer mais pour contrer les short-sellers. Bien que techniquement différent du pump & dump traditionnel, c'est montré comment les réseaux sociaux peuvent coordonner des mouvements de prix massifs."
    },
    {
      id: "manipulation_libor",
      title_fr: "Scandale de manipulation du LIBOR",
      title_en: "LIBOR Manipulation Scandal",
      category: "I",
      subcategory: "Fixed Income Fraud",
      difficulty: 3,
      prerequisites: ["obligations", "taux_directeur"],
      definition_fr: "Le LIBOR (London Interbank Offered Rate) est le taux d'intérêt de référence auquel les grandes banques se prêtent mutuellement de l'argent à court terme sur le marché interbancaire. Pendant plus de 30 ans, le LIBOR a servi de base pour fixer le taux d'intérêt de plus de 350 trillions de dollars d'instruments financiers mondialement : hypothèques, obligations, dérivés, swaps de taux. Le LIBOR était calculé quotidiennement comme une moyenne des taux déclarés par 16 grandes banques partenaires (panel banks), avec la moyenne haute et basse supprimée. En 2012, le scandale a éclaté : des enquêtes ont révélé que depuis au moins 2005, les traders et les banquiers de plusieurs banques d'investissement (Barclays, UBS, RBS, HSBC, Citigroup, JP Morgan Chase, et d'autres) manipulaient régulièrement le LIBOR en déclarant des taux faux pour avantager leurs propres positions de trading ou celles de leurs collègues. Par exemple, un trader holding des contrats de dérivés valorisés au LIBOR pouvait demander à un collègue à la section LIBOR de reporter un taux plus élevé pour augmenter la valeur de ses dérivés. Cette fixation truquée affectait directement les intérêts payés par les millions de consommateurs et entreprises ayant des prêts ou investissements indexés au LIBOR. L'impact estimé : des milliards de dollars transférés des emprunteurs vers les banques et traders. Les pénalités ont été massives : Barclays a payé 200 millions de livres sterling à la FCA, UBS 1.5 milliards de dollars au total (FBI, Autorités suisses, et autres), RBS 612 millions de dollars. Des traders ont reçu des peines de prison. Suite au scandale, le LIBOR a été progressivement supprimé et remplacé par le SOFR (Secured Overnight Financing Rate), un taux basé sur les transactions réelles plutôt que sur les déclarations.",
      definition_en: "LIBOR (London Interbank Offered Rate) is the reference interest rate at which major banks lend to each other short-term money on the interbank market. For more than 30 years, LIBOR served as the basis for setting interest rates on more than 350 trillion dollars of financial instruments globally: mortgages, bonds, derivatives, rate swaps. LIBOR was calculated daily as an average of rates reported by 16 major partner banks, with the highest and lowest average removed. In 2012, the scandal broke: investigations revealed that since at least 2005, traders and bankers at several investment banks (Barclays, UBS, RBS, HSBC, Citigroup, JP Morgan Chase, and others) regularly manipulated LIBOR by reporting false rates to benefit their own trading positions or those of colleagues. For example, a trader holding derivatives priced in LIBOR could ask a colleague in the LIBOR section to report a higher rate to increase the value of his derivatives. This fraudulent fixing directly affected the interest paid by millions of consumers and businesses with loans or investments indexed to LIBOR. Estimated impact: billions of dollars transferred from borrowers to banks and traders. Penalties were massive: Barclays paid £200 million to the FCA, UBS $1.5 billion total (FBI, Swiss Authorities, and others), RBS $612 million. Traders received prison sentences. Following the scandal, LIBOR was gradually phased out and replaced by SOFR (Secured Overnight Financing Rate), a rate based on actual transactions rather than declarations.",
      key_terms: [
        { fr: "LIBOR", en: "LIBOR" },
        { fr: "taux d'intérêt de référence", en: "benchmark interest rate" },
        { fr: "fixation truquée", en: "fraudulent fixing" },
        { fr: "SOFR", en: "SOFR" },
        { fr: "manipulation", en: "manipulation" }
      ],
      exercises: [
        {
          type: "timeline",
          events: [
            { year: 1984, event_fr: "Création du LIBOR", event_en: "LIBOR creation" },
            { year: 2005, event_fr: "Manipulations début (estimé)", event_en: "Manipulations begin (estimated)" },
            { year: 2012, event_fr: "Scandale exposé publiquement", event_en: "Scandal exposed publicly" },
            { year: 2021, event_fr: "Suppression progressive du LIBOR", event_en: "LIBOR phase-out begins" }
          ]
        },
        {
          type: "qcm",
          question_fr: "Combien de dollars d'instruments financiers étaient indexés au LIBOR?",
          question_en: "How many dollars of financial instruments were indexed to LIBOR?",
          options: [
            "35 trillions",
            "350 trillions",
            "3.5 trillions",
            "3500 trillions"
          ],
          correct: 1,
          explanation_fr: "Plus de 350 trillions de dollars d'instruments mondiaux étaient basés sur le LIBOR.",
          explanation_en: "More than 350 trillion dollars of global instruments were based on LIBOR."
        },
        {
          type: "scenario",
          scenario_fr: "Un trader détient 10 millions de dollars de dérivés valorisés au LIBOR. Il demande à un collègue de déclarer un LIBOR 0.1% plus élevé. Quel est le gain du trader?",
          scenario_en: "A trader holds $10 million in derivatives valued at LIBOR. He asks a colleague to report LIBOR 0.1% higher. What is the trader's gain?",
          answer_fr: "10 millions × 0.1% = 10,000 dollars de gain immédiat. Cela semble petit, mais multiplié par 350 trillions d'instruments et des années de manipulation, c'est des milliards."
        }
      ],
      fun_fact: "Le scandale du LIBOR s'est découvert par accident : un 'whistleblower' (lanceur d'alerte) a enregistré des conversations où les traders demandaient explicitement à la section LIBOR d'ajuster les taux.",
      real_world_example: "Une particulière avec un prêt hypothécaire indexé au LIBOR a découvert qu'elle payait 0.3% d'intérêt supplémentaire en raison de la manipulation du LIBOR. Multipliée par 25 années de prêt et des millions de emprunteurs, c'est des milliards transférés aux banques."
    },
    {
      id: "front_running",
      title_fr: "Front-Running (Délit d'initiés avancé)",
      title_en: "Front-Running (Advanced Insider Trading)",
      category: "I",
      subcategory: "Market Abuse",
      difficulty: 3,
      prerequisites: ["actions"],
      definition_fr: "Le front-running est une pratique frauduleuse où un trader ou intermédiaire (typiquement un broker-dealer ou banquier) utilise des informations non-publiques ou confidentielles des clients pour placer des ordres pour son propre compte avant d'exécuter les ordres clients importants. L'avantage : si un client demande au broker d'acheter une grande quantité d'une action, le broker sait que cet achat augmentera le prix. Le broker place d'abord sa propre ordre d'achat (front-run), puis exécute l'ordre client, ce qui fait augmenter le prix. Le broker vend ensuite son action à profit avant que le prix ne redescende. C'est un vol direct de la part du broker : il utilise la connaissance préalable du client pour se profiter à son détriment. Le front-running est techniquement illégal selon la SEC et FINRA (pour les valeurs mobilières), mais les preuves sont difficiles à établir car les ordres semblent 'normaux' et les délais peuvent être infinitésimaux. Le trading haute fréquence a amplifié le front-running en microsecondes : certains argue que le HFT c'est du front-running à haute vitesse. Pendant les périodes de haute volatilité (crashes, nouvelles importantes), le front-running devient plus courant et plus lucratif. Les cas célèbres incluent les traders de banques d'investissement qui plaçaient des ordres avant que les données économiques majeures ne soient publiées. La régulation exige que les brokers maintiennent une séparation stricte (Chinese walls) entre leurs opérations propriétaires (trading pour propre compte) et leurs opérations clients.",
      definition_en: "Front-running is a fraudulent practice where a trader or intermediary (typically a broker-dealer or banker) uses non-public or confidential client information to place orders for their own account before executing large client orders. The advantage: if a client asks a broker to buy a large quantity of a stock, the broker knows that this purchase will increase the price. The broker first places their own buy order (front-runs), then executes the client order, which increases the price. The broker then sells their stock for profit before the price falls back. It's direct theft by the broker: they use advance knowledge of the client to profit at their expense. Front-running is technically illegal under the SEC and FINRA (for securities), but evidence is difficult to establish because orders appear 'normal' and timing can be infinitesimal. High-frequency trading has amplified front-running in microseconds: some argue HFT is front-running at high speed. During periods of high volatility (crashes, major news), front-running becomes more common and more profitable. Famous cases include investment bank traders placing orders before major economic data is released. Regulations require brokers to maintain strict separation (Chinese walls) between their proprietary operations (trading for own account) and client operations.",
      key_terms: [
        { fr: "front-running", en: "front-running" },
        { fr: "information confidentielle", en: "confidential information" },
        { fr: "broker-dealer", en: "broker-dealer" },
        { fr: "murs de feu (Chinese walls)", en: "Chinese walls" },
        { fr: "délit d'initiés", en: "insider trading" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Qu'est-ce que le front-running?",
          question_en: "What is front-running?",
          options: [
            "Acheter une action avant sa notification de dividende",
            "Utiliser l'info confidentiels client pour trader avant lui",
            "Vendre une action avant une baisse de prix",
            "Acheter des options deep-in-the-money"
          ],
          correct: 1,
          explanation_fr: "Le front-running consiste à utiliser des informations confidentielles client pour placer ses propres ordres avant d'exécuter l'ordre client.",
          explanation_en: "Front-running consists of using confidential client information to place your own orders before executing the client's order."
        },
        {
          type: "scenario",
          scenario_fr: "Un broker reçoit un ordre client d'acheter 1 million d'actions à 100$. Le broker achète d'abord 100,000 actions à 99.50$ pour lui-même, puis exécute l'ordre client (qui augmente le prix à 101$). Le broker vend sa position à 101$. Combien gagne-t-il?",
          scenario_en: "A broker receives a client order to buy 1 million shares at $100. The broker first buys 100,000 shares at $99.50 for himself, then executes the client order (which increases price to $101). The broker sells his position at $101. How much does he make?",
          answer_fr: "Gain = (101$ - 99.50$) × 100,000 = 150,000 dollars. C'est du vol direct au dépens du client."
        },
        {
          type: "qcm",
          question_fr: "Un courtier apprend qu'un gros client va passer un ordre d'achat massif sur une action. Il achète cette action pour son propre compte avant d'exécuter l'ordre du client. De quelle pratique s'agit-il ?",
          question_en: "A broker learns that a large client will place a massive buy order on a stock. He buys that stock for his own account before executing the client's order. What practice is this?",
          options: [
            "Front running",
            "Délit d'initié",
            "Pump and dump",
            "Spoofing"
          ],
          options_en: [
            "Front running",
            "Insider trading",
            "Pump and dump",
            "Spoofing"
          ],
          correct: 0,
          explanation_fr: "Le front running consiste à passer un ordre pour son propre compte en anticipant l'impact sur le prix d'un ordre client connu. C'est différent du délit d'initié qui concerne des informations non publiques de l'entreprise.",
          explanation_en: "Front running consists of placing an order for one's own account while anticipating the price impact of a known client order. This differs from insider trading, which involves non-public company information."
        }
      ],
      fun_fact: "Le term 'Chinese walls' (murs de feu) pour désigner la séparation entre les divisions a une origine controversée : certains suggèrent que c'est originaire du mur de la Chine comme symbole d'une barrière impénétrable, bien que le terme soit maintenant considéré comme potentiellement offensif.",
      real_world_example: "En 2016, un trader de JPMorgan Chase a admis avoir fait du front-running en utilisant des informations de clients. Il a causé des gains de millions de dollars au dépens des clients. La banque a reçu des amendes et le trader a purgé une peine de prison."
    },
    {
      id: "fraude_comptable",
      title_fr: "Fraude comptable",
      title_en: "Accounting Fraud",
      category: "I",
      subcategory: "Corporate Fraud",
      difficulty: 3,
      prerequisites: ["bilan", "compte_resultat"],
      definition_fr: "La fraude comptable est la manipulation intentionnelle des états financiers d'une entreprise pour dissimuler les vraies performances, masquer des pertes, ou créer une illusion de rentabilité. Les méthodes incluent : survaluation des actifs, sous-estimation des passifs, reconnaissance précoce de revenus (les enregistrer avant qu'ils ne soient réalisés), création d'entités offshore pour cacher des dettes, et destruction de documents. Enron (2001) est le cas classique : la société énergétique basée au Texas utilisait des 'special purpose entities' (SPE) pour cacher les pertes d'investissements échoués. Le PDG Jeffrey Skilling et le directeur financier Andrew Fastow ont truqué les chiffres énormément. Enron utilisait aussi le 'mark-to-market' (valorisation au marché) de manière agressive : prendre les profits immédiatement sur les contrats à long terme basés sur une projection de prix futurs, à la place de comptabiliser les revenus réels. Une fois découvert, Enron s'est effondré, entraînant la faillite de la firme comptable Arthur Andersen (qui avait avalisé les fraudes). Wirecard, une startup allemande de paiements, a maquillé ses comptes de 1.9 milliards d'euros fictifs (prétendument dans un compte Asiatique qui n'a jamais été audité), fraudant les investisseurs et donnant une capitalisation boursière fausse de 28 milliards d'euros avant le crash en 2020. Parmalat, l'empire alimentaire italien, avait inventé 4 milliards d'euros fictifs en comptes en Cayman Islands, créant le plus gros scandale comptable en Europe avant Wirecard. Les drapaux rouges (red flags) incluent : croissance d'earnings trop constante, impossibilité à expliquer comment les revenus sont générés, changements fréquents de comptables/auditeurs, révisions nombreuses, et gestion excessivement agressive des estimations. La Loi Sarbanes-Oxley (SOX, 2002) après Enron a renforcé l'obligation des auditeurs et des CEOs de certifier l'exactitude des états financiers et d'établir des contrôles internes.",
      definition_en: "Accounting fraud is the intentional manipulation of a company's financial statements to hide true performance, conceal losses, or create an illusion of profitability. Methods include: asset overvaluation, liability underestimation, premature revenue recognition (recording before realization), creation of offshore entities to hide debt, and document destruction. Enron (2001) is the textbook case: the Texas-based energy company used 'special purpose entities' (SPE) to hide losses from failed investments. CEO Jeffrey Skilling and CFO Andrew Fastow massively falsified figures. Enron also aggressively used 'mark-to-market' accounting: take profits immediately on long-term contracts based on future price projections, instead of recording actual revenue. Once discovered, Enron collapsed, bringing down accounting firm Arthur Andersen (which had endorsed the fraud). Wirecard, a German payments startup, falsified 1.9 billion euros of fictitious accounts (purportedly in an Asian account never audited), defrauding investors and creating a false 28 billion euro market cap before the 2020 crash. Parmalat, the Italian food empire, invented 4 billion euros in fake accounts in Cayman Islands, creating Europe's biggest accounting scandal before Wirecard. Red flags include: excessively consistent earnings growth, inability to explain how revenues are generated, frequent changes of accountants/auditors, numerous revisions, and overly aggressive management of estimates. The Sarbanes-Oxley Act (SOX, 2002) after Enron strengthened auditors' and CEOs' obligation to certify financial statement accuracy and establish internal controls.",
      key_terms: [
        { fr: "fraude comptable", en: "accounting fraud" },
        { fr: "Enron", en: "Enron" },
        { fr: "mark-to-market", en: "mark-to-market" },
        { fr: "Special Purpose Entity (SPE)", en: "Special Purpose Entity (SPE)" },
        { fr: "Wirecard", en: "Wirecard" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Quelle technique frauduleuse Enron utilisait-elle?",
          question_en: "What fraudulent technique did Enron use?",
          options: [
            "Sous-estimation des revenus",
            "Utilisation de special purpose entities pour cacher des pertes",
            "Suppression de la dette totale",
            "Réduction artificielle des coûts"
          ],
          correct: 1,
          explanation_fr: "Enron créait des SPE (entités à usage spécial) pour cacher les pertes d'investissements échoués en dehors du bilan principal.",
          explanation_en: "Enron created SPEs (special purpose entities) to hide losses from failed investments outside the main balance sheet."
        },
        {
          type: "vrai_faux",
          statement_fr: "La fraude comptable d'Enron n'a affecté que la compagnie, pas les auditeurs.",
          statement_en: "Enron's accounting fraud only affected the company, not the auditors.",
          correct: false,
          explanation_fr: "Faux. La firme comptable Arthur Andersen qui avait certifié les fraudes s'est aussi effondrée et a fermé ses portes.",
          explanation_en: "False. Accounting firm Arthur Andersen, which had certified the fraud, also collapsed and closed."
        },
        {
          type: "scenario",
          scenario_fr: "Une startup déclare des revenus croissants de 100% chaque année, mais ne peut pas expliquer comment elle génère l'argent. Les auditeurs ont changé trois fois en deux ans. Quels sont les drapaux rouges?",
          scenario_en: "A startup reports revenue growth of 100% every year but cannot explain how it generates the money. Auditors have changed three times in two years. What are the red flags?",
          answer_fr: "Croissance trop constante et improbable, incapacité à expliquer les revenus, changements fréquents d'auditeurs. Ces éléments suggèrent une fraude comptable probable."
        },
        {
          type: "texte_trous",
          text_fr: "_____ a utilisé 'special purpose entities' pour cacher les pertes. _____ a inventé 1.9 milliards fictifs. La loi _____ (2002) a renforcé la certification des états financiers après le scandale Enron.",
          text_en: "_____ used 'special purpose entities' to hide losses. _____ invented 1.9 billion fake accounts. The _____ Act (2002) strengthened financial statement certification after the Enron scandal.",
          blanks: [
            { answer_fr: "Enron", answer_en: "Enron" },
            { answer_fr: "Wirecard", answer_en: "Wirecard" },
            { answer_fr: "Sarbanes-Oxley (SOX)", answer_en: "Sarbanes-Oxley (SOX)" }
          ]
        }
      ],
      fun_fact: "Après le scandale Enron, les employés de l'entreprise ont perdu 1.3 milliards de dollars en valeur de stock dans leurs portefeuilles de retraite (401k), tandis que les executives ont rapidement vendu leurs actions avant que le public ne le sache.",
      real_world_example: "Wirecard était célébré en tant que 'Fintech la plus rapide en croissance' avant la fraude été exposée. Le scandale a entraîné la démission du PDG Markus Braun et du COO, la dévaluation complète du stock et des investigations criminelles."
    },
    {
      id: "naked_short",
      title_fr: "Vente à découvert nue (Naked Short)",
      title_en: "Naked Short Selling",
      category: "I",
      subcategory: "Market Manipulation",
      difficulty: 4,
      prerequisites: ["actions"],
      definition_fr: "La vente à découvert nue (naked short selling) est la pratique de vendre une action à découvert sans emprunter ou s'arranger pour emprunter l'action d'abord. Normalement, une vente à découvert fonctionne comme suit : 1) le trader emprunte une action à un tiers (typiquement via son broker), 2) il vend immédiatement l'action, 3) il la rachète ensuite plus tard à un prix plus bas, 4) il rend l'action à la source. Le short nu saute l'étape d'emprunt : le trader vend une action qu'il ne possède pas et ne peut pas emprunter. Techniquement, il crée une 'action fantôme' (phantom share) qui n'existe pas. Cela pose un problème de système : si trop d'actions fantômes sont vendues, le flottant (nombre d'actions disponibles à la vente) peut dépasser le nombre d'actions réellement émises, ce qui est impossible. Pourquoi c'est fait? Pour manipuler le prix : créer une pression de vente artificielle sans posséder ou emprunter l'action. Le régulateur américain (SEC) a imposé la 'Regulation SHO' (2005) pour restreindre les shorts nus, exigeant que le broker s'assure que l'action peut être empruntée avant la vente. Cependant, des failles existent : les 'fail-to-delivers' (FTD) permettent des délais de règlement et des positions fantômes d'exister légalement pendant des jours. GameStop 2021 a illustré les risques : des millions d'actions fictives de GameStop ont pu être vendues à découvert nu, surévalant le short intérêt déclaré. Quand les prix ont augmenté, les shorts nus se sont trouvés en position impossible, causant des 'short squeezes'. La SEC maintient une 'threshold list' d'actions ayant trop de FTD, mais l'application reste limitée.",
      definition_en: "Naked short selling is the practice of selling a stock short without first borrowing or arranging to borrow the stock. Normally, a short sale works as follows: 1) the trader borrows a stock from a third party (typically via their broker), 2) immediately sells the stock, 3) buys it back later at a lower price, 4) returns the stock to the source. A naked short skips the borrowing step: the trader sells a stock they don't own and can't borrow. Technically, it creates a 'phantom share' that doesn't exist. This poses a system problem: if too many phantom shares are sold, the float (number of shares available to sell) can exceed the number of shares actually issued, which is impossible. Why is it done? To manipulate price: create artificial selling pressure without owning or borrowing the stock. The US regulator (SEC) imposed 'Regulation SHO' (2005) to restrict naked shorts, requiring the broker to ensure the stock can be borrowed before sale. However, loopholes exist: 'fail-to-delivers' (FTD) allow settlement delays and phantom positions to exist legally for days. GameStop 2021 illustrated risks: millions of GameStop phantom shares could be sold short naked, overvaluing declared short interest. When prices rose, naked shorts found themselves in an impossible position, causing 'short squeezes'. The SEC maintains a 'threshold list' of stocks with excessive FTD, but enforcement remains limited.",
      key_terms: [
        { fr: "naked short", en: "naked short" },
        { fr: "action fantôme", en: "phantom share" },
        { fr: "fail-to-deliver (FTD)", en: "fail-to-deliver (FTD)" },
        { fr: "Regulation SHO", en: "Regulation SHO" },
        { fr: "short squeeze", en: "short squeeze" }
      ],
      exercises: [
        {
          type: "qcm",
          question_fr: "Qu'est-ce qu'une action fantôme dans un naked short?",
          question_en: "What is a phantom share in a naked short?",
          options: [
            "Une action d'une compagnie fantôme/fictive",
            "Une action vendue à découvert sans emprunt, n'existant pas réellement",
            "Une action achetée par un 'ghost investor'",
            "Une action retirée de la circulation"
          ],
          correct: 1,
          explanation_fr: "Une action fantôme est une action créée artificiellement par la vente à découvert nue, qui n'existe pas réellement dans le registre d'émission.",
          explanation_en: "A phantom share is an artificially created share through naked short selling, which doesn't actually exist in the issued registry."
        },
        {
          type: "vrai_faux",
          statement_fr: "Regulation SHO a complètement éliminé les naked shorts.",
          statement_en: "Regulation SHO completely eliminated naked shorts.",
          correct: false,
          explanation_fr: "Faux. Regulation SHO a restreint mais non éliminé les naked shorts. Des failles comme les fail-to-delivers existent toujours.",
          explanation_en: "False. Regulation SHO restricted but did not eliminate naked shorts. Loopholes like fail-to-delivers still exist."
        },
        {
          type: "scenario",
          scenario_fr: "Un trader vend 1 million de GameStop à découvert nu. Plus tard, le prix monte de 10$ à 100$. Quel problème le trader rencontre-t-il?",
          scenario_en: "A trader sells 1 million GameStop shares short naked. Later, the price rises from $10 to $100. What problem does the trader encounter?",
          answer_fr: "Le trader doit racheter 1 million d'actions à 100$ (coût 100 millions) alors qu'il les avait vendues à 10$ (reçu 10 millions). Perte de 90 millions. De plus, il ne peut pas trouver d'actions réelles à racheter (short squeeze)."
        },
        {
          type: "classement",
          question_fr: "Classez ces étapes d'un short normal (vs naked short):",
          question_en: "Rank these steps of a normal short (vs naked short):",
          items: [
            { item_fr: "Emprunter l'action", item_en: "Borrow the stock", order: 1 },
            { item_fr: "Vendre l'action", item_en: "Sell the stock", order: 2 },
            { item_fr: "Racheter l'action", item_en: "Buy back the stock", order: 3 },
            { item_fr: "Rendre l'action", item_en: "Return the stock", order: 4 }
          ]
        }
      ],
      fun_fact: "GameStop a atteint 140 millions d'actions 'fails-to-deliver' cumulatifs selon certaines analyses, suggérant une quantité potentiellement massive de naked shorts. Bien que controversée, cette situation a créé un short squeeze spectaculaire en janvier 2021.",
      real_world_example: "En 2021, lors du boom de GameStop, les investisseurs retail coordonnés sur Reddit ont découvert des quantités énormes de fail-to-delivers et ont supposé que les hedge funds avaient vendu à découvert nu massivement. Le prix a explosé de 3$ à 483$, causant des billions de dollars de pertes aux shorts."
    }
  ];

  window.FinanceData.notions.push(...notions);
  console.log("Categories G+H+I loaded:", notions.length, "notions");
})();
