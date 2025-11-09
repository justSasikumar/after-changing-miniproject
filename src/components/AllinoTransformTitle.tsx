import React, { useEffect, useRef, useState } from 'react';

interface Props {
  className?: string;
  initialPhrase?: string;
  finalWord?: string;
  typeSpeedMs?: number;
  pauseAfterTypingMs?: number;
  transformationDurationMs?: number;
}

const AllinoTransformTitle: React.FC<Props> = ({
  className = '',
  initialPhrase = 'all in one place',
  finalWord = 'ALLINO',
  typeSpeedMs = 80,
  pauseAfterTypingMs = 1500,
  transformationDurationMs = 1500,
}) => {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isFinal, setIsFinal] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const type = async (t: string) => {
      setText('');
      for (let i = 0; i < t.length; i++) {
        if (isCancelled) return;
        setText((prev) => prev + t[i]);
        await wait(typeSpeedMs);
      }
    };

    (async () => {
      await wait(1000);
      await type(initialPhrase);
      await wait(pauseAfterTypingMs);
      if (isCancelled) return;
      setText(finalWord);
      setIsFinal(true);
      containerRef.current?.classList.add('allino-final-state');
      await wait(transformationDurationMs);
      if (isCancelled) return;
      setShowCursor(false);
    })();

    return () => {
      isCancelled = true;
    };
  }, [finalWord, initialPhrase, pauseAfterTypingMs, transformationDurationMs, typeSpeedMs]);

  return (
    <>
      <h1 id="allino-text-container" ref={containerRef} className={`allino-text-container ${className}`}>
        {!isFinal ? (
          <>
            <span id="allino-text-target">{text}</span>{' '}
            {showCursor && <span className="allino-cursor" />}
          </>
        ) : (
          <span className="allino-svg-wrap">
            <svg className="allino-svg" viewBox="0 0 1000 200" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="allino-tri" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="200">
                  <animateTransform attributeName="gradientTransform" type="translate" dur="4s" values="0 -40; 0 40; 0 -40" repeatCount="indefinite" />
                  <stop offset="0%" stopColor="#FF9933" />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#138808" />
                </linearGradient>
                <filter id="allino-wave" x="-20%" y="-50%" width="140%" height="200%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="noise">
                    <animate attributeName="baseFrequency" dur="5s" values="0.006 0.018;0.01 0.024;0.006 0.018" repeatCount="indefinite" />
                  </feTurbulence>
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G">
                    <animate attributeName="scale" dur="5s" values="8;14;8" repeatCount="indefinite" />
                  </feDisplacementMap>
                </filter>
              </defs>
              <text x="50%" y="72%" textAnchor="middle" fontFamily="inherit" fontWeight="900" fontSize="160" filter="url(#allino-wave)" fill="url(#allino-tri)">
                {finalWord}
              </text>
            </svg>
          </span>
        )}
      </h1>
      <style>{`
        .allino-text-container { 
          position: relative; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 1.5rem; 
          font-weight: 400; 
          letter-spacing: 0; 
          transition: all 1.5s ease-in-out; 
          overflow: hidden; 
        }
        .allino-cursor { 
          display: inline-block; 
          width: 3px; 
          height: 1.3rem; 
          background-color: #E5E7EB; 
          margin-left: 5px; 
          animation: allino-blink 1s steps(1) infinite; 
          transition: all 1.5s ease-in-out; 
        }
        @keyframes allino-blink { 50% { opacity: 0; } }

        .allino-final-state { 
          font-size: 7rem; 
          font-weight: 900; 
          letter-spacing: -2px; 
          /* Indian flag tricolor bands with subtle blue glow + sheen */
          background-image:
            linear-gradient(180deg,
              #FF9933 0%, #FF9933 33.33%, /* Saffron */
              #FFFFFF 33.33%, #FFFFFF 66.66%, /* White */
              #138808 66.66%, #138808 100% /* India green */
            ),
            radial-gradient(120% 180% at 50% 50%, rgba(0, 0, 128, 0.15), rgba(0, 0, 128, 0) 60%), /* subtle navy glow */
            linear-gradient(-60deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.18) 100%); /* sheen */
          background-size: 140% 120%, 220% 220%, 300% 300%;
          background-position: 50% 50%, -10% 50%, -60% 50%;
          -webkit-background-clip: text; 
          background-clip: text; 
          color: transparent; 
          animation: allino-flag-wavy 4.5s ease-in-out infinite; 
        }
        .allino-final-state .allino-cursor { display: none; }

        .allino-svg-wrap { display: inline-block; line-height: 1; }
        .allino-svg { width: 100%; height: 1em; display: block; }

        @keyframes allino-move-chaos {
          0% { background-position: 50% 50%, 0% 50%, -50% 50%; }
          50% { background-position: 50% 50%, 50% 50%, 75% 50%; }
          100% { background-position: 50% 50%, 100% 50%, 150% 50%; }
        }

        @keyframes allino-flag-wavy {
          0% {
            background-position: 50% 50%, -12% 50%, -64% 50%;
          }
          12.5% {
            background-position: 48% 49%, -10% 49%, -62% 49%;
          }
          25% {
            background-position: 46% 50%, -8% 50%, -60% 50%;
          }
          37.5% {
            background-position: 48% 51%, -6% 51%, -58% 51%;
          }
          50% {
            background-position: 50% 50%, -4% 50%, -56% 50%;
          }
          62.5% {
            background-position: 52% 49%, -6% 49%, -58% 49%;
          }
          75% {
            background-position: 54% 50%, -8% 50%, -60% 50%;
          }
          87.5% {
            background-position: 52% 51%, -10% 51%, -62% 51%;
          }
          100% {
            background-position: 50% 50%, -12% 50%, -64% 50%;
          }
        }

        @media (max-width: 768px) {
          .allino-text-container { font-size: 1rem; }
          .allino-final-state { font-size: 3.5rem; }
          .allino-cursor { height: 0.8rem; }
        }
      `}</style>
    </>
  );
};

export default AllinoTransformTitle;
