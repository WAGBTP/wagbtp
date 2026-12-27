import { createFileRoute } from "@tanstack/react-router";

import { company } from "@/lib/site-data";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales | WAG Construction" },
      {
        name: "description",
        content:
          "Mentions légales du site WAG Construction : éditeur, hébergement, propriété intellectuelle et traitement des données personnelles.",
      },
      { property: "og:title", content: "Mentions légales | WAG Construction" },
      {
        property: "og:description",
        content: "Informations légales relatives au site vitrine de WAG Construction.",
      },
      { property: "og:url", content: "/mentions-legales" },
    ],
    links: [{ rel: "canonical", href: "/mentions-legales" }],
  }),
  component: MentionsLegales,
});

// À renseigner dès réception des informations du client (rien ne s'affiche tant que c'est vide).
const numeroTva = "";
const mediateur = "";

const editeur = [
  ["Siège social", "Bureau 326, 59 rue de Ponthieu, 75008 Paris"],
  ["RCS", "Paris, numéro 131 857 567"],
  ["SIRET (siège)", "131 857 567 00013"],
  ["Numéro EUID", "FR7501.131857567"],
  ["N° de TVA intracommunautaire", numeroTva],
  ["Téléphone", "06 51 05 12 83"],
  ["E-mail", company.email],
].filter(([, valeur]) => valeur);

function MentionsLegales() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="eyebrow rule-gold">Informations légales</p>
      <h1 className="mt-5 text-4xl leading-tight">Mentions légales</h1>

      <div className="mt-10 space-y-8 leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-xl text-foreground">1. Éditeur du site</h2>
          <p className="mt-3">
            Le site www.wag-construction.com est édité par la société{" "}
            <strong className="text-foreground">WAG CONSTRUCTION</strong>, société par actions
            simplifiée unipersonnelle (SASU) au capital de 50 000 euros.
          </p>
          <dl className="mt-4 grid gap-x-6 sm:grid-cols-[auto_1fr] sm:gap-y-2">
            {editeur.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-medium text-foreground">{k}</dt>
                <dd className="mb-3 break-words sm:mb-0">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="text-xl text-foreground">2. Directeur de la publication</h2>
          <p className="mt-3">
            Monsieur Danzel Merciris, en qualité de Président de WAG CONSTRUCTION.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">3. Hébergement</h2>
          <p className="mt-3">
            Le site est hébergé par{" "}
            <strong className="text-foreground">HOSTINGER INTERNATIONAL LIMITED</strong>, société de
            droit chypriote.
            <br />
            Siège social : 61 Lordou Vironos Street, 6023 Larnaca, Chypre
            <br />
            Site internet : www.hostinger.fr
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">4. Propriété intellectuelle</h2>
          <p className="mt-3">
            L'ensemble des éléments présents sur ce site (textes, photographies, logos, images,
            graphismes, mise en page) est la propriété exclusive de WAG CONSTRUCTION ou de ses
            partenaires, et est protégé par le Code de la propriété intellectuelle.
          </p>
          <p className="mt-3">
            Toute reproduction, représentation, modification ou diffusion, totale ou partielle, de
            ces éléments sans l'autorisation écrite préalable de WAG CONSTRUCTION est interdite et
            constitue une contrefaçon.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">5. Données personnelles</h2>
          <p className="mt-3">
            Les informations recueillies via le formulaire de contact (nom, prénom, e-mail,
            téléphone, message) sont utilisées uniquement pour répondre aux demandes de devis et de
            renseignements. Elles sont destinées exclusivement à WAG CONSTRUCTION et ne sont ni
            vendues ni cédées à des tiers.
          </p>
          <p className="mt-3">
            Elles sont conservées pendant la durée nécessaire au traitement de la demande, et au
            maximum 3 ans après le dernier contact.
          </p>
          <p className="mt-3">
            Conformément au Règlement général sur la protection des données (RGPD) et à la loi
            Informatique et Libertés, vous disposez d'un droit d'accès, de rectification,
            d'effacement, d'opposition et de limitation du traitement de vos données. Pour exercer
            ces droits, écrivez à {company.email} ou par courrier au siège social. Vous pouvez
            également introduire une réclamation auprès de la CNIL (www.cnil.fr).
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">6. Cookies</h2>
          <p className="mt-3">
            Le site peut utiliser des cookies nécessaires à son bon fonctionnement et, le cas
            échéant, des cookies de mesure d'audience. Les cookies non essentiels ne sont déposés
            qu'avec votre consentement, recueilli via le bandeau prévu à cet effet. Vous pouvez à
            tout moment modifier vos choix ou configurer votre navigateur pour les refuser.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">7. Responsabilité</h2>
          <p className="mt-3">
            WAG CONSTRUCTION s'efforce de fournir des informations exactes et à jour, mais ne peut
            garantir l'exhaustivité ni l'absence d'erreur des contenus publiés. Les photographies de
            réalisations sont présentées à titre illustratif. WAG CONSTRUCTION ne saurait être tenue
            responsable des contenus des sites tiers vers lesquels des liens pourraient renvoyer.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">8. Médiation de la consommation</h2>
          <p className="mt-3">
            Conformément aux articles L.612-1 et suivants du Code de la consommation, le client
            consommateur peut recourir gratuitement à un médiateur de la consommation en cas de
            litige{mediateur ? ` : ${mediateur}` : ""}.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-foreground">9. Droit applicable</h2>
          <p className="mt-3">
            Les présentes mentions légales sont régies par le droit français. En cas de litige, et à
            défaut de résolution amiable, les tribunaux français seront seuls compétents.
          </p>
        </section>
      </div>
    </article>
  );
}
