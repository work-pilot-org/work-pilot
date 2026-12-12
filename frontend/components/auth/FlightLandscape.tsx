// The flight path and folded plane echo the request illustration on the home page.
export function FlightLandscape() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 720 900" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#95d8cf"/><stop offset=".52" stopColor="#e8f6e6"/><stop offset=".72" stopColor="#fff1c8"/>
        </linearGradient>
        <linearGradient id="lake" x2="0" y2="1">
          <stop stopColor="#fdf1ba"/><stop offset=".28" stopColor="#a3e1ce"/><stop offset="1" stopColor="#319f99"/>
        </linearGradient>
        <path id="fir" d="M0 0l-9 31 4-2-9 24 6-3-11 29 8-4-14 32 22-6v13h6v-13l22 6-14-32 8 4-11-29 6 3-9-24 4 2Z"/>
      </defs>
      <path fill="url(#sky)" d="M0 0h720v900H0z"/>
      <circle cx="486" cy="395" r="103" fill="#fff4c8"/>
      <g fill="white" opacity=".55">
        <path d="M-30 185h280q-15-9-60-9-20-29-54-18-34-62-87-6-49 4-79 33"/>
        <path d="M475 310h285v-50q-48-21-80 16-47-17-70 18-75-3-135 16"/>
      </g>
      <path d="M-25 355C160 338 316 120 203 210S283 330 389 212" fill="none" stroke="#348982" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="8 10"/>
      <g transform="translate(367 120) rotate(-6 100 70)">
        <path d="M0 46 207 0 75 87Z" fill="#fff"/>
        <path d="M75 87 207 0 82 143Z" fill="#6cb9b3"/>
        <path d="M82 143 101 94 207 0Z" fill="#257b78"/>
        <path d="M101 94 207 0 160 164Z" fill="#fafffd"/>
      </g>
      <path fill="#afdace" d="M0 390 88 337 197 425 270 389 408 493 554 441 660 380 720 407V635H0Z"/>
      <path fill="#82c5ba" d="M0 372Q114 406 233 485T408 531Q533 498 720 359V647H0Z"/>
      <path fill="#53afa2" d="M0 437Q110 424 243 519T501 543T720 455V631H0Z"/>
      <path fill="url(#lake)" d="M0 561h720v339H0z"/>
      <path fill="#fff7cd" d="M368 570h188l-60 5 20 6-121 2 52-7Zm-19 26h145l-37 6h-80zm40 25h94l-63 6z"/>
      <path fill="#258e86" d="M0 462Q136 478 187 533T395 588L0 600zm720 23Q634 492 586 536T473 568L720 579z"/>
      <path fill="#10776e" d="M720 524Q632 543 565 596T339 658L720 672Z"/>
      <path fill="#0f655f" d="M0 550Q94 550 172 627T460 738L0 778Z"/>
      <g fill="#0f655f">
        {Array.from({length: 32}, (_, i) => <use key={i} href="#fir" transform={`translate(${i*9} ${503+i*5.2}) scale(${.52+(i*7%9)*.035})`} />)}
      </g>
      <path fill="#084e4e" d="M720 606Q582 619 414 752T0 806V900H720Z"/>
      <g fill="#084e4e">
        {Array.from({length: 25}, (_, i) => <use key={i} href="#fir" transform={`translate(${748-i*15} ${470+i*11}) scale(${1.8-i*.054+(i*7%5)*.06})`} />)}
      </g>
      <path fill="#073f40" d="M0 709Q128 699 307 808T720 878V900H0Z"/>
      <g fill="#073f40">
        {Array.from({length: 15}, (_, i) => <use key={i} href="#fir" transform={`translate(${i*21} ${470+i*23}) scale(${2.55-i*.14+(i%3)*.13})`} />)}
      </g>
    </svg>
  );
}
