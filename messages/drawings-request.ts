import type { Locale } from "@/types";

type SharedCopy = {
  title: string;
  note: string;
  whatsappLabel: string;
  emailLabel: string;
  /** Opening line of both templates; keeps the " ({path})" placeholder. */
  greeting: string;
  /** Between a template field and the visitor's answer. */
  separator: string;
};

type ServiceCopy = {
  description: string;
  subject: string;
  request: string;
  fields: readonly string[];
};

const shared: Record<Locale, SharedCopy> = {
  hy: {
    title: "Ուղարկել գծագրերը",
    note: "Եթե գծագրեր չկան, գրեք, թե ինչ ունեք։ Ֆայլերը կցեք WhatsApp-ի զրույցում կամ նամակին։",
    whatsappLabel: "Գրել WhatsApp-ով",
    emailLabel: "Գրել էլ. փոստով",
    greeting: "Բարև Ձեզ։ Գրում եմ shinex.am կայքից ({path})։",
    separator: "՝ ",
  },
  ru: {
    title: "Отправить чертежи",
    note: "Нет чертежей — напишите, что есть. Файлы прикрепите в чате WhatsApp или в письме.",
    whatsappLabel: "Написать в WhatsApp",
    emailLabel: "Отправить письмо",
    greeting: "Здравствуйте! Пишу с сайта shinex.am ({path}).",
    separator: ": ",
  },
  en: {
    title: "Send your drawings",
    note: "No drawings? Tell us what you do have. Attach files in the WhatsApp chat or to your email.",
    whatsappLabel: "Message on WhatsApp",
    emailLabel: "Send an email",
    greeting: "Hello! I'm writing from the shinex.am website ({path}).",
    separator: ": ",
  },
  de: {
    title: "Pläne senden",
    note: "Keine Pläne? Schreiben Sie, was vorhanden ist. Dateien fügen Sie im WhatsApp-Chat oder in der E-Mail an.",
    whatsappLabel: "Per WhatsApp schreiben",
    emailLabel: "E-Mail senden",
    greeting: "Guten Tag! Ich schreibe über die Website shinex.am ({path}).",
    separator: ": ",
  },
  fr: {
    title: "Envoyer les plans",
    note: "Pas de plans ? Indiquez ce dont vous disposez. Joignez les fichiers dans la discussion WhatsApp ou à votre e-mail.",
    whatsappLabel: "Écrire sur WhatsApp",
    emailLabel: "Envoyer un e-mail",
    greeting: "Bonjour ! Je vous écris depuis le site shinex.am ({path}).",
    separator: " : ",
  },
};

const requests = {
  "monolithic-work": {
    hy: {
      description:
        "Մոնոլիտ աշխատանքները քննարկելու համար ուղարկեք կոնստրուկտիվ գծագրերն ու հողամասի տվյալները։",
      subject: "Մոնոլիտ աշխատանքներ՝ գծագրեր",
      request: "Ցանկանում եմ քննարկել մոնոլիտ աշխատանքները։",
      fields: [
        "Կոնստրուկտիվ գծագրեր",
        "Բետոնի, ամրանի և կաղապարի ծավալներ (եթե կան)",
        "Հողամասի գտնվելու վայրը",
        "Հիմքի պատրաստվածությունը և տեխնիկայի մուտքը",
        "Աշխատանքները սկսելու ցանկալի ժամկետը",
      ],
    },
    ru: {
      description:
        "Для обсуждения монолитных работ пришлите конструктивные чертежи и сведения об участке.",
      subject: "Монолитные работы: чертежи",
      request: "Хочу обсудить монолитные работы.",
      fields: [
        "Конструктивные чертежи",
        "Объёмы бетона, арматуры и опалубки (если есть)",
        "Расположение участка",
        "Готовность основания и доступ техники",
        "Желаемый срок начала",
      ],
    },
    en: {
      description:
        "To discuss monolithic concrete work, send the structural drawings and details about the site.",
      subject: "Monolithic work: drawings",
      request: "I'd like to discuss monolithic concrete work.",
      fields: [
        "Structural drawings",
        "Concrete, reinforcement and formwork quantities (if available)",
        "Site location",
        "Readiness of the base and equipment access",
        "Preferred start date",
      ],
    },
    de: {
      description:
        "Für ein Gespräch über Stahlbetonarbeiten senden Sie die Tragwerkspläne und Angaben zum Grundstück.",
      subject: "Stahlbetonarbeiten: Pläne",
      request: "Ich möchte Stahlbetonarbeiten besprechen.",
      fields: [
        "Tragwerkspläne",
        "Mengen für Beton, Bewehrung und Schalung (falls vorhanden)",
        "Lage des Grundstücks",
        "Zustand des Untergrunds und Zufahrt für Geräte",
        "Gewünschter Beginn",
      ],
    },
    fr: {
      description:
        "Pour étudier des travaux en béton armé, envoyez les plans de structure et les informations sur le terrain.",
      subject: "Béton armé : plans",
      request: "Je souhaite discuter de travaux en béton armé.",
      fields: [
        "Plans de structure",
        "Quantités de béton, d’armatures et de coffrage (si disponibles)",
        "Emplacement du terrain",
        "État du support et accès des engins",
        "Date de début souhaitée",
      ],
    },
  },
  "house-construction": {
    hy: {
      description:
        "Տան շինարարությունը քննարկելու համար ուղարկեք նախագիծը կամ էսքիզը և հիմնական տվյալները։",
      subject: "Տան շինարարություն՝ նախագիծ կամ էսքիզ",
      request: "Ցանկանում եմ քննարկել տան շինարարությունը։",
      fields: [
        "Նախագիծ կամ էսքիզ",
        "Տան մակերեսը",
        "Հարկերի քանակը",
        "Հողամասի գտնվելու վայրը",
        "Պատրաստվածության փուլը",
        "Շինարարությունը սկսելու ցանկալի ժամկետը",
      ],
    },
    ru: {
      description:
        "Для обсуждения строительства дома пришлите проект или эскиз и основные данные.",
      subject: "Строительство дома: проект или эскиз",
      request: "Хочу обсудить строительство дома.",
      fields: [
        "Проект или эскиз",
        "Площадь дома",
        "Этажность",
        "Расположение участка",
        "Стадия готовности",
        "Желаемый срок начала",
      ],
    },
    en: {
      description:
        "To discuss building a house, send a design or sketch and the basic details.",
      subject: "House construction: design or sketch",
      request: "I'd like to discuss building a house.",
      fields: [
        "Design or sketch",
        "House floor area",
        "Number of storeys",
        "Site location",
        "Current stage of readiness",
        "Preferred start date",
      ],
    },
    de: {
      description:
        "Für ein Gespräch über den Hausbau senden Sie einen Entwurf oder eine Skizze und die wichtigsten Angaben.",
      subject: "Hausbau: Entwurf oder Skizze",
      request: "Ich möchte den Bau eines Hauses besprechen.",
      fields: [
        "Entwurf oder Skizze",
        "Fläche des Hauses",
        "Geschosszahl",
        "Lage des Grundstücks",
        "Aktueller Stand der Arbeiten",
        "Gewünschter Beginn",
      ],
    },
    fr: {
      description:
        "Pour étudier la construction d’une maison, envoyez un projet ou un croquis et les informations principales.",
      subject: "Construction de maison : projet ou croquis",
      request: "Je souhaite discuter de la construction d’une maison.",
      fields: [
        "Projet ou croquis",
        "Surface de la maison",
        "Nombre de niveaux",
        "Emplacement du terrain",
        "Stade d’avancement",
        "Date de début souhaitée",
      ],
    },
  },
  "landscaping-and-paving": {
    hy: {
      description:
        "Տարածքի բարեկարգումը քննարկելու համար ուղարկեք հողամասի հատակագիծը և ծածկույթների հիմնական տվյալները։",
      subject: "Տարածքի բարեկարգում՝ հատակագիծ",
      request: "Ցանկանում եմ քննարկել տարածքի բարեկարգումը։",
      fields: [
        "Հողամասի հատակագիծ կամ գլխավոր հատակագիծ",
        "Ծածկույթների մակերեսները (մ²)",
        "Ծածկույթի տեսակը (սալաքար, սալիկ, ասֆալտ)",
        "Տեխնիկայի մուտքը",
        "Հողամասի գտնվելու վայրը",
      ],
    },
    ru: {
      description:
        "Для обсуждения благоустройства пришлите план участка и основные данные о покрытиях.",
      subject: "Благоустройство территории: план участка",
      request: "Хочу обсудить благоустройство территории.",
      fields: [
        "План участка или генплан",
        "Площади покрытий (м²)",
        "Тип покрытия (брусчатка, плитка, асфальт)",
        "Доступ для техники",
        "Расположение участка",
      ],
    },
    en: {
      description:
        "To discuss landscaping and paving, send the site plan and the main details of the surfaces.",
      subject: "Landscaping and paving: site plan",
      request: "I'd like to discuss landscaping and paving.",
      fields: [
        "Site plan or master plan",
        "Surface areas (m²)",
        "Surface type (paving stones, slabs, asphalt)",
        "Equipment access",
        "Site location",
      ],
    },
    de: {
      description:
        "Für ein Gespräch über Außenanlagen senden Sie den Lageplan und die wichtigsten Angaben zu den Belägen.",
      subject: "Außenanlagen und Pflaster: Lageplan",
      request: "Ich möchte Außenanlagen und Pflasterarbeiten besprechen.",
      fields: [
        "Lageplan oder Gesamtplan",
        "Belagsflächen (m²)",
        "Belagsart (Pflaster, Platten, Asphalt)",
        "Zufahrt für Geräte",
        "Lage des Grundstücks",
      ],
    },
    fr: {
      description:
        "Pour étudier l’aménagement extérieur, envoyez le plan du terrain et les principales informations sur les revêtements.",
      subject: "Aménagement extérieur : plan du terrain",
      request: "Je souhaite discuter d’un aménagement extérieur et de pavage.",
      fields: [
        "Plan du terrain ou plan de masse",
        "Surfaces de revêtement (m²)",
        "Type de revêtement (pavés, dalles, enrobé)",
        "Accès des engins",
        "Emplacement du terrain",
      ],
    },
  },
} as const satisfies Record<string, Record<Locale, ServiceCopy>>;

/** Copy and prefilled templates for the "send drawings" block, if the page has one. */
export function getDrawingsRequest(slug: string, locale: Locale) {
  if (!Object.hasOwn(requests, slug)) return undefined;
  const { greeting, separator, ...labels } = shared[locale];
  const { description, subject, request, fields }: ServiceCopy =
    requests[slug as keyof typeof requests][locale];
  const template = (opening: string) =>
    [
      `${opening} ${request}`,
      "",
      ...fields.map((field) => `${field}${separator}`),
    ].join("\n");

  return {
    ...labels,
    description,
    subject,
    fields,
    message: {
      whatsappMessage: template(greeting.replace(" ({path})", "")),
      whatsappMessageWithPage: template(greeting),
    },
  };
}
