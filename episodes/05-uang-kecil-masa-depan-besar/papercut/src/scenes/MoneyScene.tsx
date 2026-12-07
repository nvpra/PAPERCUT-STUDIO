import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {C} from '../lib/tokens';
import {Backdrop, BACKDROPS, type BackdropName} from '../lib/paper/backdrops';
import {OrbitCamera, Depth} from '../lib/paper/camera';
import {Paper, Slab, Pill, PopIn, Disc} from '../lib/paper/kit';
import {Critter} from '../lib/cast/Critter';
import {scene as planScene, durOf} from '../scene';

type SceneId = 'S01Hook' | 'S02Budget' | 'S03Emergency' | 'S04Assets' | 'S05Close';
type Look = {backdrop:BackdropName;yaw:number;push:number;x:number;color:string;expression:'idle'|'happy'|'worried'|'shock';accessory:'none'|'cap'|'glasses'|'hardhat'|'beret';label:string;amount:string;};
const LOOK:Record<SceneId,Look> = {
 S01Hook:{backdrop:'home-office-day',yaw:12,push:1.12,x:330,color:'#D67354',expression:'shock',accessory:'cap',label:'PENGHASILAN BESAR?',amount:'APA HARUS KAYA DULU?'},
 S02Budget:{backdrop:'cafe',yaw:-22,push:1.10,x:345,color:'#D67354',expression:'worried',accessory:'glasses',label:'UANG CEPAT HABIS',amount:'TANPA CATATAN'},
 S03Emergency:{backdrop:'bank-vault',yaw:18,push:1.12,x:330,color:'#D67354',expression:'idle',accessory:'hardhat',label:'BAGI PENGHASILAN',amount:'KEBUTUHAN • TABUNGAN'},
 S04Assets:{backdrop:'startup-office',yaw:-18,push:1.09,x:300,color:'#D67354',expression:'happy',accessory:'beret',label:'KEBIASAAN KECIL',amount:'HASIL BESAR'},
 S05Close:{backdrop:'rooftop-day',yaw:9,push:1.08,x:360,color:'#D67354',expression:'happy',accessory:'cap',label:'MULAI SEKARANG',amount:'ATUR UANGMU'}
};
export const MoneyScene:React.FC<{id:SceneId}> = ({id}) => {
 const f=useCurrentFrame(); const look=LOOK[id]; const floor=BACKDROPS[look.backdrop].floorY;
 const words=planScene(id).words as Array<{text:string;f:number;e?:number}>;
 const speaking=words.some(w=>f>=w.f && f<=(w.e===undefined?w.f+5:w.e));
 const mouthHeight=speaking && Math.floor(f/3)%2===0?17:5;
 const bob= Math.sin(f/8)*7;
 const cardY=id==='S02Budget'?750:790;
 return <AbsoluteFill>
  <OrbitCamera dur={durOf(id)} yaw={look.yaw} push={look.push} origin={[540,floor]}>
   <Depth z={0}><Backdrop name={look.backdrop}/></Depth>
   <Depth z={0.5}>
    <PopIn at={5}><Paper lift={7}>
     <Slab x={620} y={cardY} w={370} h={210} color="#E9DDBF" shade="#B9A77F" shadeH={0.08} r={8} rot={id==='S02Budget'?7:-4}/>
     <Pill x={805} y={cardY+65} text={look.label} bg={C.ink} color="#F3EEE6" size={25}/>
     <Pill x={805} y={cardY+132} text={look.amount} bg="#2E5D4C" color="#F7F0DF" size={21}/>
    </Paper></PopIn>
    <PopIn at={12} seed={id+'-coin'}>
     <Disc x={id==='S04Assets'?760:750} y={1100+bob} d={id==='S02Budget'?115:145} color="#D9AA4E" shade="#9C7433"/>
     <Pill x={750} y={1100+bob} text="Rp" bg="#9C7433" color="#FFF1C9" size={40}/>
    </PopIn>
    <Critter x={look.x} y={floor} size={275} color={look.color} shade="#A9553B" expr={look.expression} acc={look.accessory} armR={id==='S03Emergency'?0.95:0.72} armRAngle={id==='S02Budget'?55:-24} armL={0.42} armLAngle={id==='S04Assets'?-35:18} phase={id==='S02Budget'?7:2}/>
    {look.expression!=='happy'?<Slab x={look.x-13} y={floor-130} w={26} h={mouthHeight} color={C.ink} r="50%"/>:null}
    {id==='S02Budget'?<PopIn at={18} seed="empty-wallet"><Slab x={810} y={1030} w={150} h={100} color="#A56F49" shade="#70452F" rot={-12}/><Pill x={810} y={1030} text="KOSONG" bg="#70452F" color="#FFF1E2" size={24}/></PopIn>:null}
    {id==='S03Emergency'?<PopIn at={20} seed="envelopes"><Slab x={770} y={970} w={155} h={95} color="#D9C69A" shade="#A58F61" rot={-8}/><Pill x={770} y={970} text="TABUNGAN" bg="#2E5D4C" color="#FFF1E2" size={20}/></PopIn>:null}
    {id==='S04Assets'?<PopIn at={22} seed="growth"><Disc x={860} y={900} d={95} color="#D9AA4E" shade="#9C7433"/><Pill x={860} y={900} text="+" bg="#2E5D4C" color="#FFF1E2" size={42}/></PopIn>:null}
   </Depth>
  </OrbitCamera>
 </AbsoluteFill>;
};
