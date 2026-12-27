<template>
  <svg
    class="portrait"
    viewBox="0 0 960 680"
    role="img"
    aria-label="Kyle Grieder"
  >
    <defs>
      <clipPath id="outline">
        <path
          d="M0 720V657Q12 574 67 521Q74 494 145 473L243 426Q250 407 265 398L274 383Q249 335 252 282L250 224L256 222Q255 102 365 93Q470 106 474 228Q482 222 487 253L477 295Q475 339 450 373Q481 389 489 419L577 465Q663 499 677 541Q709 598 720 642V720Z"
        />
      </clipPath>
    </defs>
    <circle cx="486" cy="235" r="232" fill="var(--orange)" />
    <g fill="none" stroke="currentColor" stroke-width=".85">
      <path
        v-for="i in 23"
        :key="i"
        :transform="'translate(' + -i * 4 + ' ' + i * 10 + ')'"
        :d="
          'M95 438 Q130 440 162 370 T221 338 L265 315 Q293 ' +
          (302 + i * 2) +
          ' 324 275 T407 260 L555 300 L680 246 Q726 212 778 204 L813 179 L844 166 L886 ' +
          (126 + i * 0.48) +
          ' L900 110 Q931 137 1070 178'
        "
      />
    </g>
    <g transform="translate(101 -57) scale(1.125)" clip-path="url(#outline)">
      <image
        href="../assets/images/kyle.grieder.webp"
        width="720"
        height="720"
        style="filter: grayscale(1) contrast(1.22)"
      />
    </g>
    <path
      stroke="currentColor"
      d="M198 48h30m-15-15v30M891 41h30m-15-15v30M903 549h30m-15-15v30"
    />
    <g transform="translate(747 76)">
      <path
        fill="var(--orange)"
        fill-rule="evenodd"
        d="M0 13Q-10 1 -10 -4A10 10 0 1 1 10 -4Q10 1 0 13M-4 -4a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"
      />
      <text x="20" y="6" style="font-weight: 750; font-size: 19px; letter-spacing: 2px">
        LEHI, UT
      </text>
    </g>
  </svg>
</template>
