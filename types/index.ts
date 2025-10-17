export interface GameClass {
  id: number;
  code: string;
  name: string;
  roles: { Role: { id: number; name: string } }[];
}

export interface Character {
  nick: string;
  classId: number;
  setTier: string;
  weaponTier: string;
  energia10: boolean;
  niveisBB: string;
  pedrasSet: string;
  conduite: string;
  gravuraSet: string;
  anel1: string;
  anel2: string;
  acessorios: string;
  manta: string;
  livro: string;
  refinoLivro: string;
  cristaisSet: string;
  runaTier: string;
  comboAvatar: string;
}

export type CreateCharacterDto = Omit<Character, 'id' | 'score' | 'rank' | 'Class'>;

export const SetTier = {
  FULL_R8: 1,
  FULL_R9: 2,
  FULL_G17: 3,
  FULL_G18_UP1: 4,
  FULL_G18_UP2: 5,
} as const;

export const PedrasSetTier = {
  FULL_PD_2: 0,
  FULL_PD_3: 1,
  PARCIAL_PD_4_2: 2,
  FULL_PD_4_2: 3,
} as const;

export const WeaponTier = {
  G17_UP4_OR_LOWER: 1,
  G17_UP5: 2,
  G18_UP1: 3,
  G18_UP2_OR_HIGHER: 4,
} as const;

export const Conduite = {
  INICIAL: 1,
  INTERMEDIARIO: 2,
  SEMI_FULL: 3,
  FULL: 4,
} as const;

export const GravuraSet = {
  MAL: 1,
  MINIMO: 2,
  RAZOAVEL: 3,
  BOM: 4,
  PERFEITO: 5,
} as const;

export const Aneis = {
  G17_UP4_OR_LOWER: 1,
  G15_UP5: 2,
  G18_UP1: 3,
  G18_UP2: 4,
} as const;

export const Acessorios = {
  G17_UP1_OR_LOWER: 1,
  G17_UP2: 2,
  G18: 3,
} as const;

export const Manta = {
  G17_UP4_OR_LOWER: 1,
  G15_UP5: 2,
  G18_UP1: 3,
  G18_UP2: 4,
} as const;

export const Livro = {
  DOMINIO_OR_LOWER: 1,
  IMPERADOR: 2,
  COSMOS: 3,
} as const;

export const RefinoLivro = {
  PLUS_10_OR_LOWER: 1,
  PLUS_11: 2,
  PLUS_12: 3,
  PLUS_13: 4,
  PLUS_14_OR_HIGHER: 5,
} as const;

export const CristaisSet = {
  FULL_G1_OR_NONE: 1,
  FULL_G2: 2,
  MIX_G2_G3: 3,
  FULL_G3: 4,
  MIX_G3_G4: 5,
  FULL_G4: 6,
  MIX_G4_G5: 7,
  FULL_G5: 8,
} as const;

export interface EquipmentOption {
  key: string;
  label: string;
  weight: number;
}

export interface EquipmentCategory {
  label: string;
  options: EquipmentOption[];
}

export interface EquipmentsResponse {
  equipments: Record<string, EquipmentCategory>;
  energia10: { label: string; weight: number };
}