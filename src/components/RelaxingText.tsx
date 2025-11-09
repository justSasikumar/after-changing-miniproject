import React from 'react';

interface RelaxingTextProps {
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

/**
 * RelaxingText
 * - Reusable animated gradient text with soft, relaxing colors.
 * - Self-contained styles via an inline <style> tag (no Tailwind config changes required).
 * - Works with any element tag via the `as` prop (defaults to h1).
 */
const RelaxingText: React.FC<RelaxingTextProps> = ({ children, as: Tag = 'h1', className = '' }) => {
  return (
    <>
      <Tag className={`rtx-text ${className}`}>
        {children}
      </Tag>
      <style>{`
        /* RelaxingText component styles */
        .rtx-text {
          /* Base: transparent text with background clipped to text */
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;

          /* Layered gradients: soft colors + subtle shimmer highlights */
          --rtx-colors: linear-gradient(120deg, rgba(96,165,250,1), rgba(192,132,252,1), rgba(74,222,128,1)); /* from-blue-400 via-purple-400 to-green-400 */
          --rtx-soft-radial: radial-gradient(120% 180% at 10% 20%, rgba(255,255,255,0.25), rgba(255,255,255,0) 40%);
          --rtx-sheen: linear-gradient( -60deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.18) 100% );

          background-image: var(--rtx-colors), var(--rtx-soft-radial), var(--rtx-sheen);
          background-size: 200% 200%, 300% 300%, 400% 400%;
          background-position: 0% 50%, 0% 50%, -50% 50%;

          /* Gentle motion */
          animation: rtx-move 16s ease-in-out infinite;
        }

        @keyframes rtx-move {
          0% {
            background-position: 0% 50%, 0% 50%, -50% 50%;
          }
          50% {
            background-position: 100% 50%, 50% 50%, 150% 50%;
          }
          100% {
            background-position: 0% 50%, 100% 50%, 300% 50%;
          }
        }
      `}</style>
    </>
  );
};

export default RelaxingText;
