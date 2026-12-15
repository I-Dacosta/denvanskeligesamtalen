import type { renderRichText } from "@/lib/renderRichText";

type RichContent = Parameters<typeof renderRichText>[0];

export type NavData = {
  about: {
    sectionLabel: string;
    heading: string;
    homepageHeading?: string | null;
    homepageHeadingRich?: import('@payloadcms/richtext-lexical/lexical').SerializedEditorState | null;
    subtitle: string;
    description: RichContent;
    partnersHeading: string;
    partnersText: string;
  };
  artists: Array<{
    name: string;
    role: string;
    bio: RichContent;
    website?: string;
  }>;
};

export const defaultNavigationContent: NavData = {
    about: {
      sectionLabel: "Om Prosjektet",
      heading: "Den vanskelige samtalen",
      subtitle: "Podkast – work in progress",
      description: [
        "«Den vanskelige samtalen» er et kunstnerisk prosjekt som springer ut av en dyp kommunikasjonskrise mellom to venner og kollegaer, Unni Gjertsen og Runa Carlsen.",
        "Med utgangspunkt i ulike bakgrunner og perspektiver på den israelsk-palestinske konflikten utforsker de, med hjelp fra Nansen Fredssenter, dialog som et verktøy for å unngå stillhet og ghosting.",
        "Kjernen i prosjektet er syv podkastepisoder, hver med mål om å fremme åpne, ærlige og utfordrende samtaler. Uten press om å oppnå enighet går dialogene i dybden på temaer som identitet, traumer, polarisering og kritisk tenkning."
      ],
      partnersHeading: "Samarbeidspartnere",
      partnersText: "Co Producent: ProductionSelskapet Konsept AS, Nansen Fredssenter Lillehammer."
    },
    artists: [
      {
        name: "Unni Gjertsen",
        role: "Billedkunstner, filmskaper og forfatter",
        bio: ["Unni Gjertsen (f. 1966, Norge) er en billedkunstner, filmskaper og forfatter basert i Oslo. Hennes tverrfaglige praksis utforsker hvordan vi oppfatter geografi og historie, ofte ved å bruke økologiske og feministiske perspektiver. Hun bruker film, performance, tekst og installasjon til å utforske hvordan narrativer om sted og historie blir konstruert og erfart."],
        website: "https://unnigjertsen.com"
      },
      {
        name: "Runa Carlsen",
        role: "Billedkunstner",
        bio: [
          "Jeg undersøker hvordan sosiale og historiske strukturer former fellesskap, solidaritet og identitet. Over tid har jeg arbeidet med hvordan tekstil som materiale er tett knyttet til samfunnets økonomiske og økologiske systemer – fra antropocen til kolonialisme og kapitalisme.",
          "Jeg arbeider på tvers av medier, hovedsakelig med tekstil, performance og video, og bruker dokumentariske, stedssensitive og relasjonelle strategier. Samarbeid med andre kunstnere og fagpersoner er en sentral del av min praksis. Jeg ønsker at arbeidene mine skal åpne for refleksjon, handling – og i siste instans, endring."
        ],
        website: "https://www.runacarlsen.no/"
      }
    ]
  };
