// 决斗台的矢量图层。所有纹样使用本地几何，不请求图片、也不占用对局随机数。
import React, { memo } from 'react';
import { IMPACT_MS } from './fx.js';

const strokes = {
  restart: 'M3 4v6h6 M3.5 10a9 9 0 1 1 1.4 7',
  sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  mute: 'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
  music: 'M9 17.5V5l12-2v12 M9 9l12-2 M9 17.5a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0 M21 15a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0',
  silent: 'M9 17.5V9M9 5l12-2v11 M14 8l7-1 M9 17.5a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0 M14 15q-1 4 4 3 M2 2l20 20',
  book: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14 M5 9l4 .5 M15 9.5l4-.5',
  cards: 'M7 6l12-3 3 16-12 2z M4 7l-2 11 4 1 M14 9l3 2-1.8 3.8-3-2z',
  deck: 'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  grave: 'M3 21h18 M5 18V9a7 7 0 0 1 14 0v9z M12 6v8 M9 9h6',
  log: 'M5 6a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v2h-4 M18 18a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-2h11v2a2.5 2.5 0 0 0 5 0V6q0-3 2-3 M5 16V6 M9 8h5 M9 12h3',
  hand: 'M2 9l4 11 2-.8 M6 5l5 14 2-.7 M12 5l8-2 3 15-8 2z',
  sword: 'M8 13L18 3l4-1-1 5-10 10 M5 11l8 8 M9 15l-6 6 M2 20l2 2',
  shield: 'M12 2l9 4c0 8-3 13-9 16-6-3-9-8-9-16z M12 6v11',
  battle: 'M9 8L5 4 2 3l1 4 13 12 M15 16l6 6 M14 20l6-6 M3 22l6-6 M4 14l6 6 M7 17L20 5l1-3-4 1L6 14',
  next: 'M4 6l7 6-7 6 M12 6l7 6-7 6 M21 5v14',
  aim: 'M12 2v5 M12 17v5 M2 12h5 M17 12h5 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 5 2q-2 1-2 3 M12 17h.01',
  star: 'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',
  close: 'M5 5l14 14M19 5L5 19',
};

export function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={strokes[name]} /></svg>;
}

export function Compass() {
  return (
    <svg className="compass" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="32" cy="32" r="22" strokeDasharray="31 3.56" />
      <path d="M32 3 61 32 32 61 3 32zM15 15l17 9 17-9-9 17 9 17-17-9-17 9 9-17z" opacity=".72" />
      {[0,90,180,270].map(a => <g key={a} transform={`rotate(${a} 32 32)`}>
        <path d="M32 1 38 26 32 32 26 26z" fill="#a4773d" /><path d="M32 1v31l-6-6z" fill="#fff1b5" />
      </g>)}
      <path d="m32 21 8 11-8 11-8-11z" fill="#101a2b"/><path d="m32 26 4 6-4 6-4-6z" fill="#84f7ff" stroke="#dcffff" />
    </svg>
  );
}

// 分面的双阵营徽章：夜冠与光翼。
export function Crest({ dark = false }) {
  return (
    <svg className="crest" viewBox="0 0 88 82" aria-hidden="true">
      <path fill="#101320" stroke="currentColor" d="M44 2 78 20 76 59 44 80 12 59 10 20Z"/>
      <path fill="currentColor" opacity=".28" d="M44 7 73 23 70 56 44 74 18 56 15 23Z"/>
      {[1,-1].map(f => <g key={f} transform={`translate(44 0) scale(${f} 1)`}>
        {dark ? <>
          <path d="M0 72 20 55l9-25L40 5 19 19 11 33 0 17" fill="#3b1731" stroke="#fa986b"/>
          <path d="M40 5 21 22 12 42l15-10zM34 32 20 46 15 61l9-7z" fill="currentColor"/>
          <path d="M0 22 18 40 10 64 0 73" fill="#201633" stroke="#ffcf92"/>
          <path d="M0 64 4 34 0 11 14 36 0 45" fill="currentColor"/>
          <path d="M4 48 18 41 14 48 7 51z" fill="#ffedbb"/>
        </> : <>
          <path d="M0 72 14 63 24 47 40 13 20 23 12 34 0 21" fill="#073358" stroke="#8ff8ff"/>
          <path d="M41 9 30 32 10 43 18 27zM36 34 26 46 11 51 17 42zM28 49 17 60 7 63 12 54z" fill="currentColor"/>
          <path d="M41 9 17 33 12 43 18 26zM0 72 0 20 12 38 6 55z" fill="#e3fcff"/>
          <path d="M1 42 12 35 10 45 3 48z" fill="#076181"/>
          <path d="M0 5 5 24 0 34" fill="#ffe39d"/>
        </>}
      </g>)}
    </svg>
  );
}

// 左右晶簇对应远、近景。刻度、椭圆轨道和消失点共用同一个坐标系。
function Spire({ x, y, size, tilt }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${size})`}>
      <path d="M0 -90 16 0 0 29 -19 -12Z" fill="currentColor" stroke="currentColor"/>
      <path d="M0 -90 -5 -14 -19 -12Z" fill="#fff" opacity=".68"/>
      <path d="M0 -90 16 0 -5 -14Z" fill="#1e2854" opacity=".65"/>
      <path d="M16 0 0 29 -5 -14Z" fill="#070f22" opacity=".9"/>
      <path d="M0 -90 -5 -14 0 29 -19 -12 16 0" stroke="#eeffff" opacity=".6" fill="none"/>
    </g>
  );
}

export const Orrery = memo(function Orrery() {
  return (
    <svg className="orrery" viewBox="0 0 1080 500" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="axis" x2="0" y2="1"><stop stopColor="#ff7c9b"/><stop offset=".5" stopColor="#ffe2a7"/><stop offset="1" stopColor="#4befff"/></linearGradient>
        <linearGradient id="vanish" x2="0" y2="1"><stop stopColor="#825483"/><stop offset=".45" stopColor="#716fa7"/><stop offset="1" stopColor="#469bd5"/></linearGradient>
        <path id="spark" d="M0-6 1-1 5 0 1 1 0 6-1 1-5 0-1-1Z"/>
      </defs>
      <g fill="none" stroke="url(#vanish)" strokeWidth="1" opacity=".24">
        {Array.from({length: 21}, (_,i) => <path key={i} d={`M${540+(i-10)*45} 0L${540+(i-10)*79} 500`}/>)}
        {[24,63,113,174,250,344,463].map(y => <path key={y} stroke="#8597dc" opacity=".58" d={`M0 ${y}h1080`}/>)}
      </g>
      <g transform="translate(540 250) scale(1 .57)" fill="none" stroke="url(#axis)" opacity=".41">
        {[202,254,268,346,352,405,495,505,626].map(r => <circle key={r} r={r} />)}
        <circle r="339" strokeWidth="9" strokeDasharray="1 11"/>
        <circle r="488" strokeWidth="4" strokeDasharray="3 9"/>
        <circle r="398" strokeWidth="2" strokeDasharray="128 11"/>
        <path d="M0-401 345 200H-345ZM0 401 345-200H-345Z" opacity=".52"/>
        {Array.from({length:24},(_,i) => <path key={i} transform={`rotate(${15*i})`} d="M0 352v19l-5 7 5 9 5-9-5-7M0 404v13"/>) }
      </g>
      {[1,-1].map(dir => <g key={dir} transform={`translate(${dir === 1 ? 0 : 1080} 0) scale(${dir} 1)`}>
        <path d="M0 0H203L96 205 0 227ZM0 500H134L46 322 0 280Z" fill="#070c1e" opacity=".55" />
        <path d="M222 0 118 201 0 232M187 0 88 196 0 217M0 268 66 295 166 500M0 283 40 302 139 500" stroke="url(#axis)" opacity=".5" fill="none"/>
        <g color="#ff698e" className="shards">
          <Spire x={71} y={166} size={1.12} tilt={22}/><Spire x={104} y={166} size={.51} tilt={40}/><Spire x={39} y={139} size={.47} tilt={-7}/>
        </g>
        <g color="#3bdcfa" className="shards">
          <Spire x={60} y={405} size={1.18} tilt={-12}/><Spire x={87} y={421} size={.66} tilt={19}/><Spire x={24} y={427} size={.55} tilt={-20}/>
        </g>
        <g stroke="#eed197" fill="none">
          <path d="M0 250H518M0 243h92l12 7-12 7H0M146 250l17-5 58 5-58 5zM330 250l127-6 23 6-23 6z" opacity=".54"/>
          <path d="M516 245 435 229 474 243 411 235 492 250M516 255 435 271 474 257 411 265 492 250" fill="#aa7b42" opacity=".82"/>
          <path d="M0 250 40 246 71 250 40 254zM101 250l12-5 12 5-12 5zM316 250l6-4 6 4-6 4z" fill="#eed197"/>
        </g>
      </g>)}
      {Array.from({length: 126}, (_,i) => <use key={i} href="#spark" fill={i%3 ? '#b0efff' : '#ffe6a4'} opacity={.2+(i%6)/10} transform={`translate(${(i*313+32)%1080} ${(i*i*17+53*i)%499}) scale(${i%8 === 0 ? .84 : .26})`}/>)}
    </svg>
  );
});

// 不是卡图复刻：同族共用一个灵体轮廓，属性决定晶面反光。背景翼与前景装甲分层运动。
const forms = {
  drake: ['Dragon', 'Wyrm', 'Dinosaur', 'Reptile', 'Sea Serpent', 'Thunder'],
  kestrel: ['Fairy', 'Winged Beast', 'Spellcaster', 'Psychic', 'Illusion'],
  sentinel: ['Machine', 'Insect', 'Cyberse', 'Rock'],
  tide: ['Fish', 'Aqua', 'Plant'],
  fang: ['Beast', 'Beast-Warrior', 'Fiend', 'Zombie'],
};
const formByRace = Object.fromEntries(Object.entries(forms).flatMap(([shape, races]) => races.map(r => [r, shape])));
const tones = { DARK: '#bb8bff', LIGHT: '#ffd673', EARTH: '#87e8a1', WATER: '#51caff', FIRE: '#ff7746', WIND: '#43f5d5' };

// 以中轴为原点，左右两片翼甲共享结构，减少路径重复。
function Pair({ children }) {
  return <>{children}<g transform="scale(-1 1)">{children}</g></>;
}

function Drake() {
  return <>
    <g className="pinions"><Pair>
      <path d="M6 67 25 21 70 4 54 25 61 52 43 41 44 63 29 55 12 84Z"/>
      <path className="mid" d="M14 61 31 26 60 12 48 24 56 45 38 34 40 52 29 45Z"/>
      <path className="lit" d="M7 67 25 21 70 4 31 26ZM30 26 44 55 36 31Z"/>
      <path className="ice" d="M23 29 25 21 66 5 33 21Z"/>
    </Pair></g>
    <path d="M-32 93Q-50 62-19 37L-37 15-4 28 21 45 4 61 22 82 39 76 19 98Z"/>
    <path className="mid" d="M-31 90-52 75-31 74-42 56-27 62-31 45-16 54-11 81Z"/>
    <path className="lit" d="M-16 53-33 62-16 61-32 77-11 70-20 96-4 90 1 71Z"/>
    <path className="gold" d="M7 60-6 70 7 68-6 80 14 78 2 90 23 87 10 96-11 96-5 62Z"/>
    <g className="visage">
      <path d="M-4 19-23 1-13 22-38 12-23 34-37 37-15 46-19 60 4 54 24 68 43 58 19 56 6 45 34 52 36 61 50 50 47 40 30 34 17 17Z"/>
      <path className="lit" d="M-7 24-31 17-15 32-29 38-7 41-14 53 1 46 17 37 39 48 49 44 25 33 13 20Z"/>
      <path className="ice" d="M-9 20-21 3-4 19 29 12 13 24-10 29 0 24ZM15 29 46 39 27 37Z"/>
      <path className="ink" d="M-6 30 21 34 12 41 3 39ZM39 41l6 1-4 3Z"/>
      <path className="eye" d="M2 33 16 36 9 38ZM21 49l6 2-1 6ZM30 51l5 1-1 6Z"/>
      <path className="gold" d="M6 25 13 14 18 18ZM-9 38-34 23-17 40Z"/>
    </g>
  </>;
}

function Kestrel() {
  return <>
    <g className="pinions"><Pair>
      <path d="M1 63 22 16 21 34 44 9 38 30 70 2 58 35 39 45 64 37 42 60 53 57 32 76 6 82Z"/>
      <path className="ice" d="M18 52 44 9 37 30ZM22 55 70 2 55 32 30 45ZM30 54 62 39 43 56Z"/>
      <path className="lit" d="M8 66 63 14 36 49 56 43 27 66 47 59 28 76 8 80Z"/>
      <path className="gold" d="M7 63 29 45 25 56 11 66 29 62 14 73Z"/>
    </Pair></g>
    <Pair>
      <path d="M0 99 26 74 13 46 3 25 0 16Z"/>
      <path className="mid" d="M0 96 19 74 9 50 0 58Z"/>
      <path className="lit" d="M0 94 15 64 0 76Z"/>
      <path className="ice" d="M0 71 14 55 6 53 0 64Z"/>
    </Pair>
    <g className="visage"><Pair>
      <path d="M0 10 20 26 12 53 0 63Z"/>
      <path className="lit" d="M0 3 9 27 26 13 17 35 0 44Z"/>
      <path className="ice" d="M0 44 27 18 15 38 4 43 0 56ZM0 17 5 29 0 37Z"/>
      <path className="eye" d="M5 44 15 40 11 46Z"/>
      <path className="gold" d="M0 44 6 49 0 61Z"/>
    </Pair></g>
  </>;
}

function Sentinel() {
  return <>
    <g className="pinions"><Pair>
      <path d="M21 56 30 19 54 4 49 30 63 39 63 62 46 82 34 76 51 55 37 43Z"/>
      <path className="mid" d="M25 49 33 23 51 7 42 32 56 43 33 37ZM36 75 54 53 60 60 46 78Z"/>
      <path className="lit" d="M33 20 52 7 29 38ZM48 38 60 42 60 55Z"/>
      <path className="gold" d="M43 69 55 53 58 61 46 76Z"/>
    </Pair></g>
    <Pair>
      <path d="M0 6 26 29 20 45 40 58 21 80 0 98Z"/>
      <path className="mid" d="M0 14 25 31 34 13 20 44 0 49ZM0 53 33 60 25 73 0 91Z"/>
      <path className="lit" d="M0 17 6 4 10 30 20 36 0 34ZM22 44 34 56 9 52ZM7 82 38 55 25 76Z"/>
      <path className="ice" d="M0 18 17 32 0 28ZM0 43 22 39 5 48ZM16 68 36 57 24 69Z"/>
      <path className="gold" d="M0 58 9 65 0 78Z"/>
    </Pair>
    <circle className="eye" cy="41" r="5"/>
  </>;
}

function Tide() {
  return <>
    <g className="pinions"><Pair>
      <path d="M4 67Q37 58 65 12L59 42 43 53 62 51Q42 75 12 81Z"/>
      <path className="lit" d="M18 64Q48 46 63 17L54 43ZM14 73 56 55 39 69Z"/>
      <path className="ice" d="M20 61 55 35 45 47Z"/>
    </Pair></g>
    <path d="M-54 10-36 27-36 11-16 35-22 50Q-37 80 10 72L0 34 19 23 12 6Q43 25 31 48L45 69 15 94Q-57 99-42 49Z"/>
    <path className="lit" d="M-51 16-31 40-25 47Q-46 84 21 81-48 101-39 51ZM16 9 30 28 28 44 6 46 26 32Z"/>
    <path className="ice" d="M-41 28-21 41-27 29ZM-32 83Q-13 92 33 76L8 91-17 89Z"/>
    <g className="visage">
      <path d="M-16 40 11 28 32 38 53 22 40 50 47 57 32 72 0 70-13 57-27 20Z"/>
      <path className="mid" d="M-20 28 9 48 21 25 27 48 51 25 33 56 11 59Z"/>
      <path className="lit" d="M8 62-15 42-7 55 7 66 31 68 42 60Z"/>
      <path className="eye" d="M-5 46 10 55-1 53ZM26 56l13-10-5 8Z"/>
      <path className="gold" d="M18 51 12 36 24 8Z"/>
    </g>
  </>;
}

function Fang() {
  return <>
    <Pair>
      <path d="M0 97 21 94 18 85 47 87 35 71 63 65 44 51 55 36 33 37 40 4 12 27 0 19Z"/>
      <path className="mid" d="M6 95 38 83 25 68 55 65 34 55 47 39 22 51 1 75Z"/>
      <path className="lit" d="M20 84 39 82 28 74ZM19 71 53 64 39 61ZM32 45 53 32 38 50Z"/>
      <path className="gold" d="M4 91 10 78 26 73 15 83Z"/>
    </Pair>
    <g className="visage"><Pair>
      <path d="M0 23 16 28 41 4 32 49 26 66 0 85Z"/>
      <path className="lit" d="M0 12 13 37 40 6 29 42 9 56 0 48Z"/>
      <path className="ice" d="M0 42 6 35 0 18ZM5 51 40 8 20 41ZM6 60 29 53 21 69 0 82Z"/>
      <path className="eye" d="M6 55 24 46 16 55Z"/>
      <path className="ink" d="M0 63 8 64 0 72ZM12 72 23 58 17 70Z"/>
    </Pair></g>
  </>;
}

function Knight() {
  return <>
    <Pair>
      <path d="M0 98 29 90 34 67 56 71 48 48 58 29 23 38 0 34Z"/>
      <path className="lit" d="M22 45 56 31 45 50 52 65 27 55ZM0 79 29 65 17 92 0 97Z"/>
      <path className="ice" d="M22 45 55 31 43 42 35 46 51 64ZM0 75 27 65 9 79Z"/>
      <path className="gold" d="M0 82 8 87 0 98ZM26 61 41 57 33 77Z"/>
    </Pair>
    <g className="visage"><Pair>
      <path d="M0 9 19 21 22 53 0 69Z"/>
      <path className="mid" d="M0 14 17 24 20 40 0 35ZM0 63 19 46 17 56Z"/>
      <path className="lit" d="M0 5 8 26 27 12 19 39 0 46Z"/>
      <path className="gold" d="M0 45 31 7 22 34Z"/>
      <path className="ice" d="M0 1 5 25 0 35ZM0 51 3 55 0 69Z"/>
      <path className="eye" d="M2 46 18 42 7 50Z"/>
    </Pair></g>
    <path className="ice" d="M-39 6-30 27-42 79-49 72Z"/>
    <path className="gold" d="M-42 83-65 60-43 73-20 68-44 89Z"/>
  </>;
}

const models = { drake: Drake, kestrel: Kestrel, sentinel: Sentinel, tide: Tide, fang: Fang, knight: Knight };

export const Spirit = memo(function Spirit({ card }) {
  const shape = formByRace[card.race] || 'knight';
  const Model = models[shape];
  return (
    <svg className="spirit" aria-hidden="true" data-form={shape} viewBox="-72 -3 144 106"
      style={{ '--tone': tones[card.attribute] || '#ffc875' }}>
      <Model />
    </svg>
  );
});

export function Strike({ trace, mine }) {
  const { x, y, dx, dy } = trace;
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  return (
    <svg className="strike" aria-hidden="true" style={{ color: mine ? 'var(--mine)' : 'var(--foe)', '--impact': `${IMPACT_MS}ms` }}>
      <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${Math.hypot(dx, dy) / 100} 1)`}>
        <g className="beam">
          <path fill="currentColor" d="M0 0 94-13 100 0 94 13Z M10-6 82-22 67-15ZM9 11 72 22 66 16Z"/>
          <path fill="white" d="M0 0 96-6 100 0 96 6Z"/>
        </g>
      </g>
      <g transform={`translate(${x + dx} ${y + dy})`}>
        <g className="impact" fill="currentColor">
          <circle r="55" fill="none" stroke="currentColor" strokeWidth="3"/>
          {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${i*26})`} d={`M-6 20L0 ${65+i*47%73} 4 32Z`} />)}
          <path fill="white" d="M-86 5-11-8-31-69 5-16 107-81 21-1 72 9 9 12 25 84-8 17-108 77-19 1Z"/>
        </g>
      </g>
    </svg>
  );
}
