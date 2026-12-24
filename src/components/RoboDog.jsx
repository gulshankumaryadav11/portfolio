import { useEffect, useRef, useState } from 'react';

const WIDTH = 84;
const SPEED = 55; // pixels per second

const css = `
.robodog-leg { transform-box: fill-box; transform-origin: 50% 0; }
.robodog-walk .robodog-a { animation: robodog-step .5s ease-in-out infinite alternate; }
.robodog-walk .robodog-b { animation: robodog-step .5s ease-in-out infinite alternate-reverse; }
.robodog-walk .robodog-body { animation: robodog-bob .25s ease-in-out infinite alternate; }
.robodog-tail { transform-box: fill-box; transform-origin: 100% 100%; animation: robodog-wag .6s ease-in-out infinite alternate; }
.robodog-jump { animation: robodog-jump .6s ease-out; }
@keyframes robodog-step { from { transform: rotate(22deg); } to { transform: rotate(-22deg); } }
@keyframes robodog-bob { to { transform: translateY(1.5px); } }
@keyframes robodog-wag { from { transform: rotate(-18deg); } to { transform: rotate(18deg); } }
@keyframes robodog-jump { 40% { transform: translateY(-26px); } }
`;

const Leg = ({ x, group }) => (
  <g className={`robodog-leg robodog-${group}`}>
    <rect x={x} y="40" width="6" height="17" rx="3" fill="#6F8AA8" />
    <rect x={x - 1} y="54" width="10" height="5" rx="2.5" fill="#C3D3E3" />
  </g>
);

const RoboDog = () => {
  const boxRef = useRef(null);
  const flipRef = useRef(null);
  const state = useRef({ x: 20, direction: 1, sitUntil: 0, nextSit: 5000 });
  const [hidden, setHidden] = useState(false);
  const [sitting, setSitting] = useState(false);
  const [barking, setBarking] = useState(false);
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (hidden || still) return undefined;
    let frame;
    let last = performance.now();

    const walk = (now) => {
      const dog = state.current;
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Sit down for a moment every few seconds
      if (now > dog.nextSit && now > dog.sitUntil) {
        dog.sitUntil = now + 2200;
        dog.nextSit = now + 7000 + Math.random() * 6000;
      }
      const resting = now < dog.sitUntil;
      setSitting(resting);

      if (!resting) {
        const max = document.documentElement.clientWidth - WIDTH - 8;
        dog.x += SPEED * delta * dog.direction;
        if (dog.x >= max) dog.direction = -1;
        if (dog.x <= 8) dog.direction = 1;
        dog.x = Math.min(Math.max(dog.x, 8), max);
      }

      boxRef.current.style.transform = `translateX(${dog.x}px)`;
      flipRef.current.style.transform = `scaleX(${dog.direction})`;
      frame = requestAnimationFrame(walk);
    };

    frame = requestAnimationFrame(walk);
    return () => cancelAnimationFrame(frame);
  }, [hidden, still]);

  useEffect(() => {
    if (!barking) return undefined;
    const timer = setTimeout(() => setBarking(false), 1200);
    return () => clearTimeout(timer);
  }, [barking]);

  if (hidden) return null;

  return (
    <div
      ref={boxRef}
      className="pointer-events-none fixed bottom-1 left-0 z-40"
      style={{ width: WIDTH, transform: 'translateX(20px)' }}
    >
      <style>{css}</style>

      {barking && (
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#C3D3E3] px-3 py-1 text-xs font-semibold text-[#070C12]">
          Woof!
        </span>
      )}

      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Hide robot dog"
        className="pointer-events-auto absolute -right-1 -top-4 z-10 h-5 w-5 cursor-pointer rounded-full border border-white/20 bg-[#101620] text-xs leading-none text-gray-400 hover:text-white"
      >
        ×
      </button>

      <button
        type="button"
        onClick={() => setBarking(true)}
        aria-label="Pet the robot dog"
        className={`pointer-events-auto block cursor-pointer ${barking ? 'robodog-jump' : ''}`}
      >
        <div ref={flipRef}>
          <svg width={WIDTH} height="62" viewBox="0 0 84 62" className={sitting || still ? '' : 'robodog-walk'}>
            <Leg x={20} group="b" />
            <Leg x={48} group="a" />
            <g className="robodog-body">
              <path className="robodog-tail" d="M17 30 L7 18" stroke="#8AA9C9" strokeWidth="4" strokeLinecap="round" />
              <rect x="14" y="26" width="46" height="20" rx="9" fill="#8AA9C9" />
              <rect x="24" y="31" width="18" height="4" rx="2" fill="#101620" />
              <path d="M56 13 L54 3 L63 10 Z" fill="#6F8AA8" />
              <rect x="51" y="9" width="28" height="23" rx="9" fill="#C3D3E3" />
              <rect x="59" y="15" width="17" height="9" rx="4.5" fill="#05070A" />
              <circle cx="66" cy="19.5" r="2" fill="#8AA9C9" />
              <circle cx="72" cy="19.5" r="2" fill="#8AA9C9" />
              <circle cx="79" cy="27" r="3" fill="#101620" />
            </g>
            <Leg x={26} group="a" />
            <Leg x={54} group="b" />
          </svg>
        </div>
      </button>
    </div>
  );
};

export default RoboDog;
