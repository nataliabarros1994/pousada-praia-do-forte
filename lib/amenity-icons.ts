import type { LucideIcon } from "lucide-react";
import {
  AirVent,
  Bath,
  BedDouble,
  Briefcase,
  ChefHat,
  Coffee,
  Dog,
  DoorOpen,
  Eye,
  GlassWater,
  Lock,
  Mountain,
  PartyPopper,
  Refrigerator,
  Shirt,
  Sofa,
  Sparkles,
  Trees,
  Tv,
  Users,
  Utensils,
  Wifi,
  Wine,
} from "lucide-react";

const matchers: Array<[RegExp, LucideIcon]> = [
  [/wi-?fi|internet/i, Wifi],
  [/ar[- ]?condicionado|climatiza/i, AirVent],
  [/tv|smart/i, Tv],
  [/frigobar|adega/i, Refrigerator],
  [/banheira|hidromassagem|jacuzzi/i, Bath],
  [/banheiro|chuveiro/i, Bath],
  [/cofre|seguro/i, Lock],
  [/varanda|terraço/i, DoorOpen],
  [/vista (mar|panor|360)/i, Eye],
  [/vista jardim|jardim/i, Trees],
  [/vista/i, Mountain],
  [/cozinha/i, ChefHat],
  [/sala de estar|sala/i, Sofa],
  [/café/i, Coffee],
  [/cápsula|nespresso/i, Coffee],
  [/welcome drink|drink/i, GlassWater],
  [/wine|vinh/i, Wine],
  [/roupão|chinelo/i, Shirt],
  [/cama|berço/i, BedDouble],
  [/mesa de trabalho|trabalho/i, Briefcase],
  [/brinquedo|infantil|criança/i, PartyPopper],
  [/mordomia|atendimento/i, Sparkles],
  [/pet|cachorro/i, Dog],
  [/refeiç|jantar/i, Utensils],
  [/hóspede|capacidade/i, Users],
];

export function getAmenityIcon(label: string): LucideIcon {
  for (const [pattern, Icon] of matchers) {
    if (pattern.test(label)) return Icon;
  }
  return Sparkles;
}
