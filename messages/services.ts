import type { ServiceContent, ServiceWorkflowStep } from "@/types/service";
import type { Locale } from "@/types";

type ServiceTranslationInput = Pick<
  ServiceContent,
  | "title"
  | "shortDescription"
  | "fullDescription"
  | "includedWorks"
  | "suitableFor"
> &
  Partial<
    Pick<
      ServiceContent,
      | "shortTitle"
      | "heroTitle"
      | "customerTypes"
      | "workTypes"
      | "priceFactors"
      | "estimateRequirements"
      | "faq"
      | "guideSections"
      | "primaryCta"
      | "secondaryCta"
      | "seoTitle"
      | "seoDescription"
    >
  > & {
    workflow: readonly (string | ServiceWorkflowStep)[];
  };

function serviceContent(input: ServiceTranslationInput): ServiceContent {
  return {
    ...input,
    heroTitle: input.heroTitle ?? input.title,
    heroDescription: input.shortDescription,
    workflow: input.workflow.map((step) =>
      typeof step === "string" ? { title: step, description: "" } : step
    ),
    priceFactors: input.priceFactors ?? [],
    faq: input.faq ?? [],
    seoTitle: input.seoTitle ?? input.title,
    seoDescription: input.seoDescription ?? input.fullDescription,
  };
}

export const serviceTranslations = {
  houseConstruction: {
    ru: serviceContent({
      title: "Строительство частных домов в Ереване и по всей Армении",
      shortDescription:
        "Строим частные дома под ключ в Ереване и любом регионе Армении — от фундамента до кровли, инженерных систем и отделки. Стоимость считаем по проекту и чертежам, итоговая сумма закрепляется в договоре.",
      fullDescription:
        "Берём на себя строительство дома целиком или отдельные этапы: подготовку площадки, фундамент, несущие конструкции, кровлю, инженерию и отделку. Компания новая, у команды опыт в строительстве более 10 лет. Порядок работ определяет согласованный проект, а каждый этап мы сдаём вам отдельно.",
      includedWorks: [
        "Подготовка площадки и земляные работы",
        "Фундамент и железобетонные конструкции",
        "Стены, перекрытия и лестницы",
        "Кровля, окна и наружные двери",
        "Инженерные системы и отделка",
      ],
      suitableFor: [
        "Владельцам участка, которые планируют строительство частного дома",
        "Владельцам участков, которые живут за границей",
      ],
      customerTypes: [
        "Есть участок и проект",
        "Есть участок, но проект ещё уточняется",
        "Нужно оценить следующий этап строительства",
      ],
      estimateRequirements: [
        "Ориентировочная площадь дома",
        "Материалы по участку и проекту, если они есть",
        "Планируемая стадия готовности",
      ],
      priceFactors: [
        "Площадь, этажность и наличие подвала",
        "Условия участка, в том числе уклон",
        "Конструктивные и инженерные решения: объёмы бетона, арматуры и кладки по чертежам",
        "Сложность кровли и количество проёмов",
        "Уровень работ и отделки",
        "Расположение объекта, доставка материалов и условия выезда",
      ],
      guideSections: [
        {
          title: "Что входит в строительство дома под ключ",
          paragraphs: [
            "Формат «под ключ» охватывает весь путь: от первых земляных работ до дома с внутренними инженерными системами, подготовкой к подключению к сетям и готовой отделкой. Все этапы — фундамент, кладку, кровлю и инженерию — мы координируем сами, вместе с их сроками и последовательностью.",
            "Работу делим на этапы, и у каждого свой перечень работ и своя приёмка. Обычно границы проходят так: фундамент, стены с перекрытиями, кровля с окнами, инженерные системы, отделка.",
          ],
        },
        {
          title: "Какие решения принимаете вы на каждом этапе",
          paragraphs: [
            "Стройка идёт ровнее и с меньшим числом переделок, когда решения заказчика приняты до начала соответствующего этапа. Вот что обычно согласуют заранее:",
          ],
          items: [
            "Проектные решения: положение дома на участке, этажность, планировка и итоговая стадия готовности.",
            "Подготовка: место для складирования материалов и подъезд к площадке.",
            "Фундамент: будет ли подвал или цокольный этаж и где пройдут вводы коммуникаций, которые закладывают заранее.",
            "Стены и проёмы: материал стен, размеры проёмов, лестница, выходы на балконы и террасы.",
            "Кровля: тип и покрытие кровли, утепление, водосток и мансарда, если она предусмотрена.",
            "Инженерия: расположение розеток, выключателей и сантехники, система отопления и место для котла.",
            "Отделка: материалы фасада и помещений, кто их закупает и в каком объёме.",
            "Сдача: дата совместного обхода дома и порядок устранения замечаний.",
          ],
        },
        {
          title: "Монолит, блоки или камень: из чего строить каркас и стены",
          paragraphs: [
            "Для частного дома в Армении обычно выбирают между монолитным железобетонным каркасом с заполнением стен блоками или камнем и несущими стенами из камня или блоков с монолитными поясами и перекрытиями. Выбор зависит от проекта и решения конструктора: мы строим по конструктивному проекту и не меняем несущие решения без проектировщика.",
          ],
        },
        {
          title: "Документы до начала работ и проверки на стройке",
          paragraphs: [
            "Требования к проекту и разрешительным документам зависят от участка, поэтому до начала работ мы вместе с вами уточняем, какие документы уже есть, и сверяем чертежи с участком. Для работы на объекте нужны архитектурный и конструктивный разделы проекта, схемы инженерных сетей и данные о точках подключения.",
            "Скрытые работы проверяем до того, как их закроют: перед каждым бетонированием — армирование, опалубку и закладные детали по чертежам, при кладке и монтаже — отметки, вертикальность и геометрию. Еженедельные фото и видео с объекта фиксируют в том числе то, что потом окажется под бетоном и отделкой, а этап считается завершённым после совместной приёмки.",
          ],
        },
        {
          title: "Если вы живёте за границей",
          paragraphs: [
            "Построить дом в Армении можно и живя в другой стране. Еженедельные отчёты, о которых сказано выше, позволяют следить за стройкой без поездок, а текущие вопросы решаем в WhatsApp: материалы и детали согласуем по фотографиям.",
            "Деньги вы переводите только за выполненный этап, аванс не нужен.",
          ],
        },
      ],
      faq: [
        {
          question: "Сколько стоит построить дом?",
          answer:
            "Цену «за метр» заранее не называем — она получилась бы неточной. Пришлите проект или эскиз, и мы составим смету по объёмам. После подписания договора стоимость пересматривается лишь при изменении состава работ, например если вы решили добавить мансарду, и каждое такое изменение согласуем с вами письменно.",
        },
        {
          question: "Можно ли поменять материал стен, если проект уже готов?",
          answer:
            "Только через проектировщика. Материал стен влияет на нагрузки, фундамент и сейсмический расчёт, поэтому замену сначала вносят в проект, а затем мы пересчитываем смету.",
        },
        {
          question: "Проекта ещё нет. С чего начать?",
          answer:
            "С задания на проектирование: сколько нужно комнат и этажей, какой площади будет дом. Без проекта точную стоимость строительства не посчитать, но по эскизу и площади уже можно обсудить технологию и порядок работ.",
        },
        {
          question: "Когда станет понятен график строительства?",
          answer:
            "Когда изучим проект и посчитаем объёмы. Срок зависит от выбранной технологии, количества этажей, сезона для бетонных работ, времени, которое бетону нужно для набора прочности, и того, насколько быстро согласуются решения по ходу стройки. Перед стартом согласуем последовательность этапов и ориентиры по каждому из них, а если проект меняется, пересматриваем график по согласованию с вами.",
        },
        {
          question: "На что распространяется гарантия?",
          answer:
            "На выполненные нами работы — 12 месяцев. Работы другого подрядчика гарантия не покрывает, поэтому, продолжая чужую стройку, мы сначала фиксируем состояние объекта.",
        },
        {
          question: "Строите ли вы за пределами Еревана?",
          answer:
            "Да, берём объекты во всех регионах страны. Удалённость участка учитываем в расчёте: на стоимость влияют доставка материалов и организация работ на месте.",
        },
      ],
      primaryCta: "Посмотреть этапы строительства",
      secondaryCta: "Обсудить строительство дома",
      seoTitle: "Строительство частных домов под ключ в Ереване | SHINEX",
      seoDescription:
        "Строительство частных домов под ключ в Ереване и по Армении: цена по проекту фиксируется в договоре, оплата по этапам без аванса, фотоотчёт каждую неделю.",
      workflow: [
        {
          title: "Проект и участок",
          description:
            "Изучаем проект, конструктивные чертежи и участок: рельеф, подъезд для техники, места подключения к сетям.",
        },
        {
          title: "Расчёт и договор",
          description:
            "Считаем объёмы по чертежам, разбиваем строительство на этапы и прописываем состав каждого в договоре.",
        },
        {
          title: "Подготовка площадки",
          description:
            "Расчищаем участок, выносим оси здания и выполняем земляные работы под фундамент.",
        },
        {
          title: "Фундамент",
          description:
            "Устанавливаем опалубку, вяжем арматуру и бетонируем по конструктивному проекту.",
        },
        {
          title: "Каркас, стены и перекрытия",
          description:
            "Возводим несущие конструкции, кладём стены, заливаем перекрытия и лестничные марши.",
        },
        {
          title: "Кровля и закрытие контура",
          description:
            "Монтируем кровлю, ставим окна и входные двери, чтобы внутри можно было вести инженерные и отделочные работы.",
        },
        {
          title: "Инженерные системы",
          description:
            "Прокладываем электрику, водопровод, канализацию, отопление и вентиляцию по согласованным схемам.",
        },
        {
          title: "Отделка",
          description:
            "Выполняем черновую и чистовую отделку в объёме, указанном в договоре.",
        },
        {
          title: "Проверка и сдача",
          description:
            "Проверяем дом вместе с вами, устраняем выявленные недочёты и передаём объект.",
        },
      ],
    }),
    en: serviceContent({
      title: "House construction in Yerevan and across Armenia",
      shortDescription:
        "We build private houses on a turnkey basis in Yerevan and anywhere in Armenia, from foundations to roofing, building services and finishes. We price the work from your design and drawings, and the final sum is set in the contract.",
      fullDescription:
        "We take on a whole house build or individual stages: site preparation, foundations, load-bearing structure, roofing, internal services and finishing work. SHINEX is a new company; our team has more than 10 years of construction experience. The agreed design sets the order of work, and we hand over each stage to you separately.",
      includedWorks: [
        "Site preparation and earthworks",
        "Foundations and reinforced-concrete structures",
        "Walls, floor slabs and stairs",
        "Roofing, windows and external doors",
        "Wiring, plumbing, heating and finishes",
      ],
      suitableFor: [
        "Landowners planning a private home",
        "Owners living abroad who are building in Armenia",
      ],
      customerTypes: [
        "A site and design are available",
        "A site is available while the design is being clarified",
        "The next construction stage needs an assessment",
      ],
      estimateRequirements: [
        "Approximate house area",
        "Available site and design information",
        "Planned level of completion",
      ],
      priceFactors: [
        "Area, number of floors and any basement",
        "Site conditions, including a slope",
        "Structural and building-services solutions: concrete, reinforcement and masonry quantities from the drawings",
        "Roof complexity and number of openings",
        "Level of work and finishes",
        "Property location, material delivery and travel arrangements",
      ],
      guideSections: [
        {
          title: "What turnkey house construction includes",
          paragraphs: [
            "Turnkey covers the whole journey, from the first earthworks to a finished house with internal building services and preparation for connection to the utility networks. We coordinate all stages, from the foundations, masonry and roof to the services, including their schedules and sequence.",
            "We split the work into stages, each with its own scope and its own acceptance. Typical boundaries are the foundations, the walls with floor slabs, the roof with windows, building services and finishes.",
          ],
        },
        {
          title: "Decisions you make at each stage",
          paragraphs: [
            "A build runs more smoothly, with fewer changes, when the client's decisions are made before the relevant stage begins. These points are usually agreed in advance:",
          ],
          items: [
            "Site and design: where the house sits on the plot, the number of floors, the layout and the final level of completion.",
            "Preparation: where materials will be stored and how vehicles reach the site.",
            "Foundations: whether there will be a basement or lower ground floor, and where the service entries that must be built in early will run.",
            "Walls and openings: wall material, opening sizes, the staircase and access to balconies and terraces.",
            "Roof: roof type and covering, insulation, rainwater drainage and an attic room if one is planned.",
            "Building services: positions of sockets, switches and sanitary fittings, the heating system and the boiler location.",
            "Finishes: facade and interior materials, who buys them and in what quantity.",
            "Handover: the date of the joint walk-through and how snags will be fixed.",
          ],
        },
        {
          title: "Concrete frame, blocks or stone: choosing the structure",
          paragraphs: [
            "For a private house in Armenia the usual choice is between a monolithic reinforced-concrete frame with block or stone infill walls and load-bearing stone or block walls with cast-in-place ring beams and slabs. The choice depends on the design and the structural engineer: we build to the structural design and do not change load-bearing solutions without the engineer.",
          ],
        },
        {
          title: "Documents before starting and checks during the build",
          paragraphs: [
            "Requirements for the design and permit documents depend on the site, so before work begins we clarify with you which documents are already in place and compare the drawings with the site. On site we work from the architectural and structural sections of the design, the service layouts and details of the utility connection points.",
            "Hidden work is checked before it is covered: reinforcement, formwork and embedded items against the drawings before each pour, and levels, plumb and geometry during masonry and installation. Weekly photos and videos from the site also record what will later disappear under concrete and finishes, and a stage counts as complete once we have accepted it together.",
          ],
        },
        {
          title: "If you live abroad",
          paragraphs: [
            "You can build a house in Armenia while living in another country. The weekly reports described above let you follow progress without travelling, and day-to-day questions are settled on WhatsApp, with materials and details agreed from photos.",
            "You pay only for a completed stage, and no advance is needed.",
          ],
        },
      ],
      faq: [
        {
          question: "How much does it cost to build a house?",
          answer:
            "We do not quote a price per square metre in advance because it would not be accurate. Send your design or a sketch and we will prepare an estimate from the quantities. Once the contract is signed, the price is revised only if the scope changes, for example if you decide to add an attic room, and every such change is agreed with you in writing.",
        },
        {
          question:
            "Can the wall material be changed once the design is ready?",
          answer:
            "Only through the designer. Wall material affects loads, foundations and the seismic calculation, so the change is first made in the design and then we recalculate the estimate.",
        },
        {
          question: "I have land but no design. Where do I start?",
          answer:
            "With a design brief: how many rooms and floors you need and the floor area of the house. Without a design the construction cost cannot be calculated accurately, but a sketch and floor area are enough to discuss the structural system and the order of work.",
        },
        {
          question: "When will the construction schedule be clear?",
          answer:
            "Once we have studied the design and calculated the quantities. The timeline depends on the chosen structural system, the number of storeys, the season for concrete work, the time concrete needs to gain strength and how quickly decisions are agreed during the build. Before work starts we agree the sequence of stages and a target for each, and if the design changes we revise the schedule together with you.",
        },
        {
          question: "What does the warranty cover?",
          answer:
            "Work we have carried out, for 12 months. Work done by another contractor is not covered, so when we take over a build someone else started, we record the condition of the property before we begin.",
        },
        {
          question: "Do you build outside Yerevan?",
          answer:
            "Yes, we work across Armenia. We take the distance to the site into account in the estimate: material deliveries and organising work on location both affect the cost.",
        },
      ],
      primaryCta: "View construction stages",
      secondaryCta: "Discuss a home build",
      seoTitle: "Private House Construction in Yerevan and Armenia | SHINEX",
      seoDescription:
        "Turnkey house construction in Yerevan and Armenia: price based on your design and fixed in the contract, stage payments, no advance, weekly site reports.",
      workflow: [
        {
          title: "Design and site review",
          description:
            "We review the design, structural drawings and site: the terrain, access for machinery and utility connection points.",
        },
        {
          title: "Estimate and contract",
          description:
            "We take quantities from the drawings, divide the build into stages and set out the scope of each in the contract.",
        },
        {
          title: "Site preparation",
          description:
            "We clear the site, set out the building lines and carry out the earthworks for the foundations.",
        },
        {
          title: "Foundations",
          description:
            "We build the formwork, fix the reinforcement and pour the concrete to the structural design.",
        },
        {
          title: "Frame, walls and floor slabs",
          description:
            "We erect the load-bearing structure, lay the walls and cast the floor slabs and stairs.",
        },
        {
          title: "Roof and weathertight shell",
          description:
            "We install the roof, windows and external doors so that services and finishing work can proceed inside.",
        },
        {
          title: "Building services",
          description:
            "We install wiring, water supply, drainage, heating and ventilation to the agreed layouts.",
        },
        {
          title: "Finishes",
          description:
            "We carry out first-fix and final finishes to the scope stated in the contract.",
        },
        {
          title: "Inspection and handover",
          description:
            "We check the house with you, put right any defects found and hand over the property.",
        },
      ],
    }),
    de: serviceContent({
      title: "Hausbau in Eriwan und ganz Armenien",
      shortDescription:
        "Wir bauen Privathäuser schlüsselfertig in Eriwan und allen Regionen Armeniens – vom Fundament bis zu Dach, Haustechnik und Ausbau. Den Preis ermitteln wir anhand Ihrer Planung und Zeichnungen; die Endsumme wird im Vertrag festgelegt.",
      fullDescription:
        "Wir übernehmen den gesamten Hausbau oder einzelne Bauphasen: Baustellenvorbereitung, Fundament, Tragwerk, Dach, Installationen und Innenausbau. SHINEX ist ein junges Unternehmen; unser Team hat mehr als 10 Jahre Erfahrung im Bau. Die Reihenfolge der Arbeiten bestimmt die abgestimmte Planung, und jede Bauphase übergeben wir Ihnen einzeln.",
      includedWorks: [
        "Baustellenvorbereitung und Erdarbeiten",
        "Fundament und Stahlbetonbauteile",
        "Wände, Decken und Treppen",
        "Dach, Fenster und Außentüren",
        "Elektro-, Sanitär- und Heizungsinstallation, Ausbau",
      ],
      suitableFor: [
        "Grundstückseigentümer, die ein Privathaus planen",
        "Eigentümer im Ausland, die in Armenien bauen",
      ],
      customerTypes: [
        "Grundstück und Planung sind vorhanden",
        "Das Grundstück ist vorhanden, die Planung wird noch geklärt",
        "Die nächste Bauphase muss eingeschätzt werden",
      ],
      estimateRequirements: [
        "Ungefähre Hausfläche",
        "Vorhandene Grundstücks- und Planungsunterlagen",
        "Geplanter Fertigstellungsgrad",
      ],
      priceFactors: [
        "Fläche, Geschosszahl und ein eventueller Keller",
        "Grundstücksbedingungen, auch eine Hanglage",
        "Konstruktive und gebäudetechnische Lösungen: Beton-, Bewehrungs- und Mauerwerksmengen aus den Plänen",
        "Komplexität des Daches und Zahl der Öffnungen",
        "Bau- und Ausbaustandard",
        "Standort, Materiallieferung und Anfahrt",
      ],
      guideSections: [
        {
          title: "Was ein schlüsselfertiger Hausbau umfasst",
          paragraphs: [
            "Schlüsselfertig umfasst den gesamten Weg, von den ersten Erdarbeiten bis zum fertigen Haus mit innerer Haustechnik und vorbereitetem Anschluss an die Versorgungsnetze. Alle Bauphasen – Fundament, Mauerwerk, Dach und Installationen – koordinieren wir selbst, einschließlich Terminen und Reihenfolge.",
            "Wir teilen die Arbeit in Bauphasen mit jeweils eigenem Leistungsumfang und eigener Abnahme. Übliche Grenzen sind Fundament, Wände mit Decken, Dach mit Fenstern, Haustechnik und Ausbau.",
          ],
        },
        {
          title: "Welche Entscheidungen Sie in jeder Phase treffen",
          paragraphs: [
            "Ein Bau verläuft ruhiger und mit weniger Änderungen, wenn die Entscheidungen des Bauherrn vor Beginn der jeweiligen Phase feststehen. Diese Punkte werden üblicherweise vorab geklärt:",
          ],
          items: [
            "Grundstück und Planung: Lage des Hauses auf dem Grundstück, Geschosszahl, Grundriss und angestrebter Fertigstellungsstand.",
            "Vorbereitung: Lagerfläche für Material und Zufahrt zur Baustelle.",
            "Fundament: ob es einen Keller oder ein Untergeschoss gibt und wo die frühzeitig einzuplanenden Hausanschlüsse verlaufen.",
            "Wände und Öffnungen: Wandbaustoff, Öffnungsmaße, Treppe sowie Zugänge zu Balkonen und Terrassen.",
            "Dach: Dachform und Eindeckung, Dämmung, Entwässerung und ein ausgebautes Dachgeschoss, falls geplant.",
            "Haustechnik: Lage von Steckdosen, Schaltern und Sanitärobjekten, Heizsystem und Standort des Kessels.",
            "Ausbau: Fassaden- und Innenmaterialien, wer sie beschafft und in welchem Umfang.",
            "Übergabe: Termin der gemeinsamen Begehung und Ablauf der Mängelbeseitigung.",
          ],
        },
        {
          title:
            "Stahlbetonskelett, Block oder Naturstein: die Wahl des Tragwerks",
          paragraphs: [
            "Für ein Privathaus in Armenien wird meist zwischen einem monolithischen Stahlbetonskelett mit ausfachenden Wänden aus Block oder Stein und tragenden Wänden aus Stein oder Block mit Ringankern und Decken aus Ortbeton gewählt. Die Wahl hängt von der Planung und dem Tragwerksplaner ab: Wir bauen nach der Tragwerksplanung und ändern tragende Lösungen nicht ohne den Tragwerksplaner.",
          ],
        },
        {
          title: "Unterlagen vor Baubeginn und Kontrollen während des Baus",
          paragraphs: [
            "Welche Planungs- und Genehmigungsunterlagen nötig sind, hängt vom Grundstück ab; vor Arbeitsbeginn klären wir daher mit Ihnen, welche Unterlagen bereits vorliegen, und gleichen die Pläne mit dem Grundstück ab. Auf der Baustelle arbeiten wir mit den Architektur- und Tragwerksplänen, den Haustechnikplänen und den Angaben zu den Anschlusspunkten.",
            "Verdeckte Arbeiten prüfen wir, bevor sie geschlossen werden: vor jedem Betonieren Bewehrung, Schalung und Einbauteile anhand der Pläne, beim Mauern und bei der Montage Höhen, Lot und Geometrie. Wöchentliche Fotos und Videos von der Baustelle dokumentieren auch, was später unter Beton und Ausbau verschwindet, und eine Phase gilt nach der gemeinsamen Abnahme als abgeschlossen.",
          ],
        },
        {
          title: "Wenn Sie im Ausland leben",
          paragraphs: [
            "Ein Haus in Armenien lässt sich auch bauen, während Sie in einem anderen Land wohnen. Mit den oben beschriebenen wöchentlichen Berichten verfolgen Sie den Fortschritt ohne Reisen; laufende Fragen klären wir per WhatsApp und stimmen Materialien und Details anhand von Fotos ab.",
            "Sie zahlen nur für eine abgeschlossene Phase, eine Vorauszahlung ist nicht nötig.",
          ],
        },
      ],
      faq: [
        {
          question: "Was kostet der Bau eines Hauses?",
          answer:
            "Einen Quadratmeterpreis nennen wir vorab nicht, weil er ungenau wäre. Senden Sie uns Ihre Planung oder eine Skizze, dann erstellen wir eine Kalkulation nach Mengen. Nach Vertragsunterzeichnung wird der Preis nur angepasst, wenn sich der Leistungsumfang ändert, etwa wenn Sie ein ausgebautes Dachgeschoss ergänzen, und jede solche Änderung stimmen wir schriftlich mit Ihnen ab.",
        },
        {
          question:
            "Lässt sich der Wandbaustoff bei fertiger Planung noch ändern?",
          answer:
            "Nur über den Planer. Der Wandbaustoff beeinflusst Lasten, Fundament und Erdbebenberechnung, deshalb wird eine Änderung zuerst in die Planung übernommen; danach kalkulieren wir neu.",
        },
        {
          question:
            "Ich habe ein Grundstück, aber keine Planung. Wie fange ich an?",
          answer:
            "Mit einer Aufgabenstellung für die Planung: wie viele Zimmer und Geschosse Sie brauchen und welche Wohnfläche das Haus haben soll. Ohne Planung lassen sich die Baukosten nicht genau berechnen, aber anhand einer Skizze und der Fläche können wir Tragsystem und Bauablauf besprechen.",
        },
        {
          question: "Wann steht der Bauzeitenplan fest?",
          answer:
            "Sobald wir die Planung geprüft und die Mengen ermittelt haben. Die Bauzeit hängt vom gewählten Tragsystem, der Geschosszahl, der Jahreszeit für Betonarbeiten, der Zeit für die Festigkeitsentwicklung des Betons und davon ab, wie schnell Entscheidungen während des Baus getroffen werden. Vor Baubeginn vereinbaren wir die Reihenfolge der Phasen und Richtwerte für jede, und bei Planungsänderungen passen wir den Zeitplan gemeinsam mit Ihnen an.",
        },
        {
          question: "Was deckt die Garantie ab?",
          answer:
            "Die von uns ausgeführten Arbeiten, für 12 Monate. Arbeiten anderer Firmen sind nicht abgedeckt; übernehmen wir einen begonnenen Bau, dokumentieren wir daher vor Arbeitsbeginn den Zustand des Objekts.",
        },
        {
          question: "Bauen Sie auch außerhalb von Eriwan?",
          answer:
            "Ja, wir arbeiten in ganz Armenien. Die Entfernung zum Grundstück berücksichtigen wir in der Kalkulation: Materiallieferungen und die Organisation der Arbeiten vor Ort wirken sich auf die Kosten aus.",
        },
      ],
      primaryCta: "Bauphasen ansehen",
      secondaryCta: "Hausbau besprechen",
      seoTitle: "Bau von Privathäusern in Eriwan und Armenien | SHINEX",
      seoDescription:
        "Schlüsselfertiger Hausbau in Eriwan und Armenien: Preis nach Planung, fest im Vertrag, Zahlung nach Bauphasen ohne Vorauszahlung, wöchentlicher Fotobericht.",
      workflow: [
        {
          title: "Planung und Grundstück",
          description:
            "Wir prüfen Planung, Tragwerkspläne und Grundstück: Gelände, Zufahrt für Baumaschinen und Anschlusspunkte für Versorgungsleitungen.",
        },
        {
          title: "Kalkulation und Vertrag",
          description:
            "Wir ermitteln die Mengen aus den Plänen, teilen den Bau in Phasen und legen den Umfang jeder Phase im Vertrag fest.",
        },
        {
          title: "Baustellenvorbereitung",
          description:
            "Wir räumen das Grundstück, stecken die Gebäudeachsen ab und führen die Erdarbeiten für das Fundament aus.",
        },
        {
          title: "Fundament",
          description:
            "Wir stellen die Schalung, verlegen die Bewehrung und betonieren nach der Tragwerksplanung.",
        },
        {
          title: "Tragwerk, Wände und Decken",
          description:
            "Wir errichten die tragenden Bauteile, mauern die Wände und betonieren Decken und Treppen.",
        },
        {
          title: "Dach und geschlossene Gebäudehülle",
          description:
            "Wir montieren Dach, Fenster und Außentüren, damit innen die Installations- und Ausbauarbeiten beginnen können.",
        },
        {
          title: "Haustechnik",
          description:
            "Wir verlegen Elektrik, Wasserversorgung, Abwasser, Heizung und Lüftung nach den abgestimmten Plänen.",
        },
        {
          title: "Ausbau",
          description:
            "Wir führen Grund- und Feinausbau im vertraglich festgelegten Umfang aus.",
        },
        {
          title: "Prüfung und Übergabe",
          description:
            "Wir prüfen das Haus gemeinsam mit Ihnen, beheben festgestellte Mängel und übergeben das Objekt.",
        },
      ],
    }),
    fr: serviceContent({
      title: "Construction de maisons à Erevan et dans toute l’Arménie",
      shortDescription:
        "Nous construisons des maisons individuelles clé en main à Erevan et partout en Arménie, des fondations à la toiture, aux réseaux techniques et aux finitions. Le prix est calculé sur votre projet et vos plans, et le montant final est fixé dans le contrat.",
      fullDescription:
        "Nous prenons en charge la construction complète d’une maison ou des étapes séparées : préparation du terrain, fondations, structure porteuse, toiture, réseaux techniques et finitions. SHINEX est une entreprise récente, mais ses collaborateurs ont plus de 10 ans d’expérience dans le bâtiment. Le projet validé fixe l’ordre des travaux, et chaque étape vous est remise séparément.",
      includedWorks: [
        "Préparation du terrain et terrassement",
        "Fondations et ouvrages en béton armé",
        "Murs, planchers et escaliers",
        "Toiture, fenêtres et portes extérieures",
        "Électricité, plomberie, chauffage et finitions",
      ],
      suitableFor: [
        "Propriétaires d’un terrain qui prévoient une maison individuelle",
        "Propriétaires vivant à l’étranger qui font construire en Arménie",
      ],
      customerTypes: [
        "Le terrain et le projet sont disponibles",
        "Le terrain est disponible, le projet reste à préciser",
        "La prochaine étape de construction doit être évaluée",
      ],
      estimateRequirements: [
        "Surface approximative de la maison",
        "Informations disponibles sur le terrain et le projet",
        "Niveau d’achèvement prévu",
      ],
      priceFactors: [
        "Surface, nombre d’étages et présence d’un sous-sol",
        "Conditions du terrain, y compris la pente",
        "Solutions structurelles et techniques : quantités de béton, d’armatures et de maçonnerie issues des plans",
        "Complexité de la toiture et nombre d’ouvertures",
        "Niveau de travaux et de finitions",
        "Localisation du bien, acheminement des matériaux et déplacements",
      ],
      guideSections: [
        {
          title: "Ce que comprend une construction de maison clé en main",
          paragraphs: [
            "Le clé en main couvre tout le parcours, des premiers terrassements jusqu’à une maison finie, avec ses installations techniques intérieures et la préparation au raccordement aux réseaux. Nous coordonnons toutes les étapes – fondations, maçonnerie, toiture et réseaux –, y compris leurs délais et leur enchaînement.",
            "Nous découpons le chantier en étapes, chacune avec son contenu et sa réception. Les limites habituelles sont les fondations, les murs avec planchers, la toiture avec les fenêtres, les réseaux techniques et les finitions.",
          ],
        },
        {
          title: "Les décisions qui vous reviennent à chaque étape",
          paragraphs: [
            "Un chantier avance plus sereinement, avec moins de modifications, quand les décisions du client sont prises avant le début de l’étape concernée. Voici ce qui se valide généralement à l’avance :",
          ],
          items: [
            "Terrain et projet : implantation de la maison, nombre de niveaux, plan et niveau d’achèvement visé.",
            "Préparation : zone de stockage des matériaux et accès au chantier.",
            "Fondations : présence d’un sous-sol ou d’un rez-de-jardin, et passage des entrées de réseaux à prévoir dès ce stade.",
            "Murs et ouvertures : matériau des murs, dimensions des ouvertures, escalier et accès aux balcons et terrasses.",
            "Toiture : type de toit et couverture, isolation, évacuation des eaux pluviales et combles aménagés s’ils sont prévus.",
            "Réseaux : emplacement des prises, interrupteurs et appareils sanitaires, système de chauffage et place de la chaudière.",
            "Finitions : matériaux de façade et d’intérieur, qui les achète et en quelle quantité.",
            "Livraison : date de la visite commune et modalités de levée des réserves.",
          ],
        },
        {
          title: "Ossature béton, blocs ou pierre : le choix de la structure",
          paragraphs: [
            "Pour une maison individuelle en Arménie, le choix se fait généralement entre une ossature monolithique en béton armé avec des murs de remplissage en blocs ou en pierre et des murs porteurs en pierre ou en blocs avec chaînages et planchers coulés en place. Il dépend du projet et de l’ingénieur structure : nous construisons selon le projet de structure et ne modifions pas les éléments porteurs sans l’ingénieur.",
          ],
        },
        {
          title:
            "Documents avant le démarrage et contrôles en cours de chantier",
          paragraphs: [
            "Les exigences en matière de projet et d’autorisations dépendent du terrain ; avant le démarrage, nous précisons donc avec vous les documents déjà disponibles et confrontons les plans au terrain. Sur le chantier, nous travaillons à partir des volets architecture et structure du projet, des schémas des réseaux et des données sur les points de raccordement.",
            "Les ouvrages cachés sont contrôlés avant d’être recouverts : avant chaque coulage, armatures, coffrages et pièces à sceller sont vérifiés sur plans ; pendant la maçonnerie et la pose, ce sont les niveaux, l’aplomb et la géométrie. Les photos et vidéos hebdomadaires du chantier gardent aussi la trace de ce qui disparaîtra ensuite sous le béton et les finitions, et une étape est terminée après sa réception commune.",
          ],
        },
        {
          title: "Si vous vivez à l’étranger",
          paragraphs: [
            "Il est possible de faire construire une maison en Arménie tout en résidant dans un autre pays. Les rapports hebdomadaires décrits plus haut permettent de suivre le chantier sans vous déplacer ; les questions courantes se règlent sur WhatsApp, et les matériaux comme les détails se valident sur photos.",
            "Vous ne payez qu’une étape achevée, sans acompte.",
          ],
        },
      ],
      faq: [
        {
          question: "Combien coûte la construction d’une maison ?",
          answer:
            "Nous n’annonçons pas de prix au mètre carré à l’avance, car il serait imprécis. Envoyez votre projet ou un croquis : nous établirons un chiffrage à partir des quantités. Une fois le contrat signé, le prix n’est revu qu’en cas de changement du périmètre, par exemple l’ajout de combles aménagés, et chaque modification est validée avec vous par écrit.",
        },
        {
          question:
            "Peut-on changer le matériau des murs quand le projet est prêt ?",
          answer:
            "Uniquement par l’intermédiaire du concepteur. Le matériau des murs influe sur les charges, les fondations et le calcul sismique : la modification est d’abord intégrée au projet, puis nous refaisons le chiffrage.",
        },
        {
          question: "J’ai un terrain mais pas de projet. Par où commencer ?",
          answer:
            "Par un programme : combien de pièces et de niveaux il vous faut, et quelle surface doit avoir la maison. Sans projet, le coût de construction ne peut pas être calculé précisément, mais un croquis et la surface suffisent pour discuter du système constructif et de l’ordre des travaux.",
        },
        {
          question: "Quand le planning des travaux sera-t-il connu ?",
          answer:
            "Dès que nous avons étudié le projet et calculé les quantités. La durée dépend du système constructif retenu, du nombre de niveaux, de la saison des travaux de béton, du temps nécessaire au béton pour prendre sa résistance et de la rapidité des décisions en cours de chantier. Avant le démarrage, nous convenons de l’enchaînement des étapes et d’un objectif pour chacune ; si le projet évolue, nous revoyons le planning avec vous.",
        },
        {
          question: "Que couvre la garantie ?",
          answer:
            "Les travaux réalisés par nos soins, pendant 12 mois. Les travaux d’une autre entreprise ne sont pas couverts ; lorsque nous reprenons un chantier commencé par d’autres, nous consignons donc l’état du bien avant de commencer.",
        },
        {
          question: "Construisez-vous en dehors d’Erevan ?",
          answer:
            "Oui, nous travaillons dans toute l’Arménie. La distance jusqu’au terrain est prise en compte dans le chiffrage : la livraison des matériaux et l’organisation du chantier sur place influent sur le coût.",
        },
      ],
      primaryCta: "Voir les étapes de construction",
      secondaryCta: "Discuter d’une construction de maison",
      seoTitle: "Construction de maisons individuelles en Arménie | SHINEX",
      seoDescription:
        "Maison clé en main à Erevan et en Arménie : prix établi sur votre projet et fixé au contrat, paiement par étapes sans acompte, rapport photo chaque semaine.",
      workflow: [
        {
          title: "Projet et terrain",
          description:
            "Nous étudions le projet, les plans de structure et le terrain : relief, accès des engins et points de raccordement aux réseaux.",
        },
        {
          title: "Chiffrage et contrat",
          description:
            "Nous calculons les quantités à partir des plans, découpons la construction en étapes et précisons le contenu de chacune dans le contrat.",
        },
        {
          title: "Préparation du terrain",
          description:
            "Nous dégageons le terrain, implantons les axes du bâtiment et réalisons le terrassement des fondations.",
        },
        {
          title: "Fondations",
          description:
            "Nous posons le coffrage, mettons en place les armatures et coulons le béton selon le projet de structure.",
        },
        {
          title: "Structure, murs et planchers",
          description:
            "Nous réalisons les éléments porteurs, montons les murs et coulons les planchers et les escaliers.",
        },
        {
          title: "Toiture et mise hors d’eau",
          description:
            "Nous posons la toiture, les fenêtres et les portes extérieures pour que les réseaux et les finitions puissent avancer à l’intérieur.",
        },
        {
          title: "Réseaux techniques",
          description:
            "Nous installons l’électricité, l’eau, l’évacuation, le chauffage et la ventilation selon les schémas convenus.",
        },
        {
          title: "Finitions",
          description:
            "Nous réalisons le second œuvre et les finitions dans le périmètre fixé au contrat.",
        },
        {
          title: "Contrôle et livraison",
          description:
            "Nous vérifions la maison avec vous, corrigeons les défauts constatés et vous remettons le bien.",
        },
      ],
    }),
    hy: serviceContent({
      title: "Առանձնատների կառուցում Երևանում և ամբողջ Հայաստանում",
      shortDescription:
        "Կառուցում ենք մասնավոր տներ բանալին ձեռքին Երևանում և Հայաստանի ցանկացած մարզում՝ հիմքից մինչև տանիք, ինժեներական համակարգեր և հարդարում։ Արժեքը հաշվարկում ենք նախագծով և գծագրերով, իսկ վերջնական գումարն ամրագրվում է պայմանագրում։",
      fullDescription:
        "Ստանձնում ենք տան կառուցումն ամբողջությամբ կամ առանձին փուլերով՝ հողամասի նախապատրաստում, հիմք, կրող կառուցվածքներ, տանիք, ինժեներական ցանցեր և հարդարում։ Ընկերությունը նոր է, իսկ թիմն ունի շինարարության ոլորտում 10+ տարվա փորձ։ Աշխատանքների հերթականությունը որոշում է համաձայնեցված նախագիծը, և յուրաքանչյուր փուլ ձեզ հանձնում ենք առանձին։",
      includedWorks: [
        "Հողամասի նախապատրաստում և հողային աշխատանքներ",
        "Հիմք և երկաթբետոնե կառուցվածքներ",
        "Պատեր, միջհարկային ծածկեր և աստիճաններ",
        "Տանիք, պատուհաններ և մուտքի դռներ",
        "Ներքին ցանցեր և հարդարման աշխատանքներ",
      ],
      suitableFor: [
        "Հողամասի սեփականատերերին, որոնք նախատեսում են առանձնատուն կառուցել",
        "Արտերկրում ապրողներին, որոնք տուն են կառուցում Հայաստանում",
      ],
      customerTypes: [
        "Կա հողամաս և նախագիծ",
        "Կա հողամաս, իսկ նախագիծը ճշտվում է",
        "Անհրաժեշտ է գնահատել շինարարության հաջորդ փուլը",
      ],
      estimateRequirements: [
        "Տան մոտավոր մակերես",
        "Հողամասի և նախագծի առկա նյութեր",
        "Պատրաստվածության ցանկալի փուլ",
      ],
      priceFactors: [
        "Մակերես, հարկերի քանակ և նկուղի առկայություն",
        "Հողամասի պայմաններ, այդ թվում՝ թեքությունը",
        "Կառուցվածքային և ինժեներական լուծումներ՝ գծագրերից վերցված բետոնի, ամրանի և շարվածքի ծավալները",
        "Տանիքի բարդություն և բացվածքների քանակ",
        "Շինարարության և հարդարման նախատեսված մակարդակ",
        "Օբյեկտի գտնվելու վայր, նյութերի առաքում և տեղափոխման պայմաններ",
      ],
      guideSections: [
        {
          title: "Ինչ է ներառում տան շինարարությունը բանալին ձեռքին",
          paragraphs: [
            "Բանալին ձեռքին կառուցումը ներառում է ամբողջ ճանապարհը՝ առաջին հողային աշխատանքներից մինչև ներքին ինժեներական համակարգերով, ցանցերին միացման նախապատրաստմամբ և պատրաստի հարդարումով տուն։ Բոլոր փուլերը՝ հիմքը, շարվածքը, տանիքը և ինժեներական աշխատանքները, համակարգում ենք մենք՝ ներառյալ դրանց ժամկետներն ու հերթականությունը։",
            "Աշխատանքը բաժանում ենք փուլերի, և յուրաքանչյուրն ունի աշխատանքների իր ցանկն ու ընդունումը։ Սովորաբար սահմանները հետևյալն են՝ հիմք, պատեր և միջհարկային ծածկեր, տանիք և պատուհաններ, ինժեներական համակարգեր, հարդարում։",
          ],
        },
        {
          title: "Ինչ որոշումներ եք կայացնում դուք յուրաքանչյուր փուլում",
          paragraphs: [
            "Շինարարությունն ավելի հարթ է ընթանում և քիչ վերափոխումներ է պահանջում, երբ պատվիրատուի որոշումները կայացված են համապատասխան փուլից առաջ։ Ահա թե ինչ են սովորաբար համաձայնեցնում նախապես․",
          ],
          items: [
            "Նախագծային լուծումներ՝ տան դիրքը հողամասում, հարկերի քանակը, հատակագիծը և պատրաստվածության վերջնական փուլը։",
            "Նախապատրաստում՝ նյութերի պահեստավորման տեղը և դեպի շինհրապարակ մուտքը։",
            "Հիմք՝ կլինի՞ նկուղ կամ ցոկոլային հարկ, և որտեղով կանցնեն հաղորդակցուղիների մուտքերը, որոնք դրվում են նախապես։",
            "Պատեր և բացվածքներ՝ պատերի նյութը, բացվածքների չափերը, աստիճանը, պատշգամբների և տեռասների ելքերը։",
            "Տանիք՝ տանիքի տեսակն ու ծածկը, ջերմամեկուսացումը, ջրահեռացումը և ձեղնահարկը, եթե այն նախատեսված է։",
            "Ինժեներական համակարգեր՝ վարդակների, անջատիչների և սանտեխնիկայի տեղերը, ջեռուցման համակարգը և կաթսայի տեղը։",
            "Հարդարում՝ ճակատի և ներքին տարածքների նյութերը, ով է դրանք գնում և ինչ ծավալով։",
            "Հանձնում՝ տան համատեղ զննման օրը և դիտողությունների վերացման կարգը։",
          ],
        },
        {
          title: "Մոնոլիտ, բլոկ թե քար․ ինչից կառուցել կարկասն ու պատերը",
          paragraphs: [
            "Մասնավոր տան համար սովորաբար ընտրում են երկու սխեմայից մեկը՝ մոնոլիտ երկաթբետոնե կարկաս բլոկե կամ քարե լցման պատերով կամ քարից ու բլոկից կրող պատեր՝ մոնոլիտ գոտիներով և ծածկերով։ Ընտրությունը կախված է նախագծից և կոնստրուկտորի որոշումից․ մենք կառուցում ենք կոնստրուկտիվ նախագծի համաձայն և առանց նախագծողի չենք փոխում կրող լուծումները։",
          ],
        },
        {
          title: "Փաստաթղթեր մինչև մեկնարկը և ստուգումներ շինհրապարակում",
          paragraphs: [
            "Նախագծին և թույլտվության փաստաթղթերին ներկայացվող պահանջները կախված են հողամասից, ուստի մինչև աշխատանքների մեկնարկը ձեզ հետ ճշտում ենք, թե որ փաստաթղթերն արդեն կան, և գծագրերը համեմատում ենք հողամասի հետ։ Օբյեկտում աշխատելու համար պետք են նախագծի ճարտարապետական և կոնստրուկտիվ բաժինները, ինժեներական ցանցերի սխեմաները և միացման կետերի տվյալները։",
            "Թաքնված աշխատանքները ստուգում ենք մինչև դրանց փակվելը՝ յուրաքանչյուր բետոնացումից առաջ ամրանավորումը, կաղապարամածը և ներդրվող տարրերը՝ գծագրերով, շարվածքի և մոնտաժի ժամանակ՝ նիշերը, ուղղաձիգությունը և երկրաչափությունը։ Օբյեկտից ամենշաբաթյա լուսանկարներն ու տեսանյութերը ցույց են տալիս նաև այն, ինչը հետո կմնա բետոնի ու հարդարման տակ, իսկ փուլը համարվում է ավարտված համատեղ ընդունումից հետո։",
          ],
        },
        {
          title: "Եթե ապրում եք արտերկրում",
          paragraphs: [
            "Տուն Հայաստանում կարելի է կառուցել նաև այլ երկրում ապրելով։ Վերևում նշված շաբաթական հաշվետվությունները թույլ են տալիս հետևել շինարարությանը առանց ճամփորդելու, իսկ ընթացիկ հարցերը լուծում ենք WhatsApp-ով՝ նյութերն ու մանրամասները համաձայնեցնելով լուսանկարներով։",
            "Գումարը փոխանցում եք միայն կատարված փուլի համար, կանխավճար պետք չէ։",
          ],
        },
      ],
      faq: [
        {
          question: "Որքա՞ն արժե տուն կառուցելը։",
          answer:
            "Գինը «մետրով» նախապես չենք նշում, քանի որ այն ճշգրիտ չի լինի։ Ուղարկեք նախագիծը կամ էսքիզը, և նախահաշիվը կկազմենք ծավալներով։ Պայմանագիրը ստորագրելուց հետո արժեքը վերանայվում է միայն աշխատանքների կազմը փոխելիս, օրինակ՝ եթե որոշեք ավելացնել ձեղնահարկ, և յուրաքանչյուր նման փոփոխություն ձեզ հետ համաձայնեցնում ենք գրավոր։",
        },
        {
          question:
            "Կարելի՞ է փոխել պատերի նյութը, եթե նախագիծն արդեն պատրաստ է։",
          answer:
            "Միայն նախագծողի միջոցով։ Պատերի նյութն ազդում է բեռնվածքների, հիմքի և սեյսմիկ հաշվարկի վրա, ուստի փոփոխությունը նախ արտացոլվում է նախագծում, իսկ հետո վերահաշվարկում ենք նախահաշիվը։",
        },
        {
          question: "Հողամաս կա, նախագիծ չկա․ ինչի՞ց սկսել։",
          answer:
            "Նախագծման առաջադրանքից՝ քանի սենյակ, քանի հարկ և ինչ մակերեսով տուն է պետք։ Առանց նախագծի կառուցման ճշգրիտ արժեքը հնարավոր չէ հաշվել, բայց էսքիզով և մակերեսով արդեն կարելի է քննարկել տեխնոլոգիան և աշխատանքների հերթականությունը։",
        },
        {
          question: "Ե՞րբ պարզ կլինի շինարարության ժամանակացույցը։",
          answer:
            "Երբ ուսումնասիրենք նախագիծը և հաշվենք ծավալները։ Ժամկետը կախված է ընտրված տեխնոլոգիայից, հարկերի քանակից, բետոնային աշխատանքների սեզոնից, բետոնի ամրություն հավաքելու համար անհրաժեշտ ժամանակից և նրանից, թե որքան արագ են համաձայնեցվում որոշումները շինարարության ընթացքում։ Մեկնարկից առաջ համաձայնեցնում ենք փուլերի հերթականությունը և յուրաքանչյուրի համար կողմնորոշիչները, իսկ նախագծի փոփոխության դեպքում ժամանակացույցը վերանայում ենք՝ ձեզ հետ համաձայնեցնելով։",
        },
        {
          question: "Ինչի՞ վրա է տարածվում երաշխիքը։",
          answer:
            "Մեր կատարած աշխատանքների վրա՝ 12 ամիս։ Այլ կապալառուի աշխատանքները երաշխիքով չեն ծածկվում, ուստի ուրիշի սկսած շինարարությունը շարունակելիս նախ արձանագրում ենք օբյեկտի վիճակը։",
        },
        {
          question: "Կառուցու՞մ եք Երևանից դուրս։",
          answer:
            "Այո, աշխատում ենք ամբողջ Հայաստանում։ Հողամասի հեռավորությունը հաշվի ենք առնում հաշվարկում, քանի որ դրանից են կախված նյութերի առաքումը և աշխատանքների կազմակերպումը տեղում։",
        },
      ],
      primaryCta: "Դիտել կառուցման փուլերը",
      secondaryCta: "Քննարկել տան կառուցումը",
      seoTitle: "Առանձնատների և մասնավոր տների կառուցում Երևանում | SHINEX",
      seoDescription:
        "Մասնավոր տան կառուցում բանալին ձեռքին Երևանում և Հայաստանում՝ գինը պայմանագրով, վճարում փուլերով առանց կանխավճարի, ամենշաբաթյա լուսանկարային հաշվետվություն։",
      workflow: [
        {
          title: "Նախագիծ և հողամաս",
          description:
            "Ուսումնասիրում ենք նախագիծը, կոնստրուկտիվ գծագրերը և հողամասը՝ ռելիեֆը, տեխնիկայի մուտքը, ցանցերին միանալու կետերը։",
        },
        {
          title: "Հաշվարկ և պայմանագիր",
          description:
            "Գծագրերով հաշվում ենք ծավալները, շինարարությունը բաժանում փուլերի և պայմանագրում նշում յուրաքանչյուրի կազմը։",
        },
        {
          title: "Հողամասի նախապատրաստում",
          description:
            "Մաքրում ենք տարածքը, նշում շենքի առանցքները և կատարում հողային աշխատանքներ հիմքի համար։",
        },
        {
          title: "Հիմք",
          description:
            "Տեղադրում ենք կաղապարամածը, կապում ամրանը և բետոնացնում՝ կոնստրուկտիվ նախագծին համապատասխան։",
        },
        {
          title: "Կարկաս, պատեր և ծածկեր",
          description:
            "Կառուցում ենք կրող կառուցվածքները, շարում պատերը, բետոնացնում միջհարկային ծածկերն ու աստիճանները։",
        },
        {
          title: "Տանիք և արտաքին եզրագծի փակում",
          description:
            "Տեղադրում ենք տանիքը, պատուհաններն ու մուտքի դռները, որպեսզի ներսում հնարավոր լինի շարունակել ինժեներական և հարդարման աշխատանքները։",
        },
        {
          title: "Ինժեներական համակարգեր",
          description:
            "Անցկացնում ենք էլեկտրականությունը, ջրամատակարարումը, կոյուղին, ջեռուցումն ու օդափոխությունը՝ համաձայնեցված սխեմաներով։",
        },
        {
          title: "Հարդարում",
          description:
            "Կատարում ենք նախնական և վերջնական հարդարումը՝ պայմանագրում նշված ծավալով։",
        },
        {
          title: "Ստուգում և հանձնում",
          description:
            "Ստուգում ենք տունը ձեզ հետ միասին, վերացնում հայտնաբերված թերությունները և հանձնում օբյեկտը։",
        },
      ],
    }),
  },
  interiorDesign: {
    ru: serviceContent({
      faq: [
        {
          question: "Какие документы нужны для ремонта по дизайн-проекту?",
          answer:
            "Нужны согласованная планировка и рабочие чертежи для предусмотренных работ: расположение мебели, розеток, освещения, сантехники и отделки. Точный комплект зависит от задачи.",
        },
        {
          question: "Входят ли визуализации и подбор мебели?",
          answer:
            "Их включение и объём согласовываются до начала проектирования. Изображение интерьера не заменяет рабочие чертежи и перечень материалов.",
        },
        {
          question: "Когда лучше начинать дизайн?",
          answer:
            "До прокладки проводки и труб. План мебели и оборудования помогает определить расположение подключений и избежать изменений после отделки.",
        },
      ],
      title: "Дизайн интерьера в Ереване и по всей Армении",
      shortDescription:
        "Разрабатываем практичный и целостный интерьер: планировочные решения, концепция, подбор материалов, чертежи и документы для реализации.",
      fullDescription:
        "Дизайн-проект помогает начать ремонт с понятными решениями. Планировка организует пространство, концепция определяет стиль и материалы, а рабочие чертежи нужны для реализации. Визуализации, подбор мебели и авторское сопровождение включаются только в согласованный пакет.",
      includedWorks: [
        "Планировка с расстановкой мебели и зонированием",
        "Концепция интерьера и подбор материалов",
        "3D-визуализация — в согласованном пакете",
        "Рабочие чертежи и материалы для реализации",
      ],
      suitableFor: [
        "Квартир и частных домов перед ремонтом",
        "Коммерческих пространств, которым нужен функциональный интерьер",
      ],
      workTypes: [
        "Планировочное решение",
        "Концепция интерьера",
        "Дизайн-проект",
        "Авторское сопровождение — по согласованию",
      ],
      estimateRequirements: [
        "Тип и площадь помещения",
        "План или существующие обмеры",
        "Краткое описание задачи и удобный способ связи",
      ],
      primaryCta: "Посмотреть услугу дизайна",
      secondaryCta: "Обсудить мой проект",
      seoTitle: "Дизайн интерьера в Ереване и по всей Армении | SHINEX",
      seoDescription:
        "Дизайн интерьера квартир, частных домов и коммерческих пространств в Ереване и по всей Армении: планировка, концепция, материалы и рабочие чертежи.",
      workflow: [
        "Предварительная консультация",
        "Разработка планировки",
        "Концепция и материалы",
        "Подготовка согласованных чертежей",
      ],
    }),
    en: serviceContent({
      faq: [
        {
          question: "Which drawings are needed for renovation?",
          answer:
            "An agreed layout and working drawings for the planned work: furniture, outlets, lighting, plumbing fixtures and finishes. The exact set depends on the project.",
        },
        {
          question: "Are visualisations and furniture selection included?",
          answer:
            "Their inclusion and scope are agreed before design work begins. An interior rendering does not replace working drawings and material specifications.",
        },
        {
          question: "When should interior design begin?",
          answer:
            "Before wiring and pipework are installed. Furniture and appliance layouts help establish connection locations and reduce changes after finishing.",
        },
      ],
      title: "Interior design in Yerevan and across Armenia",
      shortDescription:
        "We develop practical, complete interiors with layout solutions, a design concept, material selection, drawings, and documents for delivery.",
      fullDescription:
        "A design project helps you start renovation with clear decisions. The layout organises the space, the concept defines the style and materials, and working drawings support delivery. Visualisations, furniture selection, and design supervision are included only in the agreed package.",
      includedWorks: [
        "Layout with furniture placement and zoning",
        "Interior concept and material selection",
        "3D visualisation in the agreed package",
        "Working drawings and delivery materials",
      ],
      suitableFor: [
        "Apartments and private homes before renovation",
        "Commercial spaces that need a functional interior",
      ],
      workTypes: [
        "Layout solution",
        "Interior concept",
        "Design project",
        "Design supervision by agreement",
      ],
      estimateRequirements: [
        "Property type and area",
        "Floor plan or existing measurements",
        "A short brief and preferred contact method",
      ],
      primaryCta: "View the design service",
      secondaryCta: "Discuss my project",
      seoTitle: "Interior Design in Yerevan and across Armenia | SHINEX",
      seoDescription:
        "Interior design for apartments, private homes, and commercial spaces in Yerevan and across Armenia: layouts, concepts, materials, and working drawings.",
      workflow: [
        "Initial consultation",
        "Layout development",
        "Concept and material selection",
        "Preparation of agreed drawings",
      ],
    }),
    de: serviceContent({
      faq: [
        {
          question: "Welche Pläne werden für eine Renovierung benötigt?",
          answer:
            "Ein abgestimmter Grundriss und Ausführungspläne für die vorgesehenen Arbeiten: Möbel, Steckdosen, Beleuchtung, Sanitärobjekte und Oberflächen. Der genaue Umfang hängt vom Projekt ab.",
        },
        {
          question: "Sind Visualisierungen und Möbelauswahl enthalten?",
          answer:
            "Ob und in welchem Umfang sie enthalten sind, wird vor Planungsbeginn vereinbart. Eine Innenraumvisualisierung ersetzt keine Ausführungspläne und Materialspezifikationen.",
        },
        {
          question: "Wann sollte die Innenraumplanung beginnen?",
          answer:
            "Vor der Verlegung von Kabeln und Leitungen. Möbel- und Gerätepläne helfen, Anschlüsse festzulegen und spätere Änderungen nach dem Ausbau zu vermeiden.",
        },
      ],
      title: "Innenraumgestaltung in Eriwan und ganz Armenien",
      shortDescription:
        "Wir entwickeln funktionale, durchdachte Innenräume mit Grundrisslösungen, Gestaltungskonzept, Materialauswahl, Zeichnungen und Umsetzungsunterlagen.",
      fullDescription:
        "Ein Planungsprojekt ermöglicht einen Renovierungsstart mit klaren Entscheidungen. Der Grundriss ordnet den Raum, das Konzept bestimmt Stil und Materialien, Ausführungspläne unterstützen die Umsetzung. Visualisierungen, Möbelauswahl und gestalterische Begleitung gehören nur zum vereinbarten Paket.",
      includedWorks: [
        "Grundriss mit Möblierung und Zonierung",
        "Innenraumkonzept und Materialauswahl",
        "3D-Visualisierung im vereinbarten Paket",
        "Ausführungspläne und Umsetzungsunterlagen",
      ],
      suitableFor: [
        "Wohnungen und Privathäuser vor der Renovierung",
        "Gewerberäume, die eine funktionale Innengestaltung benötigen",
      ],
      workTypes: [
        "Grundrisslösung",
        "Innenraumkonzept",
        "Planungsprojekt",
        "Gestalterische Begleitung nach Vereinbarung",
      ],
      estimateRequirements: [
        "Objektart und Fläche",
        "Grundriss oder vorhandenes Aufmaß",
        "Kurze Beschreibung und bevorzugter Kontaktweg",
      ],
      primaryCta: "Planungsleistung ansehen",
      secondaryCta: "Mein Projekt besprechen",
      seoTitle: "Innenraumgestaltung in Eriwan und ganz Armenien | SHINEX",
      seoDescription:
        "Innenraumgestaltung für Wohnungen, Privathäuser und Gewerberäume in Eriwan und ganz Armenien: Grundrisse, Konzepte, Materialien und Ausführungspläne.",
      workflow: [
        "Erstberatung",
        "Grundrissentwicklung",
        "Konzept und Materialauswahl",
        "Erstellung der vereinbarten Pläne",
      ],
    }),
    fr: serviceContent({
      faq: [
        {
          question: "Quels plans faut-il pour une rénovation ?",
          answer:
            "Un agencement convenu et des plans d’exécution pour les travaux prévus : mobilier, prises, éclairage, équipements sanitaires et finitions. Le dossier exact dépend du projet.",
        },
        {
          question:
            "Les visualisations et le choix du mobilier sont-ils inclus ?",
          answer:
            "Leur inclusion et leur périmètre sont convenus avant le début de la conception. Un rendu d’intérieur ne remplace pas les plans d’exécution ni les spécifications des matériaux.",
        },
        {
          question: "Quand faut-il commencer la conception intérieure ?",
          answer:
            "Avant la pose des câbles et des canalisations. Les plans de mobilier et d’équipements permettent de fixer les raccordements et de limiter les modifications après les finitions.",
        },
      ],
      title: "Aménagement intérieur à Erevan et dans toute l’Arménie",
      shortDescription:
        "Nous concevons des intérieurs pratiques et cohérents : agencement, concept, choix des matériaux, plans et documents de réalisation.",
      fullDescription:
        "Un projet de conception permet de commencer la rénovation avec des décisions claires. L’agencement organise l’espace, le concept définit le style et les matériaux, et les plans d’exécution guident les travaux. Les visualisations, le choix du mobilier et le suivi de conception ne sont inclus que dans la formule convenue.",
      includedWorks: [
        "Plan avec implantation du mobilier et répartition des zones",
        "Concept intérieur et choix des matériaux",
        "Visualisation 3D dans la formule convenue",
        "Plans d’exécution et documents de réalisation",
      ],
      suitableFor: [
        "Appartements et maisons avant rénovation",
        "Locaux professionnels nécessitant un intérieur fonctionnel",
      ],
      workTypes: [
        "Solution d’agencement",
        "Concept intérieur",
        "Projet de conception",
        "Suivi de conception sur accord",
      ],
      estimateRequirements: [
        "Type de bien et surface",
        "Plan ou mesures existantes",
        "Bref descriptif et moyen de contact préféré",
      ],
      primaryCta: "Voir le service de conception",
      secondaryCta: "Discuter de mon projet",
      seoTitle: "Aménagement intérieur à Erevan et en Arménie | SHINEX",
      seoDescription:
        "Aménagement intérieur d’appartements, de maisons et de locaux professionnels à Erevan et en Arménie : plans, concepts, matériaux et dessins d’exécution.",
      workflow: [
        "Premier échange",
        "Élaboration de l’agencement",
        "Concept et choix des matériaux",
        "Préparation des plans convenus",
      ],
    }),
    hy: serviceContent({
      title: "Ինտերիերի դիզայն Երևանում և ամբողջ Հայաստանում",
      shortDescription:
        "Ստեղծում ենք ֆունկցիոնալ և ամբողջական ինտերիերի լուծումներ՝ հատակագծային լուծումներով, ոճային հայեցակարգով, նյութերի ընտրությամբ, գծագրերով և իրականացման համար անհրաժեշտ փաստաթղթերով։",
      fullDescription:
        "Դիզայն-նախագիծը օգնում է սկսել վերանորոգումը հստակ լուծումներով։ Հատակագծային լուծումը կազմակերպում է տարածքը, ինտերիերի հայեցակարգը սահմանում է ոճն ու նյութերը, իսկ աշխատանքային գծագրերը անհրաժեշտ են իրականացման համար։ 3D վիզուալիզացիան, կահույքի ընտրությունը և հեղինակային ուղեկցումը ներառվում են միայն համաձայնեցված փաթեթում։",
      includedWorks: [
        "Հատակագծային լուծում՝ կահույքի և գոտիների տեղադրմամբ",
        "Ինտերիերի հայեցակարգ և նյութերի ընտրություն",
        "3D վիզուալիզացիա՝ համաձայնեցված փաթեթի դեպքում",
        "Աշխատանքային գծագրեր և իրականացման նյութեր",
      ],
      suitableFor: [
        "Բնակարանների և առանձնատների համար՝ վերանորոգումից առաջ",
        "Առևտրային տարածքների համար, որոնց անհրաժեշտ է ֆունկցիոնալ ինտերիեր",
      ],
      workTypes: [
        "Հատակագծային լուծում",
        "Ինտերիերի հայեցակարգ",
        "Դիզայն-նախագիծ",
        "Հեղինակային ուղեկցում՝ համաձայնեցված դեպքում",
      ],
      estimateRequirements: [
        "Տարածքի տեսակ և մակերես",
        "Հատակագիծ կամ առկա չափագրումներ",
        "Խնդրի կարճ նկարագրություն և կապի հարմար եղանակ",
      ],
      faq: [
        {
          question: "Ի՞նչ գծագրեր են անհրաժեշտ վերանորոգման համար։",
          answer:
            "Անհրաժեշտ են համաձայնեցված հատակագիծը և նախատեսված աշխատանքների գծագրերը՝ կահույքի, վարդակների, լուսավորության, սանտեխնիկայի ու հարդարման համար։ Ճշգրիտ ցանկը կախված է նախագծից։",
        },
        {
          question: "Ներառվա՞ծ են վիզուալիզացիան և կահույքի ընտրությունը։",
          answer:
            "Դրանց ընդգրկումն ու ծավալը համաձայնեցնում ենք մինչև նախագծումը սկսելը։ Ինտերիերի պատկերը չի փոխարինում աշխատանքային գծագրերին և նյութերի ցանկին։",
        },
        {
          question: "Ե՞րբ սկսել ինտերիերի դիզայնը։",
          answer:
            "Մինչև էլեկտրալարերի և խողովակների անցկացումը։ Կահույքի ու սարքավորումների դասավորությունը օգնում է նախապես որոշել միացումների տեղերը և խուսափել հարդարումից հետո փոփոխություններից։",
        },
      ],
      primaryCta: "Դիտել դիզայնի ծառայությունը",
      secondaryCta: "Քննարկել իմ նախագիծը",
      seoTitle: "Ինտերիերի դիզայն Երևանում և ամբողջ Հայաստանում | SHINEX",
      seoDescription:
        "Բնակարանների, առանձնատների և առևտրային տարածքների ինտերիերի դիզայն Երևանում և ամբողջ Հայաստանում՝ հատակագիծ, հայեցակարգ, նյութեր և աշխատանքային գծագրեր։",
      workflow: [
        {
          title: "Նախնական խորհրդատվություն և տվյալների հավաքագրում",
          description:
            "Ճշտում ենք տարածքի գործառույթը, Ձեր նախընտրությունները և առկա տվյալները։",
        },
        {
          title: "Հատակագծային լուծման մշակում",
          description:
            "Առաջարկում ենք կահույքի, գոտիների և անցումների հարմար դասավորություն։",
        },
        {
          title: "Ինտերիերի հայեցակարգ և նյութերի ընտրություն",
          description:
            "Համաձայնեցնում ենք ոճը, գույները, նյութերն ու հիմնական կահույքի լուծումները։",
        },
        {
          title: "Աշխատանքային գծագրերի պատրաստում",
          description:
            "Պատրաստում ենք համաձայնեցված փաթեթի փաստաթղթերը՝ վերանորոգումը սկսելու համար։",
        },
      ],
    }),
  },
  commercialConstruction: {
    ru: serviceContent({
      faq: [
        {
          question: "Можно ли ремонтировать помещение, пока бизнес работает?",
          answer:
            "Сначала оцениваем возможность разделить рабочую зону и зону ремонта. Последовательность, доступ и время шумных работ обсуждаются с учётом безопасности и режима бизнеса.",
        },
        {
          question: "Что сообщить для оценки магазина или салона?",
          answer:
            "Назначение помещения, площадь, планировку, состояние систем, предполагаемое оборудование и желаемый срок открытия. Эти данные помогают определить требования к ремонту.",
        },
        {
          question: "Чем отличается ремонт офиса?",
          answer:
            "Для офиса особенно важны рабочие места, переговорные, освещение, розетки и сетевая инфраструктура. Эти задачи разобраны на отдельной странице ремонта офисов.",
        },
      ],
      title: "Ремонт коммерческих помещений",
      shortDescription:
        "Ремонтируем и обустраиваем офисы, магазины, салоны, рестораны и сервисные пространства с учётом работы бизнеса, инженерных требований и функции помещения.",
      fullDescription:
        "Организуем ремонт и обустройство коммерческого помещения с учётом рабочих зон, потока клиентов и инженерных требований. До начала согласовываем этапы, чтобы влияние на работу бизнеса было понятным.",
      includedWorks: [
        "Осмотр и подготовка объекта",
        "Строительные, инженерные и отделочные работы",
        "Предварительное согласование этапов и изменений",
      ],
      suitableFor: [
        "Офисам, магазинам, сервисным и другим коммерческим пространствам",
      ],
      primaryCta: "Обсудить объект",
      secondaryCta: "Отправить данные проекта",
      seoTitle: "Ремонт коммерческих помещений в Ереване | SHINEX",
      seoDescription:
        "Ремонт офисов, магазинов и салонов в Ереване и по всей Армении. Согласуем состав работ, смету и этапы с учётом режима вашего бизнеса.",
      workflow: [
        "Обсуждение функции помещения и рабочего графика",
        "Осмотр, решения и смета",
        "Строительные, инженерные и отделочные работы",
        "Проверка и передача",
      ],
    }),
    en: serviceContent({
      faq: [
        {
          question: "Can renovation take place while the business stays open?",
          answer:
            "We first assess whether operating and construction areas can be separated. Access, sequencing and noisy work are discussed around safety and the business schedule.",
        },
        {
          question: "What details are needed to assess a shop or salon?",
          answer:
            "The property use, area, layout, existing systems, planned equipment and desired opening date. These help establish the renovation requirements.",
        },
        {
          question: "What is different about office renovation?",
          answer:
            "Offices need particular attention to workstations, meeting rooms, lighting, power outlets and network cabling. Our office renovation page covers these requirements.",
        },
      ],
      title: "Commercial space renovation",
      shortDescription:
        "We renovate and fit out offices, shops, salons, restaurants, and service spaces around business operations, building-services requirements, and room function.",
      fullDescription:
        "We organise commercial renovation and fit-out around work zones, customer flow, and building-services requirements. Before work begins, we agree the stages so the impact on business operations is clear.",
      includedWorks: [
        "Survey and property preparation",
        "Construction, building-services, and finishing work",
        "Stages and changes agreed in advance",
      ],
      suitableFor: ["Offices, retail, service, and other commercial spaces"],
      primaryCta: "Discuss your project",
      secondaryCta: "Send project details",
      seoTitle: "Commercial Renovation and Fit-Out in Yerevan | SHINEX",
      seoDescription:
        "Commercial renovation in Yerevan and Armenia: shops, offices, salons and service spaces. Plan finishes, building services and work stages around your business.",
      workflow: [
        "Discuss room function and operating hours",
        "Survey, solutions, and estimate",
        "Construction, building-services, and finishing work",
        "Inspect and hand over",
      ],
    }),
    de: serviceContent({
      faq: [
        {
          question:
            "Kann während des laufenden Geschäftsbetriebs renoviert werden?",
          answer:
            "Zunächst prüfen wir, ob Betriebs- und Baubereiche getrennt werden können. Zugang, Arbeitsfolge und laute Arbeiten werden unter Berücksichtigung der Sicherheit und der Betriebszeiten besprochen.",
        },
        {
          question:
            "Welche Angaben werden zur Einschätzung eines Ladens oder Salons benötigt?",
          answer:
            "Nutzung, Fläche, Grundriss, vorhandene Anlagen, geplante Ausstattung und gewünschter Eröffnungstermin. Damit lassen sich die Renovierungsanforderungen festlegen.",
        },
        {
          question: "Was ist bei einer Bürorenovierung anders?",
          answer:
            "Bei Büros sind Arbeitsplätze, Besprechungsräume, Beleuchtung, Steckdosen und Netzwerkverkabelung besonders wichtig. Unsere Seite zur Bürorenovierung erläutert diese Anforderungen.",
        },
      ],
      title: "Renovierung von Gewerberäumen",
      shortDescription:
        "Wir renovieren und gestalten Büros, Läden, Salons, Restaurants und Dienstleistungsräume nach Betriebsabläufen, technischen Anforderungen und Raumfunktion.",
      fullDescription:
        "Wir organisieren Gewerberenovierung und Ausbau unter Berücksichtigung von Arbeitsbereichen, Kundenströmen und Gebäudetechnik. Vor Beginn stimmen wir die Phasen ab, damit die Auswirkungen auf den Betrieb klar sind.",
      includedWorks: [
        "Besichtigung und Objektvorbereitung",
        "Bau-, Gebäudetechnik- und Ausbauarbeiten",
        "Phasen und Änderungen vorab vereinbaren",
      ],
      suitableFor: ["Büros, Läden, Dienstleistungs- und andere Gewerberäume"],
      primaryCta: "Projekt besprechen",
      secondaryCta: "Projektdaten senden",
      seoTitle: "Renovierung von Gewerberäumen in Eriwan | SHINEX",
      seoDescription:
        "Gewerberenovierung in Eriwan und Armenien: Läden, Büros und Dienstleistungsräume. Ausbau, Gebäudetechnik und Arbeitsphasen passend zum Betriebsablauf planen.",
      workflow: [
        "Raumfunktion und Betriebszeiten besprechen",
        "Besichtigung, Lösungen und Kostenschätzung",
        "Bau-, Gebäudetechnik- und Ausbauarbeiten",
        "Prüfen und übergeben",
      ],
    }),
    fr: serviceContent({
      faq: [
        {
          question:
            "Peut-on rénover en maintenant l’activité de l’entreprise ?",
          answer:
            "Nous évaluons d’abord si les zones d’activité et de chantier peuvent être séparées. Les accès, l’ordre des interventions et les travaux bruyants sont discutés en fonction de la sécurité et des horaires d’activité.",
        },
        {
          question:
            "Quelles informations faut-il pour évaluer un commerce ou un salon ?",
          answer:
            "L’usage du local, sa surface, son agencement, les réseaux existants, les équipements prévus et la date d’ouverture souhaitée. Ces éléments permettent de définir les besoins de rénovation.",
        },
        {
          question:
            "Quelles sont les particularités d’une rénovation de bureaux ?",
          answer:
            "Les bureaux demandent une attention particulière aux postes de travail, salles de réunion, éclairages, prises et câblages réseau. Notre page sur la rénovation de bureaux détaille ces besoins.",
        },
      ],
      title: "Rénovation de locaux professionnels",
      shortDescription:
        "Nous rénovons et aménageons bureaux, commerces, salons, restaurants et espaces de service selon l’activité, les besoins techniques et la fonction des pièces.",
      fullDescription:
        "Nous organisons la rénovation et l’aménagement des locaux professionnels selon les zones de travail, les flux clients et les besoins techniques. Avant le démarrage, nous convenons des étapes pour clarifier l’impact sur l’activité.",
      includedWorks: [
        "Visite et préparation du bien",
        "Travaux de construction, de réseaux techniques et de finition",
        "Étapes et modifications convenues à l’avance",
      ],
      suitableFor: [
        "Bureaux, commerces, espaces de service et autres locaux professionnels",
      ],
      primaryCta: "Parlons du projet",
      secondaryCta: "Envoyer les détails du projet",
      seoTitle: "Rénovation de locaux professionnels à Erevan | SHINEX",
      seoDescription:
        "Rénovation de commerces, bureaux et locaux de service à Erevan et en Arménie. Préparez les finitions, les réseaux techniques et les étapes selon votre activité.",
      workflow: [
        "Discuter de la fonction des pièces et des horaires d’activité",
        "Visite, solutions et devis",
        "Travaux de construction, de réseaux techniques et de finition",
        "Contrôle et livraison",
      ],
    }),
    hy: serviceContent({
      faq: [
        {
          question: "Հնարավո՞ր է վերանորոգել տարածքը, երբ բիզնեսն աշխատում է։",
          answer:
            "Նախ գնահատում ենք՝ կարելի է արդյոք առանձնացնել գործող և վերանորոգվող գոտիները։ Մուտքը, փուլերի հերթականությունն ու աղմկոտ աշխատանքների ժամերը քննարկում ենք՝ հաշվի առնելով անվտանգությունն ու բիզնեսի աշխատանքային ռեժիմը։",
        },
        {
          question: "Ի՞նչ տվյալներ են պետք խանութի կամ սրահի գնահատման համար։",
          answer:
            "Տարածքի նշանակությունը, մակերեսը, հատակագիծը, համակարգերի վիճակը, նախատեսված սարքավորումներն ու բացման ցանկալի ժամկետը։ Դրանք օգնում են որոշել վերանորոգման պահանջները։",
        },
        {
          question: "Ի՞նչ առանձնահատկություններ ունի գրասենյակի վերանորոգումը։",
          answer:
            "Կարևոր են աշխատատեղերը, հանդիպումների սենյակները, լուսավորությունը, վարդակներն ու ցանցային մալուխները։ Այդ հարցերը ներկայացված են գրասենյակների վերանորոգման առանձին էջում։",
        },
      ],
      title: "Առևտրային տարածքների վերանորոգում",
      shortDescription:
        "Վերանորոգում և հարմարեցնում ենք գրասենյակներ, խանութներ, սրահներ, ռեստորաններ ու սպասարկման տարածքներ՝ հաշվի առնելով դրանց նշանակությունը, բիզնեսի աշխատանքային ռեժիմն ու ինժեներական պահանջները։",
      fullDescription:
        "Վերանորոգում և հարմարեցնում ենք բիզնես տարածքները՝ հաշվի առնելով աշխատանքային գոտիները, հաճախորդների հոսքը և ինժեներական պահանջները։ Մինչ մեկնարկը համաձայնեցնում ենք փուլերն ու աշխատանքային ժամերը, որպեսզի պարզ լինի դրանց ազդեցությունը բիզնեսի գործունեության վրա։",
      includedWorks: [
        "Օբյեկտի զննում և նախապատրաստում",
        "Շինարարական, ինժեներական և հարդարման աշխատանքներ",
        "Փուլերի և փոփոխությունների նախնական համաձայնեցում",
      ],
      suitableFor: [
        "Գրասենյակների, խանութների, սպասարկման և այլ առևտրային տարածքների համար",
      ],
      primaryCta: "Քննարկել նախագիծը",
      secondaryCta: "Ուղարկել նախագծի տվյալները",
      seoTitle: "Առևտրային տարածքների վերանորոգում Հայաստանում — SHINEX",
      seoDescription:
        "Գրասենյակների, խանութների և սպասարկման տարածքների վերանորոգում Երևանում ու Հայաստանում։ Աշխատանքների կազմն ու փուլերը համաձայնեցնում ենք բիզնեսի աշխատանքային ռեժիմին համապատասխան։",
      workflow: [
        {
          title: "Տարածքի գործառույթի և աշխատանքային ժամերի քննարկում",
          description:
            "Ճշտում ենք բիզնեսի ընթացքը, հասանելի ժամերը և տարածքի գործառույթը։",
        },
        {
          title: "Զննում, լուծումների և նախահաշվի պատրաստում",
          description:
            "Կազմում ենք աշխատանքների հերթականությունն ու նախնական հաշվարկը։",
        },
        {
          title: "Շինարարական, ինժեներական և հարդարման աշխատանքներ",
          description:
            "Իրականացնում ենք համաձայնեցված աշխատանքներն ու վերահսկում փուլերը։",
        },
        {
          title: "Ստուգում և հանձնում",
          description: "Ստուգում ենք արդյունքը և հանձնում ավարտված տարածքը։",
        },
      ],
    }),
  },
  design: {
    ru: serviceContent({
      faq: [
        {
          question: "Какие исходные данные нужны для проекта дома?",
          answer:
            "Данные об участке, планируемая площадь и этажность, требования к помещениям и имеющиеся документы. После изучения задачи определяем необходимый состав проекта.",
        },
        {
          question: "Чем архитектурный проект отличается от дизайна интерьера?",
          answer:
            "Архитектурный проект определяет здание и его планировочные решения. Дизайн интерьера уточняет внутреннее пространство, мебель, освещение и отделку. Состав каждого проекта согласовывается отдельно.",
        },
      ],
      title: "Архитектурное проектирование",
      seoTitle: "Архитектурное проектирование в Армении | SHINEX",
      seoDescription:
        "Архитектурные проекты для строительства и реконструкции в Армении: планировка здания, рабочие чертежи и документация с учётом участка и задач проекта.",
      shortDescription:
        "Архитектурные решения, планировка здания и рабочая документация для подготовки к строительству.",
      fullDescription:
        "Разрабатываем архитектурные решения с учётом цели проекта, особенностей участка, действующих норм и последующего строительства, чтобы строительство опиралось на согласованную документацию.",
      includedWorks: [
        "Сбор исходных данных",
        "Архитектурные и планировочные решения",
        "Рабочие чертежи и проектная документация",
      ],
      suitableFor: [
        "Заказчикам, которым нужна обоснованная основа перед строительством или реконструкцией",
      ],
      workflow: [
        "Техническое задание",
        "Концепция",
        "Согласование решений",
        "Подготовка рабочей документации",
      ],
    }),
    en: serviceContent({
      seoDescription:
        "Architectural design in Armenia: building layouts, site requirements and working drawings for construction or reconstruction. Discuss your project with SHINEX.",
      seoTitle: "Architectural Design in Armenia | SHINEX",
      faq: [
        {
          question: "What information is needed for a house design?",
          answer:
            "Site information, the planned area and number of floors, room requirements and existing documents. Reviewing these establishes the required design scope.",
        },
        {
          question:
            "How does architectural design differ from interior design?",
          answer:
            "Architectural design defines the building and its layout. Interior design develops the internal spaces, furniture, lighting and finishes. Each design scope is agreed separately.",
        },
      ],
      title: "Architectural design",
      shortDescription:
        "Architectural solutions, building layouts, and working documentation to prepare for construction.",
      fullDescription:
        "We develop architectural solutions around the project purpose, site characteristics, applicable requirements, and future construction so work starts from agreed documentation.",
      includedWorks: [
        "Source-information collection",
        "Architectural and planning solutions",
        "Working drawings and project documentation",
      ],
      suitableFor: [
        "Clients who need a sound design basis before construction or reconstruction",
      ],
      workflow: [
        "Technical brief",
        "Concept",
        "Solution approval",
        "Working documentation",
      ],
    }),
    de: serviceContent({
      seoDescription:
        "Architekturplanung in Armenien: Gebäudegrundrisse, Grundstücksanforderungen und Ausführungspläne für Bau oder Umbau. Besprechen Sie Ihr Projekt mit SHINEX.",
      seoTitle: "Architekturplanung in Armenien | SHINEX",
      faq: [
        {
          question: "Welche Angaben sind für eine Hausplanung nötig?",
          answer:
            "Grundstücksdaten, geplante Fläche und Geschosszahl, Raumanforderungen und vorhandene Unterlagen. Deren Prüfung bestimmt den erforderlichen Planungsumfang.",
        },
        {
          question:
            "Wie unterscheiden sich Architekturplanung und Innenraumgestaltung?",
          answer:
            "Die Architekturplanung legt das Gebäude und seinen Grundriss fest. Die Innenraumgestaltung entwickelt Räume, Möbel, Beleuchtung und Oberflächen. Beide Leistungsumfänge werden getrennt vereinbart.",
        },
      ],
      title: "Architekturplanung",
      shortDescription:
        "Architektonische Lösungen, Gebäudegrundrisse und Ausführungsunterlagen zur Bauvorbereitung.",
      fullDescription:
        "Wir entwickeln architektonische Lösungen nach Projektziel, Grundstückseigenschaften, geltenden Anforderungen und späterer Ausführung, damit die Arbeiten auf abgestimmten Unterlagen beruhen.",
      includedWorks: [
        "Erfassung der Ausgangsdaten",
        "Architektur- und Grundrisslösungen",
        "Ausführungspläne und Projektunterlagen",
      ],
      suitableFor: [
        "Kunden, die vor Bau oder Umbau eine fundierte Planungsgrundlage benötigen",
      ],
      workflow: [
        "Technisches Anforderungsprofil",
        "Konzept",
        "Freigabe der Lösungen",
        "Ausführungsunterlagen",
      ],
    }),
    fr: serviceContent({
      seoDescription:
        "Conception architecturale en Arménie : plans du bâtiment, étude du terrain et documents d’exécution pour construire ou transformer. Présentez votre projet à SHINEX.",
      seoTitle: "Conception architecturale en Arménie | SHINEX",
      faq: [
        {
          question: "Quelles informations faut-il pour concevoir une maison ?",
          answer:
            "Les informations sur le terrain, la surface et le nombre d’étages prévus, les besoins en pièces et les documents existants. Leur étude permet de définir le périmètre de conception nécessaire.",
        },
        {
          question:
            "Quelle est la différence entre conception architecturale et aménagement intérieur ?",
          answer:
            "La conception architecturale définit le bâtiment et son plan. L’aménagement intérieur développe les espaces intérieurs, le mobilier, l’éclairage et les finitions. Chaque périmètre est convenu séparément.",
        },
      ],
      title: "Conception architecturale",
      shortDescription:
        "Solutions architecturales, plans du bâtiment et documents d’exécution pour préparer la construction.",
      fullDescription:
        "Nous élaborons les solutions architecturales selon l’objectif du projet, les caractéristiques du terrain, les exigences applicables et la future construction, pour démarrer les travaux sur la base de documents convenus.",
      includedWorks: [
        "Collecte des données initiales",
        "Solutions architecturales et d’agencement",
        "Plans d’exécution et documentation du projet",
      ],
      suitableFor: [
        "Clients ayant besoin d’une base de conception solide avant une construction ou une transformation",
      ],
      workflow: [
        "Cahier des charges technique",
        "Concept",
        "Validation des solutions",
        "Documents d’exécution",
      ],
    }),
    hy: serviceContent({
      faq: [
        {
          question: "Ի՞նչ տվյալներ են անհրաժեշտ տան նախագծման համար։",
          answer:
            "Հողամասի տվյալները, նախատեսված մակերեսն ու հարկերի քանակը, սենյակների պահանջները և առկա փաստաթղթերը։ Դրանք ուսումնասիրելուց հետո որոշում ենք նախագծի անհրաժեշտ կազմը։",
        },
        {
          question:
            "Ճարտարապետական նախագիծն ինչո՞վ է տարբերվում ինտերիերի դիզայնից։",
          answer:
            "Ճարտարապետական նախագիծը սահմանում է շենքն ու դրա հատակագծային լուծումները։ Ինտերիերի դիզայնը մանրամասնում է ներքին տարածքը, կահույքը, լուսավորությունն ու հարդարումը։ Յուրաքանչյուր նախագծի կազմը համաձայնեցվում է առանձին։",
        },
      ],
      title: "Ճարտարապետական նախագծում",
      seoTitle: "Ճարտարապետական նախագծում Հայաստանում | SHINEX",
      seoDescription:
        "Շենքերի ճարտարապետական նախագծում Հայաստանում՝ հողամասի ուսումնասիրություն, հատակագծային լուծումներ և աշխատանքային գծագրեր։ Նախագծի կազմը համաձայնեցնում ենք նախապես։",
      shortDescription:
        "Ճարտարապետական լուծումներ, շենքի հատակագիծ և աշխատանքային փաստաթղթեր՝ շինարարությանը նախապատրաստվելու համար։",
      fullDescription:
        "Մշակում ենք ճարտարապետական լուծումներ՝ հաշվի առնելով նախագծի նպատակը, հողամասի առանձնահատկությունները, գործող նորմերը և հետագա շինարարությունը։",
      includedWorks: [
        "Ելակետային տվյալների հավաքագրում",
        "Ճարտարապետական և հատակագծային լուծումներ",
        "Աշխատանքային գծագրեր և նախագծային փաստաթղթեր",
      ],
      suitableFor: [
        "Շինարարությունից կամ վերակառուցումից առաջ հիմնավորված նախագիծ պահանջող պատվիրատուներին",
      ],
      workflow: [
        "Տեխնիկական առաջադրանք",
        "Հայեցակարգ",
        "Լուծումների համաձայնեցում",
        "Աշխատանքային փաստաթղթեր",
      ],
    }),
  },
  renovation: {
    ru: serviceContent({
      title: "Ремонт частных домов в Армении",
      shortDescription:
        "Ремонтируем частные дома полностью или отдельными этапами: от демонтажа и инженерных работ до чистовой отделки. Состав работ определяем после осмотра дома.",
      fullDescription:
        "При ремонте частного дома оцениваем внутренние помещения, наружные стены, кровлю и самостоятельные инженерные системы. Согласуем косметический, капитальный или полный ремонт и его этапы. Наружные работы отделяем в смете от внутренней отделки.",
      includedWorks: [
        "Осмотр и замеры",
        "Планирование и предварительная смета",
        "Демонтаж и подготовка",
        "Электрика, сантехника, черновые и отделочные работы",
        "Финальная проверка и передача",
      ],
      suitableFor: [
        "Владельцам частных домов",
        "Тем, кто обновляет отделку и инженерные системы дома",
      ],
      customerTypes: [
        "Частный дом без отделки",
        "Дом с существующей отделкой",
        "Отдельные помещения дома",
        "Дом с инженерными системами, требующими обновления",
      ],
      workTypes: [
        "Косметический ремонт",
        "Капитальный ремонт",
        "Ремонт под ключ",
        "Отдельные этапы",
      ],
      estimateRequirements: [
        "Тип и состояние объекта",
        "Ориентировочная площадь",
        "Что нужно изменить или выполнить",
        "Адрес объекта и удобное время для связи",
      ],
      priceFactors: [
        "Площадь и состояние помещения",
        "Объём демонтажа",
        "Инженерные работы",
        "Сложность отделки",
        "Материалы и дизайн",
        "Расположение объекта и условия выезда",
      ],
      faq: [
        {
          question: "Как выбрать между косметическим и капитальным ремонтом?",
          answer:
            "Если стены, пол и инженерные системы исправны, может быть достаточно обновления отделки. Изношенная проводка, трубы или повреждённые поверхности требуют более глубокого ремонта. Это уточняется при осмотре.",
        },
        {
          question: "Чем ремонт частного дома отличается от ремонта квартиры?",
          answer:
            "В доме дополнительно учитываются состояние наружных стен, кровли и самостоятельных инженерных систем. Такие работы нужно отделить в смете от внутренней отделки.",
        },
        {
          question: "Можно заказать отдельный этап?",
          answer:
            "Да, необходимые работы обсуждаем по данным объекта. Важно проверить, готовы ли смежные поверхности и системы, чтобы результат можно было использовать без переделок.",
        },
      ],
      primaryCta: "Подробнее о ремонте дома",
      secondaryCta: "Получить предварительный расчёт",
      seoTitle: "Ремонт частных домов в Армении | SHINEX",
      seoDescription:
        "Ремонт частных домов в Ереване и по всей Армении: отделка, электрика и сантехника. Состояние фасада и кровли учитываем отдельно при осмотре и подготовке сметы.",
      workflow: [
        "Осмотр и обсуждение требований проекта",
        "Планирование и предварительная смета",
        "Демонтаж и подготовка",
        "Инженерные и черновые работы",
        "Чистовая отделка",
        "Финальная проверка и передача",
      ],
    }),
    en: serviceContent({
      title: "Private house renovation in Armenia",
      shortDescription:
        "We renovate private houses in full or in stages, from demolition and building services to final finishes. We define the scope after inspecting the house.",
      fullDescription:
        "For a private house renovation, we assess the interior, external walls, roof and independent building services. We agree the scope and stages of cosmetic, major or complete renovation. Exterior work is listed separately from interior finishes in the estimate.",
      includedWorks: [
        "Survey and measurements",
        "Planning and an initial estimate",
        "Demolition and preparation",
        "Electrical, plumbing, preparatory, and finishing work",
        "Final inspection and handover",
      ],
      suitableFor: [
        "Private house owners",
        "People updating their house finishes and building services",
      ],
      customerTypes: [
        "Unfinished private house",
        "House with existing finishes",
        "Individual rooms in a house",
        "House with building services that need updating",
      ],
      workTypes: [
        "Cosmetic renovation",
        "Major renovation",
        "Turnkey renovation",
        "Separate stages",
      ],
      estimateRequirements: [
        "Property type and condition",
        "Approximate area",
        "What needs to change or be completed",
        "Property address and a convenient time to connect",
      ],
      priceFactors: [
        "Area and current condition",
        "Demolition scope",
        "Building-services work",
        "Finish complexity",
        "Materials and design",
        "Property location and travel arrangements",
      ],
      faq: [
        {
          question: "Do I need redecoration or major renovation?",
          answer:
            "If walls, floors and building services are sound, refreshing the finishes may be enough. Worn wiring, pipes or damaged surfaces need a more extensive scope, established during a site assessment.",
        },
        {
          question: "How does renovating a house differ from an apartment?",
          answer:
            "A house also requires consideration of external walls, roofing and its own building services. These should be listed separately from interior finishes in the estimate.",
        },
        {
          question: "Can I request just one stage of work?",
          answer:
            "Yes, we can discuss a specific stage using the property details. We first need to check whether adjoining surfaces and systems are ready so the work will not need to be repeated.",
        },
      ],
      primaryCta: "Explore house renovation",
      secondaryCta: "Get an initial estimate",
      seoTitle: "Private House Renovation in Armenia | SHINEX",
      seoDescription:
        "Private house renovation in Yerevan and Armenia: finishes, electrical and plumbing work. Facade and roof condition assessed separately for the estimate.",
      workflow: [
        "Survey and brief",
        "Planning and initial estimate",
        "Demolition and preparation",
        "Building services and preparatory work",
        "Final finishes",
        "Final inspection and handover",
      ],
    }),
    de: serviceContent({
      title: "Renovierung von Privathäusern in Armenien",
      shortDescription:
        "Wir renovieren Privathäuser komplett oder in einzelnen Phasen, vom Rückbau und der Haustechnik bis zum Endausbau. Den Umfang legen wir nach einer Besichtigung fest.",
      fullDescription:
        "Bei der Renovierung eines Privathauses prüfen wir Innenräume, Außenwände, Dach und eigenständige Haustechnik. Wir stimmen Umfang und Phasen einer Auffrischung, umfassenden Sanierung oder kompletten Renovierung ab. Außenarbeiten führen wir im Kostenvoranschlag getrennt vom Innenausbau auf.",
      includedWorks: [
        "Besichtigung und Aufmaß",
        "Planung und erste Kostenschätzung",
        "Rückbau und Vorbereitung",
        "Elektro-, Sanitär-, Vorbereitungs- und Ausbauarbeiten",
        "Abschlussprüfung und Übergabe",
      ],
      suitableFor: [
        "Eigentümer von Privathäusern",
        "Menschen, die Oberflächen und Haustechnik ihres Hauses erneuern",
      ],
      customerTypes: [
        "Privathaus ohne Innenausbau",
        "Haus mit bestehendem Innenausbau",
        "Einzelne Räume eines Hauses",
        "Haus mit erneuerungsbedürftiger Haustechnik",
      ],
      workTypes: [
        "Optische Renovierung",
        "Umfassende Sanierung",
        "Schlüsselfertige Renovierung",
        "Einzelne Phasen",
      ],
      estimateRequirements: [
        "Objektart und Zustand",
        "Ungefähre Fläche",
        "Was geändert oder fertiggestellt werden soll",
        "Objektadresse und passende Kontaktzeit",
      ],
      priceFactors: [
        "Fläche und aktueller Zustand",
        "Rückbauumfang",
        "Gebäudetechnische Arbeiten",
        "Komplexität des Ausbaus",
        "Materialien und Gestaltung",
        "Standort und Anfahrt",
      ],
      faq: [
        {
          question:
            "Reicht eine Auffrischung oder brauche ich eine umfassende Sanierung?",
          answer:
            "Sind Wände, Böden und Gebäudetechnik in gutem Zustand, kann eine Erneuerung der Oberflächen genügen. Verschlissene Kabel, Rohre oder beschädigte Untergründe erfordern umfangreichere Arbeiten, die bei einer Besichtigung festgelegt werden.",
        },
        {
          question:
            "Wie unterscheidet sich eine Hausrenovierung von einer Wohnungsrenovierung?",
          answer:
            "Bei einem Haus müssen auch Außenwände, Dach und eigene Haustechnik berücksichtigt werden. Diese Positionen sollten im Kostenvoranschlag getrennt vom Innenausbau stehen.",
        },
        {
          question: "Kann ich nur eine Arbeitsphase beauftragen?",
          answer:
            "Ja, anhand der Objektdaten können wir eine einzelne Phase besprechen. Zunächst prüfen wir, ob angrenzende Oberflächen und Anlagen bereit sind, damit keine Arbeiten wiederholt werden müssen.",
        },
      ],
      primaryCta: "Mehr zur Hausrenovierung",
      secondaryCta: "Erste Kostenschätzung anfragen",
      seoTitle: "Renovierung von Privathäusern in Armenien | SHINEX",
      seoDescription:
        "Hausrenovierung in Eriwan und Armenien: Innenausbau, Elektro- und Sanitärarbeiten. Fassade und Dach werden für den Kostenvoranschlag gesondert geprüft.",
      workflow: [
        "Besichtigung und Bedarfsaufnahme",
        "Planung und erste Kostenschätzung",
        "Rückbau und Vorbereitung",
        "Gebäudetechnik und vorbereitende Arbeiten",
        "Endausbau",
        "Abschlussprüfung und Übergabe",
      ],
    }),
    fr: serviceContent({
      title: "Rénovation de maisons individuelles en Arménie",
      shortDescription:
        "Nous rénovons les maisons individuelles entièrement ou par étapes, de la démolition et des réseaux techniques aux finitions. Le périmètre est défini après une visite de la maison.",
      fullDescription:
        "Pour rénover une maison individuelle, nous évaluons l’intérieur, les murs extérieurs, la toiture et les installations techniques autonomes. Nous convenons du périmètre et des étapes du rafraîchissement ou de la rénovation lourde ou complète. Le devis distingue les travaux extérieurs des finitions intérieures.",
      includedWorks: [
        "Visite et mesures",
        "Planification et première estimation",
        "Démolition et préparation",
        "Travaux d’électricité, de plomberie, de préparation et de finition",
        "Contrôle final et livraison",
      ],
      suitableFor: [
        "Propriétaires de maisons individuelles",
        "Personnes renouvelant les finitions et les réseaux de leur maison",
      ],
      customerTypes: [
        "Maison individuelle sans finitions",
        "Maison avec finitions existantes",
        "Pièces individuelles d’une maison",
        "Maison dont les réseaux techniques sont à renouveler",
      ],
      workTypes: [
        "Rénovation légère",
        "Rénovation lourde",
        "Rénovation clé en main",
        "Étapes distinctes",
      ],
      estimateRequirements: [
        "Type de bien et état",
        "Surface approximative",
        "Ce qui doit être modifié ou achevé",
        "Adresse du bien et moment souhaité pour échanger",
      ],
      priceFactors: [
        "Surface et état actuel",
        "Étendue des démolitions",
        "Travaux sur les réseaux techniques",
        "Complexité des finitions",
        "Matériaux et conception",
        "Localisation du bien et déplacements",
      ],
      faq: [
        {
          question:
            "Un rafraîchissement suffit-il ou faut-il une rénovation lourde ?",
          answer:
            "Si les murs, les sols et les réseaux sont en bon état, renouveler les finitions peut suffire. Des câbles ou tuyaux usés et des surfaces endommagées exigent des travaux plus importants, définis lors de la visite.",
        },
        {
          question:
            "En quoi la rénovation d’une maison diffère-t-elle de celle d’un appartement ?",
          answer:
            "Une maison demande aussi d’examiner les murs extérieurs, la toiture et ses propres installations techniques. Ces postes doivent apparaître séparément des finitions intérieures dans le devis.",
        },
        {
          question: "Puis-je demander une seule étape de travaux ?",
          answer:
            "Oui, nous pouvons discuter d’une étape précise à partir des informations du bien. Nous vérifions d’abord que les surfaces et réseaux adjacents sont prêts pour éviter de devoir refaire les travaux.",
        },
      ],
      primaryCta: "Découvrir la rénovation de maisons",
      secondaryCta: "Demander une première estimation",
      seoTitle: "Rénovation de maisons individuelles en Arménie | SHINEX",
      seoDescription:
        "Rénovation de maisons à Erevan et en Arménie : finitions, électricité et plomberie. Façade et toiture évaluées séparément pour préparer le devis.",
      workflow: [
        "Visite et définition du besoin",
        "Planification et première estimation",
        "Démolition et préparation",
        "Réseaux techniques et travaux préparatoires",
        "Finitions finales",
        "Contrôle final et livraison",
      ],
    }),
    hy: serviceContent({
      title: "Առանձնատների վերանորոգում Հայաստանում",
      shortDescription:
        "Վերանորոգում ենք առանձնատներ՝ ամբողջությամբ կամ առանձին փուլերով՝ ապամոնտաժումից ու ինժեներական աշխատանքներից մինչև վերջնական հարդարում։ Աշխատանքների կազմը որոշում ենք տան զննումից հետո։",
      fullDescription:
        "Առանձնատան վերանորոգման համար գնահատում ենք ներքին տարածքները, արտաքին պատերը, տանիքն ու առանձին ինժեներական համակարգերը։ Համաձայնեցնում ենք կոսմետիկ, կապիտալ կամ ամբողջական վերանորոգման ծավալն ու փուլերը։ Արտաքին աշխատանքները նախահաշվում առանձնացնում ենք ներքին հարդարումից։",
      includedWorks: [
        "Զննում և չափագրում",
        "Պլանավորում և նախնական հաշվարկ",
        "Ապամոնտաժում և նախապատրաստում",
        "Էլեկտրական, սանտեխնիկական, սևագործ և հարդարման աշխատանքներ",
        "Վերջնական ստուգում և հանձնում",
      ],
      suitableFor: [
        "Առանձնատների սեփականատերերին",
        "Տան հարդարումն ու ինժեներական համակարգերը թարմացնողներին",
      ],
      customerTypes: [
        "Առանձնատուն՝ առանց հարդարման",
        "Տուն՝ առկա հարդարմամբ",
        "Տան առանձին սենյակներ",
        "Տուն՝ թարմացման կարիք ունեցող ինժեներական համակարգերով",
      ],
      workTypes: [
        "Կոսմետիկ վերանորոգում",
        "Կապիտալ վերանորոգում",
        "Առանձնատան ամբողջական վերանորոգում",
        "Առանձին փուլեր",
      ],
      estimateRequirements: [
        "Օբյեկտի տեսակն ու վիճակը",
        "Մոտավոր մակերես",
        "Ինչ է պետք փոխել կամ կատարել",
        "Օբյեկտի հասցեն և կապի հարմար ժամանակը",
      ],
      priceFactors: [
        "Մակերես և տարածքի վիճակ",
        "Ապամոնտաժման ծավալ",
        "Ինժեներական աշխատանքներ",
        "Հարդարման բարդություն",
        "Նյութեր և նախագիծ",
        "Օբյեկտի գտնվելու վայր և տեղափոխման պայմաններ",
      ],
      faq: [
        {
          question: "Ինչպե՞ս ընտրել կոսմետիկ և կապիտալ վերանորոգման միջև։",
          answer:
            "Եթե պատերը, հատակն ու ինժեներական համակարգերը լավ վիճակում են, կարող է բավարար լինել հարդարումը թարմացնելը։ Մաշված էլեկտրալարերը, խողովակներն ու վնասված մակերեսները պահանջում են ավելի ծավալուն աշխատանք։ Դա ճշտում ենք զննումից հետո։",
        },
        {
          question:
            "Առանձնատան վերանորոգումն ինչո՞վ է տարբերվում բնակարանի վերանորոգումից։",
          answer:
            "Առանձնատան դեպքում հաշվի ենք առնում նաև արտաքին պատերի, տանիքի և առանձին ինժեներական համակարգերի վիճակը։ Այդ աշխատանքները նախահաշվում պետք է առանձնացնել ներքին հարդարումից։",
        },
        {
          question: "Կարելի՞ է պատվիրել միայն մեկ փուլ։",
          answer:
            "Այո, անհրաժեշտ աշխատանքները քննարկում ենք ըստ տարածքի տվյալների։ Նախ պետք է ստուգել՝ պատրաստ են արդյոք հարակից մակերեսներն ու համակարգերը, որպեսզի կատարված աշխատանքը կրկնելու կարիք չլինի։",
        },
      ],
      primaryCta: "Մանրամասն՝ առանձնատան վերանորոգման մասին",
      secondaryCta: "Ստանալ նախնական հաշվարկ",
      seoTitle: "Առանձնատների վերանորոգում Հայաստանում | SHINEX",
      seoDescription:
        "Առանձնատների վերանորոգում Երևանում և ամբողջ Հայաստանում՝ հարդարում, էլեկտրական ու սանտեխնիկական աշխատանքներ։ Ճակատն ու տանիքը գնահատում ենք առանձին՝ նախահաշվի համար։",
      workflow: [
        {
          title: "Օբյեկտի զննում և չափագրում",
          description:
            "Չափագրում ենք տարածքը, գնահատում ներկա վիճակը և հավաքում հաշվարկի համար անհրաժեշտ տվյալները։",
        },
        {
          title: "Պլանավորում և նախնական հաշվարկ",
          description:
            "Հաստատում ենք աշխատանքների ցանկը, հերթականությունը և նախնական արժեքը։",
        },
        {
          title: "Ապամոնտաժում և նախապատրաստում",
          description:
            "Ազատում և պատրաստում ենք տարածքը հաջորդ աշխատանքների համար։",
        },
        {
          title: "Ինժեներական և սևագործ աշխատանքներ",
          description:
            "Կատարում ենք էլեկտրական, սանտեխնիկական և մակերեսների պատրաստման աշխատանքները։",
        },
        {
          title: "Մաքուր հարդարում",
          description:
            "Ավարտում ենք սալիկապատումը, պատերի, հատակի և առաստաղի հարդարումը։",
        },
        {
          title: "Վերջնական ստուգում և հանձնում",
          description: "Ստուգում ենք կատարվածը և հանձնում պատրաստի տունը։",
        },
      ],
    }),
  },
  monolithicWork: {
    ru: serviceContent({
      seoTitle: "Монолитное строительство в Ереване и Армении | SHINEX",
      seoDescription:
        "Монолитное строительство в Ереване и по всей Армении: фундаменты, каркас, перекрытия и стены по конструктивному проекту. Цену по чертежам закрепляем в договоре.",
      title: "Монолитное строительство и монолитные работы",
      shortDescription:
        "Выполняем монолитное строительство в Ереване и по всей Армении: фундаменты, монолитный каркас, перекрытия, стены и лестницы по конструктивному проекту. Стоимость рассчитываем по чертежам и закрепляем в договоре.",
      fullDescription:
        "Берём монолитную часть объекта целиком — от фундамента до последнего перекрытия — и выполняем её этап за этапом по конструктивным чертежам.",
      includedWorks: [
        "Фундаментные плиты и ленточные фундаменты",
        "Монолитный каркас: колонны и ригели",
        "Плиты перекрытия и покрытия",
        "Несущие стены, диафрагмы жёсткости и лестницы",
        "Антисейсмические пояса для домов из блоков и камня",
      ],
      suitableFor: [
        "Частным заказчикам и компаниям, которые возводят здание с железобетонными конструкциями",
      ],
      customerTypes: [
        "Частный заказчик, который строит монолитный дом",
        "Застройщик или компания с коммерческим объектом",
        "Архитектурный проект готов, конструктивный ещё в работе",
        "Нужна только часть работ, например фундамент или перекрытия",
      ],
      priceFactors: [
        "Объём бетона и количество арматуры по каждой конструкции",
        "Площадь и сложность опалубки: криволинейные элементы, консоли, лестницы",
        "Типы конструкций: плиты, колонны, стены, лестницы",
        "Этажность и высота бетонирования",
        "Подготовленность основания",
        "Способ подачи бетона, подъезд для бетоновоза и бетононасоса",
      ],
      estimateRequirements: [
        "Конструктивные чертежи со схемами армирования",
        "Спецификации или ведомость объёмов, если есть",
        "Адрес или район участка",
        "Фото участка и текущей стадии работ",
      ],
      workflow: [
        {
          title: "Изучение чертежей",
          description:
            "Разбираем конструктивный проект, определяем объёмы по каждому элементу и уточняем узлы, которые неясны из чертежей. При необходимости выезжаем на участок, чтобы увидеть основание и подъезд.",
        },
        {
          title: "Смета и договор",
          description:
            "Готовим поэтапную смету. Состав работ, цена и порядок приёмки вносятся в договор до выхода на объект.",
        },
        {
          title: "Работы по этапам",
          description:
            "Ведём этапы в порядке, заданном проектом: сначала фундамент, затем каркас и перекрытия поэтажно, после — лестницы и остальные элементы.",
        },
        {
          title: "Приёмка этапа",
          description:
            "Показываем завершённый этап; к следующему переходим после вашей приёмки.",
        },
      ],
      guideSections: [
        {
          title: "Что такое монолитный каркас и где он применяется",
          paragraphs: [
            "Монолитный каркас — несущая система здания из железобетона, который заливают прямо на объекте в опалубку с уложенной арматурой. Колонны, ригели, плиты и стены работают как единая конструкция.",
            "В частных домах и небольших коммерческих зданиях монолит применяют для фундаментов, плит перекрытий, колонн, стен, диафрагм жёсткости и лестничных маршей. Класс бетона, армирование и сечения определяет конструктивный проект с учётом сейсмических норм Армении; на объекте выполняется то, что заложено в чертежах.",
          ],
        },
        {
          title: "Монолит или блоки: как выбирают конструктивную схему",
          paragraphs: [
            "Выбор между монолитным каркасом и несущими стенами из блоков или камня зависит от этажности, планировки, пролётов и грунтов участка. Армения — сейсмически активный регион, поэтому схему и узлы рассчитывает проектировщик, а не подрядчик на месте.",
            "Монолитный каркас обычно рассматривают, когда нужны свободная планировка, большие проёмы, консоли или несколько этажей. Несущие стены из блоков встречаются в небольших домах с простой планировкой. Часто схемы сочетают: железобетонный каркас и заполнение стен туфом или блоками. Мы строим по схеме, выбранной в проекте, и объясним, как она влияет на объём и порядок работ.",
          ],
        },
        {
          title: "Технология монолитных работ по шагам",
          paragraphs: [
            "Последовательность одна и та же для фундамента, колонн и перекрытий; меняются опалубка, объёмы и разбивка на захватки.",
            "В пределах одной захватки бетон укладывают непрерывно, чтобы не возникли случайные холодные швы; рабочие швы располагают только там, где их допускает проект. После заливки бетон защищают летом от быстрого высыхания, зимой — от замерзания.",
          ],
          items: [
            "Разбивка осей и отметок по проекту",
            "Монтаж опалубки и проверка её геометрии",
            "Вязка арматуры, закладные детали и защитный слой",
            "Приёмка армирования до бетонирования",
            "Укладка бетона и уплотнение вибратором",
            "Уход за бетоном в жару и в холод",
            "Распалубка после набора бетоном прочности, требуемой проектом и технологией",
          ],
        },
        {
          title: "Контроль качества на объекте",
          paragraphs: [
            "Самое важное в монолите потом скрыто внутри бетона, поэтому основные проверки проходят до заливки: диаметр и шаг арматуры, нахлёсты, толщина защитного слоя, положение закладных и гильз, размеры и устойчивость опалубки. Бетонировать начинаем только после того, как армирование сверено с чертежами.",
            "После распалубки проверяем вертикальность колонн и стен, отметки и ровность плит. Каждую неделю вы получаете фото- и видеоотчёт.",
          ],
        },
      ],
      faq: [
        {
          question: "Сколько стоит монолитное строительство?",
          answer:
            "Единой цены за квадратный метр у монолита нет: стоимость зависит от объёма и сложности конструкций в проекте. Цену называем после изучения чертежей, а не по телефону на глаз.",
        },
        {
          question: "От чего зависит срок монолитных работ?",
          answer:
            "От объёма и числа этажей, количества захваток, перерывов на набор прочности бетона, которые задают проект и технология, от погоды и своевременных поставок бетона. Ориентировочный график этапов обсуждаем после изучения проекта.",
        },
        {
          question: "Как проходит оплата и какая даётся гарантия?",
          answer:
            "Аванс не берём: вы платите за каждый принятый этап. На выполненные нами работы действует гарантия 12 месяцев.",
        },
        {
          question: "Что делать, если конструктивного проекта ещё нет?",
          answer:
            "Архитектурный проект показывает планировку, но не армирование и сечения, поэтому для монолита его недостаточно. Конструктивный раздел готовит проектировщик; пока он в работе, можно прислать архитектурные планы и заранее обсудить состав и последовательность работ.",
        },
        {
          question: "Можно ли заказать только фундамент или только каркас?",
          answer:
            "Да, можно поручить нам отдельный этап: фундамент, каркас, перекрытия или лестницы. Если до нас работал другой подрядчик, сначала осматриваем выполненные конструкции и сверяем их с проектом.",
        },
        {
          question:
            "Что выбрать для дома: монолитный каркас или стены из блоков?",
          answer:
            "Конструктивную схему выбирает проектировщик по параметрам участка и будущего дома. Монолитная часть есть при любом варианте — фундамент, антисейсмические пояса, перекрытия или полный каркас, — и эти работы мы можем выполнить.",
        },
        {
          question: "Можно ли строить, если я живу за границей?",
          answer:
            "Да. Чертежи и вопросы обсуждаем в WhatsApp или по почте, каждую неделю присылаем фото и видео с объекта, а оплата идёт по принятым этапам — ход работ виден без личного присутствия.",
        },
      ],
    }),
    en: serviceContent({
      seoTitle: "Monolithic Concrete Construction in Armenia | SHINEX",
      seoDescription:
        "Monolithic reinforced-concrete construction in Yerevan and across Armenia: foundations, frames, slabs and walls to structural drawings. Price fixed by contract.",
      title: "Monolithic reinforced-concrete construction",
      shortDescription:
        "We carry out monolithic construction in Yerevan and across Armenia: foundations, reinforced-concrete frames, floor slabs, walls and stairs built to the structural design. The price is calculated from the drawings and fixed in the contract.",
      fullDescription:
        "We can take on the whole concrete part of a building, from the foundation to the last floor slab, and build it stage by stage to the structural drawings.",
      includedWorks: [
        "Raft and strip foundations",
        "Concrete frame: columns and beams",
        "Floor and roof slabs",
        "Load-bearing walls, shear walls and stairs",
        "Seismic ring beams for block and stone houses",
      ],
      suitableFor: [
        "Private clients and companies putting up a building with reinforced-concrete structures",
      ],
      customerTypes: [
        "A private client building a monolithic concrete house",
        "A developer or company with a commercial project",
        "The architectural design is ready; the structural design is still in progress",
        "A single stage is needed: foundation, frame or slabs",
      ],
      priceFactors: [
        "Concrete volume and reinforcement quantity for each element",
        "Formwork area and complexity: curved elements, cantilevers, stairs",
        "Structure types: slabs, columns, walls, stairs",
        "Number of floors and pouring height",
        "Readiness of the base",
        "Concrete delivery method and access for concrete trucks and a concrete pump",
      ],
      estimateRequirements: [
        "Structural drawings with reinforcement layouts",
        "Schedules or a bill of quantities, if available",
        "Site address or area",
        "Photos of the site and the current stage of work",
      ],
      workflow: [
        {
          title: "Drawing review",
          description:
            "We go through the structural design, take off quantities for each element and clarify any details the drawings leave open. If needed, we visit the site to see the base and access.",
        },
        {
          title: "Estimate and contract",
          description:
            "We prepare a stage-by-stage estimate. The scope, price and acceptance procedure are written into the contract before work starts on site.",
        },
        {
          title: "Staged construction",
          description:
            "Stages follow the order set by the design: foundation first, then the frame and slabs floor by floor, then stairs and the remaining elements.",
        },
        {
          title: "Stage acceptance",
          description:
            "We show you the finished stage and move on to the next one after your sign-off.",
        },
      ],
      guideSections: [
        {
          title: "What a monolithic concrete frame is and where it is used",
          paragraphs: [
            "A monolithic frame is a building's load-bearing system made of reinforced concrete cast on site into formwork around the reinforcement. Columns, beams, slabs and walls act as a single structure.",
            "In private houses and small commercial buildings, cast-in-place concrete is used for foundations, slabs, columns, load-bearing and shear walls, and staircases. Concrete class, reinforcement and section sizes are set by the structural design in line with Armenia's seismic codes; on site, the work follows what the drawings specify.",
          ],
        },
        {
          title:
            "Concrete frame or blocks: how the structural system is chosen",
          paragraphs: [
            "Whether to use a concrete frame or load-bearing walls of block or stone depends on the number of floors, the layout, spans and ground conditions. Armenia is a seismically active region, so the system and its connections are calculated by the structural engineer, not decided by the contractor on site.",
            "A concrete frame is usually considered when the design calls for an open layout, large openings, cantilevers or several floors. Load-bearing block walls are found in smaller houses with simple layouts. The two are often combined: a reinforced-concrete frame with tuff or block infill walls. We build to the system chosen in the design and can explain how it affects the scope and sequence of work.",
          ],
        },
        {
          title: "Concrete work step by step",
          paragraphs: [
            "The sequence is the same for foundations, columns and slabs; what changes is the formwork, the quantities and how the pours are divided.",
            "Within one pour, concrete is placed continuously to avoid unplanned cold joints, and construction joints go only where the design permits them. After pouring, the concrete is protected from drying out too fast in summer and from frost in winter.",
          ],
          items: [
            "Setting out axes and levels to the design",
            "Erecting formwork and checking its geometry",
            "Tying reinforcement, embedded items and cover",
            "Reinforcement inspection before pouring",
            "Placing and vibrating the concrete",
            "Curing the concrete in heat and cold",
            "Striking formwork once the concrete reaches the strength required by the design and technology",
          ],
        },
        {
          title: "Quality control on site",
          paragraphs: [
            "In concrete work, what matters most ends up hidden inside the concrete, so the key checks happen before the pour: bar diameter and spacing, laps, concrete cover, the position of embedded items and sleeves, and the dimensions and stability of the formwork. We start pouring only after the reinforcement has been checked against the drawings.",
            "After striking, we check that columns and walls are plumb and verify levels and slab flatness. Every week you receive a photo and video report.",
          ],
        },
      ],
      faq: [
        {
          question: "How much does monolithic construction cost?",
          answer:
            "There is no single price per square metre for concrete work: the cost depends on the volume and complexity of the structures in the design. We give a price after reviewing the drawings, not a rough guess over the phone.",
        },
        {
          question: "What affects how long the concrete work takes?",
          answer:
            "The volume and number of floors, how many pours the work is split into, the curing breaks the design and technology require, the weather and timely concrete deliveries. We discuss an indicative schedule of stages after studying the design.",
        },
        {
          question: "How do payment and the warranty work?",
          answer:
            "We take no advance payment: you pay for each stage after accepting it. The work we carry out has a 12-month warranty.",
        },
        {
          question: "What if there is no structural design yet?",
          answer:
            "An architectural design shows the layout but not the reinforcement or section sizes, so on its own it cannot guide the concrete work. The structural part is prepared by a structural engineer; while it is in progress, you can send the architectural plans and we can talk through the order of work in advance.",
        },
        {
          question: "Can I order only the foundation or only the frame?",
          answer:
            "Yes, you can hire us for a single stage: foundation, frame, slabs or stairs. If another contractor worked before us, we first inspect the existing structures and compare them with the design.",
        },
        {
          question: "Concrete frame vs block walls: what suits my house?",
          answer:
            "The structural engineer picks the system based on the plot and the planned house. Every option includes concrete work, whether foundations, seismic ring beams, slabs or a full frame, and we can carry it out.",
        },
        {
          question: "Can I build while living abroad?",
          answer:
            "Yes. We discuss drawings and questions via WhatsApp or email, send photos and videos from the site every week, and payment follows accepted stages, so you can follow progress without being there in person.",
        },
      ],
    }),
    de: serviceContent({
      seoTitle: "Monolithischer Stahlbetonbau in Armenien | SHINEX",
      seoDescription:
        "Monolithischer Stahlbetonbau in Eriwan und ganz Armenien: Fundamente, Skelett, Decken und Wände nach Tragwerksplanung. Preis nach Plänen, fest im Vertrag.",
      title: "Monolithischer Stahlbetonbau",
      shortDescription:
        "Wir übernehmen monolithischen Stahlbetonbau in Eriwan und ganz Armenien: Fundamente, Stahlbetonskelett, Decken, Wände und Treppen nach der Tragwerksplanung. Den Preis berechnen wir anhand der Pläne und legen ihn im Vertrag fest.",
      fullDescription:
        "Wir übernehmen den gesamten Stahlbetonanteil eines Gebäudes, vom Fundament bis zur letzten Decke, und führen ihn Abschnitt für Abschnitt nach den Tragwerksplänen aus.",
      includedWorks: [
        "Bodenplatten und Streifenfundamente",
        "Stahlbetonskelett: Stützen und Unterzüge",
        "Geschoss- und Dachdecken",
        "Tragende Wände, Aussteifungswände und Treppen",
        "Ringanker zur Erdbebensicherung von Block- und Steinhäusern",
      ],
      suitableFor: [
        "Privaten und gewerblichen Bauherren, die ein Gebäude mit Stahlbetonbauteilen errichten",
      ],
      customerTypes: [
        "Privater Bauherr eines monolithischen Stahlbetonhauses",
        "Bauträger oder Unternehmen mit einem Gewerbeobjekt",
        "Der Architektenentwurf liegt vor, die Tragwerksplanung ist in Arbeit",
        "Gesucht wird ein einzelner Abschnitt: Fundament, Skelett oder Decken",
      ],
      priceFactors: [
        "Betonvolumen und Bewehrungsmenge je Bauteil",
        "Schalungsfläche und -aufwand: gekrümmte Bauteile, Auskragungen, Treppen",
        "Bauteilarten: Platten, Stützen, Wände, Treppen",
        "Geschosszahl und Betonierhöhe",
        "Vorbereitungsstand des Untergrunds",
        "Art der Betonanlieferung, Zufahrt für Fahrmischer und Betonpumpe",
      ],
      estimateRequirements: [
        "Tragwerkspläne mit Bewehrungsplänen",
        "Stücklisten oder Mengenaufstellung, falls vorhanden",
        "Adresse oder Gegend des Grundstücks",
        "Fotos vom Grundstück und vom aktuellen Bauabschnitt",
      ],
      workflow: [
        {
          title: "Planprüfung",
          description:
            "Wir arbeiten die Tragwerksplanung durch, ermitteln die Mengen je Bauteil und klären Details, die aus den Plänen nicht eindeutig hervorgehen. Bei Bedarf besichtigen wir das Grundstück, um Untergrund und Zufahrt zu sehen.",
        },
        {
          title: "Kostenschätzung und Vertrag",
          description:
            "Wir erstellen eine nach Abschnitten gegliederte Kostenschätzung. Leistungsumfang, Preis und Abnahmeverfahren stehen im Vertrag, bevor die Arbeiten vor Ort beginnen.",
        },
        {
          title: "Ausführung in Abschnitten",
          description:
            "Die Abschnitte folgen der Reihenfolge der Planung: zuerst das Fundament, dann Skelett und Decken Geschoss für Geschoss, danach Treppen und die übrigen Bauteile.",
        },
        {
          title: "Abnahme des Abschnitts",
          description:
            "Wir zeigen Ihnen den fertigen Abschnitt; mit dem nächsten beginnen wir nach Ihrer Abnahme.",
        },
      ],
      guideSections: [
        {
          title:
            "Was ein monolithisches Stahlbetonskelett ist und wo es eingesetzt wird",
          paragraphs: [
            "Ein monolithisches Skelett ist das Tragwerk eines Gebäudes aus Stahlbeton, der direkt auf der Baustelle in die Schalung mit Bewehrung gegossen wird. Stützen, Träger, Decken und Wände wirken als ein zusammenhängendes Tragwerk.",
            "In Privathäusern und kleineren Gewerbebauten wird Ortbeton für Fundamente, Geschossdecken, Stützen, tragende und aussteifende Wände sowie Treppen verwendet. Betonfestigkeitsklasse, Bewehrung und Querschnitte legt die Tragwerksplanung unter Berücksichtigung der armenischen Erdbebennormen fest; ausgeführt wird genau das, was in den Plänen steht.",
          ],
        },
        {
          title:
            "Stahlbetonskelett oder Mauerwerk: wie das Tragsystem gewählt wird",
          paragraphs: [
            "Ob ein Stahlbetonskelett oder tragende Wände aus Blöcken oder Naturstein gewählt werden, hängt von Geschosszahl, Grundriss, Spannweiten und Baugrund ab. Armenien ist erdbebengefährdet, deshalb berechnet der Tragwerksplaner System und Anschlüsse, nicht der Bauunternehmer vor Ort.",
            "Ein Stahlbetonskelett wird meist in Betracht gezogen, wenn offene Grundrisse, große Öffnungen, Auskragungen oder mehrere Geschosse geplant sind. Tragendes Blockmauerwerk findet man eher bei kleineren Häusern mit einfachem Grundriss. Häufig werden beide kombiniert: ein Stahlbetonskelett mit Ausfachung aus Tuff oder Blöcken. Wir bauen nach dem in der Planung gewählten System und erklären, wie es Umfang und Reihenfolge der Arbeiten beeinflusst.",
          ],
        },
        {
          title: "Stahlbetonarbeiten Schritt für Schritt",
          paragraphs: [
            "Die Abfolge ist für Fundament, Stützen und Decken gleich; es ändern sich Schalung, Mengen und die Einteilung der Betonierabschnitte.",
            "Innerhalb eines Abschnitts wird ohne Unterbrechung betoniert, damit keine ungeplanten Kaltfugen entstehen; Arbeitsfugen liegen nur dort, wo die Planung sie zulässt. Nach dem Betonieren wird der Beton im Sommer vor zu schnellem Austrocknen und im Winter vor Frost geschützt.",
          ],
          items: [
            "Abstecken von Achsen und Höhen nach Plan",
            "Schalung stellen und Geometrie prüfen",
            "Bewehrung binden, Einbauteile setzen, Betondeckung sichern",
            "Abnahme der Bewehrung vor dem Betonieren",
            "Einbringen und Verdichten des Betons mit Rüttler",
            "Nachbehandlung des Betons bei Hitze und Kälte",
            "Ausschalen, sobald der Beton die nach Planung und Technik erforderliche Festigkeit erreicht hat",
          ],
        },
        {
          title: "Qualitätskontrolle auf der Baustelle",
          paragraphs: [
            "Das Wichtigste im Stahlbetonbau verschwindet später im Beton, deshalb finden die zentralen Prüfungen vorher statt: Stabdurchmesser und Abstände, Übergreifungen, Betondeckung, Lage von Einbauteilen und Hülsen, Maße und Standsicherheit der Schalung. Betoniert wird erst, wenn die Bewehrung mit den Plänen abgeglichen ist.",
            "Nach dem Ausschalen prüfen wir, ob Stützen und Wände lotrecht stehen, sowie Höhen und Ebenheit der Decken. Jede Woche erhalten Sie einen Foto- und Videobericht.",
          ],
        },
      ],
      faq: [
        {
          question: "Was kostet monolithischer Stahlbetonbau?",
          answer:
            "Einen einheitlichen Quadratmeterpreis gibt es nicht: Die Kosten hängen von Umfang und Komplexität der geplanten Bauteile ab. Einen Preis nennen wir nach Prüfung der Pläne, nicht als grobe Schätzung am Telefon.",
        },
        {
          question: "Wovon hängt die Dauer der Stahlbetonarbeiten ab?",
          answer:
            "Von Volumen und Geschosszahl, der Zahl der Betonierabschnitte, den von Planung und Technik vorgegebenen Pausen für die Festigkeitsentwicklung, vom Wetter und von pünktlichen Betonlieferungen. Einen vorläufigen Zeitplan der Abschnitte besprechen wir, nachdem wir die Unterlagen gesichtet haben.",
        },
        {
          question: "Wie sind Zahlung und Garantie geregelt?",
          answer:
            "Wir verlangen keine Vorauszahlung: Sie bezahlen jeden Abschnitt nach der Abnahme. Auf die von uns ausgeführten Arbeiten gilt eine Garantie von 12 Monaten.",
        },
        {
          question: "Was ist, wenn noch keine Tragwerksplanung vorliegt?",
          answer:
            "Ein Architektenentwurf zeigt den Grundriss, aber weder Bewehrung noch Querschnitte; für Stahlbetonarbeiten reicht er daher nicht. Die Tragwerksplanung erstellt ein Tragwerksplaner; solange sie in Arbeit ist, können Sie die Architektenpläne senden und Umfang und Ablauf vorab mit uns besprechen.",
        },
        {
          question:
            "Kann ich nur das Fundament oder nur das Skelett beauftragen?",
          answer:
            "Ja, Sie können einen einzelnen Abschnitt beauftragen: Fundament, Skelett, Decken oder Treppen. Hat vorher ein anderes Unternehmen gearbeitet, besichtigen wir zuerst die vorhandenen Bauteile und gleichen sie mit der Planung ab.",
        },
        {
          question:
            "Stahlbetonskelett oder Mauerwerk: was passt zu meinem Haus?",
          answer:
            "Das Tragsystem wählt der Tragwerksplaner anhand des Grundstücks und des geplanten Hauses. Jede Variante enthält Stahlbetonarbeiten, ob Fundament, Ringanker, Decken oder ein vollständiges Skelett, und diese können wir ausführen.",
        },
        {
          question: "Kann ich bauen, wenn ich im Ausland lebe?",
          answer:
            "Ja. Pläne und Fragen besprechen wir per WhatsApp oder E-Mail, schicken jede Woche Fotos und Videos von der Baustelle, und bezahlt wird nach abgenommenen Abschnitten. So verfolgen Sie den Fortschritt, ohne vor Ort zu sein.",
        },
      ],
    }),
    fr: serviceContent({
      seoTitle: "Construction monolithique en béton armé, Arménie | SHINEX",
      seoDescription:
        "Construction monolithique en béton armé à Erevan et dans toute l’Arménie : fondations, ossature, dalles et murs selon les plans. Prix fixé dans le contrat.",
      title: "Construction monolithique en béton armé",
      shortDescription:
        "Nous réalisons la construction monolithique à Erevan et dans toute l’Arménie : fondations, ossature en béton armé, dalles, murs et escaliers selon le projet de structure. Le prix est calculé d’après les plans et fixé dans le contrat.",
      fullDescription:
        "Nous pouvons prendre en charge toute la partie béton armé d’un bâtiment, des fondations à la dernière dalle, phase après phase et en suivant les plans de structure.",
      includedWorks: [
        "Radiers et semelles filantes",
        "Ossature : poteaux et poutres",
        "Dalles d’étage et de toiture",
        "Murs porteurs, voiles de contreventement et escaliers",
        "Chaînages parasismiques pour maisons en blocs ou en pierre",
      ],
      suitableFor: [
        "Particuliers et entreprises qui construisent un bâtiment à structure en béton armé",
      ],
      customerTypes: [
        "Un particulier qui fait construire sa maison",
        "Un promoteur ou une entreprise avec un bâtiment commercial",
        "Le projet architectural est prêt, le dossier structure est en cours",
        "Une seule étape est nécessaire : fondations, ossature ou dalles",
      ],
      priceFactors: [
        "Volume de béton et quantité d’armatures par ouvrage",
        "Surface et complexité du coffrage : éléments courbes, porte-à-faux, escaliers",
        "Types d’ouvrages : dalles, poteaux, murs, escaliers",
        "Nombre d’étages et hauteur de coulage",
        "État de préparation du support",
        "Mode d’acheminement du béton, accès pour camion toupie et pompe à béton",
      ],
      estimateRequirements: [
        "Plans de structure avec plans de ferraillage",
        "Nomenclatures ou métré, si disponibles",
        "Adresse ou secteur du terrain",
        "Photos du terrain et de l’avancement actuel",
      ],
      workflow: [
        {
          title: "Étude des plans",
          description:
            "Nous analysons les plans de structure, établissons les quantités par ouvrage et clarifions les détails que les plans laissent ouverts. Si nécessaire, nous nous rendons sur le terrain pour voir le support et l’accès.",
        },
        {
          title: "Devis et contrat",
          description:
            "Nous établissons un devis détaillé par étape. Le périmètre, le prix et la procédure de réception sont inscrits au contrat avant le démarrage des travaux.",
        },
        {
          title: "Travaux par étapes",
          description:
            "Les étapes suivent l’ordre fixé par le projet : d’abord les fondations, puis l’ossature et les dalles étage par étage, ensuite les escaliers et les éléments restants.",
        },
        {
          title: "Réception de l’étape",
          description:
            "Nous vous présentons l’étape terminée ; la suivante commence après votre réception.",
        },
      ],
      guideSections: [
        {
          title:
            "Qu’est-ce qu’une ossature monolithique et où l’utilise-t-on ?",
          paragraphs: [
            "Une ossature monolithique est la structure porteuse d’un bâtiment en béton armé coulé directement sur le chantier, dans un coffrage autour des armatures. Poteaux, poutres, dalles et murs travaillent comme un seul ouvrage.",
            "Dans les maisons individuelles et les petits bâtiments commerciaux, le béton coulé en place sert aux fondations, aux dalles, aux poteaux, aux murs, aux voiles et aux escaliers. La classe du béton, le ferraillage et les sections sont définis par le projet de structure en tenant compte des normes sismiques arméniennes ; sur le chantier, on réalise ce que prévoient les plans.",
          ],
        },
        {
          title:
            "Béton armé ou blocs : comment se choisit le système structurel",
          paragraphs: [
            "Le choix entre une ossature coulée en place et des murs porteurs en blocs ou en pierre dépend du nombre d’étages, du plan, des portées et du sol. L’Arménie est une région sismique : le système et ses liaisons sont donc calculés par l’ingénieur structure, et non décidés par l’entrepreneur sur place.",
            "On envisage généralement une ossature lorsque le projet prévoit un plan ouvert, de grandes ouvertures, des porte-à-faux ou plusieurs étages. La maçonnerie porteuse en blocs se rencontre plutôt dans les petites maisons au plan simple. Les deux sont souvent combinés : ossature porteuse et remplissage en tuf ou en blocs. Nous construisons selon le système retenu au projet et pouvons expliquer son effet sur le volume et l’ordre des travaux.",
          ],
        },
        {
          title: "La mise en œuvre, étape par étape",
          paragraphs: [
            "La séquence est la même pour les fondations, les poteaux et les dalles ; ce qui change, ce sont le coffrage, les quantités et le découpage des coulages.",
            "Dans une même phase, le béton est coulé sans interruption pour éviter les reprises non prévues ; les joints de reprise sont placés uniquement là où le projet les autorise. Après le coulage, le béton est protégé contre un séchage trop rapide en été et contre le gel en hiver.",
          ],
          items: [
            "Implantation des axes et des niveaux selon le projet",
            "Pose du coffrage et contrôle de sa géométrie",
            "Ferraillage, pièces noyées et enrobage",
            "Réception des armatures avant le coulage",
            "Mise en place et vibration du béton",
            "Cure du béton par temps chaud ou froid",
            "Décoffrage une fois que le béton a atteint la résistance requise par le projet et la technique",
          ],
        },
        {
          title: "Le contrôle qualité sur le chantier",
          paragraphs: [
            "Dans un ouvrage coulé en place, l’essentiel finit caché dans le béton : les principaux contrôles ont donc lieu en amont — diamètre et espacement des barres, recouvrements, enrobage, position des pièces noyées et des fourreaux, dimensions et stabilité du coffrage. Nous ne bétonnons qu’après avoir vérifié le ferraillage par rapport aux plans.",
            "Après le décoffrage, nous contrôlons l’aplomb des poteaux et des murs, les niveaux et la planéité des dalles. Chaque semaine, vous recevez un rapport photo et vidéo.",
          ],
        },
      ],
      faq: [
        {
          question: "Combien coûte la construction monolithique ?",
          answer:
            "Il n’existe pas de prix unique au mètre carré : le coût dépend du volume et de la complexité des ouvrages prévus au projet. Nous donnons un prix après étude des plans, et non une estimation approximative au téléphone.",
        },
        {
          question: "De quoi dépend la durée du chantier ?",
          answer:
            "Du volume et de la hauteur du bâtiment, du nombre de phases de coulage, des pauses de durcissement imposées par le projet et la technique, de la météo et de la régularité des livraisons de béton. Nous discutons d’un calendrier indicatif des étapes après avoir examiné le dossier.",
        },
        {
          question: "Comment se déroulent le paiement et la garantie ?",
          answer:
            "Nous ne demandons pas d’acompte : vous payez chaque étape après l’avoir réceptionnée. Les travaux que nous réalisons sont garantis 12 mois.",
        },
        {
          question: "Que faire si le projet de structure n’existe pas encore ?",
          answer:
            "Un projet architectural montre le plan, mais ni le ferraillage ni les sections : il ne suffit donc pas pour bétonner. La partie structure est établie par un ingénieur structure ; en attendant, vous pouvez envoyer les plans architecturaux pour discuter à l’avance du périmètre et de l’enchaînement des travaux.",
        },
        {
          question:
            "Puis-je commander uniquement les fondations ou l’ossature ?",
          answer:
            "Oui, vous pouvez nous confier une seule étape : fondations, ossature, dalles ou escaliers. Si une autre entreprise est intervenue avant nous, nous examinons d’abord les ouvrages existants et les comparons au projet.",
        },
        {
          question: "Ossature ou murs en blocs : que choisir pour ma maison ?",
          answer:
            "C’est l’ingénieur qui choisit le système structurel, en fonction du terrain et de la future maison. Chaque option comporte une partie en béton armé, qu’il s’agisse des fondations, des chaînages parasismiques, des dalles ou d’une ossature complète, et nous pouvons la réaliser.",
        },
        {
          question: "Peut-on faire construire en vivant à l’étranger ?",
          answer:
            "Oui. Nous échangeons sur les plans et vos questions par WhatsApp ou e-mail, envoyons chaque semaine photos et vidéos du chantier, et le paiement suit les étapes réceptionnées : vous suivez l’avancement sans être sur place.",
        },
      ],
    }),
    hy: serviceContent({
      seoTitle: "Մոնոլիտ շինարարություն Երևանում և Հայաստանում | SHINEX",
      seoDescription:
        "Մոնոլիտ շինարարություն Երևանում և ամբողջ Հայաստանում՝ հիմքեր, կարկաս, սալեր և պատեր ըստ կոնստրուկտիվ նախագծի։ Գինը՝ ըստ գծագրերի, ամրագրվում է պայմանագրում։",
      title: "Մոնոլիտ շինարարություն և մոնոլիտ աշխատանքներ",
      shortDescription:
        "Իրականացնում ենք մոնոլիտ շինարարություն Երևանում և ամբողջ Հայաստանում՝ հիմքեր, մոնոլիտ կարկաս, միջհարկային սալեր, պատեր և աստիճաններ՝ ըստ կոնստրուկտիվ նախագծի։ Արժեքը հաշվարկում ենք գծագրերով և ամրագրում պայմանագրում։",
      fullDescription:
        "Վերցնում ենք օբյեկտի մոնոլիտ մասն ամբողջությամբ՝ հիմքից մինչև վերջին ծածկը, և կատարում այն փուլ առ փուլ՝ ըստ կոնստրուկտիվ գծագրերի։",
      includedWorks: [
        "Սալային և ժապավենային հիմքեր",
        "Մոնոլիտ կարկաս՝ սյուներ և հեծաններ",
        "Միջհարկային և տանիքի ծածկի սալեր",
        "Կրող պատեր, կոշտության դիաֆրագմաներ և աստիճաններ",
        "Հակասեյսմիկ գոտիներ բլոկե և քարե տների համար",
      ],
      suitableFor: [
        "Մասնավոր պատվիրատուներին և ընկերություններին, որոնք կառուցում են երկաթբետոնե կառուցվածքներով շենք",
      ],
      customerTypes: [
        "Մասնավոր պատվիրատու, որը կառուցում է մոնոլիտ տուն",
        "Կառուցապատող կամ ընկերություն՝ առևտրային օբյեկտով",
        "Ճարտարապետական նախագիծը պատրաստ է, կոնստրուկտիվը՝ դեռ մշակման փուլում",
        "Անհրաժեշտ է աշխատանքների միայն մի մասը, օրինակ՝ հիմքը կամ սալերը",
      ],
      priceFactors: [
        "Բետոնի ծավալը և ամրանի քանակը՝ յուրաքանչյուր կառուցվածքի համար",
        "Կաղապարամածի մակերեսն ու բարդությունը՝ կորագիծ տարրեր, կոնսոլներ, աստիճաններ",
        "Կառուցվածքների տեսակները՝ սալեր, սյուներ, պատեր, աստիճաններ",
        "Հարկայնությունը և բետոնացման բարձրությունը",
        "Հիմնատակի պատրաստվածությունը",
        "Բետոնի մատակարարման եղանակը, բետոնատար մեքենայի և բետոնապոմպի մուտքը",
      ],
      estimateRequirements: [
        "Կոնստրուկտիվ գծագրեր՝ ամրանավորման սխեմաներով",
        "Սպեցիֆիկացիաներ կամ ծավալների ամփոփագիր, եթե կա",
        "Հողամասի հասցեն կամ շրջանը",
        "Հողամասի և աշխատանքների ընթացիկ փուլի լուսանկարներ",
      ],
      workflow: [
        {
          title: "Գծագրերի ուսումնասիրում",
          description:
            "Վերլուծում ենք կոնստրուկտիվ նախագիծը, որոշում ծավալները յուրաքանչյուր տարրի համար և ճշտում այն հանգույցները, որոնք գծագրերից պարզ չեն։ Անհրաժեշտության դեպքում այցելում ենք հողամաս՝ հիմնատակն ու մուտքը տեսնելու համար։",
        },
        {
          title: "Նախահաշիվ և պայմանագիր",
          description:
            "Կազմում ենք փուլային նախահաշիվ։ Աշխատանքների կազմը, գինը և ընդունման կարգը գրանցվում են պայմանագրում՝ նախքան օբյեկտում աշխատանքներն սկսելը։",
        },
        {
          title: "Աշխատանքներ ըստ փուլերի",
          description:
            "Փուլերն իրականացնում ենք նախագծով սահմանված հերթականությամբ՝ նախ հիմքը, ապա կարկասն ու սալերը՝ հարկ առ հարկ, հետո աստիճաններն ու մնացած տարրերը։",
        },
        {
          title: "Փուլի ընդունում",
          description:
            "Ցույց ենք տալիս ավարտված փուլը․ հաջորդին անցնում ենք ձեր ընդունումից հետո։",
        },
      ],
      guideSections: [
        {
          title: "Ի՞նչ է մոնոլիտ կարկասը և որտեղ է այն կիրառվում",
          paragraphs: [
            "Մոնոլիտ կարկասը շենքի կրող համակարգն է երկաթբետոնից, որը լցվում է անմիջապես օբյեկտում՝ ամրանով կաղապարամածի մեջ։ Սյուները, հեծանները, սալերն ու պատերն աշխատում են որպես մեկ ամբողջական կառուցվածք։",
            "Մասնավոր տներում և փոքր առևտրային շենքերում մոնոլիտը կիրառում են հիմքերի, միջհարկային սալերի, սյուների, պատերի, կոշտության դիաֆրագմաների և աստիճանների համար։ Բետոնի դասը, ամրանավորումը և հատույթները որոշում է կոնստրուկտիվ նախագիծը՝ հաշվի առնելով Հայաստանի սեյսմիկ նորմերը, իսկ օբյեկտում կատարվում է գծագրերում դրվածը։",
          ],
        },
        {
          title: "Մոնոլի՞տ, թե՞ բլոկներ․ ինչպես է ընտրվում կոնստրուկտիվ սխեման",
          paragraphs: [
            "Մոնոլիտ կարկասի և բլոկից կամ քարից կրող պատերի միջև ընտրությունը կախված է հարկայնությունից, հատակագծից, թռիչքներից և հողամասի գրունտներից։ Հայաստանը սեյսմիկ ակտիվ տարածաշրջան է, ուստի սխեման և հանգույցները հաշվարկում է նախագծողը, ոչ թե կապալառուն տեղում։",
            "Մոնոլիտ կարկասը սովորաբար դիտարկում են, երբ պետք են ազատ հատակագիծ, մեծ բացվածքներ, կոնսոլներ կամ մի քանի հարկ։ Բլոկից կրող պատերը հանդիպում են պարզ հատակագծով փոքր տներում։ Հաճախ սխեմաները համատեղում են՝ երկաթբետոնե կարկաս և պատերի լիցք տուֆից կամ բլոկներից։ Մենք կառուցում ենք նախագծում ընտրված սխեմայով և կբացատրենք, թե ինչպես է այն ազդում աշխատանքների ծավալի ու հերթականության վրա։",
          ],
        },
        {
          title: "Մոնոլիտ աշխատանքների տեխնոլոգիան՝ քայլ առ քայլ",
          paragraphs: [
            "Հերթականությունը նույնն է հիմքի, սյուների և սալերի համար․ փոխվում են կաղապարամածը, ծավալները և բետոնացման հատվածների բաժանումը։",
            "Մեկ հատվածի սահմաններում բետոնը լցնում են անընդհատ, որպեսզի պատահական սառը կարեր չառաջանան, իսկ աշխատանքային կարերը տեղադրում են միայն այնտեղ, որտեղ դրանք թույլատրում է նախագիծը։ Լցնելուց հետո բետոնը պաշտպանում են ամռանը՝ արագ չորանալուց, ձմռանը՝ սառչելուց։",
          ],
          items: [
            "Առանցքների և նիշերի նշում ըստ նախագծի",
            "Կաղապարամածի տեղադրում և երկրաչափության ստուգում",
            "Ամրանի կապում, ներդրվող տարրեր և պաշտպանիչ շերտ",
            "Ամրանավորման ընդունում մինչև բետոնացումը",
            "Բետոնի լցնում և խտացում վիբրատորով",
            "Բետոնի խնամք շոգին և ցրտին",
            "Կաղապարամածի հանում, երբ բետոնը հավաքում է նախագծով և տեխնոլոգիայով պահանջվող ամրությունը",
          ],
        },
        {
          title: "Որակի վերահսկում օբյեկտում",
          paragraphs: [
            "Մոնոլիտում ամենակարևորը հետո թաքնվում է բետոնի ներսում, ուստի հիմնական ստուգումներն անցկացվում են նախքան լցնելը՝ ամրանի տրամագիծն ու քայլը, վրադրումները, պաշտպանիչ շերտի հաստությունը, ներդրվող տարրերի և գիլզաների դիրքը, կաղապարամածի չափերն ու կայունությունը։ Բետոնացումը սկսում ենք միայն այն բանից հետո, երբ ամրանավորումը համեմատված է գծագրերի հետ։",
            "Կաղապարամածը հանելուց հետո ստուգում ենք սյուների և պատերի ուղղաձիգությունը, նիշերը և սալերի հարթությունը։ Ամեն շաբաթ ստանում եք լուսանկար- և տեսահաշվետվություն։",
          ],
        },
      ],
      faq: [
        {
          question: "Որքա՞ն արժե մոնոլիտ շինարարությունը։",
          answer:
            "Մոնոլիտի համար մեկ քառակուսի մետրի միասնական գին չկա․ արժեքը կախված է նախագծի կառուցվածքների ծավալից և բարդությունից։ Գինն անվանում ենք գծագրերն ուսումնասիրելուց հետո, ոչ թե հեռախոսով՝ աչքաչափով։",
        },
        {
          question: "Ինչի՞ց է կախված մոնոլիտ աշխատանքների ժամկետը։",
          answer:
            "Ծավալից և հարկերի քանակից, բետոնացման հատվածների թվից, բետոնի ամրության հավաքման ընդմիջումներից, որոնք սահմանում են նախագիծը և տեխնոլոգիան, եղանակից և բետոնի ժամանակին մատակարարումից։ Փուլերի մոտավոր ժամանակացույցը քննարկում ենք նախագիծը վերլուծելուց հետո։",
        },
        {
          question: "Ինչպե՞ս է կատարվում վճարումը և ի՞նչ երաշխիք է տրվում։",
          answer:
            "Կանխավճար չենք վերցնում․ վճարում եք յուրաքանչյուր ընդունված փուլի համար։ Մեր կատարած աշխատանքների համար գործում է 12 ամսվա երաշխիք։",
        },
        {
          question: "Ի՞նչ անել, եթե կոնստրուկտիվ նախագիծ դեռ չկա։",
          answer:
            "Ճարտարապետական նախագիծը ցույց է տալիս հատակագիծը, բայց ոչ ամրանավորումն ու հատույթները, ուստի մոնոլիտի համար այն բավարար չէ։ Կոնստրուկտիվ բաժինը պատրաստում է նախագծողը․ քանի դեռ այն մշակվում է, կարող եք ուղարկել ճարտարապետական հատակագծերը և նախապես քննարկել աշխատանքների կազմն ու հաջորդականությունը։",
        },
        {
          question: "Կարելի՞ է պատվիրել միայն հիմքը կամ միայն կարկասը։",
          answer:
            "Այո, կարող եք մեզ վստահել առանձին փուլ՝ հիմք, կարկաս, սալեր կամ աստիճաններ։ Եթե մինչ այդ աշխատել է այլ կապալառու, նախ զննում ենք կատարված կառուցվածքները և համեմատում նախագծի հետ։",
        },
        {
          question: "Տան համար ո՞րն ընտրել՝ մոնոլիտ կարկաս, թե՞ բլոկե պատեր։",
          answer:
            "Կոնստրուկտիվ սխեման ընտրում է նախագծողը՝ հողամասի և ապագա տան պարամետրերով։ Ցանկացած տարբերակում կա մոնոլիտ մաս՝ հիմք, հակասեյսմիկ գոտիներ, սալեր կամ ամբողջական կարկաս, և այդ աշխատանքները կարող ենք կատարել։",
        },
        {
          question: "Կարելի՞ է կառուցել, եթե ապրում եմ արտերկրում։",
          answer:
            "Այո։ Գծագրերն ու հարցերը քննարկում ենք WhatsApp-ով կամ էլ. փոստով, ամեն շաբաթ ուղարկում ենք լուսանկարներ և տեսանյութեր օբյեկտից, իսկ վճարումը կատարվում է ընդունված փուլերով․ աշխատանքների ընթացքը տեսանելի է առանց անձնական ներկայության։",
        },
      ],
    }),
  },
  facadeAndRoofing: {
    ru: serviceContent({
      faq: [
        {
          question: "Какие данные нужны для оценки кровли или фасада?",
          answer:
            "Фотографии, размеры, тип существующего покрытия, сведения об утеплении и замеченных протечках или повреждениях. Также важны высота здания и доступ к рабочей зоне.",
        },
        {
          question: "Почему одного выбора покрытия недостаточно?",
          answer:
            "На результат влияют состояние основания, примыкания, защитные слои и водоотведение. Их нужно проверить и учесть в составе работ вместе с покрытием.",
        },
      ],
      title: "Фасадные и кровельные работы",
      seoTitle: "Фасадные и кровельные работы в Армении | SHINEX",
      seoDescription:
        "Устройство и обновление фасадов и кровли в Армении. Оцениваем основание, защитные слои, водоотведение и примыкания, согласуем состав наружных работ.",
      shortDescription:
        "Устройство и обновление фасадов, кровли и защитных узлов здания.",
      fullDescription:
        "Организуем наружные работы с учётом проектных решений, водоотведения, защитных слоёв и целостности примыканий.",
      includedWorks: [
        "Фасадные системы",
        "Кровельные узлы",
        "Водоотведение и примыкания",
      ],
      suitableFor: [
        "Владельцам новых и существующих частных или коммерческих зданий",
      ],
      workflow: [
        "Обследование и проектные уточнения",
        "Подготовка основания",
        "Монтаж системы",
        "Финальная проверка",
      ],
    }),
    en: serviceContent({
      seoDescription:
        "Facade and roofing work in Armenia: new systems and renovation, protective layers, drainage and junctions. Request an assessment of your building from SHINEX.",
      seoTitle: "Facade and Roofing Work in Armenia | SHINEX",
      faq: [
        {
          question: "What is needed to assess roofing or facade work?",
          answer:
            "Photographs, dimensions, the existing finish, insulation details and any leaks or damage. Building height and access to the work area also matter.",
        },
        {
          question: "Why is choosing a finish not enough?",
          answer:
            "The base condition, junctions, protective layers and drainage also affect the result. They need to be assessed and included in the scope alongside the finish.",
        },
      ],
      title: "Facade and roofing work",
      shortDescription:
        "Construction and renewal of facades, roofs, and protective building details.",
      fullDescription:
        "We plan facade and roofing work around the design, drainage, protective layers and junctions, taking the condition of the existing structure into account.",
      includedWorks: [
        "Facade systems",
        "Roof assemblies",
        "Drainage and junctions",
      ],
      suitableFor: [
        "Owners of new or existing residential and commercial buildings",
      ],
      workflow: [
        "Survey and design clarification",
        "Substrate preparation",
        "System installation",
        "Final inspection",
      ],
    }),
    de: serviceContent({
      seoDescription:
        "Fassaden- und Dacharbeiten in Armenien: Neubau und Erneuerung, Schutzschichten, Entwässerung und Anschlüsse. Fragen Sie eine Einschätzung Ihres Gebäudes an.",
      seoTitle: "Fassaden- und Dacharbeiten in Armenien | SHINEX",
      faq: [
        {
          question:
            "Was wird zur Einschätzung von Dach- oder Fassadenarbeiten benötigt?",
          answer:
            "Fotos, Maße, vorhandene Oberflächen, Angaben zur Dämmung sowie zu Undichtigkeiten oder Schäden. Auch Gebäudehöhe und Zugang zum Arbeitsbereich sind wichtig.",
        },
        {
          question: "Warum reicht die Auswahl einer Oberfläche nicht aus?",
          answer:
            "Auch Untergrund, Anschlüsse, Schutzschichten und Entwässerung beeinflussen das Ergebnis. Sie müssen geprüft und neben der Oberfläche in den Umfang aufgenommen werden.",
        },
      ],
      title: "Fassaden- und Dacharbeiten",
      shortDescription:
        "Bau und Erneuerung von Fassaden, Dächern und schützenden Gebäudedetails.",
      fullDescription:
        "Wir planen Fassaden- und Dacharbeiten nach Entwurf, Entwässerung, Schutzschichten und Anschlüssen und berücksichtigen dabei den Zustand des Bestands.",
      includedWorks: [
        "Fassadensysteme",
        "Dachaufbauten",
        "Entwässerung und Anschlüsse",
      ],
      suitableFor: [
        "Eigentümer neuer oder bestehender Wohn- und Gewerbegebäude",
      ],
      workflow: [
        "Besichtigung und Planungsabstimmung",
        "Untergrundvorbereitung",
        "Systemmontage",
        "Abschlussprüfung",
      ],
    }),
    fr: serviceContent({
      seoDescription:
        "Façades et toitures en Arménie : construction, rénovation, couches de protection, évacuation des eaux et raccords. Demandez une évaluation de votre bâtiment.",
      seoTitle: "Travaux de façade et de toiture en Arménie | SHINEX",
      faq: [
        {
          question:
            "Que faut-il pour évaluer des travaux de toiture ou de façade ?",
          answer:
            "Des photos, les dimensions, les finitions existantes, les détails d’isolation et les éventuelles fuites ou dégradations. La hauteur du bâtiment et l’accès à la zone de travail comptent également.",
        },
        {
          question: "Pourquoi le choix d’une finition ne suffit-il pas ?",
          answer:
            "L’état du support, les raccords, les couches de protection et l’évacuation des eaux influencent aussi le résultat. Ils doivent être évalués et intégrés aux travaux avec la finition.",
        },
      ],
      title: "Travaux de façade et de toiture",
      shortDescription:
        "Construction et rénovation de façades, de toitures et d’éléments de protection du bâtiment.",
      fullDescription:
        "Nous planifions les travaux de façade et de toiture selon le projet, l’évacuation des eaux, les protections et les raccords, en tenant compte de l’état de la structure existante.",
      includedWorks: [
        "Systèmes de façade",
        "Complexes de toiture",
        "Évacuation des eaux et raccords",
      ],
      suitableFor: [
        "Propriétaires de bâtiments résidentiels et commerciaux neufs ou existants",
      ],
      workflow: [
        "Visite et clarification du projet",
        "Préparation du support",
        "Installation du système",
        "Contrôle final",
      ],
    }),
    hy: serviceContent({
      faq: [
        {
          question: "Ի՞նչ տվյալներ են պետք տանիքի կամ ճակատի գնահատման համար։",
          answer:
            "Լուսանկարները, չափերը, առկա ծածկույթի տեսակը, ջերմամեկուսացման և նկատված արտահոսքերի կամ վնասվածքների մասին տեղեկությունը։ Կարևոր են նաև շենքի բարձրությունն ու աշխատանքային գոտու հասանելիությունը։",
        },
        {
          question: "Ինչո՞ւ բավարար չէ միայն ծածկույթ ընտրելը։",
          answer:
            "Արդյունքի վրա ազդում են հիմքի վիճակը, միացումները, պաշտպանական շերտերն ու ջրահեռացումը։ Դրանք պետք է ստուգել և ներառել աշխատանքների կազմում՝ ծածկույթի հետ միասին։",
        },
      ],
      title: "Ճակատային և տանիքային աշխատանքներ",
      seoTitle: "Ճակատային և տանիքային աշխատանքներ Հայաստանում | SHINEX",
      seoDescription:
        "Ճակատի և տանիքի կառուցում ու նորոգում Հայաստանում։ Զննում ենք հիմքը, պաշտպանական շերտերն ու ջրահեռացումը և համաձայնեցնում արտաքին աշխատանքների կազմը։",
      shortDescription:
        "Շենքի ճակատի, տանիքի և պաշտպանական հանգույցների կառուցում ու նորոգում։",
      fullDescription:
        "Կազմակերպում ենք արտաքին աշխատանքները՝ հաշվի առնելով նախագիծը, ջրահեռացումը, պաշտպանական շերտերն ու միացումները։",
      includedWorks: [
        "Ճակատային համակարգեր",
        "Տանիքային հանգույցներ",
        "Ջրահեռացում և միացումներ",
      ],
      suitableFor: [
        "Նոր կամ գործող մասնավոր և առևտրային շենքերի սեփականատերերին",
      ],
      workflow: [
        "Զննում և նախագծային ճշտումներ",
        "Հիմքի նախապատրաստում",
        "Համակարգի տեղադրում",
        "Վերջնական ստուգում",
      ],
    }),
  },
  landscapingAndPaving: {
    ru: serviceContent({
      seoTitle:
        "Благоустройство территории в Армении: брусчатка, асфальт | SHINEX",
      seoDescription:
        "Благоустройство территории в Ереване и Армении: укладка брусчатки, асфальтирование дворов, парковок и дорог, бордюры, водоотвод. Выезд на объект бесплатный.",
      faq: [
        {
          question: "Можно ли оценить работы только по площади двора?",
          answer:
            "Площадь нужна, но её недостаточно. На стоимость влияют тип покрытия, объём подготовки основания, протяжённость бордюров, водоотвод и доступ для техники. Эти данные уточняем по плану участка или на выезде.",
        },
        {
          question: "Что выбрать: брусчатку или асфальт?",
          answer:
            "Выбор зависит от назначения территории, нагрузки от транспорта и ваших пожеланий. Тип покрытия согласуем до расчёта, потому что от него зависят состав основания и порядок работ.",
        },
        {
          question: "Зачем нужна подготовка основания?",
          answer:
            "От основания зависит, как покрытие держит нагрузку и отводит воду. Выемка грунта, щебёночный слой и уплотнение входят в состав работ и учитываются в расчёте.",
        },
        {
          question: "Что прислать для оценки?",
          answer:
            "План участка или генплан, площади покрытий в м², желаемый тип покрытия и сведения о доступе для техники. Их можно прислать в WhatsApp или на info@shinex.am. Выезд на объект бесплатный.",
        },
        {
          question: "Как проходит оплата и какая даётся гарантия?",
          answer:
            "Цена фиксируется в договоре и меняется только при изменении объёма работ, письменно. Оплата по этапам, без аванса. На выполненные нами работы действует гарантия 12 месяцев.",
        },
      ],
      title: "Благоустройство территории",
      shortDescription:
        "Укладка брусчатки, асфальтирование, бордюры и водоотвод для дворов, площадок и дорог.",
      fullDescription:
        "Выполняем благоустройство территории частных домов, жилых комплексов и коммерческих объектов: укладку брусчатки и тротуарной плитки, асфальтирование дворов, площадок, парковок и дорог, устройство тротуаров, бордюров и водоотвода. Каждое покрытие начинаем с подготовки основания: выемки грунта, щебёночного слоя и уплотнения.",
      includedWorks: [
        "Укладка брусчатки и тротуарной плитки",
        "Асфальтирование дворов, площадок и парковок",
        "Асфальтирование подъездных и внутренних дорог",
        "Тротуары и дорожки",
        "Установка бордюров",
        "Подготовка основания: выемка грунта, щебень, уплотнение",
        "Водоотвод с покрытий",
      ],
      suitableFor: [
        "Владельцам частных домов, застройщикам и жилым комплексам, владельцам коммерческих объектов",
      ],
      customerTypes: [
        "Частный дом: двор, дорожки, подъезд к дому",
        "Застройщик или ЖК: внутренние дороги, тротуары, парковки",
        "Коммерческий объект: площадки, парковки, подъездные пути",
      ],
      priceFactors: [
        "Площади покрытий в м²",
        "Тип покрытия: брусчатка, тротуарная плитка или асфальт",
        "Объём подготовки основания: выемка грунта, щебень, уплотнение",
        "Протяжённость бордюров и водоотвода",
        "Рельеф и уклоны участка",
        "Доступ для техники",
      ],
      estimateRequirements: [
        "План участка или генплан",
        "Площади покрытий в м²",
        "Выбранный тип покрытия",
        "Сведения о доступе для техники",
        "Расположение объекта",
      ],
      workflow: [
        {
          title: "Выезд и замеры",
          description:
            "Бесплатно выезжаем на объект и по плану участка или генплану уточняем площади покрытий, уклоны и доступ для техники.",
        },
        {
          title: "Подготовка основания и водоотвод",
          description:
            "Выполняем выемку грунта, отсыпаем и уплотняем щебёночное основание, устанавливаем бордюры и элементы водоотвода.",
        },
        {
          title: "Устройство покрытия",
          description:
            "Укладываем брусчатку или тротуарную плитку либо асфальтируем согласованные площади с учётом предусмотренных уклонов.",
        },
        {
          title: "Контроль и сдача",
          description:
            "Проверяем ровность покрытия и уклоны для отвода воды, затем сдаём выполненные работы.",
        },
      ],
    }),
    en: serviceContent({
      seoTitle: "Landscaping and Paving in Armenia | SHINEX",
      seoDescription:
        "Landscaping and paving in Yerevan and Armenia: paving stones and slabs, asphalt for yards, car parks and roads, kerbs and drainage. Free site visit.",
      faq: [
        {
          question: "Can the work be estimated from the yard area alone?",
          answer:
            "The area is needed, but it is not enough. The cost also depends on the surface type, the scope of base preparation, the length of kerbs, drainage and equipment access. We confirm these details from the site plan or during the site visit.",
        },
        {
          question: "Should I choose paving stones or asphalt?",
          answer:
            "The choice depends on how the area will be used, the traffic load and your preferences. We agree the surface type before the estimate, because it determines the base build-up and the order of work.",
        },
        {
          question: "Why does base preparation matter?",
          answer:
            "The base determines how the surface carries loads and sheds water. Excavation, a crushed-stone layer and compaction are part of the scope and are included in the estimate.",
        },
        {
          question: "What should I send for an estimate?",
          answer:
            "A site plan or master plan, surface areas in m², the preferred surface type and details of equipment access. You can send them via WhatsApp or to info@shinex.am. The site visit is free of charge.",
        },
        {
          question: "How do payment and the warranty work?",
          answer:
            "The price is fixed in the contract and changes only if the scope of work changes, in writing. Payment is made in stages, with no advance payment. The work we carry out has a 12-month warranty.",
        },
      ],
      title: "Landscaping and paving",
      shortDescription:
        "Paving stones, asphalt, kerbs and drainage for yards, hardstandings and roads.",
      fullDescription:
        "We carry out external works for private houses, residential developments and commercial properties: laying paving stones and slabs, asphalting yards, hardstandings, car parks and roads, and building pavements, kerbs and drainage. Every surface starts with base preparation: excavation, a crushed-stone layer and compaction.",
      includedWorks: [
        "Laying paving stones and paving slabs",
        "Asphalting yards, hardstandings and car parks",
        "Asphalting access and internal roads",
        "Pavements and paths",
        "Kerb installation",
        "Base preparation: excavation, crushed stone, compaction",
        "Surface water drainage",
      ],
      suitableFor: [
        "Private homeowners, developers and residential complexes, and owners of commercial properties",
      ],
      customerTypes: [
        "Private house: yard, paths and driveway",
        "Developer or residential complex: internal roads, pavements and car parks",
        "Commercial property: hardstandings, car parks and access roads",
      ],
      priceFactors: [
        "Surface areas in m²",
        "Surface type: paving stones, paving slabs or asphalt",
        "Scope of base preparation: excavation, crushed stone, compaction",
        "Length of kerbs and drainage",
        "Site levels and slopes",
        "Equipment access",
      ],
      estimateRequirements: [
        "Site plan or master plan",
        "Surface areas in m²",
        "Chosen surface type",
        "Equipment access details",
        "Property location",
      ],
      workflow: [
        {
          title: "Site visit and measurements",
          description:
            "We visit the site free of charge and use the site plan or master plan to confirm surface areas, slopes and equipment access.",
        },
        {
          title: "Base preparation and drainage",
          description:
            "We excavate, lay and compact the crushed-stone base, and install kerbs and drainage elements.",
        },
        {
          title: "Surface installation",
          description:
            "We lay paving stones or slabs, or asphalt the agreed areas, following the planned falls.",
        },
        {
          title: "Inspection and handover",
          description:
            "We check the surface evenness and the falls for water run-off, then hand over the completed work.",
        },
      ],
    }),
    de: serviceContent({
      seoTitle: "Außenanlagen und Pflasterarbeiten in Armenien | SHINEX",
      seoDescription:
        "Außenanlagen in Eriwan und Armenien: Pflaster und Gehwegplatten, Asphalt für Höfe, Parkplätze und Straßen, Bordsteine und Entwässerung. Kostenloser Vor-Ort-Termin.",
      faq: [
        {
          question:
            "Lassen sich die Arbeiten allein anhand der Hoffläche schätzen?",
          answer:
            "Die Fläche wird benötigt, reicht aber nicht aus. Die Kosten hängen auch von der Belagsart, dem Umfang des Unterbaus, der Länge der Bordsteine, der Entwässerung und der Zufahrt für Geräte ab. Diese Angaben klären wir anhand des Lageplans oder beim Termin vor Ort.",
        },
        {
          question: "Pflaster oder Asphalt – was ist die richtige Wahl?",
          answer:
            "Das hängt von der Nutzung der Fläche, der Verkehrsbelastung und Ihren Wünschen ab. Die Belagsart legen wir vor der Kostenschätzung fest, weil sie den Aufbau des Unterbaus und die Arbeitsfolge bestimmt.",
        },
        {
          question: "Warum ist der Unterbau so wichtig?",
          answer:
            "Vom Unterbau hängt ab, wie der Belag Lasten aufnimmt und Wasser ableitet. Aushub, Schottertragschicht und Verdichtung gehören zum Leistungsumfang und sind in der Kostenschätzung enthalten.",
        },
        {
          question: "Was sollte ich für eine Kostenschätzung senden?",
          answer:
            "Einen Lageplan oder Gesamtplan, die Belagsflächen in m², die gewünschte Belagsart und Angaben zur Zufahrt für Geräte. Sie können alles per WhatsApp oder an info@shinex.am senden. Der Termin vor Ort ist kostenlos.",
        },
        {
          question: "Wie sind Zahlung und Garantie geregelt?",
          answer:
            "Der Preis wird im Vertrag festgeschrieben und ändert sich nur, wenn sich der Leistungsumfang ändert, und dies schriftlich. Die Zahlung erfolgt in Etappen, ohne Vorauszahlung. Auf die von uns ausgeführten Arbeiten gilt eine Garantie von 12 Monaten.",
        },
      ],
      title: "Außenanlagen und Pflasterarbeiten",
      shortDescription:
        "Pflaster, Asphalt, Bordsteine und Entwässerung für Höfe, Plätze und Straßen.",
      fullDescription:
        "Wir gestalten Außenflächen für Privathäuser, Wohnanlagen und Gewerbeobjekte: Verlegung von Pflastersteinen und Gehwegplatten, Asphaltierung von Höfen, Plätzen, Parkplätzen und Straßen sowie Gehwege, Bordsteine und Entwässerung. Jede Fläche beginnt mit dem Unterbau: Aushub, Schottertragschicht und Verdichtung.",
      includedWorks: [
        "Verlegung von Pflastersteinen und Gehwegplatten",
        "Asphaltierung von Höfen, Plätzen und Parkplätzen",
        "Asphaltierung von Zufahrten und internen Straßen",
        "Gehwege und Wege",
        "Setzen von Bordsteinen",
        "Unterbau: Aushub, Schotter, Verdichtung",
        "Oberflächenentwässerung",
      ],
      suitableFor: [
        "Eigentümer von Privathäusern, Bauträger und Wohnanlagen sowie Eigentümer von Gewerbeobjekten",
      ],
      customerTypes: [
        "Privathaus: Hof, Wege und Zufahrt",
        "Bauträger oder Wohnanlage: interne Straßen, Gehwege und Parkplätze",
        "Gewerbeobjekt: Plätze, Parkplätze und Zufahrtswege",
      ],
      priceFactors: [
        "Belagsflächen in m²",
        "Belagsart: Pflaster, Gehwegplatten oder Asphalt",
        "Umfang des Unterbaus: Aushub, Schotter, Verdichtung",
        "Länge von Bordsteinen und Entwässerung",
        "Geländeform und Gefälle",
        "Zufahrt für Geräte",
      ],
      estimateRequirements: [
        "Lageplan oder Gesamtplan",
        "Belagsflächen in m²",
        "Gewählte Belagsart",
        "Angaben zur Zufahrt für Geräte",
        "Standort des Objekts",
      ],
      workflow: [
        {
          title: "Termin vor Ort und Aufmaß",
          description:
            "Wir kommen kostenlos vor Ort und klären anhand des Lageplans oder Gesamtplans Belagsflächen, Gefälle und die Zufahrt für Geräte.",
        },
        {
          title: "Unterbau und Entwässerung",
          description:
            "Wir heben den Boden aus, bauen die Schottertragschicht ein, verdichten sie und setzen Bordsteine und Entwässerungselemente.",
        },
        {
          title: "Herstellung des Belags",
          description:
            "Wir verlegen Pflaster oder Gehwegplatten oder asphaltieren die vereinbarten Flächen unter Einhaltung des geplanten Gefälles.",
        },
        {
          title: "Prüfung und Übergabe",
          description:
            "Wir prüfen die Ebenheit des Belags und das Gefälle für den Wasserabfluss und übergeben anschließend die ausgeführten Arbeiten.",
        },
      ],
    }),
    fr: serviceContent({
      seoTitle: "Aménagement extérieur et pavage en Arménie | SHINEX",
      seoDescription:
        "Aménagement extérieur à Erevan et en Arménie : pavés et dalles, enrobé pour cours, parkings et voiries, bordures et évacuation des eaux. Visite gratuite.",
      faq: [
        {
          question:
            "Peut-on estimer les travaux à partir de la seule surface de la cour ?",
          answer:
            "La surface est nécessaire, mais elle ne suffit pas. Le coût dépend aussi du type de revêtement, de la préparation du support, de la longueur des bordures, de l’évacuation des eaux et de l’accès des engins. Nous précisons ces données à partir du plan du terrain ou lors de la visite.",
        },
        {
          question: "Faut-il choisir des pavés ou de l’enrobé ?",
          answer:
            "Le choix dépend de l’usage de la zone, de la circulation prévue et de vos souhaits. Nous fixons le type de revêtement avant le devis, car il détermine la structure du support et l’ordre des travaux.",
        },
        {
          question: "Pourquoi la préparation du support est-elle importante ?",
          answer:
            "Le support détermine la manière dont le revêtement supporte les charges et évacue l’eau. Le décaissement, la couche de grave et le compactage font partie des travaux et sont inclus dans le devis.",
        },
        {
          question: "Que faut-il envoyer pour un devis ?",
          answer:
            "Un plan du terrain ou un plan de masse, les surfaces de revêtement en m², le type de revêtement souhaité et les informations sur l’accès des engins. Vous pouvez les envoyer par WhatsApp ou à info@shinex.am. La visite sur place est gratuite.",
        },
        {
          question: "Comment se déroulent le paiement et la garantie ?",
          answer:
            "Le prix est fixé dans le contrat et ne change que si le volume des travaux change, par écrit. Le paiement se fait par étapes, sans acompte. Les travaux que nous réalisons sont garantis 12 mois.",
        },
      ],
      title: "Aménagement extérieur et pavage",
      shortDescription:
        "Pavés, enrobé, bordures et évacuation des eaux pour cours, plateformes et voiries.",
      fullDescription:
        "Nous réalisons l’aménagement extérieur de maisons individuelles, de résidences et de bâtiments commerciaux : pose de pavés et de dalles, enrobé pour cours, plateformes, parkings et voiries, trottoirs, bordures et évacuation des eaux. Chaque revêtement commence par la préparation du support : décaissement, couche de grave et compactage.",
      includedWorks: [
        "Pose de pavés et de dalles",
        "Enrobé pour cours, plateformes et parkings",
        "Enrobé pour voies d’accès et voiries internes",
        "Trottoirs et allées",
        "Pose de bordures",
        "Préparation du support : décaissement, grave, compactage",
        "Évacuation des eaux de surface",
      ],
      suitableFor: [
        "Propriétaires de maisons individuelles, promoteurs et résidences, propriétaires de bâtiments commerciaux",
      ],
      customerTypes: [
        "Maison individuelle : cour, allées et accès",
        "Promoteur ou résidence : voiries internes, trottoirs et parkings",
        "Bâtiment commercial : plateformes, parkings et voies d’accès",
      ],
      priceFactors: [
        "Surfaces de revêtement en m²",
        "Type de revêtement : pavés, dalles ou enrobé",
        "Volume de préparation du support : décaissement, grave, compactage",
        "Longueur des bordures et de l’évacuation des eaux",
        "Relief et pentes du terrain",
        "Accès des engins",
      ],
      estimateRequirements: [
        "Plan du terrain ou plan de masse",
        "Surfaces de revêtement en m²",
        "Type de revêtement choisi",
        "Informations sur l’accès des engins",
        "Emplacement du terrain",
      ],
      workflow: [
        {
          title: "Visite et métré",
          description:
            "Nous nous rendons gratuitement sur place et, à partir du plan du terrain ou du plan de masse, précisons les surfaces, les pentes et l’accès des engins.",
        },
        {
          title: "Support et évacuation des eaux",
          description:
            "Nous réalisons le décaissement, mettons en place et compactons la couche de grave, puis posons les bordures et les éléments d’évacuation des eaux.",
        },
        {
          title: "Mise en œuvre du revêtement",
          description:
            "Nous posons les pavés ou les dalles, ou appliquons l’enrobé sur les surfaces convenues en respectant les pentes prévues.",
        },
        {
          title: "Contrôle et réception",
          description:
            "Nous vérifions la planéité du revêtement et les pentes d’écoulement de l’eau, puis remettons les travaux réalisés.",
        },
      ],
    }),
    hy: serviceContent({
      seoTitle: "Տարածքի բարեկարգում՝ սալիկապատում, ասֆալտապատում | SHINEX",
      seoDescription:
        "Տարածքի բարեկարգում Երևանում և Հայաստանում՝ սալիկապատում, բակերի, ավտոկայանատեղիների և ճանապարհների ասֆալտապատում, եզրաքարեր, ջրահեռացում։ Օբյեկտ այցելությունն անվճար է։",
      faq: [
        {
          question: "Կարելի՞ է բակի բարեկարգումը գնահատել միայն մակերեսով։",
          answer:
            "Մակերեսն անհրաժեշտ է, բայց բավարար չէ։ Արժեքի վրա ազդում են ծածկույթի տեսակը, հիմքի նախապատրաստման ծավալը, եզրաքարերի երկարությունը, ջրահեռացումը և տեխնիկայի մուտքը։ Այս տվյալները ճշտում ենք հողամասի հատակագծով կամ տեղում այցի ժամանակ։",
        },
        {
          question: "Ի՞նչ ընտրել՝ սալահատակ, թե ասֆալտ։",
          answer:
            "Ընտրությունը կախված է տարածքի նշանակությունից, տրանսպորտի բեռնվածությունից և ձեր ցանկություններից։ Ծածկույթի տեսակը համաձայնեցնում ենք մինչև հաշվարկը, քանի որ դրանից են կախված հիմքի կազմն ու աշխատանքների հերթականությունը։",
        },
        {
          question: "Ինչու՞ է կարևոր հիմքի նախապատրաստումը։",
          answer:
            "Հիմքից է կախված, թե ինչպես է ծածկույթը կրում բեռնվածությունը և հեռացնում ջուրը։ Հողահանումը, խճի շերտը և խտացումը մտնում են աշխատանքների կազմի մեջ և հաշվի են առնվում հաշվարկում։",
        },
        {
          question: "Ի՞նչ ուղարկել գնահատման համար։",
          answer:
            "Հողամասի հատակագիծը կամ գլխավոր հատակագիծը, ծածկույթների մակերեսները՝ մ²-ով, ցանկալի ծածկույթի տեսակը և տեխնիկայի մուտքի մասին տեղեկությունը։ Դրանք կարող եք ուղարկել WhatsApp-ով կամ info@shinex.am հասցեին։ Օբյեկտ այցելությունն անվճար է։",
        },
        {
          question: "Ինչպիսի՞ն են վճարման և երաշխիքի պայմանները։",
          answer:
            "Գինն ամրագրվում է պայմանագրում և փոխվում է միայն աշխատանքների ծավալի փոփոխության դեպքում՝ գրավոր։ Վճարումը կատարվում է ըստ փուլերի՝ առանց կանխավճարի։ Մեր կատարած աշխատանքների համար գործում է 12 ամսվա երաշխիք։",
        },
      ],
      title: "Տարածքի բարեկարգում",
      shortDescription:
        "Սալիկապատում, ասֆալտապատում, եզրաքարեր և ջրահեռացում՝ բակերի, հրապարակների և ճանապարհների համար։",
      fullDescription:
        "Իրականացնում ենք առանձնատների, բնակելի համալիրների և առևտրային օբյեկտների տարածքի և բակի բարեկարգում՝ սալահատակի տեղադրում սալաքարով և մայթի սալիկներով, բակերի, հրապարակների, ավտոկայանատեղիների և ճանապարհների ասֆալտապատում, մայթերի, եզրաքարերի և ջրահեռացման կառուցում։ Յուրաքանչյուր ծածկույթ սկսում ենք հիմքի նախապատրաստումից՝ հողահանում, խճի շերտ և խտացում։",
      includedWorks: [
        "Սալիկապատում սալաքարով և մայթի սալիկներով",
        "Բակերի, հրապարակների և ավտոկայանատեղիների ասֆալտապատում",
        "Մուտքի և ներքին ճանապարհների ասֆալտապատում",
        "Մայթեր և արահետներ",
        "Եզրաքարերի տեղադրում",
        "Հիմքի նախապատրաստում՝ հողահանում, խիճ, խտացում",
        "Ջրահեռացում ծածկույթներից",
      ],
      suitableFor: [
        "Առանձնատների սեփականատերերին, կառուցապատողներին և բնակելի համալիրներին, առևտրային օբյեկտների սեփականատերերին",
      ],
      customerTypes: [
        "Առանձնատուն՝ բակ, արահետներ, մուտք դեպի տուն",
        "Կառուցապատող կամ բնակելի համալիր՝ ներքին ճանապարհներ, մայթեր, ավտոկայանատեղիներ",
        "Առևտրային օբյեկտ՝ հրապարակներ, ավտոկայանատեղիներ, մուտքի ճանապարհներ",
      ],
      priceFactors: [
        "Ծածկույթների մակերեսները՝ մ²-ով",
        "Ծածկույթի տեսակը՝ սալաքար, մայթի սալիկ կամ ասֆալտ",
        "Հիմքի նախապատրաստման ծավալը՝ հողահանում, խիճ, խտացում",
        "Եզրաքարերի և ջրահեռացման երկարությունը",
        "Տարածքի ռելիեֆն ու թեքությունները",
        "Տեխնիկայի մուտքը",
      ],
      estimateRequirements: [
        "Հողամասի հատակագիծ կամ գլխավոր հատակագիծ",
        "Ծածկույթների մակերեսները՝ մ²-ով",
        "Ընտրված ծածկույթի տեսակը",
        "Տեղեկություններ տեխնիկայի մուտքի մասին",
        "Օբյեկտի գտնվելու վայրը",
      ],
      workflow: [
        {
          title: "Այց և չափագրում",
          description:
            "Անվճար այցելում ենք օբյեկտ և հողամասի հատակագծով կամ գլխավոր հատակագծով ճշտում ծածկույթների մակերեսները, թեքություններն ու տեխնիկայի մուտքը։",
        },
        {
          title: "Հիմքի նախապատրաստում և ջրահեռացում",
          description:
            "Կատարում ենք հողահանում, լցնում և խտացնում խճի հիմքը, տեղադրում եզրաքարերն ու ջրահեռացման տարրերը։",
        },
        {
          title: "Ծածկույթի տեղադրում",
          description:
            "Սալիկապատում ենք սալաքարով կամ մայթի սալիկներով կամ ասֆալտապատում համաձայնեցված մակերեսները՝ պահպանելով նախատեսված թեքությունները։",
        },
        {
          title: "Վերահսկում և հանձնում",
          description:
            "Ստուգում ենք ծածկույթի հարթությունն ու ջրի հոսքի թեքությունները, ապա հանձնում կատարված աշխատանքները։",
        },
      ],
    }),
  },
} satisfies Record<string, Record<Locale, ServiceContent>>;
