<template>
  <!-- Redrawn from the card's map, turned a quarter so labels stay readable on phones -->
  <svg class="route" viewBox="0 0 380 610" role="img" aria-label="ផែនទីទៅផ្ទះពិធី៖ តាមផ្លូវជាតិលេខ៣ បត់ចូលផ្លូវលំ 1.5Km នៅចន្លោះគីឡូម៉ែត្រ64 និង65">
    <defs>
      <marker id="tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="currentColor" /></marker>
    </defs>
    <g class="road">
      <path pathLength="1" d="M20 42H128V20M20 78H128V590M164 20V42H360M360 78H164V288H290M290 324H164V404H290M290 436H164V590" />
    </g>
    <circle cx="146" cy="60" r="13" fill="currentColor" />
    <text x="180" y="106">រង្វង់មូលចោមចៅ</text>
    <text x="116" y="166" text-anchor="end">ផ្លូវជាតិលេខ៣</text>
    <g class="arrow"><path d="M146 88V130" /><path d="M146 210V252" /><path d="M146 268V306H196" /><path d="M146 396V344" /></g>
    <path d="M164 206H182" class="post" />
    <rect x="182" y="188" width="118" height="36" /><text x="241" y="212" text-anchor="middle">ផ្សារថ្នល់បត់</text>
    <path d="M108 262H128M108 456H128" class="post" />
    <text x="102" y="268" text-anchor="end">គីឡូម៉ែត្រ64</text>
    <text x="102" y="462" text-anchor="end">គីឡូម៉ែត្រ65</text>
    <text x="205" y="312">ផ្លូវលំ 1.5Km</text>
    <g class="house">
      <path d="M302 306 332 280 362 306M308 302V328H356V302M326 328V312H338V328" />
      <text x="332" y="268" text-anchor="middle">ផ្ទះពិធី</text>
    </g>
    <rect x="180" y="346" width="76" height="36" /><text x="218" y="370" text-anchor="middle">រោងចក្រ</text>
    <text x="190" y="426">ផ្លូវបេតុង</text>
    <path d="M128 492H164" class="post thin" />
    <rect x="6" y="502" width="112" height="36" /><text x="62" y="526" text-anchor="middle">ផ្សារក្បាលថ្នល់</text>
    <rect x="174" y="502" width="112" height="36" /><text x="230" y="526" text-anchor="middle">ផ្សារក្បាលថ្នល់</text>
    <rect x="128" y="548" width="36" height="42" class="bridge" />
    <text x="176" y="575">ស្ពានស្លាគូ</text>
  </svg>
</template>
