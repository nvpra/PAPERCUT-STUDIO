import React from 'react';
import {Img, staticFile} from 'remotion';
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
 * Swap a profile without changing scene timing, camera moves or cuts.
 * Image profiles use a transparent PNG and retain position/scale/facing animation.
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

  if (design.renderer === 'image') {
    if (!design.imageSrc) return null;
    return (
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y - size - lift,
          width: size,
          height: size,
          transform: `scaleX(${face})`,
          transformOrigin: 'center bottom',
        }}
      >
        <Img
          src={staticFile(design.imageSrc)}
          style={{width: '100%', height: '100%', objectFit: 'contain'}}
        />
      </div>
    );
  }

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
};
