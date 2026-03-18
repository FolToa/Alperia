import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { HelpCircle } from "lucide-react";
import { Link } from "react-router";

export function FAQ() {
  const faqs = [
    {
      category: "Réservation",
      questions: [
        {
          q: "Comment réserver un chalet ?",
          a: "Pour réserver un chalet, parcourez notre sélection, choisissez vos dates de séjour, ajoutez le bien à votre panier et finalisez votre réservation en ligne. Vous recevrez une confirmation par email.",
        },
        {
          q: "Puis-je modifier ou annuler ma réservation ?",
          a: "Les modifications sont possibles selon les disponibilités et sous réserve d'acceptation. Les conditions d'annulation varient selon le type de bien et la période. Consultez nos conditions générales ou contactez-nous.",
        },
        {
          q: "Quel est le montant de l'acompte à verser ?",
          a: "Un acompte de 30% du montant total est requis lors de la réservation. Le solde est à régler 30 jours avant votre arrivée.",
        },
      ],
    },
    {
      category: "Paiement",
      questions: [
        {
          q: "Quels moyens de paiement acceptez-vous ?",
          a: "Nous acceptons les cartes bancaires (Visa, Mastercard), les virements bancaires et les chèques. Le paiement en ligne est sécurisé.",
        },
        {
          q: "Le paiement en ligne est-il sécurisé ?",
          a: "Oui, notre système de paiement est totalement sécurisé avec un cryptage SSL. Vos données bancaires sont protégées.",
        },
        {
          q: "Dois-je verser une caution ?",
          a: "Une caution est demandée pour la location des chalets. Son montant varie selon le bien et vous sera communiqué lors de la réservation. Elle est restituée après état des lieux.",
        },
      ],
    },
    {
      category: "Séjour",
      questions: [
        {
          q: "À quelle heure puis-je arriver et partir ?",
          a: "L'arrivée se fait généralement à partir de 16h et le départ avant 10h. Des horaires flexibles peuvent être négociés selon les disponibilités.",
        },
        {
          q: "Les draps et serviettes sont-ils fournis ?",
          a: "Pour les locations standard, les draps et serviettes peuvent être fournis en option. Pour les chalets luxe, le linge de maison est inclus.",
        },
        {
          q: "Les animaux sont-ils acceptés ?",
          a: "Certains de nos chalets acceptent les animaux de compagnie avec supplément. Cette information est précisée sur chaque fiche bien.",
        },
      ],
    },
    {
      category: "Achat immobilier",
      questions: [
        {
          q: "Proposez-vous un accompagnement pour l'achat ?",
          a: "Oui, nos conseillers vous accompagnent dans toutes les étapes de votre projet : recherche, visites, financement et transaction.",
        },
        {
          q: "Puis-je visiter les biens à vendre ?",
          a: "Absolument ! Contactez-nous pour organiser des visites. Nous pouvons également organiser des visites virtuelles.",
        },
        {
          q: "Y a-t-il des frais d'agence ?",
          a: "Les frais d'agence sont clairement indiqués sur chaque annonce. Ils sont généralement à la charge de l'acquéreur.",
        },
      ],
    },
    {
      category: "Services",
      questions: [
        {
          q: "Proposez-vous des services de conciergerie ?",
          a: "Oui, pour nos chalets de luxe, un service de conciergerie est inclus. Il peut également être ajouté en option pour les locations standard.",
        },
        {
          q: "Peut-on louer du matériel de ski ?",
          a: "Nous pouvons vous mettre en relation avec nos partenaires pour la location de matériel de ski à tarif préférentiel.",
        },
        {
          q: "Organisez-vous le transfert depuis l'aéroport ?",
          a: "Oui, nous pouvons organiser votre transfert depuis les aéroports de Genève, Lyon ou Chambéry. Contactez-nous pour un devis.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="h-12 w-12" />
            <h1 className="text-5xl font-bold">
              Foire Aux Questions
            </h1>
          </div>
          <p className="text-xl opacity-95">
            Trouvez rapidement des réponses à vos questions
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {faqs.map((category, idx) => (
              <div key={idx}>
                <h2 className="text-2xl font-semibold mb-4 text-primary">
                  {category.category}
                </h2>
                <Card>
                  <CardContent className="p-6">
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full"
                    >
                      {category.questions.map((faq, qIdx) => (
                        <AccordionItem
                          key={qIdx}
                          value={`item-${idx}-${qIdx}`}
                        >
                          <AccordionTrigger className="text-left">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <Card className="mt-12 bg-primary text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-semibold mb-3">
                Vous n'avez pas trouvé votre réponse ?
              </h3>
              <p className="mb-6 opacity-90">
                Notre équipe est là pour vous aider
              </p>
              <Button variant="secondary" size="lg" asChild>
                <Link to="/contact">Nous contacter</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}