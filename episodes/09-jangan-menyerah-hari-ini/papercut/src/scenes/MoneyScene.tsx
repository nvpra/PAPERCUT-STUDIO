import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../lib/tokens';
import {Backdrop, BACKDROPS, type BackdropName} from '../lib/paper/backdrops';
import {OrbitCamera, Depth} from '../lib/paper/camera';
import {Paper, Slab, Pill, PopIn, Disc} from '../lib/paper/kit';
import {Critter} from '../lib/cast/Critter';
import {scene as planScene, durOf} from '../scene';

type SceneId = 'S01Hook' | 'S02Budget' | 'S03Emergency' | 'S04Assets' | 'S05Close';
type Look = {backdrop:BackdropName;yaw:number;push:number;x:number;expression:'idle'|'happy'|'worried'|'shock';label:string;amount:string;};
const LOOK:Record<SceneId,Look> = {
 S01Hook:{backdrop:'bedroom-day',yaw:10,push:1.10,x:330,expression:'worried',label:'KAMU SEDANG LELAH',amount:'TIDAK APA-APA'},
 S02Budget:{backdrop:'city-street-night',yaw:-22,push:1.12,x:345,expression:'worried',label:'JALAN MENANJAK',amount:'TETAP MELANGKAH'},
 S03Emergency:{backdrop:'city-street-night',yaw:18,push:1.14,x:330,expression:'shock',label:'PERNAH TERJATUH',amount:'BUKAN AKHIR'},
 S04Assets:{backdrop:'home-office-day',yaw:-18,push:1.10,x:300,expression:'happy',label:'MULAI LAGI',amount:'SATU LANGKAH KECIL'},
 S05Close:{backdrop:'rooftop-day',yaw:9,push:1.08,x:360,expression:'happy',label:'JANGAN MENYERAH',amount:'MASA DEPAN MENUNGGU'}
};
const wave=(f:number, speed:number, phase=0)=>Math.sin(f/speed+phase);
export const MoneyScene:React.FC<{id:SceneId}> = ({id}) => {
 const f=useCurrentFrame(); const look=LOOK[id]; const floor=BACKDROPS[look.backdrop].floorY;
 const words=planScene(id).words as Array<{text:string;f:number;e?:number}>;
 const speaking=words.some(w=>f>=w.f && f<=(w.e===undefined?w.f+5:w.e));
 const mouthHeight=speaking && Math.floor(f/3)%2===0?17:5;
 const bob=wave(f,7)*9;
 const reach=wave(f,11)*22;
 const isStruggle=id==='S02Budget', isFall=id==='S03Emergency', isRise=id==='S04Assets', isFinish=id==='S05Close';
 const walk=isStruggle||isRise;
 const walkX=walk?wave(f,8)*34:wave(f,17)*5;
 return <AbsoluteFill>
  <OrbitCamera dur={durOf(id)} yaw={look.yaw+wave(f,48)*2.5} push={look.push+wave(f,55)*0.018} origin={[540,floor]}>
   <Depth z={0}><Backdrop name={look.backdrop}/></Depth>
   <Depth z={0.5}>
    <PopIn at={4}><Paper lift={7}>
     <Slab x={620+wave(f,31)*13} y={790+wave(f,25)*8} w={390} h={210} color="#E9DDBF" shade="#B9A77F" shadeH={0.08} r={8} rot={(isStruggle?7:-4)+wave(f,28)*3}/>
     <Pill x={815} y={855+wave(f,25)*8} text={look.label} bg={C.ink} color="#F3EEE6" size={24}/>
     <Pill x={815} y={925+wave(f,25)*8} text={look.amount} bg="#2E5D4C" color="#F7F0DF" size={21}/>
    </Paper></PopIn>
    {id==='S01Hook'?<PopIn at={7} seed="rainy-window">
      <Slab x={790+wave(f,13)*18} y={560+wave(f,9)*12} w={150} h={210} color="#9AAFC0" shade="#647C91" rot={wave(f,18)*2}/>
      <Slab x={790} y={560} w={12} h={210} color="#E9DDBF" shade="#B9A77F"/>
      <Disc x={910+wave(f,11)*16} y={470+wave(f,9)*13} d={46} color="#A9B7C4" shade="#647C91"/>
    </PopIn>:null}
    {isStruggle?<PopIn at={8} seed="road-obstacles">
      <Slab x={720+wave(f,7)*24} y={1030+Math.max(0,wave(f,5))*24} w={150} h={100} color="#9A8877" shade="#625347" rot={wave(f,6)*8}/>
      <Slab x={900+wave(f,8)*20} y={930+Math.max(0,wave(f,4))*30} w={120} h={85} color="#B8A58D" shade="#766653" rot={wave(f,5)*7}/>
      <Pill x={815} y={780} text="TERUS MAJU" bg="#2E5D4C" color="#FFF1E2" size={22}/>
    </PopIn>:null}
    {isFall?<PopIn at={8} seed="broken-steps">
      <Slab x={720+wave(f,10)*18} y={1010} w={180} h={72} color="#A98C72" shade="#70543F" rot={-10+wave(f,12)*4}/>
      <Slab x={900+wave(f,9)*16} y={940} w={145} h={65} color="#C0A88C" shade="#80664D" rot={8+wave(f,11)*4}/>
      <Disc x={810+wave(f,8)*22} y={780+wave(f,7)*15} d={65} color="#D9AA4E" shade="#9C7433"/>
      <Pill x={815} y={700} text="COBA LAGI" bg="#2E5D4C" color="#FFF1E2" size={22}/>
    </PopIn>:null}
    {isRise?<PopIn at={8} seed="growing-light">
      <Slab x={820} y={1040} w={170} h={205} color="#9DBB9A" shade="#527B5B" rot={wave(f,20)*3}/>
      <Slab x={820} y={935+wave(f,9)*8} w={190} h={28} color="#527B5B" shade="#31543D" rot={wave(f,20)*3}/>
      <Disc x={790+wave(f,11)*22} y={900-wave(f,9)*28} d={75} color="#E7C36C" shade="#9C7433"/>
      <Pill x={820} y={1100} text="LANGKAH KECIL" bg="#2E5D4C" color="#FFF1E2" size={21}/>
    </PopIn>:null}
    {isFinish?<PopIn at={8} seed="sunrise-finish">
      <Disc x={820+wave(f,20)*12} y={450+wave(f,17)*8} d={155} color="#E7C36C" shade="#B18A3F"/>
      <Slab x={820} y={1050} w={180} h={230} color="#9DBB9A" shade="#527B5B" rot={wave(f,23)*2}/>
      <Pill x={820} y={1120} text="TERUS BERJUANG" bg="#2E5D4C" color="#FFF1E2" size={21}/>
    </PopIn>:null}
    <Critter x={look.x+walkX} y={floor+bob} size={275} color="#D67354" shade="#A9553B" expr={look.expression} acc="cap"
      armR={isFall||isRise||isFinish?0.95:0.72}
      armRAngle={isFall?-38+reach:isFinish?-55+reach:-18+reach}
      armL={isStruggle?0.72:0.48}
      armLAngle={isStruggle?32-reach:isFall?42-reach:isRise?-42-reach:18-reach}
      phase={f/7}/>
    {look.expression!=='happy'?<Slab x={look.x+walkX-13} y={floor-130+bob} w={26} h={mouthHeight} color={C.ink} r="50%"/>:null}
    {isFall?<Pill x={look.x+walkX+10} y={floor-390+bob} text="BANGKIT!" bg="#2E5D4C" color="#FFF1E2" size={25}/>:null}
    {isFinish?<Pill x={look.x+walkX+5} y={floor-390+bob} text="BISA!" bg="#2E5D4C" color="#FFF1E2" size={25}/>:null}
   </Depth>
  </OrbitCamera>
 </AbsoluteFill>;
};
