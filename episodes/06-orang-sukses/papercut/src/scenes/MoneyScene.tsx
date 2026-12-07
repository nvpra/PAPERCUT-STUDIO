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
 S01Hook:{backdrop:'home-office-day',yaw:12,push:1.12,x:330,expression:'happy',label:'PUNYA IMPIAN',amount:'MULAI DARI SEKARANG'},
 S02Budget:{backdrop:'cafe',yaw:-22,push:1.10,x:345,expression:'worried',label:'PERNAH GAGAL',amount:'JANGAN MENYERAH'},
 S03Emergency:{backdrop:'home-office-day',yaw:18,push:1.12,x:330,expression:'idle',label:'BELAJAR LAGI',amount:'PERBAIKI KESALAHAN'},
 S04Assets:{backdrop:'startup-office',yaw:-18,push:1.09,x:300,expression:'happy',label:'TERUS BERUSAHA',amount:'SELANGKAH DEMI SELANGKAH'},
 S05Close:{backdrop:'rooftop-day',yaw:9,push:1.08,x:360,expression:'happy',label:'JANGAN BERHENTI',amount:'BANGUN SUKSESMU'}
};
const wave=(f:number, speed:number, phase=0)=>Math.sin(f/speed+phase);
export const MoneyScene:React.FC<{id:SceneId}> = ({id}) => {
 const f=useCurrentFrame(); const look=LOOK[id]; const floor=BACKDROPS[look.backdrop].floorY;
 const words=planScene(id).words as Array<{text:string;f:number;e?:number}>;
 const speaking=words.some(w=>f>=w.f && f<=(w.e===undefined?w.f+5:w.e));
 const mouthHeight=speaking && Math.floor(f/3)%2===0?17:5;
 const bob=wave(f,7)*9;
 const reach=wave(f,11)*22;
 const cardY=id==='S02Budget'?750:790;
 const isSpend=id==='S02Budget', isSplit=id==='S03Emergency', isHabit=id==='S04Assets', isClose=id==='S05Close';
 return <AbsoluteFill>
  <OrbitCamera dur={durOf(id)} yaw={look.yaw+wave(f,48)*2.5} push={look.push+wave(f,55)*0.018} origin={[540,floor]}>
   <Depth z={0}><Backdrop name={look.backdrop}/></Depth>
   <Depth z={0.5}>
    <PopIn at={4}><Paper lift={7}>
     <Slab x={620+wave(f,31)*13} y={cardY+wave(f,25)*8} w={370} h={210} color="#E9DDBF" shade="#B9A77F" shadeH={0.08} r={8} rot={(isSpend?7:-4)+wave(f,28)*3}/>
     <Pill x={805} y={cardY+65+wave(f,25)*8} text={look.label} bg={C.ink} color="#F3EEE6" size={25}/>
     <Pill x={805} y={cardY+132+wave(f,25)*8} text={look.amount} bg="#2E5D4C" color="#F7F0DF" size={21}/>
    </Paper></PopIn>

    {id==='S01Hook'?<PopIn at={7} seed="dream-coins">
      <Disc x={770+wave(f,13)*34} y={530+wave(f,9)*28} d={118} color="#D9AA4E" shade="#9C7433"/>
      <Pill x={770+wave(f,13)*34} y={530+wave(f,9)*28} text="Rp" bg="#9C7433" color="#FFF1C9" size={34}/>
      <Disc x={920+wave(f,16,1)*24} y={690+wave(f,12,2)*22} d={76} color="#E7C36C" shade="#9C7433"/>
      <Disc x={665+wave(f,18,2)*20} y={700+wave(f,11,1)*19} d={60} color="#E7C36C" shade="#9C7433"/>
    </PopIn>:null}

    {isSpend?<PopIn at={8} seed="spending">
      <Slab x={820+wave(f,5)*20} y={930+Math.max(0,wave(f,4))*95} w={150} h={95} color="#A56F49" shade="#70452F" rot={wave(f,4)*12}/>
      <Pill x={820+wave(f,5)*20} y={930+Math.max(0,wave(f,4))*95} text="KOSONG" bg="#70452F" color="#FFF1E2" size={24}/>
      <Slab x={690+wave(f,7)*60} y={700+((f*13)%270)} w={90} h={42} color="#7DAA78" shade="#47734C" rot={wave(f,5)*35}/>
      <Slab x={940+wave(f,6)*40} y={650+((f*17+80)%320)} w={90} h={42} color="#E7D7A9" shade="#A58F61" rot={wave(f,4,1)*30}/>
      <Disc x={760+wave(f,8)*50} y={820+wave(f,6)*55} d={56} color="#D9AA4E" shade="#9C7433"/>
    </PopIn>:null}

    {isSplit?<PopIn at={8} seed="budget-envelope">
      <Slab x={720+wave(f,15)*12} y={1010} w={165} h={115} color="#E9DDBF" shade="#B9A77F" rot={-8+wave(f,17)*4}/>
      <Pill x={720+wave(f,15)*12} y={1010} text="KEBUTUHAN" bg="#A56F49" color="#FFF1E2" size={19}/>
      <Slab x={900+wave(f,15,1)*12} y={950} w={165} h={115} color="#D8E2C7" shade="#8EA27A" rot={7+wave(f,17,1)*4}/>
      <Pill x={900+wave(f,15,1)*12} y={950} text="TABUNGAN" bg="#2E5D4C" color="#FFF1E2" size={19}/>
      <Disc x={810+wave(f,10)*35} y={780+wave(f,8)*20} d={70} color="#D9AA4E" shade="#9C7433"/>
    </PopIn>:null}

    {isHabit?<PopIn at={8} seed="growing-savings">
      <Slab x={820} y={1040} w={175} h={210} color="#9DBB9A" shade="#527B5B" rot={wave(f,20)*3}/>
      <Slab x={820} y={935+wave(f,9)*8} w={190} h={28} color="#527B5B" shade="#31543D" rot={wave(f,20)*3}/>
      <Disc x={790+wave(f,11)*22} y={900-wave(f,9)*28} d={75} color="#D9AA4E" shade="#9C7433"/>
      <Disc x={865+wave(f,13,1)*18} y={860-wave(f,8)*22} d={58} color="#E7C36C" shade="#9C7433"/>
      <Pill x={820} y={1100} text="MENABUNG" bg="#2E5D4C" color="#FFF1E2" size={22}/>
    </PopIn>:null}

    {isClose?<PopIn at={8} seed="future">
      <Slab x={820} y={1050} w={180} h={230} color="#9DBB9A" shade="#527B5B" rot={wave(f,23)*2}/>
      <Slab x={820} y={935+wave(f,12)*5} w={196} h={26} color="#527B5B" shade="#31543D"/>
      <Disc x={770+wave(f,10)*18} y={900-wave(f,9)*20} d={70} color="#D9AA4E" shade="#9C7433"/>
      <Disc x={855+wave(f,12,1)*15} y={850-wave(f,8)*18} d={58} color="#E7C36C" shade="#9C7433"/>
      <Pill x={820} y={1120} text="MASA DEPAN" bg="#2E5D4C" color="#FFF1E2" size={22}/>
    </PopIn>:null}

    <Critter x={look.x+wave(f,17)*5} y={floor+bob} size={275} color="#D67354" shade="#A9553B" expr={look.expression} acc="cap"
      armR={isSplit||isHabit||isClose?0.95:0.72}
      armRAngle={isSpend?38+reach:isSplit?-38+reach:isClose?-55+reach:-18+reach}
      armL={isSpend?0.72:0.48}
      armLAngle={isSpend?32-reach:isSplit?42-reach:isHabit?-42-reach:18-reach}
      phase={f/7}/>
    {look.expression!=='happy'?<Slab x={look.x-13} y={floor-130+bob} w={26} h={mouthHeight} color={C.ink} r="50%"/>:null}
    {isSpend?<Pill x={look.x+20} y={floor-390+bob} text="WADUH!" bg="#9C493B" color="#FFF1E2" size={25}/>:null}
    {isSplit?<Pill x={look.x+10} y={floor-390+bob} text="ATUR!" bg="#2E5D4C" color="#FFF1E2" size={25}/>:null}
    {isClose?<Pill x={look.x+5} y={floor-390+bob} text="BISA!" bg="#2E5D4C" color="#FFF1E2" size={25}/>:null}
   </Depth>
  </OrbitCamera>
 </AbsoluteFill>;
};
