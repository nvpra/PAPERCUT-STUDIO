import React from 'react';
import {Critter, type Acc, type Expr} from './Critter';
import {getCharacterProfile, type CharacterProfile} from './character-profiles';

type CharacterProps = {
  profile?: string | CharacterProfile;
  x: number;
  y: number;
  size?: number;
  expr?: Expr;
  tag?: string;
  face?: 1 | -1;
  phase?: number;
  idle?: boolean;
  armR?: number;
  armRAngle?: number;
  armL?: number;
  armLAngle?: number;
  lean?: number;
  lift?: number;
};

/**
 * Profile-driven character entry point for scenes.
 * Change the profile data without touching scene timing, camera moves or cuts.
 */
export const Character: React.FC<CharacterProps> = ({
  profile = 'default',
  x,
  y,
  size = 240,
  expr,
  tag,
  face = 1,
  phase = 0,
  idle = true,
  armR = 0,
  armRAngle = 0,
  armL = 0,
  armLAngle = 0,
  lean = 0,
  lift = 0,
}) => {
  const design = typeof profile === 'string' ? getCharacterProfile(profile) : profile;

  // The renderer is deliberately isolated here. New silhouettes can be added
  // later without rewriting the scene or animation timeline.
  if (design.renderer === 'critter') {
    return (
      <Critter
        x={x}
        y={y}
        size={size}
        color={design.color}
        shade={design.shade}
        acc={(design.accessory ?? 'none') as Acc}
        accColor={design.accessoryColor}
        accShade={design.accessoryShade}
        tag={tag ?? design.name}
        tagColor={design.tagColor}
        expr={expr ?? design.defaultExpression ?? 'idle'}
        face={face}
        phase={phase}
        idle={idle}
        armR={armR}
        armRAngle={armRAngle}
        armL={armL}
        armLAngle={armLAngle}
        lean={lean}
        lift={lift}
      />
    );
  }

  return null;
};
