const LineSVG = () => {
  return (
    <div>
      <svg
  viewBox="0 0 800 160"
  className="w-full h-40 md:h-64"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="var(--color1)" />
      <stop offset="100%" stopColor="#ffb7a5" />
    </linearGradient>
  </defs>

  <path
    stroke="url(#waveGradient)"
    strokeWidth="2"
    strokeLinecap="round"
    vectorEffect="non-scaling-stroke"
    fill="none"
  >
    <animate
      attributeName="d"
      dur="4s"
      repeatCount="indefinite"
      values="
        M0 80
        C 100 10, 200 150, 300 80
        S 500 10, 600 80
        S 700 150, 800 80;

        M0 80
        C 100 150, 200 10, 300 80
        S 500 150, 600 80
        S 700 10, 800 80;

        M0 80
        C 100 10, 200 150, 300 80
        S 500 10, 600 80
        S 700 150, 800 80
      "
    />
  </path>
</svg>
    </div>
  )
}

export default LineSVG
