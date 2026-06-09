import { motion } from 'motion/react';

interface InAmigosLogoProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export default function InAmigosLogo({ size = 40, className = '', animate = true }: InAmigosLogoProps) {
  // Helper to calculate coordinates dynamically on a 100x100 canvas
  const getCoord = (angleDeg: number, radius: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = 50 + radius * Math.cos(angleRad);
    const y = 50 + radius * Math.sin(angleRad);
    return {
      x: parseFloat(x.toFixed(2)),
      y: parseFloat(y.toFixed(2))
    };
  };

  // Dimensions
  const rOuter = 45;
  const rValley = 22;
  const rHead = 28;
  const headRadius = 4.8;

  // Outer angles for the 5 points of the star
  const outerAngles = [-90, -18, 54, 126, 198];
  // Valley angles (where heads sit)
  const valleyAngles = [-126, -54, 18, 90, 162];

  // Specific brand colors for the sectors
  const colors = [
    '#E55B2E', // Orange (Top-Left)
    '#1B81C4', // Blue (Top-Right)
    '#962888', // Purple (Right)
    '#129E57', // Green (Bottom)
    '#F9BD15'  // Yellow (Left)
  ];

  // Path generator for each sector
  const getSectorPath = (index: number) => {
    const angleA = outerAngles[index];
    const angleValley = valleyAngles[(index + 1) % 5];
    const angleB = outerAngles[(index + 1) % 5];

    const pA = getCoord(angleA, rOuter);
    const pV = getCoord(angleValley, rValley);
    const pB = getCoord(angleB, rOuter);

    // Control points for a curved, organic look representing arms holding hands
    const c1 = {
      x: 50 + (rOuter + rValley) * 0.44 * Math.cos((((angleA + angleValley) / 2) * Math.PI) / 180),
      y: 50 + (rOuter + rValley) * 0.44 * Math.sin((((angleA + angleValley) / 2) * Math.PI) / 180),
    };
    const c2 = {
      x: 50 + (rOuter + rValley) * 0.44 * Math.cos((((angleValley + angleB) / 2) * Math.PI) / 180),
      y: 50 + (rOuter + rValley) * 0.44 * Math.sin((((angleValley + angleB) / 2) * Math.PI) / 180),
    };

    return `M 50 50 L ${pA.x} ${pA.y} Q ${c1.x} ${c1.y} ${pV.x} ${pV.y} Q ${c2.x} ${c2.y} ${pB.x} ${pB.y} Z`;
  };

  // Generate 10-point cog/sun shape for the center white circle
  const getCentralCogPath = (rOut: number, rIn: number) => {
    let path = '';
    for (let i = 0; i < 10; i++) {
      const angleOuter = -90 + i * 36;
      const angleInner = -90 + i * 36 + 18;
      const pOuter = getCoord(angleOuter, rOut);
      const pInner = getCoord(angleInner, rIn);

      if (i === 0) {
        path += `M ${pOuter.x} ${pOuter.y} L ${pInner.x} ${pInner.y}`;
      } else {
        path += ` L ${pOuter.x} ${pOuter.y} L ${pInner.x} ${pInner.y}`;
      }
    }
    path += ' Z';
    return path;
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.75, rotate: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1], // Custom overshoot bezier curve
        delay: 0.1,
        staggerChildren: 0.08
      }
    }
  };

  const sectorVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ width: size, height: size }}
      initial={animate ? 'hidden' : 'visible'}
      animate="visible"
      variants={containerVariants}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Render 5 human body sectors */}
        {colors.map((color, idx) => {
          // Adjust indices to match correct colors with correct orientation
          // Orange is Sector 4 (top-left) in standard mapping
          // We shift the color array to align beautifully
          const colorMap = [
            colors[1], // Blue (top-right point)
            colors[2], // Purple (bottom-right point)
            colors[3], // Green (bottom point)
            colors[4], // Yellow (bottom-left point)
            colors[0]  // Orange (top-left point)
          ];
          const sectorColor = colorMap[idx];

          return (
            <g key={idx}>
              <motion.path
                d={getSectorPath(idx)}
                fill={sectorColor}
                variants={animate ? sectorVariants : undefined}
              />
            </g>
          );
        })}

        {/* Render 5 heads sitting inside the valley zones */}
        {colors.map((color, idx) => {
          // Match the colors of heads to their appropriate sectors
          // In or valley angles: Valley 1 (-54): Blue, Valley 2 (18): Purple, Valley 3 (90): Green, Valley 4 (162): Yellow, Valley 0 (-126): Orange
          const headColors = [
            colors[0], // Orange head at -126 deg
            colors[1], // Blue head at -54 deg
            colors[2], // Purple head at 18 deg
            colors[3], // Green head at 90 deg
            colors[4]  // Yellow head at 162 deg
          ];
          const headCoord = getCoord(valleyAngles[idx], rHead);
          return (
            <motion.circle
              key={`head-${idx}`}
              cx={headCoord.x}
              cy={headCoord.y}
              r={headRadius}
              fill={headColors[idx]}
              variants={animate ? sectorVariants : undefined}
            />
          );
        })}

        {/* Outer spikes of the central white circle to complete the "JAF" sun-like outline */}
        <motion.path
          d={getCentralCogPath(16, 12)}
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="0.5"
          variants={animate ? sectorVariants : undefined}
        />

        {/* Central white disk */}
        <motion.circle
          cx="50"
          cy="50"
          r="12.5"
          fill="#FFFFFF"
          variants={animate ? sectorVariants : undefined}
        />

        {/* Brand Text Acronym "JAF" */}
        <motion.text
          x="50"
          y="53.8"
          textAnchor="middle"
          fill="#D32F2F"
          fontSize="9.5"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          className="font-black"
          letterSpacing="0.2"
          variants={animate ? sectorVariants : undefined}
        >
          JAF
        </motion.text>
      </svg>
    </motion.div>
  );
}
