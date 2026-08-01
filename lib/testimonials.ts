import { avatar } from "./images";

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  avatar: string;
  verified: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sanae B.",
    city: "Casablanca",
    rating: 5,
    comment:
      "Prise de mesure ultra simple, livraison en 6 jours et un ajustement parfait sur mes fenêtres. Fini les moustiques le soir !",
    avatar: avatar(5),
    verified: true,
  },
  {
    id: "t2",
    name: "Youssef K.",
    city: "Rabat",
    rating: 5,
    comment:
      "Qualité au-dessus de mes attentes. Le cadre est rigide, la toile est invisible de loin. Installation en 10 minutes.",
    avatar: avatar(12),
    verified: true,
  },
  {
    id: "t3",
    name: "Imane L.",
    city: "Marrakech",
    rating: 5,
    comment:
      "Le service client a été très réactif pour m'aider à prendre les bonnes mesures. Résultat impeccable.",
    avatar: avatar(32),
    verified: true,
  },
  {
    id: "t4",
    name: "Karim T.",
    city: "Tanger",
    rating: 4,
    comment:
      "Très satisfait du rapport qualité prix. Le système enroulable est discret et pratique au quotidien.",
    avatar: avatar(15),
    verified: true,
  },
  {
    id: "t5",
    name: "Nadia F.",
    city: "Agadir",
    rating: 5,
    comment:
      "Commande passée un lundi, moustiquaire installée le samedi suivant. Un vrai gain de confort chez nous.",
    avatar: avatar(45),
    verified: true,
  },
  {
    id: "t6",
    name: "Hamza E.",
    city: "Fès",
    rating: 5,
    comment:
      "La toile anti-pollen a changé la vie de mon fils allergique. Merci pour ce produit vraiment bien pensé.",
    avatar: avatar(22),
    verified: true,
  },
];
