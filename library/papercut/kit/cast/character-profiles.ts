import type {Acc, Expr} from './Critter';

/**
 * A character's visual identity is data, separate from scene timing and camera work.
 * Use "critter" for the editable paper puppet, or "image" for a replaceable transparent
 * PNG asset. Scene timing and camera moves stay unchanged when the profile is swapped.
 */
export type CharacterProfile = {
  id: string;
  name: string;
  renderer: 'critter' | 'image';
  color?: string;
  shade?: string;
  imageSrc?: string;
  accessory?: Acc;
  accessoryColor?: string;
  accessoryShade?: string;
  tagColor?: string;
  defaultExpression?: Expr;
};

export const CHARACTER_PROFILES: Record<string, CharacterProfile> = {
  default: {
    id: 'default',
    name: 'PAPER',
    renderer: 'critter',
    color: '#D67354',
    shade: '#A9553B',
    accessory: 'none',
    tagColor: '#4E3881',
    defaultExpression: 'idle',
  },
  blue: {
    id: 'blue',
    name: 'BLUE',
    renderer: 'critter',
    color: '#648DBB',
    shade: '#3E6087',
    accessory: 'cap',
    accessoryColor: '#D8B36A',
    accessoryShade: '#98763E',
    tagColor: '#315A87',
    defaultExpression: 'idle',
  },
  // Replace this file path with a transparent PNG placed in the episode's public folder.
  // Example: public/characters/mascot.png -> imageSrc: 'characters/mascot.png'
  customImage: {
    id: 'customImage',
    name: 'CUSTOM',
    renderer: 'image',
    imageSrc: 'characters/mascot.png',
  },
};

/** Resolve a profile safely; unknown ids fall back to the default character. */
export function getCharacterProfile(id: string): CharacterProfile {
  return CHARACTER_PROFILES[id] ?? CHARACTER_PROFILES.default;
}
