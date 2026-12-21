// Hats, bows and glasses for the elephants, used by the daily puzzle and the elephant maker.
window.FE_WEAR={crown:'<path fill="#EDB732" d="M250 58 242 0l28 24 24-36 24 36 28-24-8 58q-44-14-88 0z"/><g fill="#B4587C"><circle cx="294" cy="34" r="7"/><circle cx="268" cy="40" r="5"/><circle cx="320" cy="40" r="5"/></g>',
 bow:'<path fill="#E58FB0" d="M286 48 250 24v48zM286 48l36-24v48z"/><circle cx="286" cy="48" r="9" fill="#B4587C"/>',
 daisy:'<g fill="#F2A7C3">'+[0,60,120,180,240,300].map(a=>`<circle cx="${278+17*Math.cos(a*Math.PI/180)}" cy="${46+17*Math.sin(a*Math.PI/180)}" r="11"/>`).join('')+'</g><circle cx="278" cy="46" r="10" fill="#EDB732"/>',
 party:'<path fill="#EDB732" d="M262 56 298-14l38 68q-38-14-74 2z"/><circle cx="298" cy="-12" r="10" fill="#B4587C"/><g fill="#B4587C"><circle cx="292" cy="28" r="5"/><circle cx="312" cy="40" r="5"/></g>',
 cap:'<path fill="#6FA3C7" d="M244 62Q250 14 298 14q48 0 56 46 30 0 42 14-30 6-60-4-46-14-92-8z"/>',
 glasses:'<g fill="none" stroke="#EDB732" stroke-width="7"><circle cx="328" cy="115" r="19"/><path d="M309 112 262 104"/></g>'};
