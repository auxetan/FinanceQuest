(function(){
    const notions = [
        {
            id: "capitales_europe",
            title_fr: "Capitales d'Europe",
            title_en: "European Capitals",
            category: "J",
            difficulty: 1,
            prerequisites: [],
            definition_fr: "Les capitales sont les villes principales où siègent les gouvernements des pays. En Europe, elles jouent un rôle central dans l'administration politique et économique.",
            definition_en: "Capitals are the main cities where the governments of countries are seated. In Europe, they play a central role in political and economic administration.",
            key_terms: [
                {fr: "Capitale", en: "Capital"},
                {fr: "Siège du gouvernement", en: "Seat of government"},
                {fr: "Métropole politique", en: "Political metropolis"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de la Suisse ?",
                    question_en: "What is the capital of Switzerland?",
                    options: [
                        {fr: "Zurich", en: "Zurich"},
                        {fr: "Berne", en: "Bern"},
                        {fr: "Genève", en: "Geneva"},
                        {fr: "Lausanne", en: "Lausanne"}
                    ],
                    correct: 1,
                    explanation_fr: "Berne est la capitale de la Suisse depuis 1848, bien que Zurich soit plus grande économiquement."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de la Pologne ?",
                    question_en: "What is the capital of Poland?",
                    options: [
                        {fr: "Cracovie", en: "Krakow"},
                        {fr: "Varsovie", en: "Warsaw"},
                        {fr: "Gdańsk", en: "Gdansk"},
                        {fr: "Wrocław", en: "Wroclaw"}
                    ],
                    correct: 1,
                    explanation_fr: "Varsovie est la capitale et plus grande ville de Pologne, centre politique et culturel du pays."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de la Grèce ?",
                    question_en: "What is the capital of Greece?",
                    options: [
                        {fr: "Thessalonique", en: "Thessaloniki"},
                        {fr: "Athènes", en: "Athens"},
                        {fr: "Patras", en: "Patras"},
                        {fr: "Héraklion", en: "Heraklion"}
                    ],
                    correct: 1,
                    explanation_fr: "Athènes, capitale de la Grèce depuis 1834, est le foyer de la démocratie antique et centre économique moderne."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Amsterdam est la capitale officielle des Pays-Bas.",
                    question_en: "Amsterdam is the official capital of the Netherlands.",
                    answer: false,
                    explanation_fr: "La Haye est la capitale officielle des Pays-Bas où siège le gouvernement, bien qu'Amsterdam soit la plus grande ville."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de la République Tchèque ?",
                    question_en: "What is the capital of the Czech Republic?",
                    options: [
                        {fr: "Brno", en: "Brno"},
                        {fr: "Ostrava", en: "Ostrava"},
                        {fr: "Prague", en: "Prague"},
                        {fr: "Plzeň", en: "Plzen"}
                    ],
                    correct: 2,
                    explanation_fr: "Prague, capitale de la République Tchèque depuis sa formation en 1993, est aussi la capitale historique de la Bohême."
                }
            ],
            fun_fact_fr: "La Haye aux Pays-Bas est le siège de la Cour Internationale de Justice et accueille les institutions judiciaires internationales majeures."
        },
        {
            id: "capitales_monde",
            title_fr: "Capitales du monde",
            title_en: "World Capitals",
            category: "J",
            difficulty: 1,
            prerequisites: [],
            definition_fr: "Chaque pays du monde possède une capitale qui représente son centre politique et administratif. Il existe 195 pays reconnus sur terre.",
            definition_en: "Every country in the world has a capital that represents its political and administrative center. There are 195 recognized countries on Earth.",
            key_terms: [
                {fr: "Capitale", en: "Capital"},
                {fr: "État nation", en: "Nation state"},
                {fr: "Reconnaissance internationale", en: "International recognition"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de la Thaïlande ?",
                    question_en: "What is the capital of Thailand?",
                    options: [
                        {fr: "Chiang Mai", en: "Chiang Mai"},
                        {fr: "Bangkok", en: "Bangkok"},
                        {fr: "Phuket", en: "Phuket"},
                        {fr: "Pattaya", en: "Pattaya"}
                    ],
                    correct: 1,
                    explanation_fr: "Bangkok, capitale de la Thaïlande, est le cœur politique, économique et culturel du pays, connue pour ses temples et sa vie urbaine dynamique."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de l'Égypte ?",
                    question_en: "What is the capital of Egypt?",
                    options: [
                        {fr: "Alexandrie", en: "Alexandria"},
                        {fr: "Giza", en: "Giza"},
                        {fr: "Le Caire", en: "Cairo"},
                        {fr: "Assouan", en: "Aswan"}
                    ],
                    correct: 2,
                    explanation_fr: "Le Caire est la capitale et plus grande ville d'Égypte, centre politique et administratif du pays depuis le 19e siècle."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de l'Afrique du Sud ?",
                    question_en: "What is the capital of South Africa?",
                    options: [
                        {fr: "Le Cap", en: "Cape Town"},
                        {fr: "Johannesburg", en: "Johannesburg"},
                        {fr: "Pretoria", en: "Pretoria"},
                        {fr: "Durban", en: "Durban"}
                    ],
                    correct: 2,
                    explanation_fr: "Pretoria est la capitale administrative de l'Afrique du Sud. Le Cap est la capitale législative et Johannesburg le centre économique."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Brasília est la capitale du Brésil depuis sa création en 1960.",
                    question_en: "Brasília has been the capital of Brazil since its creation in 1960.",
                    answer: true,
                    explanation_fr: "Brasília a été construite spécifiquement pour être la capitale fédérale du Brésil, remplaçant Rio de Janeiro en 1960."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la capitale de l'Australie ?",
                    question_en: "What is the capital of Australia?",
                    options: [
                        {fr: "Sydney", en: "Sydney"},
                        {fr: "Melbourne", en: "Melbourne"},
                        {fr: "Canberra", en: "Canberra"},
                        {fr: "Brisbane", en: "Brisbane"}
                    ],
                    correct: 2,
                    explanation_fr: "Canberra a été construite en 1927 comme compromise entre Sydney et Melbourne pour être la capitale fédérale de l'Australie."
                }
            ],
            fun_fact_fr: "La Nouvelle-Delhi en Inde est une capitale construite par les Britanniques au début du 20e siècle, remplaçant Calcutta comme siège du pouvoir."
        },
        {
            id: "drapeaux",
            title_fr: "Drapeaux du monde",
            title_en: "World Flags",
            category: "J",
            difficulty: 1,
            prerequisites: [],
            definition_fr: "Les drapeaux sont des symboles nationaux représentant l'identité, l'histoire et les valeurs des pays. Chaque couleur et motif a une signification particulière.",
            definition_en: "Flags are national symbols representing the identity, history and values of countries. Each color and pattern has a particular meaning.",
            key_terms: [
                {fr: "Drapeau national", en: "National flag"},
                {fr: "Symbole patriotique", en: "Patriotic symbol"},
                {fr: "Héraldique", en: "Heraldry"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "Le drapeau français est composé de trois bandes verticales. Quel en est l'ordre de gauche à droite ?",
                    question_en: "The French flag is composed of three vertical stripes. What is their order from left to right?",
                    options: [
                        {fr: "Bleu, blanc, rouge", en: "Blue, white, red"},
                        {fr: "Blanc, bleu, rouge", en: "White, blue, red"},
                        {fr: "Bleu, rouge, blanc", en: "Blue, red, white"},
                        {fr: "Rouge, blanc, bleu", en: "Red, white, blue"}
                    ],
                    correct: 0,
                    explanation_fr: "Le drapeau français composé de bleu, blanc et rouge a été adopté pendant la Révolution française en 1790."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Le drapeau brésilien contient une croix rouge sur fond vert.",
                    question_en: "The Brazilian flag contains a red cross on a green background.",
                    answer: false,
                    explanation_fr: "Le drapeau brésilien est vert avec un losange jaune contenant une bande bleue, représentant les riches ressources naturelles du pays."
                },
                {
                    type: "qcm",
                    question_fr: "Quel drapeau contient une feuille d'érable rouge ?",
                    question_en: "Which flag contains a red maple leaf?",
                    options: [
                        {fr: "États-Unis", en: "United States"},
                        {fr: "Canada", en: "Canada"},
                        {fr: "Japon", en: "Japan"},
                        {fr: "Australie", en: "Australia"}
                    ],
                    correct: 1,
                    explanation_fr: "Le Canada a adopté son actuel drapeau avec la feuille d'érable rouge en 1965, symbole national de grande importance."
                },
                {
                    type: "association",
                    question_fr: "Associez les drapeaux à leurs pays",
                    question_en: "Match the flags to their countries",
                    pairs: [
                        {left_fr: "Croix blanche sur fond rouge", right_fr: "Suisse", left_en: "White cross on red background", right_en: "Switzerland"},
                        {left_fr: "Trois bandes horizontales: noir, rouge, or", right_fr: "Allemagne", left_en: "Three horizontal stripes: black, red, gold", right_en: "Germany"},
                        {left_fr: "Cercle rouge au centre", right_fr: "Japon", left_en: "Red circle in the center", right_en: "Japan"},
                        {left_fr: "Étoile et croissant blanc", right_fr: "Turquie", left_en: "White star and crescent", right_en: "Turkey"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Combien d'étoiles compte le drapeau des États-Unis ?",
                    question_en: "How many stars are on the United States flag?",
                    options: [
                        {fr: "48", en: "48"},
                        {fr: "50", en: "50"},
                        {fr: "52", en: "52"},
                        {fr: "54", en: "54"}
                    ],
                    correct: 1,
                    explanation_fr: "Le drapeau américain compte 50 étoiles, représentant les 50 États. Chaque étoile a été ajoutée lors de l'adhésion d'un nouvel État."
                }
            ],
            fun_fact_fr: "Le Népal est le seul pays avec un drapeau non rectangulaire au monde, composé de deux triangles imbriqués représentant les chaînes de montagnes."
        },
        {
            id: "monnaies",
            title_fr: "Monnaies du monde",
            title_en: "World Currencies",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "Les monnaies sont les systèmes de valeur d'échange utilisés dans chaque pays. Elles reflètent la stabilité économique et la souveraineté nationale.",
            definition_en: "Currencies are systems of exchange value used in each country. They reflect economic stability and national sovereignty.",
            key_terms: [
                {fr: "Monnaie fiduciaire", en: "Fiat currency"},
                {fr: "Taux de change", en: "Exchange rate"},
                {fr: "Réserves de devises", en: "Foreign reserves"}
            ],
            exercises: [
                {
                    type: "association",
                    question_fr: "Associez les monnaies aux pays",
                    question_en: "Match currencies to countries",
                    pairs: [
                        {left_fr: "Livre sterling (£)", right_fr: "Royaume-Uni", left_en: "Pound sterling (£)", right_en: "United Kingdom"},
                        {left_fr: "Yen (¥)", right_fr: "Japon", left_en: "Yen (¥)", right_en: "Japan"},
                        {left_fr: "Franc suisse (CHF)", right_fr: "Suisse", left_en: "Swiss franc (CHF)", right_en: "Switzerland"},
                        {left_fr: "Rupiah", right_fr: "Indonésie", left_en: "Rupiah", right_en: "Indonesia"},
                        {left_fr: "Couronne suédoise (kr)", right_fr: "Suède", left_en: "Swedish krona (kr)", right_en: "Sweden"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Quelle est la monnaie commune de la zone euro ?",
                    question_en: "What is the common currency of the eurozone?",
                    options: [
                        {fr: "Dollar européen", en: "European dollar"},
                        {fr: "Euro (€)", en: "Euro (€)"},
                        {fr: "Écu", en: "ECU"},
                        {fr: "Mark", en: "Mark"}
                    ],
                    correct: 1,
                    explanation_fr: "L'euro a été lancé en 1999 comme monnaie virtuelle et en circulation physique depuis 2002 dans les pays de la zone euro."
                },
                {
                    type: "vrai_faux",
                    question_fr: "La Chine utilise le Renminbi (RMB ou yuan) comme monnaie officielle.",
                    question_en: "China uses the Renminbi (RMB or yuan) as its official currency.",
                    answer: true,
                    explanation_fr: "Le Renminbi, littéralement 'monnaie du peuple', est la monnaie officielle de la Chine depuis 1949."
                },
                {
                    type: "qcm",
                    question_fr: "Quelle monnaie est utilisée au Brésil ?",
                    question_en: "What currency is used in Brazil?",
                    options: [
                        {fr: "Peso brésilien", en: "Brazilian peso"},
                        {fr: "Réal brésilien", en: "Brazilian real"},
                        {fr: "Cruzado brésilien", en: "Brazilian cruzado"},
                        {fr: "Escudo brésilien", en: "Brazilian escudo"}
                    ],
                    correct: 1,
                    explanation_fr: "Le Real brésilien (R$) est la monnaie officielle du Brésil depuis 1994, introduite dans le cadre d'une réforme économique majeure."
                },
                {
                    type: "qcm",
                    question_fr: "Quel pays utilise le Dinar comme monnaie ?",
                    question_en: "Which country uses the Dinar as currency?",
                    options: [
                        {fr: "Maroc", en: "Morocco"},
                        {fr: "Irak", en: "Iraq"},
                        {fr: "Allemagne", en: "Germany"},
                        {fr: "Portugal", en: "Portugal"}
                    ],
                    correct: 1,
                    explanation_fr: "L'Irak utilise le Dinar irakien, mais plusieurs autres pays du Moyen-Orient et d'Afrique du Nord utilisent aussi le dinar (Tunisie, Algérie, Libye, Serbie)."
                }
            ],
            fun_fact_fr: "La Suisse, bien qu'en Europe, n'a pas adopté l'euro et garde son franc suisse très stable, considéré comme l'une des monnaies les plus sûres au monde."
        },
        {
            id: "organisations_intl",
            title_fr: "Organisations internationales",
            title_en: "International Organizations",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "Les organisations internationales sont des entités créées par des traités entre États pour coordonner les politiques et résoudre les problèmes globaux.",
            definition_en: "International organizations are entities created by treaties between states to coordinate policies and solve global problems.",
            key_terms: [
                {fr: "Traité international", en: "International treaty"},
                {fr: "Coopération multilatérale", en: "Multilateral cooperation"},
                {fr: "Organe décisionnel", en: "Decision-making body"}
            ],
            exercises: [
                {
                    type: "association",
                    question_fr: "Associez les organisations à leurs missions principales",
                    question_en: "Match organizations to their main missions",
                    pairs: [
                        {left_fr: "ONU", right_fr: "Maintien de la paix et coopération internationale", left_en: "UN", right_en: "Peace and international cooperation"},
                        {left_fr: "FMI", right_fr: "Stabilité monétaire et aide aux crises économiques", left_en: "IMF", right_en: "Monetary stability and economic aid"},
                        {left_fr: "OMS", right_fr: "Santé publique mondiale", left_en: "WHO", right_en: "Global public health"},
                        {left_fr: "OTAN", right_fr: "Alliance de défense collective", left_en: "NATO", right_en: "Collective defense alliance"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "En quelle année l'ONU a-t-elle été fondée ?",
                    question_en: "In what year was the UN founded?",
                    options: [
                        {fr: "1935", en: "1935"},
                        {fr: "1945", en: "1945"},
                        {fr: "1950", en: "1950"},
                        {fr: "1955", en: "1955"}
                    ],
                    correct: 1,
                    explanation_fr: "L'Organisation des Nations Unies a été fondée le 24 octobre 1945 après la Seconde Guerre mondiale pour maintenir la paix internationale."
                },
                {
                    type: "qcm",
                    question_fr: "Quel est le rôle principal de la Banque mondiale ?",
                    question_en: "What is the main role of the World Bank?",
                    options: [
                        {fr: "Émettre la monnaie mondiale", en: "Issuing world currency"},
                        {fr: "Financer les projets de développement dans les pays", en: "Financing development projects in countries"},
                        {fr: "Gérer les réserves d'or", en: "Managing gold reserves"},
                        {fr: "Contrôler l'inflation mondiale", en: "Controlling global inflation"}
                    ],
                    correct: 1,
                    explanation_fr: "La Banque mondiale fournit des prêts et des subventions pour soutenir les projets de développement économique dans les pays en développement."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Le Conseil de sécurité de l'ONU compte 15 membres, dont 5 permanents avec droit de veto.",
                    question_en: "The UN Security Council has 15 members, including 5 permanent members with veto power.",
                    answer: true,
                    explanation_fr: "Le Conseil de sécurité comprend 10 membres non permanents élus pour 2 ans et 5 permanents (États-Unis, Russie, Chine, France, Royaume-Uni)."
                },
                {
                    type: "qcm",
                    question_fr: "Quel est le siège de la Cour Internationale de Justice ?",
                    question_en: "Where is the International Court of Justice headquartered?",
                    options: [
                        {fr: "Genève, Suisse", en: "Geneva, Switzerland"},
                        {fr: "La Haye, Pays-Bas", en: "The Hague, Netherlands"},
                        {fr: "Strasbourg, France", en: "Strasbourg, France"},
                        {fr: "New York, États-Unis", en: "New York, United States"}
                    ],
                    correct: 1,
                    explanation_fr: "La Cour Internationale de Justice, organe judiciaire principal de l'ONU, est basée à La Haye aux Pays-Bas depuis 1946."
                }
            ],
            fun_fact_fr: "La Banque centrale européenne (BCE) est basée à Francfort et gère la politique monétaire de la zone euro pour 20 États membres."
        },
        {
            id: "geographie_physique",
            title_fr: "Géographie physique",
            title_en: "Physical Geography",
            category: "J",
            difficulty: 1,
            prerequisites: [],
            definition_fr: "La géographie physique étudie les éléments naturels de la Terre : continents, océans, montagnes, fleuves et climat. Elle forme la base des systèmes naturels.",
            definition_en: "Physical geography studies the natural features of Earth: continents, oceans, mountains, rivers and climate. It forms the basis of natural systems.",
            key_terms: [
                {fr: "Continent", en: "Continent"},
                {fr: "Océan", en: "Ocean"},
                {fr: "Relief terrestre", en: "Landform"}
            ],
            exercises: [
                {
                    type: "association",
                    question_fr: "Associez les plus grands océans du monde",
                    question_en: "Match the world's largest oceans",
                    pairs: [
                        {left_fr: "Océan Pacifique", right_fr: "Plus grand océan, couvre ~165 millions km²", left_en: "Pacific Ocean", right_en: "Largest ocean, covers ~165 million km²"},
                        {left_fr: "Océan Atlantique", right_fr: "Deuxième plus grand, entre Europe et Amérique", left_en: "Atlantic Ocean", right_en: "Second largest, between Europe and America"},
                        {left_fr: "Océan Indien", right_fr: "Entre Afrique et Asie", left_en: "Indian Ocean", right_en: "Between Africa and Asia"},
                        {left_fr: "Océan Arctique", right_fr: "Autour du Pôle Nord", left_en: "Arctic Ocean", right_en: "Around the North Pole"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Quel est le plus haut sommet du monde ?",
                    question_en: "What is the highest mountain in the world?",
                    options: [
                        {fr: "K2", en: "K2"},
                        {fr: "Mont Everest", en: "Mount Everest"},
                        {fr: "Kangchenjunga", en: "Kangchenjunga"},
                        {fr: "Makalu", en: "Makalu"}
                    ],
                    correct: 1,
                    explanation_fr: "L'Everest, situé dans l'Himalaya, atteint 8 849 mètres et reste le plus haut sommet de la Terre."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Le Nil est le plus long fleuve du monde, s'écoulant en Afrique du Nord.",
                    question_en: "The Nile is the longest river in the world, flowing in North Africa.",
                    answer: true,
                    explanation_fr: "Le Nil mesure environ 6 650 km et traverse 11 pays en Afrique avant de se jeter en Méditerranée en Égypte."
                },
                {
                    type: "qcm",
                    question_fr: "Combien de continents compte la Terre ?",
                    question_en: "How many continents does Earth have?",
                    options: [
                        {fr: "5", en: "5"},
                        {fr: "6", en: "6"},
                        {fr: "7", en: "7"},
                        {fr: "8", en: "8"}
                    ],
                    correct: 2,
                    explanation_fr: "La Terre compte 7 continents : Asie, Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Europe et Océanie."
                },
                {
                    type: "qcm",
                    question_fr: "Quel est le plus grand lac d'eau douce du monde ?",
                    question_en: "What is the largest freshwater lake in the world?",
                    options: [
                        {fr: "Lac Baikal", en: "Lake Baikal"},
                        {fr: "Lac Supérieur", en: "Lake Superior"},
                        {fr: "Lac Victoria", en: "Lake Victoria"},
                        {fr: "Lac Tanganyika", en: "Lake Tanganyika"}
                    ],
                    correct: 1,
                    explanation_fr: "Le Lac Supérieur, l'un des Grands Lacs d'Amérique du Nord, est le plus grand lac d'eau douce avec 82 100 km²."
                }
            ],
            fun_fact_fr: "La Forêt Amazonienne produit environ 20% de l'oxygène mondial et couvre une surface de 5,5 millions de km² répartis entre 9 pays."
        },
        {
            id: "economie_mondiale",
            title_fr: "Grandes puissances économiques",
            title_en: "Major Economic Powers",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "Les grandes puissances économiques sont les pays ayant le plus grand produit intérieur brut (PIB) et influence dans le commerce mondial.",
            definition_en: "Major economic powers are countries with the largest gross domestic product (GDP) and influence in global trade.",
            key_terms: [
                {fr: "PIB (Produit Intérieur Brut)", en: "GDP (Gross Domestic Product)"},
                {fr: "Puissance économique", en: "Economic power"},
                {fr: "Commerce international", en: "International trade"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "Quel pays avait le plus grand PIB nominal en 2024 ?",
                    question_en: "Which country had the largest nominal GDP in 2024?",
                    options: [
                        {fr: "Chine", en: "China"},
                        {fr: "États-Unis", en: "United States"},
                        {fr: "Japon", en: "Japan"},
                        {fr: "Allemagne", en: "Germany"}
                    ],
                    correct: 1,
                    explanation_fr: "Les États-Unis maintiennent le plus grand PIB nominal au monde avec une économie diversifiée et bien développée."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Le G7 réunit les 7 plus grandes économies mondialement en terme de PIB nominal.",
                    question_en: "The G7 brings together the 7 largest economies in the world by nominal GDP.",
                    answer: true,
                    explanation_fr: "Le G7 comprend : États-Unis, Japon, Allemagne, Royaume-Uni, France, Italie et Canada, les 7 plus riches démocraties industrialisées."
                },
                {
                    type: "association",
                    question_fr: "Associez les économies à leurs caractéristiques",
                    question_en: "Match economies to their characteristics",
                    pairs: [
                        {left_fr: "États-Unis", right_fr: "Plus grande économie avec technologie avancée", left_en: "United States", right_en: "Largest economy with advanced technology"},
                        {left_fr: "Chine", right_fr: "Manufacturier mondial, 2e PIB nominal", left_en: "China", right_en: "Global manufacturer, 2nd nominal GDP"},
                        {left_fr: "Japon", right_fr: "Technologie, robotique, 3e économie mondiale", left_en: "Japan", right_en: "Technology, robotics, 3rd largest economy"},
                        {left_fr: "Allemagne", right_fr: "Moteur industriel européen, ingénierie", left_en: "Germany", right_en: "European industrial engine, engineering"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Que signifie BRICS ?",
                    question_en: "What does BRICS stand for?",
                    options: [
                        {fr: "Brazil, Russie, Inde, Corée, Suisse", en: "Brazil, Russia, India, Korea, Switzerland"},
                        {fr: "Brazil, Russie, Inde, Chine, Afrique du Sud", en: "Brazil, Russia, India, China, South Africa"},
                        {fr: "Belgique, Roumanie, Italie, Canada, Suède", en: "Belgium, Romania, Italy, Canada, Sweden"},
                        {fr: "Bulgarie, Russie, Irlande, Croatie, Serbie", en: "Bulgaria, Russia, Ireland, Croatia, Serbia"}
                    ],
                    correct: 1,
                    explanation_fr: "BRICS est un groupe de 5 économies majeures en développement représentant environ 23% du PIB mondial et 46% de la population."
                },
                {
                    type: "qcm",
                    question_fr: "Quel pays a la plus grande économie en Europe ?",
                    question_en: "Which country has the largest economy in Europe?",
                    options: [
                        {fr: "Royaume-Uni", en: "United Kingdom"},
                        {fr: "France", en: "France"},
                        {fr: "Allemagne", en: "Germany"},
                        {fr: "Italie", en: "Italy"}
                    ],
                    correct: 2,
                    explanation_fr: "L'Allemagne a la plus grande économie en Europe avec un PIB d'environ 4,3 trillions USD, grâce à son secteur manufacturier et exports."
                }
            ],
            fun_fact_fr: "La Corée du Sud, avec un petit territoire, est devenue la 10e plus grande économie mondiale grâce à ses géants technologiques comme Samsung et LG."
        },
        {
            id: "union_europeenne",
            title_fr: "L'Union européenne",
            title_en: "The European Union",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "L'Union européenne est une union politique et économique de 27 États membres européens fondée sur la coopération et l'intégration.",
            definition_en: "The European Union is a political and economic union of 27 European member states founded on cooperation and integration.",
            key_terms: [
                {fr: "État membre", en: "Member state"},
                {fr: "Traité de Maastricht", en: "Maastricht Treaty"},
                {fr: "Commission européenne", en: "European Commission"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "En quelle année le Traité de Maastricht a-t-il été signé ?",
                    question_en: "In what year was the Maastricht Treaty signed?",
                    options: [
                        {fr: "1985", en: "1985"},
                        {fr: "1992", en: "1992"},
                        {fr: "1995", en: "1995"},
                        {fr: "2000", en: "2000"}
                    ],
                    correct: 1,
                    explanation_fr: "Le Traité de Maastricht, signé le 7 février 1992, a fondé l'Union européenne et établi l'euro comme monnaie unique."
                },
                {
                    type: "vrai_faux",
                    question_fr: "Tous les pays de l'Union européenne utilisent l'euro comme monnaie.",
                    question_en: "All countries in the European Union use the euro as currency.",
                    answer: false,
                    explanation_fr: "20 des 27 États membres utilisent l'euro (la zone euro). La Suède, Pologne, Hongrie et autres conservent leur propre monnaie."
                },
                {
                    type: "qcm",
                    question_fr: "Combien de pays constituent l'Union européenne en 2024 ?",
                    question_en: "How many countries make up the European Union in 2024?",
                    options: [
                        {fr: "25", en: "25"},
                        {fr: "27", en: "27"},
                        {fr: "28", en: "28"},
                        {fr: "29", en: "29"}
                    ],
                    correct: 1,
                    explanation_fr: "L'UE compte 27 États membres depuis le départ du Royaume-Uni le 31 janvier 2020 (Brexit)."
                },
                {
                    type: "association",
                    question_fr: "Associez les institutions européennes à leurs rôles",
                    question_en: "Match European institutions to their roles",
                    pairs: [
                        {left_fr: "Commission européenne", right_fr: "Exécutif de l'UE, propose les lois", left_en: "European Commission", right_en: "Executive of the EU, proposes laws"},
                        {left_fr: "Parlement européen", right_fr: "Assemblée élue représentant les citoyens", left_en: "European Parliament", right_en: "Elected assembly representing citizens"},
                        {left_fr: "Conseil européen", right_fr: "Réunit les chefs d'État et gouvernement", left_en: "European Council", right_en: "Brings together heads of state and government"},
                        {left_fr: "Cour de Justice", right_fr: "Assure le respect du droit européen", left_en: "Court of Justice", right_en: "Ensures compliance with EU law"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Quel était le premier nom de l'Union européenne ?",
                    question_en: "What was the first name of the European Union?",
                    options: [
                        {fr: "Marché commun européen", en: "European Common Market"},
                        {fr: "Communauté économique européenne", en: "European Economic Community"},
                        {fr: "Communauté charbon-acier", en: "Coal and Steel Community"},
                        {fr: "Union douanière", en: "Customs Union"}
                    ],
                    correct: 2,
                    explanation_fr: "La Communauté européenne du charbon et de l'acier (CECA), fondée en 1951, est l'origine de l'UE moderne avec 6 pays fondateurs."
                }
            ],
            fun_fact_fr: "Le Parlement européen compte 705 députés élus au suffrage universel tous les 5 ans et représente plus de 450 millions de citoyens."
        },
        {
            id: "zones_monetaires",
            title_fr: "Zones monétaires",
            title_en: "Monetary Zones",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "Les zones monétaires sont des régions où plusieurs pays utilisent la même monnaie ou coordonnent leurs politiques monétaires pour faciliter le commerce.",
            definition_en: "Monetary zones are regions where several countries use the same currency or coordinate monetary policies to facilitate trade.",
            key_terms: [
                {fr: "Intégration monétaire", en: "Monetary integration"},
                {fr: "Zone de change fixe", en: "Fixed exchange zone"},
                {fr: "Banque centrale commune", en: "Common central bank"}
            ],
            exercises: [
                {
                    type: "qcm",
                    question_fr: "La zone euro compte combien de pays en 2024 ?",
                    question_en: "How many countries are in the eurozone in 2024?",
                    options: [
                        {fr: "17", en: "17"},
                        {fr: "19", en: "19"},
                        {fr: "20", en: "20"},
                        {fr: "22", en: "22"}
                    ],
                    correct: 2,
                    explanation_fr: "La zone euro compte 20 pays en 2024 après l'adhésion de la Lituanie en 2015, tous utilisant l'euro comme monnaie officielle."
                },
                {
                    type: "association",
                    question_fr: "Associez les zones monétaires à leurs monnaies",
                    question_en: "Match monetary zones to their currencies",
                    pairs: [
                        {left_fr: "Zone euro", right_fr: "Euro (€)", left_en: "Eurozone", right_en: "Euro (€)"},
                        {left_fr: "Pays anglo-saxons majeurs", right_fr: "Livre sterling (£), Dollar ($)", left_en: "Major Anglo-Saxon countries", right_en: "Pound sterling (£), Dollar ($)"},
                        {left_fr: "Asie de l'Est", right_fr: "Yen (¥), Yuan (¥), Won (₩)", left_en: "East Asia", right_en: "Yen (¥), Yuan (¥), Won (₩)"},
                        {left_fr: "Afrique de l'Ouest", right_fr: "Franc CFA", left_en: "West Africa", right_en: "CFA franc"}
                    ]
                },
                {
                    type: "vrai_faux",
                    question_fr: "La Banque Centrale Européenne (BCE) est responsable de la politique monétaire de la zone euro.",
                    question_en: "The European Central Bank (ECB) is responsible for the monetary policy of the eurozone.",
                    answer: true,
                    explanation_fr: "La BCE, basée à Francfort en Allemagne depuis 1998, contrôle l'inflation, les taux d'intérêt et la stabilité financière de la zone euro."
                },
                {
                    type: "qcm",
                    question_fr: "Quel pays a été le dernier à rejoindre la zone euro parmi les grands États européens ?",
                    question_en: "Which country was the last among major European states to join the eurozone?",
                    options: [
                        {fr: "Slovénie", en: "Slovenia"},
                        {fr: "Estonie", en: "Estonia"},
                        {fr: "Lituanie", en: "Lithuania"},
                        {fr: "Grèce", en: "Greece"}
                    ],
                    correct: 2,
                    explanation_fr: "La Lituanie a été le dernier pays balte à adopter l'euro en janvier 2015, devenant le 19e membre de la zone euro."
                },
                {
                    type: "qcm",
                    question_fr: "Quels pays européens conservent délibérément leur propre monnaie et n'utilise pas l'euro ?",
                    question_en: "Which European countries deliberately keep their own currency and do not use the euro?",
                    options: [
                        {fr: "Suisse, Norvège, Suède, Danemark, Pologne", en: "Switzerland, Norway, Sweden, Denmark, Poland"},
                        {fr: "Royaume-Uni, France, Allemagne, Italie", en: "United Kingdom, France, Germany, Italy"},
                        {fr: "Autriche, Belgique, Pays-Bas, Irlande", en: "Austria, Belgium, Netherlands, Ireland"},
                        {fr: "Turquie, Maroc, Algérie, Tunisie", en: "Turkey, Morocco, Algeria, Tunisia"}
                    ],
                    correct: 0,
                    explanation_fr: "Plusieurs pays développés d'Europe choisissent de ne pas adopter l'euro pour préserver leur autonomie monétaire et économique."
                }
            ],
            fun_fact_fr: "Le dollar américain est utilisé comme monnaie de référence dans les transactions internationales pour le pétrole, l'or et d'autres matières premières."
        },
        {
            id: "commerce_international",
            title_fr: "Commerce international",
            title_en: "International Trade",
            category: "J",
            difficulty: 2,
            prerequisites: [],
            definition_fr: "Le commerce international est l'échange de biens et services entre les pays. Il est fondamentale pour l'économie mondiale et les relations diplomatiques.",
            definition_en: "International trade is the exchange of goods and services between countries. It is fundamental to the global economy and diplomatic relations.",
            key_terms: [
                {fr: "Importation", en: "Import"},
                {fr: "Exportation", en: "Export"},
                {fr: "Balance commerciale", en: "Trade balance"}
            ],
            exercises: [
                {
                    type: "association",
                    question_fr: "Associez les concepts du commerce international",
                    question_en: "Match international trade concepts",
                    pairs: [
                        {left_fr: "Importation", right_fr: "Acheter des biens/services étrangers", left_en: "Import", right_en: "Buy foreign goods/services"},
                        {left_fr: "Exportation", right_fr: "Vendre des biens/services au étranger", left_en: "Export", right_en: "Sell goods/services abroad"},
                        {left_fr: "Balance commerciale positive", right_fr: "Plus d'exports que d'imports", left_en: "Positive trade balance", right_en: "More exports than imports"},
                        {left_fr: "Droits de douane", right_fr: "Taxes sur les biens importés", left_en: "Tariffs", right_en: "Taxes on imported goods"}
                    ]
                },
                {
                    type: "qcm",
                    question_fr: "Quel est le plus grand exportateur de biens au monde ?",
                    question_en: "What is the world's largest exporter of goods?",
                    options: [
                        {fr: "États-Unis", en: "United States"},
                        {fr: "Chine", en: "China"},
                        {fr: "Japon", en: "Japan"},
                        {fr: "Allemagne", en: "Germany"}
                    ],
                    correct: 1,
                    explanation_fr: "La Chine est le plus grand exportateur mondial avec des produits manufacturés allant de l'électronique à l'habillement."
                },
                {
                    type: "vrai_faux",
                    question_fr: "L'Organisation mondiale du commerce (OMC) régule le commerce international entre pays.",
                    question_en: "The World Trade Organization (WTO) regulates international trade between countries.",
                    answer: true,
                    explanation_fr: "L'OMC, fondée en 1995, compte 164 membres et assure que le commerce se déroule de manière équitable et prévisible."
                },
                {
                    type: "qcm",
                    question_fr: "Qu'est-ce qu'un accord de libre-échange ?",
                    question_en: "What is a free trade agreement?",
                    options: [
                        {fr: "Un accord où chaque pays fixe ses propres tarifs", en: "An agreement where each country sets its own tariffs"},
                        {fr: "Un accord éliminant les obstacles au commerce entre pays", en: "An agreement eliminating trade barriers between countries"},
                        {fr: "Un accord subventionnant les importations", en: "An agreement subsidizing imports"},
                        {fr: "Un accord imposant des quotas stricts", en: "An agreement imposing strict quotas"}
                    ],
                    correct: 1,
                    explanation_fr: "Les accords de libre-échange réduisent les tarifs douaniers et les barrières commerciales, favorisant une économie plus ouverte."
                },
                {
                    type: "qcm",
                    question_fr: "L'USMCA, successeur du NAFTA, est un accord de libre-échange entre quels pays ?",
                    question_en: "The USMCA, successor to NAFTA, is a free trade agreement between which countries?",
                    options: [
                        {fr: "États-Unis, Mexique, Canada", en: "United States, Mexico, Canada"},
                        {fr: "États-Unis, Royaume-Uni, Australie", en: "United States, United Kingdom, Australia"},
                        {fr: "États-Unis, Japon, Corée du Sud", en: "United States, Japan, South Korea"},
                        {fr: "États-Unis, Brésil, Argentine", en: "United States, Brazil, Argentina"}
                    ],
                    correct: 0,
                    explanation_fr: "L'USMCA (accord États-Unis-Mexique-Canada), entré en vigueur en 2020, remplace le NAFTA et modernise les règles commerciales."
                }
            ],
            fun_fact_fr: "La Chine et les États-Unis sont les deux plus grands acteurs du commerce international, se faisant concurrence intensément notamment en technologie."
        }
    ];
    window.FinanceData.notions.push(...notions);
    window.FinanceData.categories['J'] = {
        name_fr: "Géographie & Culture",
        name_en: "Geography & Culture",
        icon: "🌍",
        color: "#06B6D4",
        order: 9
    };
})();
