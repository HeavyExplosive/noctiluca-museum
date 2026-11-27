export const P=(a,b,c,d)=>`radial-gradient(ellipse at 25% 30%,${a} 0,transparent 55%),radial-gradient(ellipse at 75% 70%,${b} 0,transparent 55%),linear-gradient(135deg,${c},${d})`;
export const W=[
{id:'w1',t:'Water Lilies',a:'Claude Monet',y:1916,e:'Impressionism',m:'Oil on canvas',bg:P('#e9a3b0','#6fa07f','#2f4f6e','#1d3a4a'),n:"Monet's Water Lilies captures the ephemeral beauty of light and reflection, turning a simple pond into a meditation on nature and time."},
{id:'w2',t:'The Birth of Venus',a:'Sandro Botticelli',y:1486,e:'Renaissance',m:'Tempera on canvas',bg:P('#e8d3a8','#8bb0a3','#7ea79a','#c9a57a'),n:'A mythic arrival rendered in flowing line and pale light, a landmark of Florentine humanism.'},
{id:'w3',t:'Girl with a Pearl Earring',a:'Johannes Vermeer',y:1665,e:'Baroque',m:'Oil on canvas',bg:P('#4f78a8','#d9b56a','#1a1612','#2b221a'),n:'A tronie, not a portrait: a study of expression and light against a dark ground.'},
{id:'w4',t:'The Starry Night',a:'Vincent van Gogh',y:1889,e:'Impressionism',m:'Oil on canvas',bg:P('#f0d36a','#3f7bbf','#16306a','#0e1d44'),n:'Swirling sky over a quiet village, painted from memory and feeling rather than sight.'},
{id:'w5',t:'The Persistence of Memory',a:'Salvador Dalí',y:1931,e:'Modernism',m:'Oil on canvas',bg:P('#d9a45c','#6f8fa8','#c98a4a','#3b4f63'),n:'Soft watches in a dreamscape question how we measure and trust time.'},
{id:'w6',t:'The Language of Forms',a:'Modern Collective',y:1928,e:'Modernism',m:'Gouache on paper',bg:P('#c2452f','#e6b24a','#1f2f4a','#3a2a2a'),n:'Hard shapes and warm fields argue over space.'},
{id:'w7',t:'The Raft of Embers',a:'Luca Moretti',y:1634,e:'Baroque',m:'Oil on canvas',bg:P('#d2763c','#3a2418','#120d0a','#4a2c1c'),n:'Candlelight, shadow and gesture, a study of drama in the Baroque manner.'},
{id:'w8',t:'Signal / Noise',a:'Aiko Tanaka',y:2021,e:'Contemporary',m:'Digital',bg:P('#6df0c6','#c24dd6','#10162b','#25104a'),n:'A contemporary reflection on attention and static.'},
{id:'w9',t:'Quiet Hours',a:'Rahma Putri',y:2023,e:'Contemporary',m:'Acrylic',bg:P('#e6c7a8','#8a6f5c','#3f332d','#1f1a17'),n:'Domestic light across a Jakarta window.'},
{id:'w10',t:'Marble Study',a:'Workshop of Antonio Rossi',y:1710,e:'Traditional',m:'Charcoal on paper',bg:P('#e9e1d6','#9b8f83','#6f655c','#2b2622'),n:'A academic cast drawing, focused on form and tone.'}
];
export const E=['Renaissance','Baroque','Impressionism','Modernism','Contemporary','Traditional'];
export const EX=[{id:'x1',t:'Monet: The Essence of Light',d:'Jan 12 – Apr 30, 2025',e:'Impressionism',w:['w1','w4'],c:'Light is not a subject here, it is the method. Follow the pond and the sky as paint turns into weather.'},
{id:'x2',t:'Beyond Reality',d:'Jan 10 – Mar 22, 2025',e:'Surrealism',w:['w5','w6'],c:'Dreams as evidence: works that bend time, scale and logic.'},
{id:'x3',t:'The Language of Forms',d:'Feb 14 – May 18, 2025',e:'Modern Art',w:['w6','w8','w9'],c:'An exploration of human expression in art, from shape to silence.'}];
export const COMM=[{id:'c1',t:'Dust and Gold',a:'artlover_23',e:'Contemporary',m:'Oil',bg:P('#e0b25a','#7a4a2a','#2a1d14','#4a3322'),likes:41},
{id:'c2',t:'Rooftop, 5 pm',a:'nadia.r',e:'Contemporary',m:'Watercolor',bg:P('#f0a07a','#7aa0c8','#c7826a','#3a4f6a'),likes:28},
{id:'c3',t:'Fragment of a Garden',a:'artlover_23',e:'Modernism',m:'Gouache',bg:P('#e2594a','#4f8a5a','#f0d9c0','#6a3a30'),likes:17}];

export const RATIOS=['1/1.2','4/3','1/1','3/4'];
export const findStatic=id=>[...W,...COMM].find(w=>w.id===id);
