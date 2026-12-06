import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../lib/tokens';
import {Backdrop, BACKDROPS, type BackdropName} from '../lib/paper/backdrops';
import {OrbitCamera, Depth} from '../lib/paper/camera';
import {Paper, Slab, Pill, PopIn, Disc} from '../lib/paper/kit';
import {Critter} from '../lib/cast/Critter';
import {scene, durOf} from '../scene';

type SceneId = 'S01Hook' | 'S02Exchange' | 'S03Work' | 'S04Use' | 'S05Flow' | 'S06Chain' | 'S07Economy' | 'S08Invest' | 'S09Close';
type SceneLook = {
  backdrop: BackdropName; yaw: number; push: number; x: number; color: string;
  expression: 'idle' | 'happy' | 'worried' | 'shock'; accessory: 'none' | 'cap' | 'glasses' | 'hardhat' | 'beret';
  label: string; amount: string; second?: boolean;
};
const LOOK: Record<SceneId, SceneLook> = {
  S01Hook: {backdrop:'home-office-day', yaw:14, push:1.10, x:360, color:'#D67354', expression:'shock', accessory:'cap', label:'UANG', amount:'Rp'},
  S02Exchange: {backdrop:'bank-vault', yaw:-14, push:1.08, x:360, color:'#D67354', expression:'idle', accessory:'glasses', label:'ALAT TUKAR', amount:'Rp 100.000'},
  S03Work: {backdrop:'startup-office', yaw:12, push:1.11, x:350, color:'#D67354', expression:'happy', accessory:'hardhat', label:'HASIL KERJA', amount:'WAKTU + KEAHLIAN'},
  S04Use: {backdrop:'cafe', yaw:-18, push:1.08, x:350, color:'#D67354', expression:'happy', accessory:'cap', label:'KEBUTUHAN', amount:'MAKAN • BAYAR • SIMPAN'},
  S05Flow: {backdrop:'city-street-night', yaw:18, push:1.12, x:300, color:'#D67354', expression:'idle', accessory:'none', label:'UANG BERPINDAH', amount:'KAMU  →  TOKO'},
  S06Chain: {backdrop:'warehouse', yaw:-16, push:1.09, x:280, color:'#D67354', expression:'idle', accessory:'beret', label:'RANTAI EKONOMI', amount:'PENJUAL → PEMASOK', second:true},
  S07Economy: {backdrop:'mission-control', yaw:13, push:1.12, x:360, color:'#D67354', expression:'happy', accessory:'glasses', label:'EKONOMI', amount:'SEMUA TERHUBUNG'},
  S08Invest: {backdrop:'library', yaw:-12, push:1.10, x:350, color:'#D67354', expression:'worried', accessory:'beret', label:'MASA DEPAN', amount:'SIMPAN • INVESTASI'},
  S09Close: {backdrop:'rooftop-day', yaw:8, push:1.07, x:360, color:'#D67354', expression:'happy', accessory:'cap', label:'KEBEBASAN FINANSIAL', amount:'KELOLA DENGAN BIJAK'}
};

export const MoneyScene: React.FC<{id: SceneId}> = ({id}) => {
  const f = useCurrentFrame();
  const look = LOOK[id];
  const floor = BACKDROPS[look.backdrop].floorY;
  const words = scene(id).words as Array<{text:string; f:number; e?:number}>;
  const speaking = words.some((w) => f >= w.f && f <= (w.e === undefined ? w.f + 5 : w.e));
  const mouthHeight = speaking && Math.floor(f / 3) % 2 === 0 ? 17 : 5;
  const coinX = id === 'S05Flow' || id === 'S06Chain' ? 760 : 750;
  const cardY = id === 'S03Work' ? 760 : 790;
  return (
    <AbsoluteFill>
      <OrbitCamera dur={durOf(id)} yaw={look.yaw} push={look.push} origin={[540, floor]}>
        <Depth z={0}><Backdrop name={look.backdrop} /></Depth>
        <Depth z={0.5}>
          <PopIn at={7}>
            <Paper lift={7}>
              <Slab x={610} y={cardY} w={365} h={205} color="#E9DDBF" shade="#B9A77F" shadeH={0.08} r={8} rot={-4} />
              <Pill x={792} y={cardY + 66} text={look.label} bg={C.ink} color="#F3EEE6" size={29} />
              <Pill x={792} y={cardY + 133} text={look.amount} bg="#2E5D4C" color="#F7F0DF" size={25} />
            </Paper>
          </PopIn>
          <PopIn at={13} seed={id + '-coin'}>
            <Disc x={coinX} y={1120} d={150} color="#D9AA4E" shade="#9C7433" />
            <Pill x={coinX} y={1120} text="Rp" bg="#9C7433" color="#FFF1C9" size={43} />
          </PopIn>
          <Critter x={look.x} y={floor} size={270} color={look.color} shade="#A9553B" expr={look.expression} acc={look.accessory} armR={0.72} armRAngle={-24} armL={0.38} armLAngle={18} phase={2} />
          {look.expression !== 'happy' ? <Slab x={look.x - 13} y={floor - 130} w={26} h={mouthHeight} color={C.ink} r="50%" /> : null}
          {look.second ? <Critter x={835} y={floor} size={205} color="#6E9A83" shade="#456A59" expr="happy" acc="glasses" face={-1} armR={0.3} /> : null}
          <PopIn at={22} seed={id + '-coin2'}>
            <Disc x={540} y={1000} d={78} color="#D9AA4E" shade="#9C7433" />
          </PopIn>
        </Depth>
        <Depth z={1}>
          <Pill x={540} y={575} text={look.label} bg="#F1E7D5" color={C.ink} size={32} rot={-2} />
        </Depth>
      </OrbitCamera>
    </AbsoluteFill>
  );
};
