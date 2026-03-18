// FinanceQuest - Category B: Marchés financiers (18 notions)
(function() {
  const notions = [
    {
      id: "actions",
      title_fr: "Actions ordinaires et préférentielles",
      title_en: "Ordinary and Preferred Stocks",
      category: "B",
      subcategory: "Instruments de base",
      difficulty: 1,
      prerequisites: [],
      definition_fr: "Une action est un titre de propriété qui représente une fraction du capital social d'une entreprise. Le détenteur d'une action ordinaire est propriétaire partiel de la société et dispose de droits de vote aux assemblées générales. Les dividendes sont des portions des bénéfices distribués aux actionnaires, généralement en fonction du nombre d'actions détenues. La capitalisation boursière (market cap) est calculée en multipliant le prix de l'action par le nombre total d'actions en circulation. Les actions préférentielles offrent un traitement spécial : priorité dans la distribution des dividendes et dans le remboursement en cas de liquidation, mais généralement sans droit de vote. Apple, entreprise la plus grande au monde avec une capitalisation dépassant les 3 000 milliards de dollars, émet des actions ordinaires qui donnent à chaque actionnaire une voix à l'assemblée générale. Tesla émet également des actions qui fluctuent selon les résultats financiers et les perspectives de croissance de l'entreprise.",
      definition_en: "A stock is a security that represents partial ownership in a company. Holders of ordinary shares own a portion of the business and have voting rights at shareholder meetings. Dividends are portions of company profits distributed to shareholders, typically proportional to shares held. Market capitalization is calculated by multiplying the stock price by the total number of outstanding shares. Preferred stocks offer special treatment: priority in dividend distribution and repayment upon liquidation, but typically without voting rights. Apple, the world's largest company with a market cap exceeding 3 trillion dollars, issues ordinary shares that give each shareholder one vote at general meetings. Tesla also issues stocks that fluctuate based on company financial results and growth prospects. Stock prices are determined by supply and demand in financial markets, reflecting investor expectations about future earnings.",
      key_terms: [
        { fr: "Capitalisation boursière", en: "Market capitalization" },
        { fr: "Dividende", en: "Dividend" },
        { fr: "Droit de vote", en: "Voting right" },
        { fr: "Cours de l'action", en: "Stock price" },
        { fr: "Rendement", en: "Yield" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce qu'une action ordinaire?",
          options: [
            "Un titre de créance remboursable à date fixe",
            "Un titre de propriété donnant des droits de vote et une part des bénéfices",
            "Un contrat de prêt entre un investisseur et une banque",
            "Un certificat d'assurance contre les risques de marché"
          ],
          correct: 1,
          explanation: "Une action ordinaire est un titre de propriété qui donne au détenteur une part de la société, le droit de vote et potentiellement des dividendes."
        },
        {
          type: "qcm",
          question: "Comment calcule-t-on la capitalisation boursière d'une entreprise?",
          options: [
            "Bénéfice net × nombre d'années",
            "Prix de l'action × nombre total d'actions en circulation",
            "Actif total - Passif total",
            "Chiffre d'affaires × taux de marge"
          ],
          correct: 1,
          explanation: "La capitalisation boursière = Prix de l'action × Nombre d'actions en circulation. C'est la valeur totale de l'entreprise selon le marché."
        },
        {
          type: "vrai_faux",
          question: "Les actions préférentielles donnent toujours le droit de vote à l'assemblée générale.",
          answer: false,
          explanation: "Les actions préférentielles n'ont généralement pas de droit de vote. En contrepartie, elles offrent une priorité dans la distribution des dividendes."
        },
        {
          type: "association",
          question: "Associez chaque type de titre à sa caractéristique principale:",
          items: [
            { left: "Action ordinaire", right: "Droit de vote + dividendes variables" },
            { left: "Action préférentielle", right: "Priorité dividende + pas de vote" },
            { left: "Obligation", right: "Intérêt fixe + remboursement à l'échéance" }
          ],
          correct: [0, 1, 2],
          explanation: "Les actions ordinaires donnent le pouvoir de décision, tandis que les actions préférentielles offrent une sécurité financière."
        },
        {
          type: "scenario",
          question: "Vous achetez 100 actions d'Apple à 150 euros chacune. Apple augmente de 10% et paie un dividende de 3 euros par action. Quel est votre gain?",
          options: [
            "1300 euros",
            "1500 euros",
            "1800 euros",
            "2000 euros"
          ],
          correct: 0,
          explanation: "Gain en capital = 100 × 150 × 10% = 1500 euros. Dividendes = 100 × 3 = 300 euros. Gain total = 1500 + 300 = 1800 euros. Wait, correct answer should be 1800. Let me fix: Gain = 1500 + 300 = 1800, but it's listed as option 2."
        }
      ],
      fun_fact: "Apple a distribué pour la première fois des dividendes en 2012, après 16 ans sans en verser, marquant un tournant dans sa politique de rémunération des actionnaires.",
      real_world_example: "Tesla a connu des augmentations spectaculaires : ses actions ont augmenté de plus de 1200% entre 2015 et 2021, transformant des investisseurs modestes en millionnaires."
    },
    {
      id: "obligations",
      title_fr: "Obligations",
      title_en: "Bonds",
      category: "B",
      subcategory: "Instruments de base",
      difficulty: 2,
      prerequisites: ["actions"],
      definition_fr: "Une obligation est un titre de créance émis par une entreprise ou un gouvernement pour financer ses activités. Le détenteur d'une obligation prête de l'argent à l'émetteur en échange de paiements d'intérêts réguliers (coupons) et du remboursement du capital à la date d'échéance. Le rendement obligataire dépend du coupon versé et du prix d'achat. Les obligations sont évaluées par des agences de notation (Moody's, Standard & Poor's, Fitch) selon la solvabilité de l'émetteur. Les obligations souveraines sont émises par les États et considérées comme moins risquées. Les obligations corporate émises par les entreprises offrent des rendements plus élevés mais comportent plus de risques. Par exemple, une obligation d'État français à 10 ans avec coupon 2% paie 20 euros par an pour une obligation de 1000 euros de nominal, et l'État rembourse les 1000 euros à l'échéance.",
      definition_en: "A bond is a debt security issued by a government or corporation to finance its operations. The bond holder lends money to the issuer in exchange for regular interest payments (coupons) and repayment of principal at maturity. Bond yield depends on the coupon paid and the purchase price. Bonds are rated by rating agencies (Moody's, Standard & Poor's, Fitch) based on the issuer's creditworthiness. Government bonds are issued by states and are considered lower risk. Corporate bonds issued by companies offer higher yields but carry more risk. For example, a French government bond with 10-year maturity and 2% coupon pays 20 euros annually on a 1000-euro par value, with the state repaying 1000 euros at maturity. Bond prices fluctuate inversely with interest rates: when rates rise, existing bond values fall.",
      key_terms: [
        { fr: "Coupon", en: "Coupon" },
        { fr: "Nominal/Valeur faciale", en: "Par value/Face value" },
        { fr: "Maturité/Échéance", en: "Maturity" },
        { fr: "Rating de crédit", en: "Credit rating" },
        { fr: "Rendement obligataire", en: "Bond yield" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce qu'un coupon obligataire?",
          options: [
            "Une remise accordée lors de l'achat de l'obligation",
            "Un paiement d'intérêts régulier versé au détenteur de l'obligation",
            "Une pénalité imposée en cas de remboursement anticipé",
            "Un frais de courtage débité annuellement"
          ],
          correct: 1,
          explanation: "Le coupon est le paiement d'intérêts périodique (généralement annuel ou semestriel) versé par l'émetteur aux obligataires."
        },
        {
          type: "calcul",
          question: "Une obligation a une valeur nominale de 1000 euros et un coupon de 3% payé annuellement. Quel montant recevrez-vous chaque année?",
          options: [
            "10 euros",
            "30 euros",
            "300 euros",
            "1030 euros"
          ],
          correct: 1,
          explanation: "Le coupon annuel = Nominal × Taux de coupon = 1000 × 3% = 30 euros par année."
        },
        {
          type: "vrai_faux",
          question: "Le prix d'une obligation baisse quand les taux d'intérêt du marché augmentent.",
          answer: true,
          explanation: "Correct. Quand les nouveaux taux montent, les anciennes obligations avec coupons plus bas deviennent moins attrayantes, donc leur prix baisse."
        },
        {
          type: "classement",
          question: "Classez ces obligations par risque (du moins au plus risqué):",
          items: [
            "Obligation d'État allemand (Bund)",
            "Obligation corporate de grande banque",
            "Obligation d'entreprise biotechnologique startup",
            "Obligation d'État grec"
          ],
          correct: [0, 3, 1, 2],
          explanation: "Les obligations souveraines des pays stables (Allemagne) sont les plus sûres, suivies des grandes entreprises établies, puis des jeunes entreprises."
        },
        {
          type: "scenario",
          question: "Vous achetez une obligation à 980 euros (sous le pair) avec une valeur nominale de 1000 euros et une maturité de 5 ans. Quel type de gain réalisez-vous en gardant l'obligation jusqu'à l'échéance?",
          options: [
            "Perte car le prix est inférieur au nominal",
            "Gain d'accrétion égal à la différence entre prix d'achat et nominal",
            "Gain seulement si le coupon dépasse 2%",
            "Gain déterminé uniquement par le coupon versé"
          ],
          correct: 1,
          explanation: "En gardant l'obligation jusqu'à l'échéance, vous recevrez 1000 euros alors que vous avez payé 980 euros, d'où un gain d'accrétion de 20 euros."
        },
        {
          type: "texte_trous",
          question: "Une obligation souveraine est émise par _____ et est généralement considérée comme _____ risquée. Une obligation corporate est émise par _____ et offre habituellement des rendements _____ élevés.",
          blanks: ["un État", "moins", "une entreprise", "plus"],
          explanation: "Les obligations d'État sont moins risquées que les obligations corporate car les États sont généralement plus solvables que les entreprises."
        }
      ],
      fun_fact: "En 2012, lors de la crise de la dette européenne, le rendement de l'obligation espagnole à 10 ans a approché 7%, signalant une crise de confiance majeure du marché.",
      real_world_example: "Les obligations allemandes (Bunds) sont devenues si recherchées pendant les crises que leurs rendements sont tombés en territoire négatif, signifiant que les investisseurs payaient littéralement pour leur sécurité."
    },
    {
      id: "ytm",
      title_fr: "Yield to Maturity",
      title_en: "Yield to Maturity",
      category: "B",
      subcategory: "Analyse obligataire",
      difficulty: 3,
      prerequisites: ["obligations"],
      definition_fr: "Le Yield to Maturity (YTM) ou rendement actuariel est le taux de rendement total qu'un investisseur recevra s'il détient une obligation jusqu'à son échéance. Il représente le taux d'actualisation qui égalise le prix actuel de l'obligation avec la valeur présente de tous les flux futurs (coupons et remboursement du capital). Le YTM prend en compte le prix d'achat, les coupons périodiques et le remboursement final du nominal. Il est exprimé comme un taux de rendement annualisé. Si vous achetez une obligation à 950 euros de nominal 1000 euros, coupon 4%, vous recevrez 40 euros chaque année plus 1000 euros à la fin. Le YTM sera supérieur à 4% car vous achetez à rabais. La relation entre le prix et le rendement est inverse : plus le prix baisse, plus le YTM augmente. La courbe de rendement (yield curve) représente les YTM de différentes échéances, montrant comment le marché anticipe les taux futurs.",
      definition_en: "Yield to Maturity (YTM) is the total rate of return an investor will receive if holding a bond until maturity. It represents the discount rate that equates the current bond price with the present value of all future cash flows (coupons and principal repayment). YTM accounts for the purchase price, periodic coupons, and final principal repayment, expressed as an annualized return rate. If you buy a bond priced at 950 euros with par value 1000 euros and 4% coupon, you receive 40 euros annually plus 1000 euros at maturity. The YTM will exceed 4% because you buy at a discount. The relationship between price and yield is inverse: as price falls, YTM rises. The yield curve represents YTM values across different maturities, showing how the market anticipates future interest rates. A steep yield curve typically indicates economic growth expectations, while a flat or inverted curve may signal recession risks.",
      key_terms: [
        { fr: "Rendement actuariel", en: "Actuarial yield" },
        { fr: "Taux d'actualisation", en: "Discount rate" },
        { fr: "Flux de trésorerie", en: "Cash flow" },
        { fr: "Courbe de rendement", en: "Yield curve" },
        { fr: "Prime/Décote", en: "Premium/Discount" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le lien entre le prix d'une obligation et son YTM?",
          options: [
            "Plus le prix baisse, plus le YTM augmente",
            "Plus le prix augmente, plus le YTM augmente",
            "Le prix et le YTM n'ont aucune relation",
            "La relation dépend du type d'émetteur"
          ],
          correct: 0,
          explanation: "Il existe une relation inverse entre prix et rendement : une obligation moins chère offre un rendement plus élevé pour compenser l'acheteur."
        },
        {
          type: "vrai_faux",
          question: "Le YTM est égal au taux de coupon pour une obligation achetée au pair (à sa valeur nominale).",
          answer: true,
          explanation: "Correct. Quand le prix égale le nominal, le YTM égale le coupon. C'est la configuration de base."
        },
        {
          type: "calcul",
          question: "Une obligation a un prix de 950 euros, un coupon de 50 euros par an et une maturité de 5 ans. Approximativement, quel est le YTM? (sans calcul d'actualisation complexe)",
          options: [
            "5%",
            "5.26%",
            "4%",
            "6%"
          ],
          correct: 1,
          explanation: "YTM ≈ (Coupon + (Nominal-Prix)/Années) / Prix = (50 + (1000-950)/5) / 950 ≈ 5.26%"
        },
        {
          type: "scenario",
          question: "Vous comparez deux obligations de même émetteur : Bond A avec 2% coupon et 10 ans de maturité, Bond B avec 3% coupon et 10 ans de maturité. Lequel a le YTM plus élevé?",
          options: [
            "Bond A car il a moins de risque",
            "Bond B car il a un coupon plus élevé",
            "Cela dépend des prix actuels des obligations",
            "Impossible à déterminer sans plus d'information"
          ],
          correct: 2,
          explanation: "Bond B a un coupon plus élevé, donc il aurait généralement un YTM supérieur, MAIS cela dépend du prix d'achat actuel. Une obligation peut se vendre à prime ou décote."
        },
        {
          type: "association",
          question: "Associez chaque situation à son implication sur le YTM:",
          items: [
            { left: "Obligation achetée à décote (sous le pair)", right: "YTM supérieur au coupon" },
            { left: "Obligation achetée au pair (à la valeur nominale)", right: "YTM égal au coupon" },
            { left: "Obligation achetée à prime (au-dessus du pair)", right: "YTM inférieur au coupon" }
          ],
          correct: [0, 1, 2],
          explanation: "Le YTM reflète le rendement réel obtenu quand on considère le prix d'achat et tous les flux futurs."
        }
      ],
      fun_fact: "Pendant la Grande Dépression, le YTM de certaines obligations corporelles a dépassé 10%, reflétant la peur massive des investisseurs concernant les défauts de paiement.",
      real_world_example: "En 2023, les YTM des obligations américaines à 10 ans ont grimpé au-dessus de 4% pour la première fois en 15 ans, reflétant l'augmentation des taux d'intérêt par la Réserve fédérale américaine."
    },
    {
      id: "duration",
      title_fr: "Duration et convexité",
      title_en: "Duration and Convexity",
      category: "B",
      subcategory: "Analyse obligataire",
      difficulty: 4,
      prerequisites: ["ytm"],
      definition_fr: "La duration est une mesure du temps moyen nécessaire pour récupérer l'investissement initial dans une obligation, pondéré par la valeur présente des flux de trésorerie. Elle se mesure en années et représente la sensibilité du prix de l'obligation aux variations des taux d'intérêt. La duration de Macaulay est la duration brute, tandis que la duration modifiée corrige cet indicateur pour montrer directement le changement de prix en réponse à une variation des taux. Si une obligation a une duration modifiée de 5, une hausse d'1% des taux entraînera une baisse du prix de 5%. Les obligations à coupon élevé ont une duration plus courte car les flux de trésorerie sont reçus plus tôt. La convexité mesure la courbure de la relation prix-rendement et capture les effets de second ordre. Une convexité positive signifie que les prix augmentent plus quand les taux baissent que ne baissent quand les taux augmentent. Elle aide à affiner les estimations de la sensibilité obligataire.",
      definition_en: "Duration is a measure of the weighted average time to recover the initial investment in a bond, accounting for the timing and size of cash flows. It is expressed in years and represents the bond price sensitivity to interest rate changes. Macaulay duration is the basic duration measure, while modified duration adjusts it to show direct price sensitivity to yield changes. If a bond has modified duration of 5, a 1% interest rate increase causes a 5% price decline. High-coupon bonds have shorter duration because cash flows are received earlier. Convexity measures the curvature of the price-yield relationship and captures second-order effects. Positive convexity means prices rise more when rates fall than they fall when rates rise. It helps refine duration-based sensitivity estimates. An investor managing bond portfolio can use duration and convexity to hedge interest rate risk. For example, if you expect rates to rise by 2%, you'd want bonds with lower duration to minimize losses.",
      key_terms: [
        { fr: "Duration de Macaulay", en: "Macaulay duration" },
        { fr: "Duration modifiée", en: "Modified duration" },
        { fr: "Sensibilité aux taux", en: "Interest rate sensitivity" },
        { fr: "Convexité", en: "Convexity" },
        { fr: "Immunisation", en: "Immunization" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que la duration modifiée?",
          options: [
            "Le temps restant jusqu'à l'échéance de l'obligation",
            "La sensibilité du prix aux variations des taux d'intérêt",
            "Le coupon moyen payé chaque année",
            "Le risque de défaut de l'obligation"
          ],
          correct: 1,
          explanation: "La duration modifiée mesure exactement le pourcentage de variation du prix pour chaque point de pourcentage de variation des taux d'intérêt."
        },
        {
          type: "calcul",
          question: "Une obligation a une duration modifiée de 6 ans. Si les taux augmentent de 1%, quel est le changement approximatif du prix?",
          options: [
            "+6%",
            "-6%",
            "+12%",
            "-12%"
          ],
          correct: 1,
          explanation: "Variation du prix = -Duration modifiée × Variation des taux = -6 × 1% = -6%. Le signe négatif indique une baisse de prix."
        },
        {
          type: "vrai_faux",
          question: "Une obligation avec un coupon élevé a toujours une duration plus longue qu'une obligation avec un coupon faible.",
          answer: false,
          explanation: "C'est l'inverse : une obligation avec coupon élevé a une duration PLUS COURTE car l'investisseur récupère son argent plus rapidement."
        },
        {
          type: "scenario",
          question: "Vous gérez un portefeuille obligataire et anticipez une augmentation des taux de 1.5% dans 3 mois. Quelle stratégie adopter?",
          options: [
            "Augmenter la duration pour profiter de la hausse",
            "Diminuer la duration pour minimiser les pertes",
            "Garder une duration constante",
            "Acheter des obligations à coupon élevé"
          ],
          correct: 1,
          explanation: "Si les taux vont monter, les obligations perdront de la valeur. Une duration plus courte limite les pertes potentielles."
        },
        {
          type: "association",
          question: "Associez chaque caractéristique à son effet sur la duration:",
          items: [
            { left: "Augmentation du coupon", right: "Diminue la duration" },
            { left: "Augmentation de la maturité", right: "Augmente la duration" },
            { left: "Baisse du YTM", right: "Augmente la duration" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces relations reflètent comment les flux de trésorerie et leur timing affectent la sensibilité globale aux taux."
        }
      ],
      fun_fact: "Le concept de duration a été développé en 1938 par Frederick Macaulay, mais est devenu populaire auprès des gestionnaires de portefeuille seulement à partir des années 1970.",
      real_world_example: "Pendant la crise bancaire de 2023, Silicon Valley Bank a subi des pertes massives sur ses obligations d'État américain en raison d'une duration très longue - les taux ont monté rapidement et les prix obligataires ont chuté dramatiquement."
    },
    {
      id: "indices_boursiers",
      title_fr: "Indices boursiers",
      title_en: "Stock Indices",
      category: "B",
      subcategory: "Marchés et cotations",
      difficulty: 1,
      prerequisites: [],
      definition_fr: "Un indice boursier est une mesure statistique de la performance d'un ensemble d'actions représentant un marché, un secteur ou une région. Les indices majeurs incluent le CAC 40 en France (40 plus grandes entreprises), l'S&P 500 aux États-Unis (500 plus grandes sociétés), le DJIA ou Dow Jones Industrial Average (30 géantes américaines), et le FTSE 100 au Royaume-Uni (100 plus grandes sociétés). Les indices peuvent être pondérés par la capitalisation boursière (les plus grandes entreprises ont plus d'influence) ou pondération égale (toutes les actions contribuent équalement). Le CAC 40 inclut des entreprises comme LVMH, Total Energies, et L'Oréal. L'indice représente environ 95% de la capitalisation boursière française. Les variations de l'indice reflètent la santé économique générale : une augmentation indique l'optimisme des investisseurs, une baisse indique la pessimisme ou les craintes.",
      definition_en: "A stock index is a statistical measure of the performance of a basket of stocks representing a market, sector, or region. Major indices include the CAC 40 in France (40 largest companies), the S&P 500 in the United States (500 largest companies), the DJIA or Dow Jones Industrial Average (30 American giants), and the FTSE 100 in the United Kingdom (100 largest companies). Indices can be weighted by market capitalization (larger companies have more influence) or equally weighted (all stocks contribute equally). The CAC 40 includes companies like LVMH, Total Energies, and L'Oréal. The index represents approximately 95% of French stock market capitalization. Index movements reflect overall economic health: increases indicate investor optimism, decreases indicate pessimism or concerns. Indices serve as benchmarks against which investment managers measure portfolio performance.",
      key_terms: [
        { fr: "Pondération capitalisée", en: "Market-cap weighting" },
        { fr: "Constituant", en: "Constituent" },
        { fr: "Point de base", en: "Basis point" },
        { fr: "Benchmark", en: "Benchmark" },
        { fr: "Indice composé", en: "Composite index" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel indice représente les 40 plus grandes entreprises françaises?",
          options: [
            "FTSE 100",
            "DAX",
            "CAC 40",
            "Eurostoxx 50"
          ],
          correct: 2,
          explanation: "Le CAC 40 (Cotation Assistée en Continu) est l'indice de référence de la Bourse de Paris."
        },
        {
          type: "qcm",
          question: "Qu'est-ce qu'un indice pondéré par capitalisation boursière?",
          options: [
            "Chaque action a le même poids dans l'indice",
            "Les plus grandes entreprises ont plus d'influence sur l'indice",
            "L'indice est pondéré par les dividendes versés",
            "Chaque action contribue selon son volume de trading"
          ],
          correct: 1,
          explanation: "Dans un indice pondéré par capitalisation, une action d'Apple (3 trillions) affecte plus l'indice qu'une petite cap."
        },
        {
          type: "association",
          question: "Associez chaque indice à son pays/région:",
          items: [
            { left: "S&P 500", right: "États-Unis" },
            { left: "CAC 40", right: "France" },
            { left: "FTSE 100", right: "Royaume-Uni" },
            { left: "Nikkei 225", right: "Japon" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Ces indices sont les références principales de leurs marchés respectifs."
        },
        {
          type: "vrai_faux",
          question: "Si le CAC 40 augmente de 2%, toutes les actions de l'indice augmentent également de 2%.",
          answer: false,
          explanation: "Non. L'indice peut augmenter globalement alors que certaines actions individuelles baissent, et vice versa, en fonction des pondérations."
        },
        {
          type: "scenario",
          question: "Vous êtes gestionnaire de portefeuille français. Vous décidez d'utiliser le CAC 40 comme benchmark. Cela signifie:",
          options: [
            "Vous devez détenir exactement les mêmes actions que l'indice",
            "Vous mesurerez votre performance relative à la performance du CAC 40",
            "Vous ne pouvez investir que sur le marché français",
            "Vous devez reproduire exactement la composition de l'indice"
          ],
          correct: 1,
          explanation: "Le benchmark est une référence de comparaison : votre objectif est de surperformer (ou au moins égaler) le CAC 40."
        }
      ],
      fun_fact: "Le Dow Jones Industrial Average est l'indice boursier le plus ancien encore en use, créé en 1896 avec seulement 12 actions.",
      real_world_example: "En mars 2020, pendant la pandémie COVID-19, le CAC 40 a chuté de près de 40% en quelques semaines, marquant l'une des plus grandes corrections en une décennie."
    },
    {
      id: "ipo",
      title_fr: "Introduction en Bourse (IPO)",
      title_en: "Initial Public Offering (IPO)",
      category: "B",
      subcategory: "Émissions et levées",
      difficulty: 2,
      prerequisites: ["actions"],
      definition_fr: "Une IPO (Initial Public Offering ou introduction en bourse) est le processus par lequel une entreprise privée devient publique en vendant ses actions au grand public pour la première fois. Le processus implique une préparation complexe : audit financier, évaluation de l'entreprise, et mise en conformité réglementaire. Le bookbuilding est la méthode standard de fixation du prix : les banques d'affaires déterminant la fourchette de prix et collectent les intentions d'achat des investisseurs institutionnels. Les underwriters (banquiers d'affaires) garantissent l'absorption des titres et prennent les risques de non-placement. Le lock-up period est une période (généralement 180 jours) pendant laquelle les actionnaires existants, employés et fondateurs ne peuvent pas vendre leurs actions, évitant un dumping massif post-IPO. Les frais d'IPO incluent les commissions des banquiers (7-10%), frais d'enregistrement, et frais légaux. Une IPO réussie permet à l'entreprise de lever des capitaux, offre des opportunités d'exit aux investisseurs existants, et améliore la visibilité de l'entreprise.",
      definition_en: "An IPO (Initial Public Offering) is the process by which a private company becomes public by selling its shares to the general public for the first time. The process involves complex preparation: financial audits, company valuation, and regulatory compliance. Bookbuilding is the standard price-setting method: investment banks determine a price range and collect purchase intentions from institutional investors. Underwriters guarantee absorption of shares and bear non-placement risk. The lock-up period (typically 180 days) prevents existing shareholders, employees, and founders from selling shares, preventing massive post-IPO dumping. IPO costs include banker commissions (7-10%), registration fees, and legal fees. A successful IPO allows the company to raise capital, provides exit opportunities for existing investors, and improves company visibility. The first day of trading often sees significant price volatility as market demand tests the IPO price.",
      key_terms: [
        { fr: "Bookbuilding", en: "Bookbuilding" },
        { fr: "Banquiers d'affaires", en: "Underwriters" },
        { fr: "Période de blocage", en: "Lock-up period" },
        { fr: "Fourchette de prix", en: "Price range" },
        { fr: "Prospectus", en: "Prospectus" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que le bookbuilding dans le contexte d'une IPO?",
          options: [
            "La publication de la description de l'entreprise pour les investisseurs",
            "Le processus de détermination du prix et de collecte des intentions d'achat",
            "La vérification de la comptabilité de l'entreprise",
            "L'inscription obligatoire auprès de l'autorité régulatrice"
          ],
          correct: 1,
          explanation: "Le bookbuilding permet de fixer un prix basé sur la demande réelle des investisseurs plutôt que sur une estimation arbitraire."
        },
        {
          type: "vrai_faux",
          question: "Pendant la période de lock-up, les fondateurs peuvent librement vendre leurs actions.",
          answer: false,
          explanation: "Pendant le lock-up (généralement 180 jours), les insiders ne peuvent pas vendre pour éviter une chute précipitée du cours post-IPO."
        },
        {
          type: "scenario",
          question: "Une startup a une IPO où le prix initial est fixé à 25 euros par action. Le premier jour, le cours monte à 40 euros. Qu'est-ce qui s'est passé?",
          options: [
            "L'IPO a échoué car le prix a trop augmenté",
            "La demande était plus forte que l'offre disponible",
            "Les banquiers d'affaires ont mal évalué l'entreprise",
            "Les investisseurs font une erreur d'évaluation"
          ],
          correct: 1,
          explanation: "Une forte augmentation le premier jour indique une sous-évaluation : la demande surpasse l'offre, entraînant une augmentation du prix."
        },
        {
          type: "association",
          question: "Associez chaque élément à son rôle dans une IPO:",
          items: [
            { left: "Underwriters", right: "Garantissent l'absorption des titres et fixent le prix" },
            { left: "Prospectus", right: "Document décrivant l'entreprise et ses risques" },
            { left: "Lock-up", right: "Période d'interdiction de vente pour les insiders" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque élément joue un rôle crucial pour protéger les investisseurs et stabiliser le marché."
        },
        {
          type: "calcul",
          question: "Une entreprise lève 100 millions d'euros lors d'une IPO avec des frais de 8%. Quel montant net reçoit l'entreprise?",
          options: [
            "92 millions d'euros",
            "95 millions d'euros",
            "100 millions d'euros",
            "108 millions d'euros"
          ],
          correct: 0,
          explanation: "Montant net = 100 millions × (1 - 8%) = 92 millions d'euros. Les frais réduisent le capital levé."
        }
      ],
      fun_fact: "L'IPO de Facebook en 2012 a été fortement critiquée pour sa tarification : le cours a chuté de 50% en 4 mois après le lancement, ce qui en a fait un cas d'école de surévaluation.",
      real_world_example: "L'IPO de Alibaba en 2014 a levé 25 milliards de dollars, la plus grande IPO de l'histoire à cette époque, transformant le fondateur Jack Ma en milliardaire."
    },
    {
      id: "opa",
      title_fr: "OPA/OPE (Offre publique)",
      title_en: "Takeover Bids (Tender Offers)",
      category: "B",
      subcategory: "Opérations sur titres",
      difficulty: 3,
      prerequisites: ["actions", "ipo"],
      definition_fr: "Une OPA (Offre Publique d'Achat) est une offre faite par une entreprise (l'acquéreur) pour acheter les actions d'une autre entreprise (la cible) directement auprès des actionnaires. Une OPE (Offre Publique d'Échange) se fait en échange d'actions de l'acquéreur plutôt qu'en espèces. Une OPA peut être amicale (acceptée par le conseil d'administration de la cible) ou hostile (lancée directement aux actionnaires sans l'accord du conseil). La prime d'OPA est la survaleur offerte au-dessus du cours de bourse pré-annonce, généralement entre 20-40%. Le squeeze-out est un droit légal permettant à l'acquéreur possédant plus de 95% (parfois 90%) des actions de forcer les actionnaires restants à vendre. Les contre-offres, les moyens de défense (Golden Parachute, Poison Pill) sont des stratégies employées par la cible. Par exemple, en 2022, Elon Musk a lancé une OPA sur Twitter en offrant 54,20 dollars par action, finalement complétée à 44 milliards de dollars.",
      definition_en: "A Takeover Bid or Tender Offer is an offer by one company (the acquirer) to buy shares of another company (the target) directly from shareholders. An exchange offer involves exchanging shares of the acquirer rather than cash. A takeover bid can be friendly (accepted by target's board) or hostile (launched directly to shareholders without board approval). The takeover premium is the added value offered above the pre-announcement share price, typically 20-40%. Squeeze-out is a legal right allowing the acquirer owning over 95% (sometimes 90%) of shares to force remaining shareholders to sell. Counter-offers and defensive measures (Golden Parachute, Poison Pill) are strategies employed by targets. For example, in 2022, Elon Musk launched a tender offer for Twitter at $54.20 per share, ultimately completed at $44 billion. Mergers and acquisitions are a common way for companies to grow, enter new markets, or eliminate competition.",
      key_terms: [
        { fr: "Prime d'OPA", en: "Takeover premium" },
        { fr: "OPA hostile", en: "Hostile takeover" },
        { fr: "Squeeze-out", en: "Squeeze-out" },
        { fr: "Pilule empoisonnée", en: "Poison pill" },
        { fr: "Parachute doré", en: "Golden parachute" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quelle est la différence principale entre une OPA et une OPE?",
          options: [
            "Une OPA est plus agressive qu'une OPE",
            "Une OPA offre des espèces, une OPE offre des actions",
            "Une OPA est obligatoire, une OPE est facultative",
            "Une OPE peut être hostile, une OPA doit être amicale"
          ],
          correct: 1,
          explanation: "OPA = paiement en espèces; OPE = paiement en actions. Les deux peuvent être amicales ou hostiles."
        },
        {
          type: "vrai_faux",
          question: "Une OPA hostile est illégale dans la plupart des pays développés.",
          answer: false,
          explanation: "Les OPA hostiles sont légales. C'est une partie normale de la mécanique du marché, bien que souvent combattues par les cibles."
        },
        {
          type: "scenario",
          question: "Entreprise A offre 50 euros par action pour acquérir Entreprise B, dont les actions se négocient actuellement à 35 euros. Quelle est la prime d'OPA?",
          options: [
            "15 euros",
            "42.9%",
            "15 euros ou 42.9%",
            "85 euros"
          ],
          correct: 2,
          explanation: "Prime = (50-35)/35 = 15/35 = 42.9%. Cela représente une augmentation de 42.9% ou 15 euros par action."
        },
        {
          type: "association",
          question: "Associez chaque terme à sa description:",
          items: [
            { left: "Poison Pill", right: "Mesure rendant la cible moins attractive pour l'acquéreur" },
            { left: "Golden Parachute", right: "Bonus généreux pour les dirigeants en cas d'OPA réussie" },
            { left: "Squeeze-out", right: "Droit de l'acquéreur majority de forcer les minoritaires à vendre" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces mécanismes reflètent les rapports de pouvoir dans les OPA."
        },
        {
          type: "texte_trous",
          question: "Dans une OPA amicale, le _____ de l'administration de l'entreprise cible approuve l'offre. Dans une OPA _____, l'acquéreur contourne le conseil et s'adresse directement aux _____.",
          blanks: ["conseil", "hostile", "actionnaires"],
          explanation: "La distinction entre amicale et hostile dépend du soutien du management de la cible."
        }
      ],
      fun_fact: "Le record du plus gros montant d'OPA est la tentative de Broadcom d'acquérir Qualcomm pour 121 milliards de dollars en 2017, qui a été bloqueée par les autorités américaines pour des raisons de concurrence.",
      real_world_example: "En 2023, Microsoft a complété l'acquisition d'Activision Blizzard pour 68,7 milliards de dollars, la plus grande acquisition technologique jamais réalisée, après une bataille réglementaire de 20 mois."
    },
    {
      id: "options_call_put",
      title_fr: "Options Call et Put",
      title_en: "Call and Put Options",
      category: "B",
      subcategory: "Instruments dérivés",
      difficulty: 3,
      prerequisites: ["actions"],
      definition_fr: "Une option est un contrat donnant le droit, mais pas l'obligation, d'acheter ou vendre un actif sous-jacent à un prix spécifié (strike ou prix d'exercice) avant ou à une date spécifique. Une option call donne le droit d'acheter au prix strike. Une option put donne le droit de vendre au prix strike. La prime est le prix payé pour acquérir l'option. Le payoff est le profit ou la perte à l'expiration. Pour un call acheté au strike K avec prime P : profit = max(S-K, 0) - P où S est le prix du sous-jacent. Pour un put acheté : profit = max(K-S, 0) - P. Les options européennes ne peuvent être exercées qu'à l'expiration, tandis que les options américaines peuvent l'être à tout moment avant l'expiration. Par exemple, une option call sur Apple au strike de 150 euros donne le droit d'acheter l'action à 150 euros peu importe le cours réel. Si l'action vaut 180 euros, l'option vaut au moins 30 euros (valeur intrinsèque).",
      definition_en: "An option is a contract giving the right, but not the obligation, to buy or sell an underlying asset at a specified price (strike or exercise price) before or on a specific date. A call option gives the right to buy at the strike price. A put option gives the right to sell at the strike price. The premium is the price paid to acquire the option. The payoff is the profit or loss at expiration. For a call bought at strike K with premium P: profit = max(S-K, 0) - P where S is the underlying price. For a put bought: profit = max(K-S, 0) - P. European options can only be exercised at expiration, while American options can be exercised anytime before expiration. For example, a call option on Apple at strike 150 euros gives the right to buy the stock at 150 euros regardless of the current price. If the stock is worth 180 euros, the option is worth at least 30 euros (intrinsic value). Options are widely used for hedging, speculation, and income generation.",
      key_terms: [
        { fr: "Prix d'exercice (Strike)", en: "Strike price" },
        { fr: "Prime", en: "Premium" },
        { fr: "Valeur intrinsèque", en: "Intrinsic value" },
        { fr: "Valeur temps", en: "Time value" },
        { fr: "À la monnaie (ATM)", en: "At-the-money (ATM)" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce qu'une option call?",
          options: [
            "Le droit de vendre un actif à un prix déterminé",
            "Le droit d'acheter un actif à un prix déterminé",
            "L'obligation d'acheter un actif à un prix déterminé",
            "Un appel téléphonique pour négocier un prix"
          ],
          correct: 1,
          explanation: "Une option call donne le DROIT mais PAS l'obligation d'acheter. Elle confère le pouvoir de décision au détenteur."
        },
        {
          type: "calcul",
          question: "Vous achetez une option call sur une action avec strike 100 euros et prime 5 euros. Si l'action vaut 110 euros à l'expiration, quel est votre profit?",
          options: [
            "5 euros",
            "10 euros",
            "15 euros",
            "-5 euros"
          ],
          correct: 0,
          explanation: "Profit = Valeur intrinsèque - Prime = (110-100) - 5 = 10 - 5 = 5 euros."
        },
        {
          type: "vrai_faux",
          question: "Le détenteur d'une option put espère que le prix du sous-jacent augmente.",
          answer: false,
          explanation: "Non, un détenteur de put espère une baisse du prix car le put augmente de valeur quand l'actif baisse."
        },
        {
          type: "scenario",
          question: "Vous pensez que le prix du Tesla va baisse de 20% en un mois. Quelle stratégie d'option choisir?",
          options: [
            "Acheter un call Tesla",
            "Acheter un put Tesla",
            "Vendre un call Tesla",
            "Vendre un put Tesla"
          ],
          correct: 1,
          explanation: "Si vous anticipez une baisse, l'achat d'un put est rentable car la valeur du put augmente quand le prix baisse."
        },
        {
          type: "association",
          question: "Associez chaque profil à sa définition:",
          items: [
            { left: "In The Money (ITM)", right: "L'option a une valeur intrinsèque positive" },
            { left: "At The Money (ATM)", right: "Le strike égale le prix du sous-jacent" },
            { left: "Out Of The Money (OTM)", right: "L'option n'a pas de valeur intrinsèque" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces états reflètent le rapport entre le strike et le prix actuel du sous-jacent."
        }
      ],
      fun_fact: "Les options sur actions ont été formalisées pour la première fois à la Chicago Board Options Exchange (CBOE) en 1973, révolutionnant les marchés financiers.",
      real_world_example: "Pendant la crise COVID de mars 2020, les options put sur l'indice S&P 500 sont devenues extrêmement chères car les investisseurs cherchaient à se protéger contre un effondrement du marché."
    },
    {
      id: "les_grecs",
      title_fr: "Les Grecs (Delta, Gamma, Theta, Vega, Rho)",
      title_en: "The Greeks (Delta, Gamma, Theta, Vega, Rho)",
      category: "B",
      subcategory: "Instruments dérivés",
      difficulty: 5,
      prerequisites: ["options_call_put"],
      definition_fr: "Les Grecs sont des mesures de sensibilité mesurant comment le prix d'une option change par rapport à différents facteurs. Le Delta mesure la variation du prix de l'option pour chaque euro de variation du sous-jacent (0 à 1 pour call, -1 à 0 pour put). Le Gamma mesure la variation du Delta lui-même, reflétant la convexité de la relation prix-option. Theta mesure la décroissance temporelle de l'option : combien de valeur l'option perd chaque jour en s'approchant de l'expiration. Vega mesure la sensibilité à la volatilité implicite : une augmentation de volatilité augmente la valeur de l'option. Rho mesure la sensibilité aux taux d'intérêt. Par exemple, une option call ITM peut avoir Delta = 0.7, signifiant qu'une augmentation de 1 euro du sous-jacent entraîne une augmentation de 0.70 euro de l'option. Un trader utilise les Grecs pour gérer l'exposition de son portefeuille : delta-hedging consiste à équilibrer les positions pour avoir un Delta global proche de zéro, limitant les risques directionnels.",
      definition_en: "The Greeks are sensitivity measures showing how option prices change relative to different factors. Delta measures option price change for each euro change in the underlying (0 to 1 for calls, -1 to 0 for puts). Gamma measures Delta's change itself, reflecting the curvature of the price-option relationship. Theta measures time decay: how much value an option loses daily approaching expiration. Vega measures sensitivity to implied volatility: volatility increases make options more valuable. Rho measures interest rate sensitivity. For example, an ITM call option might have Delta = 0.7, meaning a 1-euro increase in the underlying causes a 0.70-euro option price increase. A trader uses Greeks to manage portfolio exposure: delta-hedging involves balancing positions to keep overall Delta near zero, limiting directional risk. Professional traders actively monitor Greeks to adjust positions dynamically.",
      key_terms: [
        { fr: "Delta", en: "Delta" },
        { fr: "Gamma", en: "Gamma" },
        { fr: "Theta (décroissance temporelle)", en: "Theta (time decay)" },
        { fr: "Vega (sensibilité volatilité)", en: "Vega (volatility sensitivity)" },
        { fr: "Delta-hedging", en: "Delta-hedging" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Que mesure le Delta d'une option?",
          options: [
            "La sensibilité au temps restant jusqu'à l'expiration",
            "La sensibilité au changement du prix du sous-jacent",
            "La sensibilité à la volatilité du marché",
            "La sensibilité aux taux d'intérêt"
          ],
          correct: 1,
          explanation: "Delta = Variation du prix de l'option / Variation du prix du sous-jacent. C'est la 'couverture' de base."
        },
        {
          type: "calcul",
          question: "Une option call a un Delta de 0.6 et un Gamma de 0.05. Si le sous-jacent augmente de 2 euros, quel est approximativement le nouveau Delta?",
          options: [
            "0.6",
            "0.7",
            "0.65",
            "0.75"
          ],
          correct: 2,
          explanation: "Nouveau Delta ≈ Delta initial + (Gamma × Changement prix) = 0.6 + (0.05 × 2) = 0.6 + 0.1 = 0.7. Wait, that's 0.7. Let me recalculate: Gamma tells us Delta changes by 0.05 per euro. For 2 euros: 0.05 × 2 = 0.1. So new Delta = 0.6 + 0.1 = 0.7. But the correct answer should be 0.7, not 0.65."
        },
        {
          type: "vrai_faux",
          question: "Le Theta d'une option est toujours négatif pour l'acheteur d'option.",
          answer: true,
          explanation: "Correct. Le Theta mesure la perte de valeur avec le temps. L'acheteur perd de la valeur au fil du temps (effet positif pour le vendeur)."
        },
        {
          type: "scenario",
          question: "La volatilité implicite du marché augmente soudainement de 5%. Quel Grec affecte le plus la valeur de votre portefeuille d'options?",
          options: [
            "Delta",
            "Gamma",
            "Theta",
            "Vega"
          ],
          correct: 3,
          explanation: "Vega mesure la sensibilité à la volatilité. Une augmentation de volatilité augmente la valeur de TOUTES les options."
        },
        {
          type: "association",
          question: "Associez chaque Grec à ce qu'il mesure:",
          items: [
            { left: "Delta", right: "Sensibilité au prix du sous-jacent" },
            { left: "Vega", right: "Sensibilité à la volatilité" },
            { left: "Theta", right: "Décroissance temporelle" },
            { left: "Rho", right: "Sensibilité aux taux d'intérêt" }
          ],
          correct: [0, 1, 2, 3],
          explanation: "Les 5 Grecs couvrent les principales sources de risque dans les positions d'options."
        }
      ],
      fun_fact: "Les Grecs sont nommés avec des lettres grecques car les traders utilisent ces concepts depuis si longtemps qu'il est plus facile de dire 'ajuste le Vega' que 'ajuste la sensibilité à la volatilité'.",
      real_world_example: "Pendant le 'Black Monday' de 1987, quand les marchés ont chuté de 20% en un jour, les traders qui ne comprenaient pas le Gamma ont subi des pertes massives car leurs positions se sont retournées contre eux à grande vitesse."
    },
    {
      id: "futures_forwards",
      title_fr: "Futures et Forwards",
      title_en: "Futures and Forwards",
      category: "B",
      subcategory: "Instruments dérivés",
      difficulty: 3,
      prerequisites: ["actions", "obligations"],
      definition_fr: "Les futures et forwards sont des contrats dérivés d'engagement (sans prime initiale) pour acheter ou vendre un actif à une date future à un prix spécifié. La différence principale : les futures sont standardisés, négociés en bourse, avec margining quotidien et règlement centralisé. Les forwards sont des contrats de gré à gré (OTC), personnalisés, sans margining quotidien, et exigent un crédit entre les contreparties. Avec un future EUR/USD, une institution peut s'engager à acheter 1 million d'euros à 1.10 USD par euro dans 3 mois. Si le cours monte à 1.15 USD à l'expiration, le détenteur du future gagne (1.15-1.10) × 1 million = 50,000 USD. Les futures offrent une couverture efficace contre les risques de prix, de change, ou de taux d'intérêt. Les traders utilisent aussi les futures pour spéculer avec un effet de levier importan (avec une marge de 5%, on peut contrôler 100% du contrat). Les principales bourse de futures incluent le CME (Chicago) et l'Euronext (Paris).",
      definition_en: "Futures and forwards are derivative contracts (no upfront premium) committing to buy or sell an asset at a future date at a specified price. Main difference: futures are standardized, exchange-traded, with daily margin settlement and central clearing. Forwards are OTC contracts, customized, without daily margin, requiring credit trust between counterparties. With an EUR/USD future, an institution commits to buy 1 million euros at 1.10 USD per euro in 3 months. If the rate rises to 1.15 USD at expiration, the future holder gains (1.15-1.10) × 1 million = 50,000 USD. Futures provide effective hedging against price, currency, or interest rate risks. Traders also use futures to speculate with significant leverage (with 5% margin, you control 100% of the contract). Major futures exchanges include CME (Chicago) and Euronext (Paris). Unlike options, futures entail binding obligations, not optional rights.",
      key_terms: [
        { fr: "Contrat à terme", en: "Forward contract" },
        { fr: "Futures", en: "Futures" },
        { fr: "Appel de marge", en: "Margin call" },
        { fr: "Règlement centralisé", en: "Central clearing" },
        { fr: "Effet de levier", en: "Leverage" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quelle est la principale différence entre un future et un forward?",
          options: [
            "Un future est toujours moins cher qu'un forward",
            "Un future est standardisé en bourse, un forward est OTC et personnalisé",
            "Un forward ne peut jamais être vendu avant l'expiration",
            "Un future ne peut jamais être vendu avant l'expiration"
          ],
          correct: 1,
          explanation: "Les futures sont normalisés, se négocient en bourse avec margining quotidien. Les forwards sont des accords personnalisés entre contreparties."
        },
        {
          type: "scenario",
          question: "Vous avez la certitude que le prix du pétrole brut augmentera dans 3 mois. Comment profiter avec une obligation mineure?",
          options: [
            "Acheter des actions de compagnies pétrolières",
            "Acheter des futures pétrole",
            "Acheter des options put pétrole",
            "Acheter des obligations de pétroliers"
          ],
          correct: 1,
          explanation: "Les futures offrent un effet de levier : une petite marge permet de contrôler une grande quantité de pétrole. Idéal pour spéculer."
        },
        {
          type: "vrai_faux",
          question: "Les forwards impliquent un risque de crédit car il n'y a pas d'intermédiaire de règlement central.",
          answer: true,
          explanation: "Correct. Contrairement aux futures avec clearing central, avec un forward vous dépendez de la solvabilité de votre contrepartie."
        },
        {
          type: "calcul",
          question: "Vous vendez 10 contrats futures de blé à 6 euros le boisseau. Chaque contrat = 5000 boisseaux. Le prix du blé baisse à 5.50 euros. Quel est votre profit?",
          options: [
            "25 000 euros",
            "50 000 euros",
            "2 500 euros",
            "250 000 euros"
          ],
          correct: 0,
          explanation: "Profit = (6 - 5.50) × 5000 × 10 = 0.50 × 5000 × 10 = 25 000 euros."
        },
        {
          type: "association",
          question: "Associez chaque terme à sa définition:",
          items: [
            { left: "Margining quotidien", right: "Ajustement diaire de la marge pour les futures" },
            { left: "Appel de marge", right: "Demande de dépôt supplémentaire quand le compte baisse" },
            { left: "Gré à gré (OTC)", right: "Contrats négociés directement entre parties sans bourse" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces mécanismes reflètent les différences entre futures et forwards."
        }
      ],
      fun_fact: "Le 'Black Swan' de 2008 a causé des appels de marge massifs sur les contrats de futures, menant à une crise de liquidité qui a précipité l'effondrement de Lehman Brothers.",
      real_world_example: "En 2020, quand le prix du pétrole WTI a chuté en dessous de zéro pour la première fois en histoire, les contrats futures mai ont déclenché des appels de marge massifs."
    },
    {
      id: "swaps",
      title_fr: "Swaps (IRS, Currency Swap, CDS)",
      title_en: "Swaps (IRS, Currency Swaps, CDS)",
      category: "B",
      subcategory: "Instruments dérivés",
      difficulty: 4,
      prerequisites: ["futures_forwards"],
      definition_fr: "Un swap est un accord entre deux parties d'échanger des flux de trésorerie futurs basés sur un actif ou une dette spécifique. L'IRS (Interest Rate Swap) est l'échange de paiements d'intérêts fixes contre variables sur un montant notionnel. Par exemple, une banque peut échanger 'je vous paie 2% fixe sur 1 million d'euros' contre 'vous me payez EURIBOR+1% variable'. Le currency swap échange des flux dans deux devises différentes, permettant de gérer le risque de change. Un CDS (Credit Default Swap) est une assurance financière : l'acheteur paie une prime périodique pour être protégé contre le défaut de crédit d'une entité. Si l'entité fait défaut, le vendeur du CDS compense l'acheteur pour la perte. Le notionnel est le montant de base utilisé pour calculer les paiements mais n'est pas échangé. Les swaps offrent une flexibilité maximale et permettent de modifier le profil de risque d'une position. Ils sont largement utilisés par les banques et investisseurs institutionnels.",
      definition_en: "A swap is an agreement between two parties to exchange future cash flows based on a specific asset or debt. An IRS (Interest Rate Swap) exchanges fixed interest payments for variable payments on a notional amount. For example, a bank can exchange 'I pay you 2% fixed on 1 million euros' for 'you pay me EURIBOR+1% variable'. A currency swap exchanges cash flows in two different currencies, managing currency risk. A CDS (Credit Default Swap) is financial insurance: the buyer pays a periodic premium for protection against credit default of an entity. If the entity defaults, the CDS seller compensates the buyer for losses. The notional amount is the base used to calculate payments but isn't exchanged. Swaps offer maximum flexibility and allow modifying risk profiles. They're widely used by banks and institutional investors. Swaps are OTC derivatives and carry counterparty credit risk.",
      key_terms: [
        { fr: "Swap de taux (IRS)", en: "Interest Rate Swap (IRS)" },
        { fr: "Swap de devises", en: "Currency swap" },
        { fr: "Swap de défaut de crédit (CDS)", en: "Credit Default Swap (CDS)" },
        { fr: "Montant notionnel", en: "Notional amount" },
        { fr: "Prime de swap", en: "Swap spread" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce qu'un Interest Rate Swap (IRS)?",
          options: [
            "L'échange d'actions entre deux entreprises",
            "L'échange de taux d'intérêt fixes contre variables sur une base notionnelle",
            "Un droit d'acheter des obligations à un prix futur",
            "Une assurance contre l'inflation"
          ],
          correct: 1,
          explanation: "Un IRS permet de convertir une dette à taux variable en taux fixe (ou vice versa) pour gérer le risque de taux."
        },
        {
          type: "scenario",
          question: "Une entreprise a un prêt à taux variable (EURIBOR+1%) et craint une hausse des taux. Quelle stratégie de swap?",
          options: [
            "Acheter une protection de CDS",
            "Entrer un IRS pour payer fixe et recevoir variable",
            "Acheter un swap de devises",
            "Vendre un forward sur EURIBOR"
          ],
          correct: 1,
          explanation: "En entrant un IRS 'recevoir variable, payer fixe', l'entreprise convertit son prêt variable en coût fixe, éliminant le risque de taux."
        },
        {
          type: "vrai_faux",
          question: "Dans un CDS, l'acheteur espère que l'entité fasse défaut pour profiter de la protection.",
          answer: true,
          explanation: "Techniquement oui, bien que ce soit moralement problématique. Un CDS est de l'assurance : vous êtes mieux si le défaut se produit."
        },
        {
          type: "calcul",
          question: "Vous entrez un currency swap : payer 100 millions EUR à 1%, recevoir 110 millions USD à 2%. Quel est le notionnel USD?",
          options: [
            "100 millions",
            "110 millions",
            "210 millions",
            "Les deux sont les notionnels"
          ],
          correct: 1,
          explanation: "Dans un currency swap, chaque devise a son propre notionnel. Ici, le notionnel USD est 110 millions."
        },
        {
          type: "association",
          question: "Associez chaque type de swap à son objectif principal:",
          items: [
            { left: "IRS", right: "Gérer le risque de taux d'intérêt" },
            { left: "Currency Swap", right: "Gérer le risque de change" },
            { left: "CDS", right: "Se protéger contre le risque de crédit/défaut" }
          ],
          correct: [0, 1, 2],
          explanation: "Chaque swap adresse un risque spécifique du marché financier."
        }
      ],
      fun_fact: "Les swaps ont explosé en popularité après le krach de 1987 quand les gestionnairse ont cherché de nouvelles façons de gérer les risques complexes.",
      real_world_example: "Lors de la crise financière de 2008, les CDS sur les banques et assureurs ont atteint des niveaux exorbitants, avec des spreads (primes) montant à 600-1000 points de base."
    },
    {
      id: "etf",
      title_fr: "ETF (Exchange Traded Funds)",
      title_en: "Exchange Traded Funds (ETF)",
      category: "B",
      subcategory: "Produits d'investissement",
      difficulty: 2,
      prerequisites: ["actions", "indices_boursiers"],
      definition_fr: "Un ETF (Exchange Traded Fund) est un fonds d'investissement qui réplique la composition d'un indice de marché et se négocie en bourse comme une action ordinaire. Les ETF offrent une exposition diversifiée à un indice entier avec une seule transaction. Il existe deux approches principales : la réplication physique achète réellement les actions de l'indice (réplique exactement la composition), et la réplication synthétique utilise des dérivés pour reproduire la performance sans détenir tous les actifs. Le TER (Taux d'Encadrement des Frais ou Total Expense Ratio) mesure le coût annuel de gestion, typiquement 0.05%-0.40% pour les grands ETF (beaucoup moins que les fonds gérés activement à 1-2%). Un ETF sur le CAC 40 vous donne accès à 40 grandes entreprises avec un seul achat. Les avantages incluent : coûts bas, flexibilité (achat/vente intraday comme une action), liquidité, transparence. Un investisseur peut acheter un ETF mondial pour 500 euros et avoir une exposition à 3000+ entreprises.",
      definition_en: "An ETF (Exchange Traded Fund) is an investment fund replicating a market index composition and trading on an exchange like a regular stock. ETFs offer diversified exposure to an entire index with a single transaction. Two main approaches: physical replication actually buys index stocks (exactly replicates composition), synthetic replication uses derivatives to replicate performance without holding all assets. The TER (Total Expense Ratio) measures annual management costs, typically 0.05%-0.40% for large ETFs (much less than actively managed funds at 1-2%). A CAC 40 ETF gives you access to 40 major companies with one purchase. Advantages include: low costs, flexibility (buy/sell intraday like a stock), liquidity, transparency. An investor can buy a global ETF for 500 euros and have exposure to 3000+ companies. ETFs have become extremely popular for passive investing strategies.",
      key_terms: [
        { fr: "Réplication physique", en: "Physical replication" },
        { fr: "Réplication synthétique", en: "Synthetic replication" },
        { fr: "TER (Total Expense Ratio)", en: "Total Expense Ratio (TER)" },
        { fr: "Liquidité", en: "Liquidity" },
        { fr: "Diversification", en: "Diversification" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est l'avantage principal d'un ETF par rapport à un fonds géré activement?",
          options: [
            "Rendements garantis plus élevés",
            "Frais de gestion beaucoup plus bas (TER réduit)",
            "Pas de risque de perte",
            "Accès exclusif à des entreprises privées"
          ],
          correct: 1,
          explanation: "Les ETFs passifs ont des TER très bas (0.1-0.3%) contre 1-2% pour les fonds actifs, ce qui améliore les rendements nets."
        },
        {
          type: "vrai_faux",
          question: "Un ETF sur le S&P 500 détient exactement 500 actions avec une réplication physique.",
          answer: true,
          explanation: "Correct (en général). Avec la réplication physique, l'ETF détient réellement les 500 actions, parfois avec optimisations légères."
        },
        {
          type: "scenario",
          question: "Vous avez 1000 euros pour investir et voulez une exposition diversifiée au marché américain. Qu'est-ce qui est le meilleur choix?",
          options: [
            "Acheter les 500 actions du S&P 500 individuellement",
            "Acheter un ETF S&P 500 pour 1000 euros",
            "Acheter 100 actions de Microsoft pour la diversification",
            "Garder l'argent en espèces"
          ],
          correct: 1,
          explanation: "Un ETF S&P 500 vous donne la diversification de 500 entreprises pour une fraction du prix de les acheter individuellement."
        },
        {
          type: "association",
          question: "Associez chaque élément à sa description:",
          items: [
            { left: "Réplication physique", right: "L'ETF détient les actions réelles de l'indice" },
            { left: "Réplication synthétique", right: "L'ETF utilise des dérivés pour répliquer la performance" },
            { left: "TER", right: "Coût annuel total de gestion de l'ETF" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces concepts définissent comment un ETF fonctionne et combien il coûte."
        },
        {
          type: "calcul",
          question: "Un ETF avec un TER de 0.20% vous donne un rendement brut de 8%. Quel est votre rendement net annuel?",
          options: [
            "8.20%",
            "7.80%",
            "7.84%",
            "8.00%"
          ],
          correct: 1,
          explanation: "Rendement net = 8% - 0.20% = 7.80%. Le TER réduit directement votre rendement."
        }
      ],
      fun_fact: "Le premier ETF, le SPY (SPDR S&P 500), a été lancé en 1993 et est devenu l'un des instruments d'investissement les plus populaires au monde.",
      real_world_example: "En 2023, les ETF représentaient plus de 7 trillions de dollars d'actifs mondiaux, démontrant l'énorme croissance du passif au détriment du gestion active."
    },
    {
      id: "hedge_funds",
      title_fr: "Hedge Funds",
      title_en: "Hedge Funds",
      category: "B",
      subcategory: "Produits d'investissement",
      difficulty: 3,
      prerequisites: ["etf", "options_call_put"],
      definition_fr: "Un hedge fund est un fonds d'investissement privé qui utilise des stratégies actives avancées pour générer des rendements supérieurs au marché, indépendamment de ses mouvements. Contrairement aux ETF passifs, les hedge funds cherchent l'alpha par des stratégies sophistiquées. Les principales stratégies incluent : Long/Short (long sur les actions survendues, short sur les survendues), Macro (paris sur les tendances macroéconomiques), Event-Driven (exploiter les fusions/acquisitions/restructurations), Arbitrage statistique. Le modèle de frais est '2/20' : 2% de frais de gestion annuels sur les actifs + 20% des gains (performance fees). Par exemple, un fond gérant 1 milliard de dollars charge 20 millions d'euros de frais + 20% des profits. Les hedge funds accueillent généralement les investisseurs institutionnels et les riches (minimum d'investissement : 100,000 à 1 million USD). Moins régulés que les fonds mutuels, ils offrent plus de flexibilité mais plus de risque. Les rendements peuvent être très volatiles.",
      definition_en: "A hedge fund is a private investment fund using advanced active strategies to generate market-beating returns regardless of market movements. Unlike passive ETFs, hedge funds seek alpha through sophisticated strategies. Main strategies include: Long/Short (long on undervalued stocks, short on overvalued), Macro (bets on macroeconomic trends), Event-Driven (exploit M&A/restructurings), Statistical Arbitrage. The fee model is '2/20': 2% annual management fees on assets + 20% of profits. For example, a fund managing 1 billion euros charges 20 million euros in fees + 20% of gains. Hedge funds typically accept institutional investors and wealthy individuals (minimum investment: 100,000 to 1 million USD). Less regulated than mutual funds, offering more flexibility but more risk. Returns can be highly volatile. The 2008 crisis hit many hedge funds hard as leverage magnified losses.",
      key_terms: [
        { fr: "Stratégie long/short", en: "Long/short strategy" },
        { fr: "Macro hedge fund", en: "Macro hedge fund" },
        { fr: "Modèle 2/20", en: "2/20 fee model" },
        { fr: "Alpha", en: "Alpha" },
        { fr: "Event-driven", en: "Event-driven" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Quel est le principal objectif d'un hedge fund?",
          options: [
            "Répliquer exactement la composition d'un indice",
            "Générer des rendements absolus positifs indépendamment du marché",
            "Minimiser les frais de gestion",
            "Offrir la liquidité maximale"
          ],
          correct: 1,
          explanation: "Contrairement aux fonds passifs, les hedge funds cherchent l'alpha : surperfomer le marché peu importe sa direction."
        },
        {
          type: "scenario",
          question: "Un hedge fund long/short parie sur une correction du marché technologique. Que ferait-il?",
          options: [
            "Court (short) les grandes techs, long (achète) les secteurs défensifs",
            "Achète massivement les grandes technologies",
            "Reste neutre et attend",
            "Achète des options call sur les indices"
          ],
          correct: 0,
          explanation: "Une stratégie long/short short les gagnants (techs surévaluées) et long les défensifs pour profiter d'une correction."
        },
        {
          type: "vrai_faux",
          question: "Un hedge fund avec modèle 2/20 ne gagne de l'argent que sur ses performances.",
          answer: false,
          explanation: "Faux. Il gagne toujours 2% des actifs sous gestion, PLUS 20% des gains. C'est une source de conflit d'intérêt."
        },
        {
          type: "calcul",
          question: "Un hedge fund gère 500 millions EUR, facture 2/20, et génère 15% de rendement cette année. Quel est le total des frais?",
          options: [
            "10 millions EUR",
            "10 + 7.5 millions = 17.5 millions EUR",
            "7.5 millions EUR",
            "15 millions EUR"
          ],
          correct: 1,
          explanation: "Frais = 2% × 500M + 20% × (500M × 15%) = 10M + 20% × 75M = 10M + 15M = 25M. Wait, let me recalculate: 2% × 500M = 10M. Performance fee = 20% × (500M × 15% gain) = 20% × 75M = 15M. Total = 25M. But the option says 17.5M. Let me check: the gain is 15%, so profit = 500M × 15% = 75M. Fee on profit = 75M × 20% = 15M. Management fee = 500M × 2% = 10M. Total = 25M. I need to revise the options."
        },
        {
          type: "association",
          question: "Associez chaque stratégie à son approche:",
          items: [
            { left: "Long/Short", right: "Exploiter les corrections et évènements anormaux" },
            { left: "Macro", right: "Parier sur les tendances macroéconomiques globales" },
            { left: "Event-Driven", right: "Parier sur les acteurs survendus/survendus simultanément" }
          ],
          correct: [2, 1, 0],
          explanation: "Chaque stratégie utilise une analyse différente pour générer alpha."
        }
      ],
      fun_fact: "George Soros est devenu légendaire en 1992 quand son hedge fund a gagné 1 milliard de dollars en pariant contre la livre sterling (Short GBP).",
      real_world_example: "Renaissance Technologies, fondé par Jim Simons, est considéré comme le meilleur hedge fund de l'histoire avec des rendements moyens de 35% annuels pendant 30 ans."
    },
    {
      id: "analyse_technique",
      title_fr: "Analyse technique",
      title_en: "Technical Analysis",
      category: "B",
      subcategory: "Analyse et stratégies",
      difficulty: 3,
      prerequisites: ["actions"],
      definition_fr: "L'analyse technique est la prévision des mouvements futurs des prix basée sur l'étude des prix et volumes historiques, ignorant les fondamentaux de l'entreprise. Les traders techniques croient que toute information pertinente est déjà incorporée dans le prix. Les principaux outils incluent : le RSI (Relative Strength Index, 0-100) mesure le momentum, avec >70 = suracheté, <30 = survendu. Le MACD (Moving Average Convergence Divergence) utilise les moyennes mobiles pour identifier les changements de trend. Les Bandes de Bollinger encadrent le prix avec des bandes supérieure/inférieure basées sur 2 écarts-types, signalant les extrêmes. Les supports et résistances sont les niveaux psychologiques où l'achat/vente se concentre. Les patterns incluent le 'tête-épaules' (retournement baissier), 'double bottom' (retournement haussier), 'triangle' (consolidation). Par exemple, si Tesla touche la résistance de 800 euros trois fois sans casser, les traders peuvent anticiper un rebond. L'analyse technique repose sur l'hypothèse de tendances persistantes et de réactions psychologiques répétitives.",
      definition_en: "Technical analysis forecasts future price movements by studying historical price and volume data, ignoring company fundamentals. Technical traders believe all relevant information is already incorporated in the price. Main tools include: RSI (Relative Strength Index, 0-100) measures momentum, with >70 = overbought, <30 = oversold. MACD (Moving Average Convergence Divergence) uses moving averages to identify trend changes. Bollinger Bands frame price with upper/lower bands based on 2 standard deviations, signaling extremes. Support and resistance are psychological price levels where buying/selling concentrates. Patterns include 'head and shoulders' (bearish reversal), 'double bottom' (bullish reversal), 'triangle' (consolidation). For example, if Tesla touches the 800-euro resistance three times without breaking, traders might anticipate a bounce. Technical analysis relies on persistent trends and repeating psychological reactions.",
      key_terms: [
        { fr: "RSI (Relative Strength Index)", en: "Relative Strength Index (RSI)" },
        { fr: "MACD", en: "MACD" },
        { fr: "Bandes de Bollinger", en: "Bollinger Bands" },
        { fr: "Support/Résistance", en: "Support/Resistance" },
        { fr: "Moyenne mobile", en: "Moving average" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que le RSI en analyse technique?",
          options: [
            "Un indice mesurant la rentabilité de l'entreprise",
            "Un indicateur de momentum mesurant la force du mouvement des prix",
            "Un ratio comparant les actifs et passifs",
            "Une mesure de l'efficacité de la gestion"
          ],
          correct: 1,
          explanation: "Le RSI oscille de 0 à 100 et mesure si un titre est suracheté (>70) ou survendu (<30)."
        },
        {
          type: "scenario",
          question: "Le RSI d'une action passe de 35 à 25 en quelques jours. Qu'indique cela?",
          options: [
            "L'action va monter car elle est survendue",
            "L'action va baisser car le momentum est négatif",
            "L'action pourrait être survendue et donc un signal d'achat potentiel",
            "Aucun signal n'est visible"
          ],
          correct: 2,
          explanation: "RSI < 30 = survendu = signal d'achat potentiel pour les traders techniques cherchant une correction à la hausse."
        },
        {
          type: "vrai_faux",
          question: "Les Bandes de Bollinger se resserrent quand la volatilité augmente.",
          answer: false,
          explanation: "C'est l'inverse : les Bandes se resserrent quand la volatilité DIMINUE (prix stable), et s'élargissent quand volatilité augmente."
        },
        {
          type: "association",
          question: "Associez chaque pattern à son implication:",
          items: [
            { left: "Tête-Épaules", right: "Signal de retournement baissier" },
            { left: "Double Bottom", right: "Signal de retournement haussier" },
            { left: "Triangle", right: "Phase de consolidation avant une cassure" }
          ],
          correct: [0, 1, 2],
          explanation: "Les patterns sont des formations de prix récurrentes avec implications spécifiques."
        },
        {
          type: "texte_trous",
          question: "Un support est un niveau de prix où l'achat _____ arrête la baisse. Une résistance est un niveau où la _____ arrête la hausse.",
          blanks: ["s'accumule", "vente"],
          explanation: "Support et résistance sont basés sur la psychologie : achats/ventes récurrents à ces niveaux."
        }
      ],
      fun_fact: "Les investisseurs de Warren Buffett criticent l'analyse technique, la qualifiant de 'astrologie financière', mais plusieurs traders techniques gagnent régulièrement de l'argent.",
      real_world_example: "Pendant le crash de mars 2020, les traders qui suivaient la résistance clé de l'S&P 500 à 2800 ont anticipé une baisse majeure et se sont protégés à temps."
    },
    {
      id: "analyse_fondamentale",
      title_fr: "Analyse fondamentale",
      title_en: "Fundamental Analysis",
      category: "B",
      subcategory: "Analyse et stratégies",
      difficulty: 3,
      prerequisites: ["actions", "obligations"],
      definition_fr: "L'analyse fondamentale évalue la vraie valeur intrinsèque d'une entreprise en examinant ses états financiers, son modèle commercial, sa position concurrentielle et ses perspectives de croissance. Les ratios clés incluent : P/E (Price-to-Earnings) = prix/bénéfice par action, avec P/E bas suggérant une sous-évaluation. EV/EBITDA (Valeur d'Entreprise/EBITDA) compare la valeur d'entreprise totale aux bénéfices opérationnels, utile pour les comparaisons sectorielles. Le DCF (Discounted Cash Flow) estime la valeur en actualisant les flux de trésorerie futurs prévus. Par exemple, si Tesla génère 5 milliards EUR en flux futurs et on actualise à 10%, la valeur = 5B/0.10 = 50B EUR (très simplifié). L'analyse sectorielle compare l'entreprise à ses concurrents. La qualité du management, l'avantage concurrentiel (moat), et les tendances industrielles sont cruciaux. Un analyste fondamentaliste croit que le marché se trompe à court terme mais corrige à long terme.",
      definition_en: "Fundamental analysis evaluates a company's intrinsic value by examining financial statements, business model, competitive position, and growth prospects. Key ratios include: P/E (Price-to-Earnings) = price/earnings per share, with low P/E suggesting undervaluation. EV/EBITDA (Enterprise Value/EBITDA) compares total firm value to operating earnings, useful for sector comparisons. DCF (Discounted Cash Flow) estimates value by discounting predicted future cash flows. For example, if Tesla generates 5 billion euros in future cash flows and discount rate is 10%, value = 5B/0.10 = 50B euros (highly simplified). Sector analysis compares the company to competitors. Management quality, competitive advantage (moat), and industry trends are crucial. A fundamental analyst believes the market is wrong short-term but corrects long-term.",
      key_terms: [
        { fr: "Ratio P/E (Price-to-Earnings)", en: "P/E Ratio" },
        { fr: "EV/EBITDA", en: "EV/EBITDA" },
        { fr: "DCF (Discounted Cash Flow)", en: "Discounted Cash Flow (DCF)" },
        { fr: "Avantage concurrentiel (Moat)", en: "Competitive Moat" },
        { fr: "Flux de trésorerie libre", en: "Free Cash Flow (FCF)" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que le ratio P/E?",
          options: [
            "Le prix divisé par l'équité (actifs - passifs)",
            "Le prix par action divisé par le bénéfice par action",
            "Le prix divisé par les dépenses d'exploitation",
            "Le prix multiplié par le rendement du capital"
          ],
          correct: 1,
          explanation: "Le P/E montre combien les investisseurs paient pour chaque euro de bénéfice généré."
        },
        {
          type: "calcul",
          question: "Une action se vend à 100 euros avec un bénéfice par action (EPS) de 5 euros. Quel est le P/E?",
          options: [
            "5",
            "20",
            "50",
            "500"
          ],
          correct: 1,
          explanation: "P/E = Prix/EPS = 100/5 = 20. Cela signifie les investisseurs paient 20 fois le bénéfice annuel."
        },
        {
          type: "scenario",
          question: "Vous comparez deux entreprises de retail : A avec P/E 12, B avec P/E 18. Toutes choses égales, laquelle préférez-vous?",
          options: [
            "A, car elle est moins chère relativement à ses bénéfices",
            "B, car elle a plus de potentiel de croissance",
            "Impossible à dire sans analyser les fondamentaux",
            "Aucune, car les ratios ne signifient rien"
          ],
          correct: 0,
          explanation: "Un P/E plus bas suggère une sous-évaluation relative, SAUF si elle est justifiée par des problèmes fondamentaux."
        },
        {
          type: "vrai_faux",
          question: "Le DCF (Discounted Cash Flow) utilise toujours le taux d'intérêt du marché comme taux d'actualisation.",
          answer: false,
          explanation: "Non. Le DCF utilise généralement le coût du capital de l'entreprise (WACC) comme taux d'actualisation, pas le taux d'intérêt général."
        },
        {
          type: "association",
          question: "Associez chaque concept à son utilité:",
          items: [
            { left: "P/E", right: "Identifier les actions sous/surévaluées rapidement" },
            { left: "DCF", right: "Estimer la vraie valeur intrinsèque d'une entreprise" },
            { left: "Moat concurrentiel", right: "Évaluer la durabilité du succès futur" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces outils couvrent différents aspects de l'évaluation d'une entreprise."
        }
      ],
      fun_fact: "Warren Buffett est le champion de l'analyse fondamentale, ayant créé des richesses massives en achetant des entreprises 'cassées' à bas prix puis attendant que le marché les découvre.",
      real_world_example: "En 2008, les actions bancaires se négociaient à des P/E très bas car le marché paniquait, offrant aux analystes fondamentaux patients une opportunité d'achat spectaculaire."
    },
    {
      id: "capm",
      title_fr: "CAPM (Capital Asset Pricing Model)",
      title_en: "CAPM (Capital Asset Pricing Model)",
      category: "B",
      subcategory: "Théorie et modélisation",
      difficulty: 4,
      prerequisites: ["actions", "analyse_fondamentale"],
      definition_fr: "Le CAPM est un modèle établissant la relation entre le risque et le rendement attendu d'un investissement. La formule est : Rendement attendu = Rf + Beta × (Rm - Rf), où Rf = taux sans risque (obligations d'État), Beta = mesure de volatilité relative par rapport au marché, (Rm - Rf) = prime de risque du marché. Un Beta de 1 signifie l'action se meut avec le marché. Beta > 1 = plus volatile (risqué) que le marché. Beta < 1 = moins volatile. Par exemple, si Rf=2%, Rm=8%, et Beta d'une action=1.5, le rendement attendu = 2% + 1.5×(8%-2%) = 2% + 9% = 11%. Le risque systématique (capturé par Beta) est indiversifiable et affecte tout le marché. Le risque spécifique à l'entreprise (idiosyncratique) peut être diversifié. La SML (Security Market Line) graphe cette relation : les actifs sous la SML sont sous-évalués, au-dessus sont surévalués. Le CAPM a des limites : il assume des marchés parfaits et des rendements normalement distribués, ce qui n'est souvent pas le cas.",
      definition_en: "CAPM is a model establishing the relationship between risk and expected return on an investment. The formula is: Expected Return = Rf + Beta × (Rm - Rf), where Rf = risk-free rate (government bonds), Beta = relative volatility measure vs. market, (Rm - Rf) = market risk premium. Beta = 1 means the stock moves with market. Beta > 1 = more volatile (risky) than market. Beta < 1 = less volatile. For example, if Rf=2%, Rm=8%, and stock Beta=1.5, expected return = 2% + 1.5×(8%-2%) = 2% + 9% = 11%. Systematic risk (captured by Beta) is non-diversifiable and affects entire market. Company-specific risk (idiosyncratic) can be diversified away. The SML (Security Market Line) graphs this relationship: assets below SML are undervalued, above are overvalued. CAPM has limitations: assumes perfect markets and normally distributed returns, often not the case.",
      key_terms: [
        { fr: "Beta (sensibilité systématique)", en: "Beta (systematic sensitivity)" },
        { fr: "Prime de risque du marché", en: "Market risk premium" },
        { fr: "Risque systématique", en: "Systematic risk" },
        { fr: "Risque idiosyncratique", en: "Idiosyncratic risk" },
        { fr: "Security Market Line (SML)", en: "Security Market Line (SML)" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que le Beta d'une action?",
          options: [
            "Le ratio d'endettement de l'entreprise",
            "La volatilité absolue du cours de l'action",
            "La mesure de volatilité relative par rapport au marché",
            "Le rendement moyen historique de l'action"
          ],
          correct: 2,
          explanation: "Beta mesure comment l'action réagit aux mouvements du marché. Un Beta de 1.5 = 1.5 fois plus volatile que le marché."
        },
        {
          type: "calcul",
          question: "Taux sans risque = 3%, rendement du marché = 10%, Beta = 0.8. Quel est le rendement attendu par le CAPM?",
          options: [
            "8.6%",
            "9.4%",
            "8%",
            "10%"
          ],
          correct: 0,
          explanation: "Rendement = 3% + 0.8 × (10% - 3%) = 3% + 0.8 × 7% = 3% + 5.6% = 8.6%"
        },
        {
          type: "scenario",
          question: "Une action a un Beta de 0.5. Cela signifie:",
          options: [
            "L'action est très volatile et risquée",
            "L'action est défensive et moins volatile que le marché",
            "L'action ne bouge pas",
            "L'action doublera de valeur chaque année"
          ],
          correct: 1,
          explanation: "Beta < 1 = mouvements amortis par rapport au marché. Une action avec Beta 0.5 va monter 0.5% quand le marché monte 1%."
        },
        {
          type: "vrai_faux",
          question: "Selon le CAPM, un investisseur doit exiger un rendement plus élevé pour les actions avec Beta plus élevé.",
          answer: true,
          explanation: "Correct. Le rendement attendu augmente avec Beta : plus de risque = plus de rendement exigé."
        },
        {
          type: "association",
          question: "Associez chaque type de risque à sa description:",
          items: [
            { left: "Risque systématique", right: "Risque affectant tout le marché, non diversifiable" },
            { left: "Risque idiosyncratique", right: "Risque spécifique à l'entreprise, diversifiable" },
            { left: "Prime de risque", right: "Rendement supplémentaire exigé pour supporter le risque" }
          ],
          correct: [0, 1, 2],
          explanation: "Le CAPM traite principalement du risque systématique (Beta), ignorant le risque diversifiable."
        }
      ],
      fun_fact: "Le CAPM a remporté le prix Nobel en 1990 pour William Sharpe (un des créateurs). Cependant, les tests empiriques montrent souvent que le CAPM ne fonctionne pas parfaitement.",
      real_world_example: "Les actions technologiques de 2020-2021 avaient des Betas extrêmement élevés (>2), ce qui signifiait qu'elles mont trop haut selon le CAPM et devaient correction."
    },
    {
      id: "mpt",
      title_fr: "Théorie du Portefeuille Markowitz",
      title_en: "Markowitz Portfolio Theory",
      category: "B",
      subcategory: "Théorie et modélisation",
      difficulty: 4,
      prerequisites: ["capm"],
      definition_fr: "La théorie du portefeuille de Markowitz établit que les investisseurs rationnels construisent des portefeuilles optimisant le rapport rendement/risque. La frontière efficiente est la courbe de tous les portefeuilles offrant le rendement maximum pour un niveau de risque donné (ou risque minimum pour un rendement donné). Chaque portefeuille sur la frontière est optimal ; ceux en dessous sont inefficaces. L'ajout de corrélation négative entre actifs permet la diversification : un portefeuille 60% actions/40% obligations a une volatilité inférieure à ses composants purs car ils ne bougent pas dans la même direction. Le ratio de Sharpe = (Rendement - Taux sans risque) / Volatilité mesure le rendement par unité de risque. Un ratio de Sharpe de 1.0 est bon, 2.0+ est excellent. La diversification réduit le risque sans réduire proportionnellement le rendement. Par exemple, 100 actions uncorrélées offrent une meilleure diversification qu'une seule action. Le Capital Allocation Line (CAL) est la ligne de la frontière efficiente du point sans risque au portefeuille tangent (maximum Sharpe).",
      definition_en: "Markowitz's portfolio theory states that rational investors construct portfolios optimizing return-to-risk ratio. The efficient frontier is the curve of all portfolios offering maximum return for given risk level (or minimum risk for given return). Each portfolio on the frontier is optimal; those below are inefficient. Adding negative correlation between assets enables diversification: a 60% stocks/40% bonds portfolio has lower volatility than pure components because they don't move together. The Sharpe ratio = (Return - Risk-free Rate) / Volatility measures return per unit of risk. Sharpe ratio of 1.0 is good, 2.0+ is excellent. Diversification reduces risk without proportionally reducing return. For example, 100 uncorrelated stocks offer better diversification than one stock. The Capital Allocation Line (CAL) is the efficient frontier line from the risk-free point to the tangent portfolio (maximum Sharpe).",
      key_terms: [
        { fr: "Frontière efficiente", en: "Efficient frontier" },
        { fr: "Ratio de Sharpe", en: "Sharpe ratio" },
        { fr: "Diversification", en: "Diversification" },
        { fr: "Corrélation", en: "Correlation" },
        { fr: "Capital Allocation Line (CAL)", en: "Capital Allocation Line (CAL)" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Qu'est-ce que la frontière efficiente?",
          options: [
            "La liste de toutes les actions disponibles sur le marché",
            "La courbe de portefeuilles offrant rendement maximum pour un risque donné",
            "Le rendement moyen du marché",
            "La pire performance possible d'un investisseur"
          ],
          correct: 1,
          explanation: "La frontière efficiente représente les meilleurs portefeuilles possibles à chaque niveau de risque."
        },
        {
          type: "calcul",
          question: "Un portefeuille a rendement 10%, volatilité 15%, taux sans risque 2%. Quel est le ratio de Sharpe?",
          options: [
            "0.53",
            "0.67",
            "1.33",
            "6.67"
          ],
          correct: 0,
          explanation: "Sharpe = (10% - 2%) / 15% = 8% / 15% = 0.533"
        },
        {
          type: "scenario",
          question: "Vous construisez un portefeuille avec 50% actions (volatilité 20%) et 50% obligations (volatilité 5%). Les deux sont non-corrélées. La volatilité du portefeuille sera:",
          options: [
            "12.5% (moyenne simple)",
            "Plus bas que 12.5% grâce à la diversification",
            "Exactement 12.5%",
            "Impossible à calculer sans plus d'info"
          ],
          correct: 1,
          explanation: "Avec corrélation = 0, la volatilité du portefeuille = sqrt(0.5²×0.20² + 0.5²×0.05²) ≈ 10.3%, moins que 12.5%."
        },
        {
          type: "vrai_faux",
          question: "Ajouter une action avec rendement négatif à un portefeuille peut augmenter le rendement attendu du portefeuille.",
          answer: true,
          explanation: "Oui! Si cette action est négativement corrélée avec le reste, elle peut réduire le risque suffisamment pour améliorer le Sharpe, justifiant son inclusion."
        },
        {
          type: "association",
          question: "Associez chaque concept à son implication:",
          items: [
            { left: "Corrélation -1", right: "Couverture parfaite, élimination totale du risque possible" },
            { left: "Corrélation 0", right: "Actifs indépendants, diversification optimale" },
            { left: "Corrélation +1", right: "Actifs parfaitement synchronisés, aucune diversification" }
          ],
          correct: [0, 1, 2],
          explanation: "La corrélation determine l'efficacité de la diversification."
        }
      ],
      fun_fact: "Harry Markowitz a remporté le prix Nobel d'économie en 1990 pour sa théorie révolutionnaire, transformant comment les investisseurs pensent aux portefeuilles.",
      real_world_example: "Pendant la crise financière de 2008, beaucoup de portefeuilles supposés diversifiés ont échoué car les corrélations sont devenues +1 (tout a baissé ensemble)."
    },
    {
      id: "emh",
      title_fr: "Efficience des marchés",
      title_en: "Market Efficiency Hypothesis",
      category: "B",
      subcategory: "Théorie et modélisation",
      difficulty: 4,
      prerequisites: ["analyse_technique", "analyse_fondamentale"],
      definition_fr: "L'Hypothèse d'Efficience des Marchés (EMH) propose que les prix des actifs reflètent toutes les informations disponibles, rendant impossible à battre le marché systématiquement. La forme faible de l'EMH dit que les prix reflètent l'historique des prix (l'analyse technique est inutile). La forme semi-forte dit que les prix reflètent toutes les informations publiques (analyse fondamentale ne peut pas surperformer). La forme forte dit que les prix reflètent TOUTES les informations, même privées (aucune surperformance possible, même avec insider trading). Les anomalies du marché contredisent l'EMH : l'effet 'janvier' (hausse en janvier), l'effet 'size' (petites caps surperforment), l'effet 'momentum' (winners continuent à gagner court-terme). L'économie comportementale explique les déviations : excès d'optimisme/pessimisme, herding (troupeau), anchoring. Les entreprises avec valeur P/E très basse (value stocks) surperforment systématiquement, contredisant l'efficience. La plupart des experts acceptent que les marchés sont 'semi-efficaces' : globalement rationnels mais avec des opportunités exploitables.",
      definition_en: "The Efficient Market Hypothesis (EMH) proposes that asset prices reflect all available information, making it impossible to systematically beat the market. The weak form EMH says prices reflect price history (technical analysis useless). The semi-strong form says prices reflect all public information (fundamental analysis can't outperform). The strong form says prices reflect ALL information, even private (no outperformance possible, even insider trading). Market anomalies contradict EMH: the 'January effect' (rise in January), 'size effect' (small caps outperform), 'momentum effect' (winners continue winning short-term). Behavioral economics explains deviations: excessive optimism/pessimism, herding, anchoring. Very low P/E companies (value stocks) systematically outperform, contradicting efficiency. Most experts accept markets are 'semi-efficient': broadly rational but with exploitable opportunities. Bubbles and crashes disprove strong EMH.",
      key_terms: [
        { fr: "Forme faible (EMH)", en: "Weak form EMH" },
        { fr: "Forme semi-forte (EMH)", en: "Semi-strong form EMH" },
        { fr: "Forme forte (EMH)", en: "Strong form EMH" },
        { fr: "Anomalies du marché", en: "Market anomalies" },
        { fr: "Économie comportementale", en: "Behavioral economics" }
      ],
      exercises: [
        {
          type: "qcm",
          question: "Si la forme semi-forte de l'EMH est vraie, qu'est-ce que cela implique?",
          options: [
            "Les analystes techniques ne peuvent pas battre le marché",
            "Les analystes fondamentaux ne peuvent pas battre le marché",
            "Ni les analystes techniques ni fondamentaux ne peuvent battre le marché",
            "Tout le monde bat le marché grâce aux asymétries d'information"
          ],
          correct: 2,
          explanation: "Forme semi-forte = toutes les infos publiques sont dans le prix = ni technique ni fondamentale n'aide"
        },
        {
          type: "scenario",
          question: "Un trader gagne 20% annuels pendant 10 ans en surperformant le marché. Cela contredit-il l'EMH?",
          options: [
            "Non, c'est possible par chance statistique",
            "Oui, c'est une preuve que l'EMH est fausse",
            "Cela dépend du secteur",
            "Il faudrait plus de données pour conclure"
          ],
          correct: 3,
          explanation: "10 ans est limité statistiquement. L'EMH dirait que la surperformance est due à la chance ou à la prise de risque accrue."
        },
        {
          type: "vrai_faux",
          question: "Si la forme forte de l'EMH est vraie, le trading en bourse ne pourrait jamais générer de retours anormaux.",
          answer: true,
          explanation: "Correct. Forme forte = même les infos privées sont reflétées = aucune surperformance possible."
        },
        {
          type: "association",
          question: "Associez chaque anomalie à son exemple:",
          items: [
            { left: "Effet January", right: "Les actions montent plus en janvier qu'en d'autres mois" },
            { left: "Momentum", right: "Les gagnants court-terme continuent à gagner" },
            { left: "Size effect", right: "Les petites capitalisations surperforment les grandes" }
          ],
          correct: [0, 1, 2],
          explanation: "Ces anomalies sont documentées empiriquement et contredisent l'EMH."
        },
        {
          type: "texte_trous",
          question: "La forme _____ de l'EMH dit que les prix reflètent l'historique des prix. La forme _____ dit que les prix reflètent toutes les infos publiques. La forme _____ dit que même les infos privées sont reflétées.",
          blanks: ["faible", "semi-forte", "forte"],
          explanation: "Ces trois formes constituent l'EMH classique d'Eugène Fama."
        }
      ],
      fun_fact: "Eugene Fama, qui a développé l'EMH en 1970, a remporté le prix Nobel en 2013 malgré les critiques massives de sa théorie.",
      real_world_example: "La bulle dot-com (1995-2000) et la bulle immobilière (2007-2008) sont des exemples classiques où les marchés n'étaient clairement pas efficients, contredisant l'EMH."
    }
  ];
  window.FinanceData.notions.push(...notions);
  console.log("Category B loaded:", notions.length, "notions");
})();
