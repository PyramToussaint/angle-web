# Anglè Web — Achitekti ak konsepsyon

## Achitekti
- Frontend: React + TypeScript + Vite, ak Wouter pou route yo.
- UI: Tailwind CSS 4 ansanm ak CSS custom nan `client/src/index.css`; ikon via `lucide-react`.
- Backend: Express + tRPC starter Manus la.
- Otantifikasyon: Manus OAuth via `startLogin`; `useAuth` li sesyon an san li pa fòse redirect sou paj piblik la.
- Done: Drizzle/MySQL. Tab `users` starter la deja disponib; pwochen migrasyon yo pral ajoute lessons, vocabulary, attempts, ak progress.
- Preview: `manus-routes.json` sèvi kòm manifest rout revizitab.

## Direksyon konsepsyon
### Design movement
**Editorial learning journal / soft neo-brutalism**: yon jounal aprantisaj pèsonèl ki melanje ankadreman solid, sifas papye, ak ti aksan zoranj.

### Prensip debaz
1. Hierarchy rapid: itilizatè a dwe konnen nan kèk segonn ki pwochen aksyon li.
2. Chalè san bri: koulè krèm, lank fonse, ak zoranj koray pou rann aprantisaj la kontan.
3. Progrè vizib: ba, pousantaj, badges ak seri jou yo dwe bay yon ti satisfaksyon chak fwa.
4. Mobile-first: kat yo pile sou ti ekran; sidebar la tounen bottom navigation.

### Palèt koulè
- `#F7F4ED` papye krèm pou background global.
- `#171A1C` lank prèske nwa pou tèks ak navigasyon.
- `#FF6B4A` koray zoranj, koulè siyati mak la pou CTA ak pwogrè.
- `#DFF4E9` mant pal pou repons pozitif ak kat nivo.
- `#F2E5FF` lavand pou vokabilè ak varyasyon.
- `#F4E6A8` jòn papye pou nòt ak aksan.

### Layout paradigm
Yon shell 2 kolòn: navigasyon fiks sou bò gòch, kontni prensipal lajè sou bò dwat. Hero dashboard la sèvi kòm yon paj jounal ak yon bann pwogrè anwo, epi seksyon aktivite yo antre nan ritm editoryal olye de yon grid òdinè.

### Signature elements
- Ti pwen zoranj ki make seri aprantisaj la.
- Ankadreman 2px lank ak lonbraj kout pou kat yo.
- Label monospace uppercase pou kategori tankou `NIVO 01` ak `JODI A`.

### Interaction & animation
Button yo leve 2px ak lonbraj lè hover. Kat yo pran yon ti translasyon dous; repons egzèsis yo bay feedback koulè imedyat. Pa sèvi ak animasyon ki fè li difisil pou li.

### Typography
Sèvi ak system sans pou li rapid sou tout aparèy; tit yo lou ak sere, body a 15–16px, metadata a monospace uppercase. Pa depann sou yon font ekstèn pou paj la rete solid offline.

### Brand essence
Yon pwofesè angle pòtab pou débutan kreyolofòn yo: senp, cho, ankourajan.

### Brand voice
Dirèk, zanmitay, epi pa janm wont itilizatè a.
- “Yon ti pa chak jou, se sa k ap fè w pale angle.”
- “Ou prèske la — fè egzèsis sa a epi kenbe seri a vivan.”

### Wordmark & logo
Mo “Anglè” a ak yon ti senbòl chevron/oranj ki sanble ak yon paj k ap vire; nan UI a, mak la se yon kare nwa ak lèt `A` blan ak yon pwen koray.

### Signature brand color
Koray zoranj `#FF6B4A`, itilize kòm siyati pou aksyon ak moman pwogrè.
