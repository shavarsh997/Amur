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
        "Строим частные дома: от изучения участка и проекта до фундамента, основных конструкций, кровли, инженерных систем и отделки.",
      fullDescription:
        "Организуем и контролируем этапы строительства дома в Ереване и по всей Армении — от согласованного проекта до проверки и сдачи. Состав работ и стоимость зависят от участка, проекта и предусмотренного уровня работ и отделки.",
      includedWorks: [
        "Изучение участка и проекта",
        "Подготовительные и конструктивные работы",
        "Инженерные решения и отделка",
      ],
      suitableFor: [
        "Владельцам участка, которые планируют строительство частного дома",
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
        "Площадь и этажность",
        "Условия участка",
        "Конструктивные и инженерные решения",
        "Уровень работ и отделки",
        "Расположение объекта и условия выезда",
      ],
      faq: [
        {
          question: "С чего начать, если есть участок, но нет проекта?",
          answer:
            "Подготовьте данные об участке и желаемой площади дома. Сначала нужно определить требования к дому и состав проектных работ, затем оценивать строительные этапы.",
        },
        {
          question: "Можно ли разделить строительство на этапы?",
          answer:
            "Этапы определяются проектом и технологической последовательностью. Заранее обсуждаем, в каком состоянии завершить очередной этап и что потребуется для продолжения.",
        },
        {
          question: "Что входит в полный цикл строительства?",
          answer:
            "Перечень может включать подготовку участка, фундамент, несущие конструкции, стены, кровлю, инженерные системы и отделку. Проектирование, материалы и уровень готовности фиксируются отдельно в составе проекта.",
        },
      ],
      primaryCta: "Посмотреть этапы строительства",
      secondaryCta: "Обсудить строительство дома",
      seoTitle: "Строительство домов в Ереване и по всей Армении | SHINEX",
      seoDescription:
        "Строительство частных домов в Ереване и по всей Армении: участок, проект, фундамент, конструкции, инженерные системы и согласованные этапы работ.",
      workflow: [
        "Изучение участка и проекта",
        "Подготовка",
        "Фундамент и конструктив",
        "Стены и кровля",
        "Инженерные системы",
        "Отделка",
        "Проверка и сдача",
      ],
    }),
    en: serviceContent({
      title: "House construction in Yerevan and across Armenia",
      shortDescription:
        "We build private homes from site and design review through foundations, main structure, roofing, building services, and finishes.",
      fullDescription:
        "We organise and control each stage of a home build in Yerevan and across Armenia, from the agreed design to inspection and handover. The scope and cost depend on the site, design, and intended level of work and finishes.",
      includedWorks: [
        "Site and design review",
        "Preparation and structural work",
        "Building-services solutions and finishes",
      ],
      suitableFor: ["Landowners planning a private home"],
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
        "Area and number of floors",
        "Site conditions",
        "Structural and building-services solutions",
        "Level of work and finishes",
        "Property location and travel arrangements",
      ],
      faq: [
        {
          question: "Where do I start if I have land but no design?",
          answer:
            "Gather the site information and the approximate size of the home you want. First establish the design requirements and required drawings, then assess the construction stages.",
        },
        {
          question: "Can construction be split into stages?",
          answer:
            "The design and construction sequence determine the stages. We discuss where each stage should end and what will be required before work can continue.",
        },
        {
          question: "What does a complete home build include?",
          answer:
            "The scope may cover site preparation, foundations, structure, walls, roofing, building services and finishes. Design work, materials and the intended level of completion must be specified in the project scope.",
        },
      ],
      primaryCta: "View construction stages",
      secondaryCta: "Discuss a home build",
      seoTitle:
        "Private House Construction in Yerevan and across Armenia | SHINEX",
      seoDescription:
        "Private house construction in Yerevan and across Armenia: site and design review, foundations, structure, building services, and agreed work stages.",
      workflow: [
        "Site and design review",
        "Preparation",
        "Foundation and structure",
        "Walls and roof",
        "Building services",
        "Finishes",
        "Inspection and handover",
      ],
    }),
    de: serviceContent({
      title: "Hausbau in Eriwan und ganz Armenien",
      shortDescription:
        "Wir bauen Privathäuser: von der Grundstücks- und Planungsprüfung über Fundamente, Tragwerk und Dach bis zur Gebäudetechnik und zum Ausbau.",
      fullDescription:
        "Wir organisieren und kontrollieren jede Bauphase eines Hauses in Eriwan und ganz Armenien, von der abgestimmten Planung bis zur Prüfung und Übergabe. Umfang und Kosten hängen vom Grundstück, der Planung und dem vorgesehenen Bau- und Ausbaustandard ab.",
      includedWorks: [
        "Grundstücks- und Planungsprüfung",
        "Vorbereitung und Rohbauarbeiten",
        "Gebäudetechnische Lösungen und Ausbau",
      ],
      suitableFor: ["Grundstückseigentümer, die ein Privathaus planen"],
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
        "Fläche und Geschosszahl",
        "Grundstücksbedingungen",
        "Konstruktive und gebäudetechnische Lösungen",
        "Bau- und Ausbaustandard",
        "Standort und Anfahrt",
      ],
      faq: [
        {
          question:
            "Wo beginne ich, wenn ich ein Grundstück, aber noch keine Planung habe?",
          answer:
            "Sammeln Sie die Grundstücksdaten und die ungefähre gewünschte Hausgröße. Klären Sie zunächst die Planungsanforderungen und nötigen Zeichnungen, anschließend die Bauphasen.",
        },
        {
          question: "Kann der Bau in Phasen aufgeteilt werden?",
          answer:
            "Planung und Bauablauf bestimmen die Phasen. Wir besprechen, wo jede Phase endet und welche Voraussetzungen für die Fortsetzung nötig sind.",
        },
        {
          question: "Was umfasst ein vollständiger Hausbau?",
          answer:
            "Der Umfang kann Grundstücksvorbereitung, Fundamente, Tragwerk, Wände, Dach, Gebäudetechnik und Ausbau abdecken. Planung, Materialien und Fertigstellungsgrad müssen im Leistungsumfang festgelegt werden.",
        },
      ],
      primaryCta: "Bauphasen ansehen",
      secondaryCta: "Hausbau besprechen",
      seoTitle: "Bau von Privathäusern in Eriwan und ganz Armenien | SHINEX",
      seoDescription:
        "Bau von Privathäusern in Eriwan und ganz Armenien: Grundstücks- und Planungsprüfung, Fundamente, Tragwerk, Gebäudetechnik und abgestimmte Bauphasen.",
      workflow: [
        "Grundstücks- und Planungsprüfung",
        "Vorbereitung",
        "Fundament und Tragwerk",
        "Wände und Dach",
        "Gebäudetechnik",
        "Ausbau",
        "Prüfung und Übergabe",
      ],
    }),
    fr: serviceContent({
      title: "Construction de maisons à Erevan et dans toute l’Arménie",
      shortDescription:
        "Nous construisons des maisons individuelles, de l’étude du terrain et du projet aux fondations, à la structure, à la toiture, aux réseaux techniques et aux finitions.",
      fullDescription:
        "Nous organisons et contrôlons chaque étape de construction d’une maison à Erevan et dans toute l’Arménie, du projet convenu au contrôle et à la livraison. Le périmètre et le coût dépendent du terrain, du projet et du niveau de travaux et de finitions prévu.",
      includedWorks: [
        "Étude du terrain et du projet",
        "Préparation et gros œuvre",
        "Solutions techniques et finitions",
      ],
      suitableFor: [
        "Propriétaires d’un terrain qui prévoient une maison individuelle",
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
        "Surface et nombre d’étages",
        "Conditions du terrain",
        "Solutions structurelles et techniques",
        "Niveau de travaux et de finitions",
        "Localisation du bien et déplacements",
      ],
      faq: [
        {
          question: "Par où commencer si j’ai un terrain, mais pas de projet ?",
          answer:
            "Réunissez les informations sur le terrain et la surface approximative de la maison souhaitée. Définissez d’abord les besoins de conception et les plans nécessaires, puis évaluez les étapes de construction.",
        },
        {
          question: "Peut-on construire par étapes ?",
          answer:
            "Le projet et l’ordre de construction déterminent les étapes. Nous discutons du point d’arrêt de chacune et des conditions à réunir pour poursuivre.",
        },
        {
          question: "Que comprend la construction complète d’une maison ?",
          answer:
            "Le périmètre peut couvrir la préparation du terrain, les fondations, la structure, les murs, la toiture, les réseaux techniques et les finitions. La conception, les matériaux et le niveau d’achèvement doivent être précisés dans le périmètre du projet.",
        },
      ],
      primaryCta: "Voir les étapes de construction",
      secondaryCta: "Discuter d’une construction de maison",
      seoTitle:
        "Construction de maisons individuelles à Erevan et en Arménie | SHINEX",
      seoDescription:
        "Construction de maisons à Erevan et dans toute l’Arménie : étude du terrain et du projet, fondations, structure, réseaux techniques et étapes convenues.",
      workflow: [
        "Étude du terrain et du projet",
        "Préparation",
        "Fondations et structure",
        "Murs et toiture",
        "Réseaux techniques",
        "Finitions",
        "Contrôle et livraison",
      ],
    }),
    hy: serviceContent({
      title: "Առանձնատների կառուցում Երևանում և ամբողջ Հայաստանում",
      shortDescription:
        "Կառուցում ենք առանձնատներ՝ հողամասի և նախագծի ուսումնասիրությունից մինչև հիմք, հիմնական կառուցվածքներ, տանիք, ինժեներական համակարգեր և հարդարում։",
      fullDescription:
        "Կազմակերպում և վերահսկում ենք տան կառուցման փուլերը Երևանում և ամբողջ Հայաստանում՝ համաձայնեցված նախագծից մինչև ստուգում և հանձնում։ Աշխատանքների կազմն ու արժեքը կախված են հողամասից, նախագծից, ինչպես նաև աշխատանքների և հարդարման նախատեսված մակարդակից։",
      includedWorks: [
        "Հողամասի և նախագծի ուսումնասիրություն",
        "Նախապատրաստական և կառուցվածքային աշխատանքներ",
        "Ինժեներական լուծումներ և հարդարում",
      ],
      suitableFor: [
        "Հողամասի սեփականատերերին, որոնք նախատեսում են առանձնատուն կառուցել",
      ],
      customerTypes: [
        "Կա հողամաս և նախագիծ",
        "Կա հողամաս, իսկ նախագիծը ճշտվում է",
        "Անհրաժեշտ է գնահատել շինարարության հաջորդ փուլը",
      ],
      estimateRequirements: [
        "Տան մոտավոր մակերես",
        "Հողամասի և նախագծի առկա նյութեր",
        "Շինարարության և հարդարման նախատեսված մակարդակ",
      ],
      priceFactors: [
        "Մակերես և հարկերի քանակ",
        "Հողամասի պայմաններ",
        "Կառուցվածքային և ինժեներական լուծումներ",
        "Շինարարության և հարդարման նախատեսված մակարդակ",
        "Օբյեկտի գտնվելու վայր և տեղափոխման պայմաններ",
      ],
      faq: [
        {
          question: "Ինչի՞ց սկսել, եթե հողամաս կա, բայց նախագիծ չկա։",
          answer:
            "Պատրաստեք հողամասի տվյալներն ու նշեք տան ցանկալի մակերեսը։ Սկզբում պետք է որոշել տան պահանջներն ու նախագծային աշխատանքների կազմը, ապա գնահատել շինարարության փուլերը։",
        },
        {
          question: "Հնարավո՞ր է տունը կառուցել փուլերով։",
          answer:
            "Փուլերը որոշվում են նախագծով և աշխատանքների տեխնոլոգիական հերթականությամբ։ Նախապես քննարկում ենք՝ ինչ վիճակում ավարտել յուրաքանչյուր փուլը և ինչ է անհրաժեշտ շարունակելու համար։",
        },
        {
          question: "Ի՞նչ է ներառում տան ամբողջական կառուցումը։",
          answer:
            "Ցանկը կարող է ընդգրկել հողամասի նախապատրաստումը, հիմքը, կրող կառուցվածքները, պատերը, տանիքը, ինժեներական համակարգերն ու հարդարումը։ Նախագծումը, նյութերը և պատրաստվածության աստիճանը հստակեցվում են առանձին։",
        },
      ],
      primaryCta: "Դիտել կառուցման փուլերը",
      secondaryCta: "Քննարկել տան կառուցումը",
      seoTitle: "Առանձնատների կառուցում Երևանում և ամբողջ Հայաստանում | SHINEX",
      seoDescription:
        "Առանձնատների կառուցում Երևանում և ամբողջ Հայաստանում՝ հողամասի ու նախագծի ուսումնասիրությունից մինչև հիմք, կառուցվածքներ, ինժեներական համակարգեր և հանձնում։",
      workflow: [
        {
          title: "Հողամասի և նախագծի ուսումնասիրություն",
          description:
            "Ստուգում ենք առկա տվյալները և հաստատում աշխատանքների մեկնարկային պայմանները։",
        },
        {
          title: "Հողային աշխատանքներ և հիմքի կառուցում",
          description:
            "Կատարում ենք նախապատրաստումը և հիմքի աշխատանքները՝ համաձայնեցված նախագծով։",
        },
        {
          title: "Կրող կառուցվածքներ, արտաքին պատեր և միջնապատեր",
          description:
            "Կառուցում ենք տան հիմնական ծավալը և ներքին բաժանումները։",
        },
        {
          title: "Տանիք, դռներ և պատուհաններ",
          description:
            "Տեղադրում ենք տանիքը, դռներն ու պատուհանները՝ շենքը հաջորդ աշխատանքային փուլերին պատրաստելու համար։",
        },
        {
          title: "Ինժեներական համակարգեր",
          description:
            "Տեղադրում ենք էլեկտրականության, ջրամատակարարման, կոյուղու, ջեռուցման և օդափոխության համաձայնեցված լուծումները։",
        },
        {
          title: "Արտաքին և ներքին հարդարում",
          description: "Ավարտում ենք նախատեսված հարդարման աշխատանքները։",
        },
        {
          title: "Ստուգում և հանձնում",
          description:
            "Ձեզ հետ ստուգում ենք կատարված աշխատանքները և հանձնում պատրաստի օբյեկտը։",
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
      seoTitle: "Монолитные работы в Армении | SHINEX",
      seoDescription:
        "Монолитные работы в Ереване и Армении: опалубка, армирование и бетонирование по конструктивному проекту. Для сметы изучаем чертежи, объёмы и доступ к участку.",
      faq: [
        {
          question:
            "Можно ли оценить монолитные работы только по площади дома?",
          answer:
            "Для точной оценки нужны конструктивные чертежи и объёмы бетона, арматуры и опалубки. Одинаковая площадь дома не означает одинаковый объём монолитных конструкций.",
        },
        {
          question: "Что подготовить для обсуждения работ?",
          answer:
            "Конструктивный проект, сведения об участке, готовности основания и доступе для техники. По этим данным уточняются состав и последовательность работ.",
        },
        {
          question: "Можно ли прислать чертежи до выезда на объект?",
          answer:
            "Да, пришлите их в WhatsApp или на info@shinex.am. Для точной оценки нужны конструктивные чертежи и объёмы бетона, арматуры и опалубки.",
        },
        {
          question: "Что делать, если конструктивного проекта ещё нет?",
          answer:
            "Точная оценка требует конструктивных чертежей и объёмов бетона, арматуры и опалубки. Архитектурный проект не заменяет конструктивный, поэтому конструктивную часть нужно подготовить до точной оценки. Имеющиеся чертежи можно прислать в WhatsApp или на info@shinex.am.",
        },
        {
          question: "Как проходит оплата и какая даётся гарантия?",
          answer:
            "Цена фиксируется в договоре и меняется только при изменении объёма работ, письменно. Оплата по этапам, без аванса. На выполненные нами работы действует гарантия 12 месяцев.",
        },
      ],
      title: "Монолитные работы",
      shortDescription:
        "Устройство железобетонных конструкций по проектной документации.",
      fullDescription:
        "Выполняем монолитные конструктивные работы с соблюдением проектной геометрии, последовательности и контроля ключевых операций.",
      includedWorks: [
        "Подготовка и опалубка",
        "Армирование",
        "Бетонирование и контроль выполнения",
      ],
      suitableFor: [
        "Заказчикам частного и коммерческого строительства с утверждённым конструктивным проектом",
      ],
      customerTypes: [
        "Частный заказчик с конструктивным проектом",
        "Застройщик или компания с коммерческим объектом",
        "Есть архитектурный проект, конструктивного ещё нет",
      ],
      priceFactors: [
        "Объёмы бетона, арматуры и опалубки",
        "Виды и геометрия конструкций по проекту",
        "Этажность и высота конструкций",
        "Готовность основания",
        "Доступ к участку для техники",
      ],
      estimateRequirements: [
        "Конструктивные чертежи",
        "Объёмы бетона, арматуры и опалубки",
        "Расположение объекта и сведения об участке",
        "Сведения о готовности основания и доступе для техники",
      ],
      workflow: [
        {
          title: "Проверка проекта и основания",
          description:
            "По конструктивным чертежам уточняем геометрию конструкций и последовательность работ, проверяем готовность основания и доступ для техники.",
        },
        {
          title: "Опалубочные и арматурные работы",
          description:
            "Выполняем опалубку и армирование по конструктивному проекту и до бетонирования проверяем размеры и положение арматуры.",
        },
        {
          title: "Бетонирование",
          description:
            "Укладываем бетон в проверенную опалубку, соблюдая предусмотренную технологическую последовательность.",
        },
        {
          title: "Контроль и распалубка",
          description:
            "Снимаем опалубку, когда это допускают требования проекта и технологии, и проверяем выполненные конструкции и их геометрию.",
        },
      ],
    }),
    en: serviceContent({
      seoDescription:
        "Reinforced concrete work in Armenia: formwork, reinforcement and concrete placement to structural drawings. Estimates based on quantities and site access.",
      seoTitle: "Reinforced Concrete Construction in Armenia | SHINEX",
      faq: [
        {
          question: "Can concrete work be estimated from floor area alone?",
          answer:
            "An accurate estimate needs structural drawings and quantities for concrete, reinforcement and formwork. Buildings with the same floor area can require different structural quantities.",
        },
        {
          question: "What should I provide to discuss the work?",
          answer:
            "Structural drawings, site information, the condition of the prepared base and equipment access. These help establish the scope and sequence.",
        },
        {
          question: "Can I send drawings before a site visit?",
          answer:
            "Yes, send them via WhatsApp or to info@shinex.am. An accurate estimate needs structural drawings and quantities for concrete, reinforcement and formwork.",
        },
        {
          question: "What if there is no structural design yet?",
          answer:
            "An accurate estimate requires structural drawings and quantities for concrete, reinforcement and formwork. An architectural design does not replace the structural one, so the structural part needs to be prepared before an accurate estimate. You can send the drawings you already have via WhatsApp or to info@shinex.am.",
        },
        {
          question: "How do payment and the warranty work?",
          answer:
            "The price is fixed in the contract and changes only if the scope of work changes, in writing. Payment is made in stages, with no advance payment. The work we carry out has a 12-month warranty.",
        },
      ],
      title: "Reinforced concrete construction",
      shortDescription:
        "Reinforced-concrete structures delivered to approved project documentation.",
      fullDescription:
        "We carry out reinforced concrete work according to the structural design, with attention to dimensions, construction sequence and the checks required at each stage.",
      includedWorks: [
        "Preparation and formwork",
        "Reinforcement",
        "Concrete placement and execution control",
      ],
      suitableFor: [
        "Private and commercial clients with an approved structural design",
      ],
      customerTypes: [
        "A private client with a structural design",
        "A developer or company with a commercial project",
        "An architectural design is ready, but there is no structural design yet",
      ],
      priceFactors: [
        "Quantities of concrete, reinforcement and formwork",
        "Types and geometry of the structures in the design",
        "Number of floors and height of the structures",
        "Readiness of the base",
        "Equipment access to the site",
      ],
      estimateRequirements: [
        "Structural drawings",
        "Quantities of concrete, reinforcement and formwork",
        "Property location and site information",
        "Condition of the prepared base and equipment access",
      ],
      workflow: [
        {
          title: "Design and base review",
          description:
            "We use the structural drawings to confirm the geometry and work sequence, and check the prepared base and equipment access.",
        },
        {
          title: "Formwork and reinforcement",
          description:
            "We carry out formwork and reinforcement to the structural design, checking dimensions and reinforcement position before concrete placement.",
        },
        {
          title: "Concrete placement",
          description:
            "Concrete is placed into the checked formwork following the required construction sequence.",
        },
        {
          title: "Inspection and striking",
          description:
            "We strike the formwork when the design and technical requirements allow, and inspect the completed structures and their geometry.",
        },
      ],
    }),
    de: serviceContent({
      seoDescription:
        "Stahlbetonarbeiten in Armenien: Schalung, Bewehrung und Betonieren nach Tragwerksplanung. Kostenschätzung anhand der Mengen, Pläne und Baustellenzufahrt.",
      seoTitle: "Stahlbetonbau in Armenien | SHINEX",
      faq: [
        {
          question:
            "Lassen sich Betonarbeiten allein anhand der Bodenfläche schätzen?",
          answer:
            "Eine genaue Kostenschätzung erfordert Tragwerkspläne und Mengen für Beton, Bewehrung und Schalung. Gebäude mit gleicher Bodenfläche können unterschiedliche Mengen benötigen.",
        },
        {
          question:
            "Welche Unterlagen sollte ich für ein Gespräch bereitstellen?",
          answer:
            "Tragwerkspläne, Grundstücksdaten, Angaben zum vorbereiteten Untergrund und zur Zufahrt für Geräte. So lassen sich Umfang und Ablauf festlegen.",
        },
        {
          question: "Kann ich Pläne schon vor einem Termin vor Ort senden?",
          answer:
            "Ja, senden Sie sie per WhatsApp oder an info@shinex.am. Für eine genaue Kostenschätzung sind Tragwerkspläne und Mengen für Beton, Bewehrung und Schalung erforderlich.",
        },
        {
          question: "Was ist, wenn noch keine Tragwerksplanung vorliegt?",
          answer:
            "Eine genaue Kostenschätzung erfordert Tragwerkspläne und Mengen für Beton, Bewehrung und Schalung. Ein Architektenentwurf ersetzt die Tragwerksplanung nicht, daher muss diese vor der genauen Schätzung erstellt werden. Vorhandene Pläne können Sie per WhatsApp oder an info@shinex.am senden.",
        },
        {
          question: "Wie sind Zahlung und Garantie geregelt?",
          answer:
            "Der Preis wird im Vertrag festgeschrieben und ändert sich nur, wenn sich der Leistungsumfang ändert, und dies schriftlich. Die Zahlung erfolgt in Etappen, ohne Vorauszahlung. Auf die von uns ausgeführten Arbeiten gilt eine Garantie von 12 Monaten.",
        },
      ],
      title: "Stahlbetonbau",
      shortDescription:
        "Stahlbetonkonstruktionen nach freigegebenen Projektunterlagen.",
      fullDescription:
        "Wir führen Stahlbetonarbeiten nach der Tragwerksplanung aus und achten auf Maße, Baufolge und die in jeder Phase nötigen Prüfungen.",
      includedWorks: [
        "Vorbereitung und Schalung",
        "Bewehrung",
        "Betonieren und Ausführungskontrolle",
      ],
      suitableFor: [
        "Private und gewerbliche Auftraggeber mit freigegebener Tragwerksplanung",
      ],
      customerTypes: [
        "Private Auftraggeber mit Tragwerksplanung",
        "Bauträger oder Unternehmen mit einem Gewerbeobjekt",
        "Der Architektenentwurf liegt vor, die Tragwerksplanung noch nicht",
      ],
      priceFactors: [
        "Mengen für Beton, Bewehrung und Schalung",
        "Art und Geometrie der geplanten Bauteile",
        "Geschosszahl und Höhe der Bauteile",
        "Vorbereitungsstand des Untergrunds",
        "Baustellenzufahrt für Geräte",
      ],
      estimateRequirements: [
        "Tragwerkspläne",
        "Mengen für Beton, Bewehrung und Schalung",
        "Standort des Objekts und Grundstücksdaten",
        "Angaben zum vorbereiteten Untergrund und zur Zufahrt für Geräte",
      ],
      workflow: [
        {
          title: "Prüfung von Planung und Untergrund",
          description:
            "Anhand der Tragwerkspläne klären wir Geometrie und Arbeitsfolge und prüfen den vorbereiteten Untergrund sowie die Zufahrt für Geräte.",
        },
        {
          title: "Schalung und Bewehrung",
          description:
            "Wir führen Schalung und Bewehrung nach der Tragwerksplanung aus und prüfen vor dem Betonieren Maße und Lage der Bewehrung.",
        },
        {
          title: "Betonieren",
          description:
            "Der Beton wird in die geprüfte Schalung eingebracht, unter Einhaltung der vorgesehenen Arbeitsfolge.",
        },
        {
          title: "Prüfung und Ausschalen",
          description:
            "Wir schalen aus, sobald es die Vorgaben von Planung und Technik zulassen, und prüfen die ausgeführten Bauteile und ihre Geometrie.",
        },
      ],
    }),
    fr: serviceContent({
      seoDescription:
        "Travaux de béton armé en Arménie : coffrage, ferraillage et coulage selon les plans de structure. Devis selon les quantités et les conditions d’accès au chantier.",
      seoTitle: "Construction en béton armé en Arménie | SHINEX",
      faq: [
        {
          question:
            "Peut-on estimer les travaux de béton à partir de la seule surface au sol ?",
          answer:
            "Un devis précis nécessite des plans de structure et les quantités de béton, d’armatures et de coffrage. Des bâtiments de même surface au sol peuvent demander des quantités structurelles différentes.",
        },
        {
          question: "Que dois-je fournir pour discuter des travaux ?",
          answer:
            "Les plans de structure, les informations sur le terrain, l’état du support préparé et l’accès des engins. Ils permettent de définir le périmètre et l’ordre des travaux.",
        },
        {
          question: "Puis-je envoyer les plans avant une visite sur place ?",
          answer:
            "Oui, envoyez-les par WhatsApp ou à info@shinex.am. Un devis précis nécessite les plans de structure et les quantités de béton, d’armatures et de coffrage.",
        },
        {
          question: "Que faire si le projet de structure n’existe pas encore ?",
          answer:
            "Un devis précis nécessite les plans de structure et les quantités de béton, d’armatures et de coffrage. Un projet architectural ne remplace pas le projet de structure : celui-ci doit être établi avant un devis précis. Vous pouvez envoyer les plans disponibles par WhatsApp ou à info@shinex.am.",
        },
        {
          question: "Comment se déroulent le paiement et la garantie ?",
          answer:
            "Le prix est fixé dans le contrat et ne change que si le volume des travaux change, par écrit. Le paiement se fait par étapes, sans acompte. Les travaux que nous réalisons sont garantis 12 mois.",
        },
      ],
      title: "Construction en béton armé",
      shortDescription:
        "Structures en béton armé réalisées selon les documents de projet approuvés.",
      fullDescription:
        "Nous réalisons les travaux de béton armé selon les plans de structure, en respectant les dimensions, l’ordre de construction et les contrôles nécessaires à chaque étape.",
      includedWorks: [
        "Préparation et coffrage",
        "Ferraillage",
        "Coulage du béton et contrôle d’exécution",
      ],
      suitableFor: [
        "Clients particuliers et professionnels disposant d’un projet de structure approuvé",
      ],
      customerTypes: [
        "Un particulier disposant d’un projet de structure",
        "Un promoteur ou une entreprise avec un bâtiment commercial",
        "Le projet architectural existe, mais pas encore le projet de structure",
      ],
      priceFactors: [
        "Quantités de béton, d’armatures et de coffrage",
        "Types et géométrie des ouvrages prévus au projet",
        "Nombre d’étages et hauteur des ouvrages",
        "Degré de préparation du support",
        "Accès des engins au terrain",
      ],
      estimateRequirements: [
        "Plans de structure",
        "Quantités de béton, d’armatures et de coffrage",
        "Emplacement du bâtiment et informations sur le terrain",
        "État du support préparé et accès des engins",
      ],
      workflow: [
        {
          title: "Examen du projet et du support",
          description:
            "Les plans de structure permettent de préciser la géométrie et l’ordre des travaux ; nous vérifions le support préparé et l’accès des engins.",
        },
        {
          title: "Coffrage et ferraillage",
          description:
            "Nous réalisons le coffrage et le ferraillage selon les plans de structure, puis contrôlons les dimensions et la position des armatures avant le coulage.",
        },
        {
          title: "Coulage du béton",
          description:
            "Le béton est coulé dans le coffrage contrôlé, en respectant l’ordre d’exécution prévu.",
        },
        {
          title: "Contrôle et décoffrage",
          description:
            "Nous décoffrons lorsque les exigences du projet et de la technique le permettent, puis contrôlons les ouvrages réalisés et leur géométrie.",
        },
      ],
    }),
    hy: serviceContent({
      seoTitle: "Մոնոլիտ աշխատանքներ Հայաստանում | SHINEX",
      seoDescription:
        "Մոնոլիտ աշխատանքներ Երևանում և Հայաստանում՝ կաղապարում, ամրանավորում ու բետոնացում՝ ըստ նախագծի։ Նախահաշվի համար ուսումնասիրում ենք գծագրերը, ծավալներն ու տարածքի հասանելիությունը։",
      faq: [
        {
          question:
            "Մոնոլիտ աշխատանքները կարելի՞ է գնահատել միայն տան մակերեսով։",
          answer:
            "Ճշգրիտ գնահատման համար անհրաժեշտ են կառուցվածքային գծագրերը, բետոնի, ամրանի և կաղապարամածի ծավալները։ Նույն մակերեսով տները կարող են տարբեր քանակի մոնոլիտ կառուցվածքներ պահանջել։",
        },
        {
          question: "Ի՞նչ պատրաստել աշխատանքները քննարկելու համար։",
          answer:
            "Կառուցվածքային նախագիծը, հողամասի տվյալները, հիմքի պատրաստվածության և տեխնիկայի մուտքի մասին տեղեկությունը։ Դրանք օգնում են ճշտել աշխատանքների կազմն ու հերթականությունը։",
        },
        {
          question: "Կարելի՞ է գծագրերն ուղարկել մինչև տեղում այցելությունը։",
          answer:
            "Այո, ուղարկեք դրանք WhatsApp-ով կամ info@shinex.am հասցեին։ Ճշգրիտ գնահատման համար անհրաժեշտ են կոնստրուկտիվ գծագրերը և բետոնի, ամրանի ու կաղապարի ծավալները։",
        },
        {
          question: "Ի՞նչ անել, եթե կոնստրուկտիվ նախագիծ դեռ չկա։",
          answer:
            "Ճշգրիտ գնահատման համար անհրաժեշտ են կոնստրուկտիվ գծագրերը և բետոնի, ամրանի ու կաղապարի ծավալները։ Ճարտարապետական նախագիծը չի փոխարինում կոնստրուկտիվին, ուստի մինչև ճշգրիտ գնահատումը պետք է պատրաստել կոնստրուկտիվ մասը։ Առկա գծագրերը կարող եք ուղարկել WhatsApp-ով կամ info@shinex.am հասցեին։",
        },
        {
          question: "Ինչպիսի՞ն են վճարման և երաշխիքի պայմանները։",
          answer:
            "Գինն ամրագրվում է պայմանագրում և փոխվում է միայն աշխատանքների ծավալի փոփոխության դեպքում՝ գրավոր։ Վճարումը կատարվում է ըստ փուլերի՝ առանց կանխավճարի։ Մեր կատարած աշխատանքների համար գործում է 12 ամսվա երաշխիք։",
        },
      ],
      title: "Մոնոլիտ աշխատանքներ",
      shortDescription:
        "Երկաթբետոնե կառուցվածքների իրականացում՝ նախագծային փաստաթղթերով։",
      fullDescription:
        "Կատարում ենք մոնոլիտ կառուցվածքային աշխատանքներ՝ պահպանելով նախագծային երկրաչափությունն ու տեխնոլոգիական հաջորդականությունը և վերահսկելով աշխատանքի հիմնական փուլերը։",
      includedWorks: [
        "Նախապատրաստում և կաղապարում",
        "Ամրանավորում",
        "Բետոնացում և կատարման վերահսկում",
      ],
      suitableFor: [
        "Հաստատված կոնստրուկտիվ նախագիծ ունեցող մասնավոր և առևտրային պատվիրատուներին",
      ],
      customerTypes: [
        "Կոնստրուկտիվ նախագիծ ունեցող մասնավոր պատվիրատու",
        "Կառուցապատող կամ ընկերություն՝ առևտրային օբյեկտով",
        "Ճարտարապետական նախագիծը կա, կոնստրուկտիվը՝ դեռ ոչ",
      ],
      priceFactors: [
        "Բետոնի, ամրանի և կաղապարի ծավալները",
        "Կառուցվածքների տեսակներն ու երկրաչափությունը՝ ըստ նախագծի",
        "Հարկայնությունը և կառուցվածքների բարձրությունը",
        "Հիմքի պատրաստվածությունը",
        "Տեխնիկայի մուտքը հողամաս",
      ],
      estimateRequirements: [
        "Կոնստրուկտիվ գծագրերը",
        "Բետոնի, ամրանի և կաղապարի ծավալները",
        "Օբյեկտի գտնվելու վայրը և հողամասի տվյալները",
        "Տեղեկություններ հիմքի պատրաստվածության և տեխնիկայի մուտքի մասին",
      ],
      workflow: [
        {
          title: "Նախագծի և հիմքի ստուգում",
          description:
            "Կոնստրուկտիվ գծագրերով ճշտում ենք կառուցվածքների երկրաչափությունն ու աշխատանքների հերթականությունը, ստուգում հիմքի պատրաստվածությունն ու տեխնիկայի մուտքը։",
        },
        {
          title: "Կաղապար և ամրան",
          description:
            "Կաղապարումն ու ամրանավորումը կատարում ենք ըստ կոնստրուկտիվ նախագծի և մինչև բետոնացումը ստուգում չափերն ու ամրանի դիրքը։",
        },
        {
          title: "Բետոնացում",
          description:
            "Բետոնը լցնում ենք ստուգված կաղապարի մեջ՝ պահպանելով նախատեսված տեխնոլոգիական հաջորդականությունը։",
        },
        {
          title: "Վերահսկում և ապակաղապարում",
          description:
            "Ապակաղապարում ենք, երբ դա թույլ են տալիս նախագծի և տեխնոլոգիայի պահանջները, և ստուգում ստացված կառուցվածքներն ու դրանց երկրաչափությունը։",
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
