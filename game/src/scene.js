// Quanzhou night-market scene, drawn as inline SVG. scene(0)=left picture, scene(1)=right.
function scene(right){return `<svg viewBox="0 0 800 560" role="img" aria-label="泉州夜市插画">
<defs><linearGradient id="sky${right}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20365f"/><stop offset=".62" stop-color="#7a5a78"/><stop offset="1" stop-color="#e99a5c"/></linearGradient></defs>
<rect width="800" height="560" fill="url(#sky${right})"/>
<circle cx="118" cy="92" r="${right?30:42}" fill="#ffe9a8"/><circle cx="104" cy="82" r="7" fill="#f4cf7d"/><circle cx="132" cy="104" r="5" fill="#f4cf7d"/>
${[60,210,300,520,735].map((x,i)=>`<circle cx="${x}" cy="${45+i*17}" r="3" fill="#fff" opacity=".85"/>`).join('')}
<path d="M0 250 L120 180 L250 250 L390 165 L540 250 L675 185 L800 250 L800 560 L0 560Z" fill="#2c3550"/>
<path d="M40 255 L190 190 L340 255 L310 255 L190 210 L70 255Z" fill="#172238"/><path d="M450 255 L610 190 L770 255 L735 255 L610 212 L485 255Z" fill="#172238"/>
<rect x="70" y="255" width="240" height="210" fill="#f2d5a7"/><rect x="490" y="255" width="240" height="210" fill="#e8c99b"/>
<rect x="300" y="112" width="200" height="76" rx="12" fill="#8f2f2f" stroke="#ffd28a" stroke-width="5"/>
<text x="400" y="162" text-anchor="middle" font-size="42" font-weight="900" fill="#ffe9a8" font-family="serif">${right?'泉州夜市':'泉州夜集'}</text>
<line x1="400" y1="188" x2="400" y2="255" stroke="#5b3a29" stroke-width="8"/>
<circle cx="650" cy="118" r="34" fill="${right?'#ffb454':'#e63946'}"/><path d="M620 100 Q650 86 680 100 M618 136 Q650 150 682 136" stroke="#7c2d12" fill="none" stroke-width="4"/><rect x="638" y="78" width="24" height="10" fill="#7c2d12"/><line x1="650" y1="152" x2="650" y2="184" stroke="#ffd28a" stroke-width="4"/>
<circle cx="150" cy="150" r="26" fill="#e63946"/><rect x="140" y="120" width="20" height="8" fill="#7c2d12"/>
<rect x="55" y="380" width="285" height="26" fill="#7c4a2d"/><rect x="460" y="380" width="285" height="26" fill="#7c4a2d"/>
<path d="M55 380 L90 320 L310 320 L340 380Z" fill="#2a9d8f"/><path d="M460 380 L495 320 L715 320 L745 380Z" fill="#e76f51"/>
<g><ellipse cx="205" cy="348" rx="42" ry="30" fill="${right?'#4361ee':'#e63946'}"/><path d="M240 338 Q278 322 272 352 Q266 368 242 360" fill="none" stroke="${right?'#4361ee':'#e63946'}" stroke-width="10"/><rect x="190" y="310" width="30" height="14" rx="6" fill="#264653"/></g>
${[500,535,570].concat(right?[]:[605]).map(x=>`<circle cx="${x}" cy="352" r="19" fill="#ff9f1c"/><path d="M${x} 334 q8-12 20-8" stroke="#2d6a4f" stroke-width="5" fill="none"/>`).join('')}
<g><ellipse cx="700" cy="452" rx="48" ry="30" fill="#f4f1de"/><circle cx="742" cy="428" r="24" fill="#f4f1de"/><path d="M726 410 l-8-20 22 12 M752 408 l12-18 6 24" fill="#f4f1de"/><circle cx="736" cy="428" r="4" fill="#222"/><circle cx="754" cy="428" r="4" fill="#222"/>
<path d="M660 448 Q${right?612:628} ${right?392:430} ${right?640:650} ${right?382:414}" stroke="#f4f1de" stroke-width="13" fill="none" stroke-linecap="round"/></g>
<g><path d="M58 500 h68 l-10 48 h-48Z" fill="#b5651d"/><circle cx="92" cy="472" r="17" fill="${right?'#ff70a6':'#ffd60a'}"/><circle cx="68" cy="486" r="13" fill="#ff70a6"/><circle cx="116" cy="486" r="13" fill="#ffd60a"/><path d="M92 490 v22" stroke="#2d6a4f" stroke-width="6"/></g>
<path d="M20 205 Q200 255 400 210 Q600 165 780 210" stroke="#ffd28a" stroke-width="3" fill="none" opacity=".8"/>
${[70,150,235,320,470,555,640,725].map((x,i)=>`<circle cx="${x}" cy="${218+((i%2)*14)-Math.abs(i-3.5)*6}" r="10" fill="${['#ffb454','#ff70a6','#ffd60a','#7bf1a8'][i%4]}" opacity=".95"/>`).join('')}
<g opacity=".95"><rect x="92" y="430" width="52" height="38" rx="5" fill="#8a5a33"/><rect x="150" y="442" width="44" height="30" rx="5" fill="#a9713f"/><circle cx="112" cy="424" r="13" fill="#ff9f1c"/><circle cx="136" cy="424" r="13" fill="#ffb454"/><circle cx="172" cy="436" r="11" fill="#e76f51"/></g>
<g><ellipse cx="330" cy="360" rx="26" ry="12" fill="#f4f1de"/><ellipse cx="330" cy="354" rx="20" ry="8" fill="#e63946"/><ellipse cx="470" cy="360" rx="26" ry="12" fill="#f4f1de"/><ellipse cx="470" cy="354" rx="20" ry="8" fill="#2a9d8f"/></g>
<g fill="#ffd28a"><circle cx="255" cy="300" r="6"/><circle cx="545" cy="300" r="6"/><circle cx="400" cy="285" r="6"/></g>
<rect y="520" width="800" height="40" fill="#1d273d"/>${[90,230,390,560,710].map(x=>`<ellipse cx="${x}" cy="540" rx="52" ry="8" fill="#2e3d5c"/>`).join('')}
</svg>`}
