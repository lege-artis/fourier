// Shaddack Fourier Galaxy — design review app
// Pure-content react app over DesignCanvas from assets/design-canvas.jsx
// All artboards are review/critique/spec — no new dragon art is drawn.

const IMG = {
  cover: 'assets/shaddack-fourier-galaxy/dragon-cover.png',
  icon: 'assets/shaddack-fourier-galaxy/dragon-icon.png',
  thumb: 'assets/shaddack-fourier-galaxy/dragon-thumbnail.png',
  // v0.3 — canonical hand-illustrated hobbit + dragon scene (CANONICAL H1 PORT)
  // Replaces the dragon-icon-with-girl + sketch-placeholder hobbit pairing.
  scene:  'assets/shaddack-fourier-galaxy/hobbit-dragon-scene.png',
  hobbit: 'assets/shaddack-fourier-galaxy/hobbit-only.png',
  dragon: 'assets/shaddack-fourier-galaxy/dragon-only.png',
};

// ── Print-scale specimens ────────────────────────────────────────────────────
// A4 textwidth = 21.0 - 2*2.4 = 16.2 cm at 96 dpi ≈ 612 px
// dragon-cover printed @ 0.55·tw  ≈  336 px wide
// dragon-icon  printed @ 0.25·tw  ≈  153 px wide
// dragon-thumb printed @ height=22pt ≈ 29 px tall
const PRINT_TW = 612;
const COVER_W = Math.round(0.55 * PRINT_TW); // 337
const ICON_W = Math.round(0.25 * PRINT_TW);  // 153
const THUMB_H = 29;

// ─────────────────────────────────────────────────────────────────────────────
function InventorySheet() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--amber)'}}>Section 01</div>
        <h2>What shipped last iteration</h2>
      </div>
      <p className="lead">
        Three raster assets used three ways. All sized below at the dimensions the
        LaTeX source actually requests, on an A4 sheet with 2.4 cm margins
        (textwidth ≈ 16.2 cm).
      </p>

      <div className="row" style={{gap:36,marginTop:10,alignItems:'flex-end'}}>
        <div>
          <div className="specimen" style={{width:COVER_W,height:COVER_W}}>
            <img src={IMG.cover} alt="cover @ print" />
          </div>
          <div className="specimen-caption" style={{width:COVER_W}}>
            <span>dragon-cover.png</span>
            <span>0.55·tw → {COVER_W}px @ 96dpi</span>
          </div>
        </div>
        <div>
          <div className="specimen" style={{width:ICON_W,height:ICON_W}}>
            <img src={IMG.icon} alt="icon @ print" />
          </div>
          <div className="specimen-caption" style={{width:ICON_W}}>
            <span>dragon-icon.png</span>
            <span>0.25·tw → {ICON_W}px</span>
          </div>
        </div>
        <div>
          <div className="specimen" style={{width:THUMB_H+18,height:THUMB_H+18,padding:9}}>
            <img src={IMG.thumb} alt="thumb @ print" style={{maxHeight:THUMB_H}} />
          </div>
          <div className="specimen-caption" style={{width:THUMB_H+18}}>
            <span>thumb</span>
            <span>22pt</span>
          </div>
        </div>
      </div>

      <hr />

      <div>
        <h3>Usage map</h3>
        <div style={{marginTop:12,fontSize:13,lineHeight:1.6}}>
          <div className="rule">
            <div className="k">dragon-cover</div>
            <div className="v"><b>Title page</b>, centered, 0.55·textwidth. Single appearance — sets the book's first impression.</div>
          </div>
          <div className="rule">
            <div className="k">dragon-icon</div>
            <div className="v"><b>Preamble &amp; Dedication</b> opening, centered, 0.25·textwidth. Also the <i>fallback</i> chapter-mark.</div>
          </div>
          <div className="rule">
            <div className="k">dragon-thumbnail</div>
            <div className="v"><b>Every chapter opener</b>, top-right corner, height = 22pt. The continuing-mark — appears 9× across the current TOC ({"\u2212π\u2212i / \u2212π / 0 / 1 / 2 / 3 / 4 / 5 / appendices"}).</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function CritiqueIcon() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--keep)'}}>Section 02 · keep</div>
        <h2>dragon-icon — the keeper</h2>
      </div>
      <p className="lead">The strongest of the three. This is the book's identity.</p>

      <div className="row" style={{gap:24,alignItems:'flex-start'}}>
        <div className="annot" style={{width:280,flex:'0 0 auto'}}>
          <img src={IMG.icon} alt="dragon-icon annotated" />
          <div className="pin" style={{left:'28%',top:'73%'}}>1</div>
          <div className="pin amber" style={{left:'62%',top:'27%'}}>2</div>
          <div className="pin amber" style={{left:'48%',top:'37%'}}>3</div>
          <div className="pin aizome" style={{left:'80%',top:'58%'}}>4</div>
          <div className="pin" style={{left:'18%',top:'88%'}}>5</div>
          <div className="pin" style={{left:'78%',top:'88%'}}>6</div>
        </div>

        <div className="notes grow" style={{maxWidth:420}}>
          <div className="note">
            <div className="pinNum">1</div>
            <div><b>Girl character is fully realised.</b> Pinafore + pigtails + clasped hands + upward gaze. The clasped hands are the heart of the composition — she's <i>asking</i>, not just looking. Lock this costume across all variants.</div>
          </div>
          <div className="note">
            <div className="pinNum amber">2</div>
            <div><b>Amber eye is the only color in the dragon.</b> One pixel-equivalent. Reads as menace + intelligence; without it the dragon's just a curl of line.</div>
          </div>
          <div className="note">
            <div className="pinNum amber">3</div>
            <div><b>Cigarette tip — second amber accent.</b> Same hue as the eye. Creates a triangle of attention: eye → tip → girl's face.</div>
          </div>
          <div className="note">
            <div className="pinNum aizome">4</div>
            <div><b>Scale hatching is selective, not exhaustive.</b> Belly cross-hatching for ~40% of body, dorsal spines on the same arc. Resist drawing every scale on future variants.</div>
          </div>
          <div className="note">
            <div className="pinNum">5</div>
            <div><b>Ground tufts anchor the scene.</b> Without them the girl floats; they read as zazen-mat / Antaiji moss reference if you squint. Keep.</div>
          </div>
          <div className="note">
            <div className="pinNum">6</div>
            <div><b>Dragon tail-tip is on the ground line.</b> The composition is grounded — dragon isn't floating, it's <i>emerging</i> from the same ground the girl stands on.</div>
          </div>
        </div>
      </div>

      <hr />

      <div className="row" style={{gap:14}}>
        <span className="pill keep"><span className="dot" /> Keep — canonical</span>
        <span className="pill change"><span className="dot" /> One micro-note: smoke could be 10% more legible at thumbnail scale (see §03)</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function CritiqueCover() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--change)'}}>Section 02 · change</div>
        <h2>dragon-cover — soft, needs work</h2>
      </div>
      <p className="lead">
        Reads as an earlier sketch than the icon. At 0.55·textwidth on the title page
        the under-baked passages will be visible.
      </p>

      <div className="row" style={{gap:24,alignItems:'flex-start'}}>
        <div className="annot" style={{width:280,flex:'0 0 auto'}}>
          <img src={IMG.cover} alt="dragon-cover annotated" />
          <div className="pin" style={{left:'30%',top:'30%'}}>1</div>
          <div className="pin" style={{left:'70%',top:'18%'}}>2</div>
          <div className="pin" style={{left:'45%',top:'53%'}}>3</div>
          <div className="pin" style={{left:'40%',top:'80%'}}>4</div>
          <div className="pin" style={{left:'82%',top:'95%'}}>5</div>
        </div>

        <div className="notes grow" style={{maxWidth:420}}>
          <div className="note">
            <div className="pinNum">1</div>
            <div><b>Dragon body is a single thin arc.</b> Looks unfinished, not stylised. At print scale a viewer reads it as a pencil rough that escaped to final, not as a deliberate Hakuin-esque "one stroke" suggestion. Either commit (full scaled body) or commit harder (single brush stroke, twice the weight).</div>
          </div>
          <div className="note">
            <div className="pinNum">2</div>
            <div><b>Dragon head line-weight differs from icon.</b> Cover dragon is pencil/gray-toned; icon dragon is confident ink. Pick one register. The icon's register is stronger.</div>
          </div>
          <div className="note">
            <div className="pinNum">3</div>
            <div><b>Smoke is barely there.</b> Three tiny lines. In the icon, smoke is one of the composition's reading paths (eye → tip → smoke curl → girl). Here, the path is broken.</div>
          </div>
          <div className="note">
            <div className="pinNum">4</div>
            <div><b>Different girl.</b> Overalls + bob with bangs (cover) vs pinafore + pigtails (icon). Same book, two different children. Pick one (recommend: icon's pinafore version) and lock.</div>
          </div>
          <div className="note">
            <div className="pinNum">5</div>
            <div><b>No ground.</b> Girl + dragon float on white. The icon's ground tufts are missed here.</div>
          </div>
        </div>
      </div>

      <hr />

      <div className="row" style={{gap:14,flexWrap:'wrap'}}>
        <span className="pill change"><span className="dot" /> Refine — sync to icon grammar OR replace with icon-as-cover (see §04)</span>
      </div>
      <p style={{fontSize:12,color:'var(--ink-soft)',fontStyle:'italic',marginTop:8}}>
        Cheapest fix: <b>promote dragon-icon to cover</b>, add a title cartouche.
        Most thorough fix: re-commission the cover in the icon's register.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function CritiqueThumb() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--keep)'}}>Section 02 · works at scale</div>
        <h2>dragon-thumbnail — chapter-mark device</h2>
      </div>
      <p className="lead">
        The thumbnail is dragon-icon shrunk to 128px and re-rastered. Tested at the
        actual chapter-opener size below (height = 22pt ≈ 7.8 mm on A4).
      </p>

      <h3 style={{marginTop:10}}>Print-scale test on a fake chapter opener</h3>

      <div className="row" style={{gap:16,marginTop:6}}>
        <div className="latex-page" style={{flex:'1 1 0'}}>
          <div className="mark" style={{backgroundImage:`url(${IMG.thumb})`}} />
          <div className="ch-num">Chapter 0</div>
          <div className="ch-title">B0 — the oscilloscope band, on real data</div>
          <div className="body" style={{marginTop:24}}>
            <div className="fakeline" />
            <div className="fakeline medium" />
            <div className="fakeline" />
            <div className="fakeline short" />
            <div className="fakeline medium" />
            <div className="fakeline" />
            <div className="fakeline short" />
            <div className="fakeline medium" />
            <div className="fakeline" />
          </div>
          <div className="pgn">5</div>
        </div>
        <div className="latex-page" style={{flex:'1 1 0'}}>
          <div className="mark" style={{backgroundImage:`url(${IMG.thumb})`}} />
          <div className="ch-num">Chapter 1</div>
          <div className="ch-title">B1 — oscilloscope (legacy, queued for rebuild)</div>
          <div className="body" style={{marginTop:24}}>
            <div className="fakeline" />
            <div className="fakeline medium" />
            <div className="fakeline short" />
            <div className="fakeline medium" />
            <div className="fakeline" />
            <div className="fakeline" />
            <div className="fakeline short" />
            <div className="fakeline medium" />
          </div>
          <div className="pgn">21</div>
        </div>
        <div className="latex-page" style={{flex:'1 1 0'}}>
          <div className="mark" style={{backgroundImage:`url(${IMG.thumb})`}} />
          <div className="ch-num">Appendix A</div>
          <div className="ch-title">Data attribution and licence trail</div>
          <div className="body" style={{marginTop:24}}>
            <div className="fakeline short" />
            <div className="fakeline medium" />
            <div className="fakeline" />
            <div className="fakeline short" />
            <div className="fakeline" />
          </div>
          <div className="pgn">26</div>
        </div>
      </div>

      <div className="notes" style={{marginTop:14}}>
        <div className="note">
          <div className="pinNum">✓</div>
          <div><b>Legibility at 22pt: passes.</b> Dragon silhouette + girl silhouette + smoke read at print size. The amber eye disappears (expected — too small) but the form-language survives.</div>
        </div>
        <div className="note">
          <div className="pinNum amber">!</div>
          <div><b>One mark for nine chapters is a missed beat.</b> Each band already has a distinct premise (scope / audio / vibration / circuit / radar / radio / nuclear). A tiny variation per band — same dragon + girl, different prop — turns the continuing-mark into a reading aid. See §05.</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function GrammarLock() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--vermilion)'}}>Section 03</div>
        <h2>Character grammar — locked rules</h2>
      </div>
      <p className="lead">
        One page of constraints that any future variant of girl + dragon must
        respect. Hand this to the next illustration pass alongside the icon.
      </p>

      <div className="row" style={{gap:28,alignItems:'flex-start',marginTop:6}}>
        <div className="anatomy" style={{width:300,flex:'0 0 auto'}}>
          <img src={IMG.icon} alt="anatomy" />
          {/* labels overlaid using approximate hit-points */}
          <div className="lbl" style={{left:'5%',top:'12%'}}>scale spines · selective</div>
          <div className="lbl" style={{left:'58%',top:'8%'}}>horns · 2, paired, segmented</div>
          <div className="lbl" style={{right:'2%',top:'40%'}}>mane · solid black wedges</div>
          <div className="lbl" style={{left:'2%',top:'40%'}}>eye · amber, 1.5–2% area</div>
          <div className="lbl" style={{left:'30%',top:'52%'}}>cigarette · amber tip</div>
          <div className="lbl" style={{left:'2%',top:'70%'}}>pinafore · solid black</div>
          <div className="lbl" style={{left:'8%',top:'85%'}}>ground tuft · gestural</div>
        </div>

        <div className="grow" style={{minWidth:280}}>
          <div className="rule">
            <div className="k">Line</div>
            <div className="v"><b>Confident ink</b>, single-weight contour with sparing thickness modulation. No pencil grey. No double-line. Hatching only for belly scales and texture pockets.</div>
          </div>
          <div className="rule">
            <div className="k">Solids</div>
            <div className="v"><b>Black fill</b> only on: girl's hair, pinafore, eye irises, dragon mane wedges, fang interiors, ground tufts. Nowhere else.</div>
          </div>
          <div className="rule">
            <div className="k">Palette</div>
            <div className="v">
              <span className="swatch"><i style={{background:'#171614'}}/> ink #171614</span>{' '}
              <span className="swatch"><i style={{background:'#d68b1a'}}/> amber #d68b1a</span>{' '}
              <span className="swatch"><i style={{background:'#fff'}}/> paper #ffffff</span>
              <div style={{marginTop:4}}>Two accents max. <i>No</i> red. <i>No</i> aizome — that's the Učijama book's palette, kept separate.</div>
            </div>
          </div>
          <div className="rule">
            <div className="k">Girl</div>
            <div className="v"><b>Pinafore + pigtails + clasped hands + upward gaze.</b> Round face, big bangs, small nose, faint smile or quiet wonder. Not the overalls-bob variant from the cover.</div>
          </div>
          <div className="rule">
            <div className="k">Dragon</div>
            <div className="v">East-Asian serpentine, no wings. Two horns (segmented). Mane wedges. Selective belly hatching (~40% of body). Always has the cigarette — that's the through-prop of the book. Eye is amber.</div>
          </div>
          <div className="rule">
            <div className="k">Composition</div>
            <div className="v">Girl lower-left, dragon emerging upper-right. Dragon body arcs back into the frame so the silhouette closes. Both feet/tail on the same ground line.</div>
          </div>
          <div className="rule">
            <div className="k">Whitespace</div>
            <div className="v">~50% paper. Don't fill the background. No frame, no border, no border-rule.</div>
          </div>
          <div className="rule">
            <div className="k">Forbidden</div>
            <div className="v">Brush sumi-e (that's the Učijama lane). Soft pencil. Gradients. Background fills. Wings on dragon. Western-fairytale dragon (lizard-body, bat-wings). Sparkles, halos, motion lines.</div>
          </div>
          <div className="rule">
            <div className="k">Scale targets</div>
            <div className="v">Must survive: <b>22pt height</b> (chapter mark) / <b>153px wide</b> (preamble) / <b>337px wide</b> (cover) / <b>1024px+</b> (web showcase). Test at all four before commit.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function CoverProposalA() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--amber)'}}>Section 04 · option A</div>
        <h2>Promote dragon-icon to cover</h2>
      </div>
      <p className="lead">
        Cheapest fix. Use the icon as the cover, add a title cartouche below.
        Zero new illustration. Re-uses what already works.
      </p>

      <div style={{display:'flex',justifyContent:'center',marginTop:4}}>
        <div style={{width:340}}>
          <div className="cover-mock">
            <div className="top">
              <img className="dragon" src={IMG.icon} alt="cover A" />
            </div>
            <div className="bot">
              <div className="title">Just Shad's Guide to<br/>Fourier's Galaxy</div>
              <div className="subtitle">Engineer-narrated, hands-on Fourier documentation from the <span className="mono">lege-artis/fourier</span> project</div>
              <div className="byline">Pete Y. · v0.2.x</div>
              <div className="version">2026-05</div>
            </div>
          </div>
        </div>
      </div>

      <hr />
      <div className="notes" style={{marginTop:6}}>
        <div className="note"><div className="pinNum">+</div><div><b>Pros.</b> No new art. Strongest character composition is the front of the book. Cover ↔ preamble ↔ chapter-mark all use the same image — radical consistency.</div></div>
        <div className="note"><div className="pinNum">−</div><div><b>Cons.</b> The icon image becomes <i>very</i> familiar by the end. May feel under-designed for a "real" book; works better as a print-on-demand / community-circulated artefact.</div></div>
      </div>
    </div>
  );
}

function CoverProposalB() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--amber)'}}>Section 04 · option B</div>
        <h2>Icon at full-bleed top, title-block below</h2>
      </div>
      <p className="lead">Larger dragon presence. Title compressed into a block under the image.</p>

      <div style={{display:'flex',justifyContent:'center',marginTop:4}}>
        <div style={{width:340}}>
          <div className="cover-mock full">
            <div className="top">
              <img className="dragon" src={IMG.icon} alt="cover B" />
            </div>
            <div className="bot" style={{marginTop:10}}>
              <div style={{height:1,background:'#000',marginBottom:10}} />
              <div className="title" style={{fontSize:18}}>Just Shad's Guide to Fourier's Galaxy</div>
              <div className="byline" style={{marginTop:6}}>Pete Y. · v0.2.x · 2026</div>
            </div>
          </div>
        </div>
      </div>

      <hr />
      <div className="notes" style={{marginTop:6}}>
        <div className="note"><div className="pinNum">+</div><div><b>Pros.</b> Editorial confidence — image gets to breathe. Title-rule below mimics a chapbook / zine register, which matches the engineer-narrated tone.</div></div>
        <div className="note"><div className="pinNum">−</div><div><b>Cons.</b> Subtitle gets crowded out — may have to move to back cover or page 1. Less "this is a book" formality.</div></div>
      </div>
    </div>
  );
}

function CoverProposalC() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--amber)'}}>Section 04 · option C</div>
        <h2>Cartouche over icon</h2>
      </div>
      <p className="lead">
        Title sits over the lower-middle of the image, bordered by two horizontal
        rules. Echoes Edo-period book-cover format.
      </p>

      <div style={{display:'flex',justifyContent:'center',marginTop:4}}>
        <div style={{width:340}}>
          <div className="cover-mock cartouche">
            <div className="top">
              <img className="dragon" src={IMG.icon} alt="cover C" />
            </div>
            <div className="cartouche">
              <div style={{fontWeight:700,fontSize:18,lineHeight:1.1}}>Just Shad's Guide to Fourier's Galaxy</div>
              <div style={{fontSize:9,color:'#666',marginTop:6,letterSpacing:'.06em',textTransform:'uppercase'}}>Pete Y. · lege-artis/fourier · v0.2.x</div>
            </div>
          </div>
        </div>
      </div>

      <hr />
      <div className="notes" style={{marginTop:6}}>
        <div className="note"><div className="pinNum">+</div><div><b>Pros.</b> Strong format-of-the-book signal. The cartouche over the dragon's body creates a deliberate composition — title is "in the world" of the image, not bolted on.</div></div>
        <div className="note"><div className="pinNum">−</div><div><b>Cons.</b> Risk of covering the cigarette / dragon's lower jaw — placement is fussy. Needs a hand-aligned title-box per illustration variant.</div></div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function BandMarks() {
  // Per-band thumbnail variant proposals.
  // Each card uses the existing thumbnail as placeholder; the "prop" badge
  // labels what the next illustration pass should put in the dragon's
  // mouth (or in the girl's hand) to signal which band the reader is in.
  const bands = [
    {code:'B0', name:'oscilloscope, real data', prop:'scope probe', cue:'thin probe-tip with curl of trace coming out of it'},
    {code:'B1', name:'oscilloscope (legacy)', prop:'CRT bulb', cue:'tiny CRT outline in mouth, instead of cigarette'},
    {code:'B2', name:'audio', prop:'tuning fork', cue:'tuning fork with one prong glowing amber'},
    {code:'B3', name:'vibration', prop:'spring + mass', cue:'coiled spring + small block dangling from dragon\'s mouth'},
    {code:'B4', name:'electronic circuits', prop:'resistor', cue:'four-band resistor with the same amber accent as the cigarette tip'},
    {code:'B5', name:'radar', prop:'antenna+pulse', cue:'tiny dish + outgoing pulse arc in the smoke trail'},
    {code:'B6', name:'radio astronomy', prop:'pulsar arrow', cue:'pulsar-glyph (rotating arrow) replacing the smoke curl'},
    {code:'B7', name:'nuclear (capstone)', prop:'trefoil', cue:'radiation-trefoil — break the cigarette, dragon exhales the trefoil'},
  ];

  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--vermilion)'}}>Section 05</div>
        <h2>Per-band chapter marks — B0 through B7</h2>
      </div>
      <p className="lead">
        Eight thumbnail variants. Same dragon + same girl + same line grammar.
        The only thing that changes per band is the prop in the dragon's mouth
        (or in his smoke trail). Reader learns which band they're in from the
        top-right corner of the chapter opener, without reading anything.
      </p>
      <p style={{fontSize:12,color:'var(--ink-soft)',fontStyle:'italic'}}>
        Placeholders below use the canonical thumbnail; the <span className="mono">prop</span> badge is the brief to the next illustration pass.
      </p>

      <div style={{
        display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginTop:6
      }}>
        {bands.map(b => (
          <div className="band-card" key={b.code}>
            <div className="band-thumb">
              <img src={IMG.thumb} alt={b.code} />
              <div className="prop">{b.prop}</div>
            </div>
            <div>
              <div className="band-code">{b.code}</div>
              <div className="band-name">{b.name}</div>
            </div>
            <div className="band-cue">{b.cue}</div>
          </div>
        ))}
      </div>

      <hr />
      <p style={{fontSize:12,color:'var(--ink-soft)'}}>
        Implementation note for the LaTeX side: switch the fancyhead include from
        a single <span className="mono">dragon-thumbnail.png</span> to a per-chapter
        macro that picks <span className="mono">dragon-thumb-B{'{n}'}.png</span>{' '}
        based on the band counter. The existing fallback chain stays — if the
        band-specific file is missing, the generic thumb still renders.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function Handoff() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--ink-soft)'}}>Section 07</div>
        <h2>Handoff — what's next</h2>
      </div>

      <div className="row" style={{gap:32,alignItems:'flex-start'}}>
        <div className="grow">
          <h3>Decisions needed (you)</h3>
          <ol style={{paddingLeft:20,fontSize:13,lineHeight:1.7,color:'var(--ink-soft)'}}>
            <li><b>Cover treatment.</b> Option A (icon-as-cover + cartouche), B (full-bleed + title-block), C (cartouche-over), or commission new cover in icon grammar?</li>
            <li><b>Girl-character lock.</b> Confirm: pinafore + pigtails + clasped hands is canonical. Retire the overalls-bob variant.</li>
            <li><b>Per-band marks: in or out?</b> 8 variants is one full illustration day at the icon's quality bar. Skip = ship as-is with single thumbnail.</li>
            <li><b>Hobbit variant.</b> Does it ship <i>alongside</i> the girl-character (parallel edition, marginalia, alternate cover) or <i>replace</i> her entirely? Which 2–3 H-variants commit to first?</li>
            <li><b>Cigarette.</b> Stays as the through-prop? Or replace with something less loaded for distribution (writing-brush, fountain pen) and keep the cigarette as a hand-pressed dedication-page variant only?</li>
          </ol>
        </div>

        <div className="grow">
          <h3>Brief for next illustration pass</h3>
          <ol style={{paddingLeft:20,fontSize:13,lineHeight:1.7,color:'var(--ink-soft)'}}>
            <li>Read <span className="mono">§03</span> (dragon grammar) and <span className="mono">§06</span> (hobbit grammar + style brief) end-to-end before drawing.</li>
            <li>Test every output at <span className="mono">22pt / 153 px / 337 px / 1024 px</span> before shipping.</li>
            <li>Deliver: <span className="mono">dragon-cover-v2.png</span> (if not promoting icon), <span className="mono">dragon-thumb-B0…B7.png</span> if per-band approved, <span className="mono">hobbit-icon-H{'{n}'}.png</span> for each committed H-variant.</li>
            <li>One file per asset — no LaTeX-side toolchain changes beyond the per-chapter macro.</li>
            <li>Always commit the source SVG alongside the PNG raster.</li>
          </ol>
        </div>
      </div>

      <hr />

      <div>
        <h3>Open questions</h3>
        <ul style={{paddingLeft:20,fontSize:13,lineHeight:1.7,color:'var(--ink-soft)'}}>
          <li><b>Dragon-pooh-ring drawing</b> (per Track C §3.2 of the orchestrator brief). What is this exactly? Continuing-motif graphic for the birthday-edition packaging — but its composition, scale, and intended surface aren't specified in what I've seen. Need a one-paragraph brief before I can place it in this stack.</li>
          <li><b>Sengai ○△□ tie-in.</b> The orchestrator brief positions the Sengai Marusankakushikaku motif as the cross-project anchor. Currently absent from the Shaddack book entirely. Add as section dividers? Skip — keep the two book lineages separate?</li>
          <li><b>Back cover.</b> Not present in current PDF. Needs a brief if it's in scope.</li>
        </ul>
      </div>

      <div style={{marginTop:'auto',paddingTop:18,fontSize:11,color:'var(--ink-soft)',fontFamily:"'JetBrains Mono',monospace"}}>
        review file → shaddack-fourier-galaxy--review.html · canonical assets in assets/shaddack-fourier-galaxy/
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hobbit placeholder silhouette — geometric only, deliberately under-drawn.
// v0.3 — CANONICAL hobbit (replaces sketch-placeholder).
// Pulls the hobbit-only crop of the imported hand-illustrated scene.
// (Hand-illustration + watercolour, NOT washi-paper texture as in v0.2.)
// The original SVG placeholder body is preserved at the bottom as
// HobbitSilhouettePlaceholder in case any caller wants the schematic.
function HobbitSilhouette({h = 156, flip = false}) {
  const w = Math.round(h * 656/1000); // hobbit-only.png is 656×1000
  return (
    <img
      src={IMG.hobbit}
      alt="hobbit-traveler — canonical"
      width={w} height={h}
      style={{
        display:'block',
        transform: flip ? 'scaleX(-1)' : 'none',
        // tighten any browser-applied border on transparent edges
        background:'transparent',
      }}
    />
  );
}

// Schematic placeholder kept for any caller that explicitly wants the v0.2 sketch.
// New work should use HobbitSilhouette (canonical).
function HobbitSilhouettePlaceholder({h = 156, color = '#1a1714', accent = '#d68b1a', flip = false}) {
  const rid = React.useId().replace(/:/g, '');
  const patId = `washi-${rid}`;
  const w = Math.round(h * 0.78);
  const washiHref = 'assets/shaddack-fourier-galaxy/washi-paper-texture.png';
  return (
    <svg viewBox="0 0 100 130" width={w} height={h} style={{transform: flip ? 'scaleX(-1)' : 'none'}}>
      <defs>
        <pattern id={patId} patternUnits="userSpaceOnUse" width="100" height="142">
          <image href={washiHref} x="0" y="0" width="100" height="142" preserveAspectRatio="xMidYMid slice" opacity="0.85"/>
        </pattern>
      </defs>
      <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">

        {/* === walking staff (behind everything) === */}
        <line x1="19" y1="9" x2="23" y2="124" strokeWidth="1.7"/>
        <path d="M19 32 q3 -1 5 0 M19 38 q3 -1 5 0 M19 44 q3 -1 5 0" strokeWidth="0.55"/>
        <circle cx="18" cy="9" r="2.6" fill="#fff" stroke={color} strokeWidth="1.2"/>

        {/* === hair curls — top + back === */}
        <path d="M28 18 q-2 -5 1 -7 q3 -2 5 -1" strokeWidth="1.3"/>
        <path d="M33 13 q1 -4 5 -4 q4 0 5 3" strokeWidth="1.3"/>
        <path d="M42 12 q3 -3 7 -1 q3 2 3 5" strokeWidth="1.3"/>
        <path d="M50 17 q2 0 3 4" strokeWidth="1.3"/>
        <path d="M29 23 q-2 1 -3 4" strokeWidth="1.1"/>
        <path d="M27 27 q-2 1 -1 4" strokeWidth="1.0"/>

        {/* === cloak — drapes behind, washi fill === */}
        <path d="M16 50 q-5 8 -3 26 q2 14 5 22 q3 8 6 12 l25 0 q4 -4 6 -16 q2 -16 0 -32 q-2 -10 -8 -12 z"
              fill={`url(#${patId})`} stroke={color} strokeWidth="1.4"/>
        <path d="M22 56 q-2 10 -1 22" strokeWidth="0.7" opacity="0.45"/>
        <path d="M52 55 q3 12 1 26" strokeWidth="0.7" opacity="0.45"/>

        {/* === head contour (right-facing 3/4) === */}
        <path d="M28 25 q-1 9 3 14 q4 4 11 5" strokeWidth="1.5"/>
        <path d="M42 44 q7 -1 10 -6 q3 -6 1 -14" strokeWidth="1.5"/>
        {/* face — one eye, nose pointing right, smile */}
        <circle cx="46" cy="28" r="1.0" fill={color} stroke="none"/>
        <path d="M44 25 q2 -1 4 0" strokeWidth="0.7"/>
        <path d="M50 30 q2 2 1 5 q-1 0.5 -2 0.5" strokeWidth="1.0"/>
        <path d="M45 39 q3 1 6 -1" strokeWidth="0.9"/>
        <path d="M52 33 q3 0 3 3" strokeWidth="1.0"/>

        {/* === cloak clasp at neck — amber === */}
        <circle cx="38" cy="50" r="2.2" fill={accent} stroke={color} strokeWidth="0.6"/>

        {/* === vest body — washi fill === */}
        <path d="M30 51 q-2 8 -1 16 q0 8 3 14 l16 0 q4 -6 5 -14 q1 -10 -1 -16 z"
              fill={`url(#${patId})`} stroke={color} strokeWidth="1.4"/>
        <path d="M34 52 q5 -2 10 0" strokeWidth="1.1"/>
        <line x1="40" y1="54" x2="40" y2="78" strokeWidth="0.6" opacity="0.55"/>
        <circle cx="40" cy="60" r="1.2" fill={accent} stroke={color} strokeWidth="0.5"/>
        <circle cx="40" cy="68" r="1.0" fill={accent} stroke={color} strokeWidth="0.5"/>

        {/* === left arm — grips staff === */}
        <path d="M30 57 q-6 4 -8 12 q-1 4 -2 8" strokeWidth="1.5"/>
        <path d="M20 77 q0 2 2 3" strokeWidth="1.2"/>
        <path d="M19 79 q1 1 3 1 M22 80 q1 1 2 1" strokeWidth="0.7"/>

        {/* === right arm — extended toward dragon, offering ring === */}
        <path d="M50 57 q14 -4 24 -17" strokeWidth="1.7"/>
        <path d="M74 40 q3 -2 4 -5" strokeWidth="1.4"/>
        <path d="M77 36 q1 -1 2 -2" strokeWidth="0.8"/>

        {/* === THE RING — held between thumb and finger === */}
        <ellipse cx="84" cy="32" rx="5.5" ry="2.7" fill="none" stroke={color} strokeWidth="1.7"/>
        <ellipse cx="84" cy="32.6" rx="3.3" ry="1.6" fill="none" stroke={color} strokeWidth="0.7" opacity="0.55"/>
        <circle cx="81" cy="31" r="0.9" fill={accent} stroke="none"/>

        {/* === breeches — washi fill === */}
        <path d="M32 80 q-1 8 -1 16 l16 0 q1 -8 0 -16 z"
              fill={`url(#${patId})`} stroke={color} strokeWidth="1.4"/>
        <line x1="40" y1="80" x2="40" y2="96" strokeWidth="0.6" opacity="0.5"/>
        <path d="M30 96 q5 -1 12 0 M42 96 q5 -1 12 0" strokeWidth="1.0"/>

        {/* === hairy feet — washi-textured === */}
        <path d="M22 104 q-2 5 5 8 q7 2 13 -1 q4 -2 1 -6 q-4 -3 -10 -3 q-7 0 -9 2 z"
              fill={`url(#${patId})`} stroke={color} strokeWidth="1.5"/>
        <path d="M46 104 q-3 0 -4 4 q0 4 6 6 q7 2 13 -1 q5 -2 2 -6 q-4 -3 -10 -3 q-5 0 -7 0 z"
              fill={`url(#${patId})`} stroke={color} strokeWidth="1.5"/>

        {/* foot fur tufts on top */}
        <g strokeWidth="0.9">
          <path d="M24 102 q-1 -2 -1 -3.5"/>
          <path d="M28 100 q0 -2 -1 -3.5"/>
          <path d="M32 99 q0 -2 0 -3.5"/>
          <path d="M36 100 q1 -2 1 -3.5"/>
        </g>
        <g strokeWidth="0.9">
          <path d="M48 102 q-1 -2 -1 -3.5"/>
          <path d="M52 100 q0 -2 -1 -3.5"/>
          <path d="M56 99 q0 -2 0 -3.5"/>
          <path d="M60 100 q1 -2 1 -3.5"/>
        </g>

        {/* === offering trail — faint dashed line from ring toward dragon === */}
        <path d="M89 30 q6 -4 10 -8" strokeWidth="0.55" opacity="0.35" strokeDasharray="1.5,2.5"/>
      </g>
    </svg>
  );
}

// Pipe glyph — held in hobbit hand for some variants
function PipeGlyph({size = 30, color = '#171614'}) {
  return (
    <svg viewBox="0 0 40 24" width={size} height={size * 0.6}>
      <g fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round">
        <path d="M4 14 l20 0 q4 0 6 -3 l3 -6 q1 -2 -1 -2 l-5 0 q-2 0 -3 2 l-2 4 l-18 0 q-2 0 -2 2 z" />
        <path d="M28 5 q2 -3 1 -5" strokeWidth="0.8" opacity="0.5" />
        <path d="M31 4 q3 -4 1 -7" strokeWidth="0.8" opacity="0.5" />
      </g>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function StyleBrief() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--vermilion)'}}>Section 06</div>
        <h2>Hobbit replacement variant — style brief</h2>
      </div>
      <p className="lead">
        Replace the girl with a <b>hobbit-archetype figure</b> drawn in a pen-and-ink
        children's-book register (Shepard / Potter / Blake lineage). Dragon stays
        as-is. The book becomes a meeting of two illustration registers.
      </p>

      <div className="row" style={{gap:28,alignItems:'flex-start',marginTop:8}}>
        <div style={{flex:'1 1 0',background:'#fcfaf6',border:'1px solid var(--line)',padding:'18px 20px',borderRadius:4}}>
          <h3 style={{marginBottom:10}}>Dragon — anime / ink line register</h3>
          <div style={{display:'flex',alignItems:'center',gap:14}}>
            <div className="specimen" style={{width:120,height:120,flexShrink:0}}>
              <img src={IMG.icon} alt="dragon register" style={{maxHeight:'100%',objectPosition:'70% 30%',objectFit:'cover',width:'100%',height:'100%'}} />
            </div>
            <ul style={{margin:0,padding:'0 0 0 18px',fontSize:12,lineHeight:1.55,color:'var(--ink-soft)'}}>
              <li>Confident single-weight ink</li>
              <li>Selective hatching, never exhaustive</li>
              <li>Solid blacks: mane, fang, eye, ground tufts</li>
              <li>Amber accent (eye + cigarette tip)</li>
              <li>Sharp anime-derived contour, no soft pencil</li>
            </ul>
          </div>
          <p style={{fontSize:11,fontStyle:'italic',color:'var(--ink-soft)',marginTop:12,marginBottom:0}}>
            Locked. Do not re-register the dragon.
          </p>
        </div>

        <div style={{flex:'1 1 0',background:'#fcfaf6',border:'1px solid var(--line)',padding:'18px 20px',borderRadius:4}}>
          <h3 style={{marginBottom:10}}>Hobbit — pen-ink children's-book register</h3>
          <div style={{display:'flex',alignItems:'center',gap:14}}>
            <div className="specimen" style={{width:120,height:120,flexShrink:0,background:'#fff'}}>
              <HobbitSilhouette h={102} />
            </div>
            <ul style={{margin:0,padding:'0 0 0 18px',fontSize:12,lineHeight:1.55,color:'var(--ink-soft)'}}>
              <li>Loose, round, sometimes-trembling line</li>
              <li>Hand-drawn feel — small imperfections welcome</li>
              <li>Sparse cross-hatching for shadow only</li>
              <li>No solid blacks (or one small one — boots, vest button)</li>
              <li>3–3.5 heads tall, round belly, oversized hairy feet</li>
            </ul>
          </div>
          <p style={{fontSize:11,fontStyle:'italic',color:'var(--ink-soft)',marginTop:12,marginBottom:0}}>
            Placeholder silhouette — geometric stand-in. Not the deliverable.
          </p>
        </div>
      </div>

      <hr />

      <div>
        <h3>How the two registers meet on the page</h3>
        <div className="notes" style={{marginTop:8}}>
          <div className="note">
            <div className="pinNum">1</div>
            <div><b>Two line-weights, side by side.</b> Dragon stays a tight 1.4-pt ink contour. Hobbit is a looser ~1.2-pt that wobbles. The difference is the point — the dragon is from one world, the hobbit from another, and they are sharing this page.</div>
          </div>
          <div className="note">
            <div className="pinNum amber">2</div>
            <div><b>Shared amber accent.</b> Three points on the dragon side (eye, cigarette tip, mane-hint) plus the cloak clasp + ring glint on the hobbit side. Same hue family across both registers.</div>
          </div>
          <div className="note">
            <div className="pinNum aizome">3</div>
            <div><b>Washi texture as material bridge.</b> Hobbit's cloak, vest, breeches, and feet are washi-filled — reusing the Učijama paper texture. The washi tone (warm cream) softens the contrast with the dragon's white-and-ink and ties the two book families together at the material level.</div>
          </div>
          <div className="note">
            <div className="pinNum">4</div>
            <div><b>Action bridge — the ring.</b> Hobbit's extended hand holds a simple ring out toward the dragon. The ring sits in the white space <i>between</i> the two characters, where neither register dominates. It's where the two worlds touch.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function HobbitGrammar() {
  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--vermilion)'}}>Section 06 · grammar</div>
        <h2>Hobbit character — locked rules</h2>
      </div>
      <p className="lead">
        Constraints any hobbit variant must respect, so it reads as one
        consistent character across all compositions. Authoritative reference is
        the hand-illustrated <span className="mono">hobbit-dragon-scene.png</span>
        (H1 · canonical port — see §06 variants).
      </p>

      <div className="row" style={{gap:28,alignItems:'flex-start',marginTop:6}}>
        <div style={{width:240,flex:'0 0 auto'}}>
          <div className="specimen" style={{width:240,height:300,background:'#fff',padding:0,overflow:'hidden'}}>
            <img src={IMG.hobbit} alt="hobbit canonical" style={{width:'100%',height:'100%',objectFit:'contain',display:'block'}}/>
          </div>
          <div className="specimen-caption" style={{width:240}}>
            <span style={{color:'var(--keep)'}}>★ CANONICAL · hand-illustrated</span>
            <span>hobbit-only.png · 656×1000</span>
          </div>
        </div>

        <div className="grow" style={{minWidth:280}}>
          <div className="rule">
            <div className="k">Line</div>
            <div className="v"><b>Pen-ink, slightly trembling.</b> Looser than the dragon's contour. Single weight ~1.2pt with occasional thinning. Pencil-rough sketch lines underneath are allowed — they help the children's-book feel.</div>
          </div>
          <div className="rule">
            <div className="k">Proportion</div>
            <div className="v"><b>3 to 3.5 heads tall.</b> Round belly. Short legs. Feet are oversized ovals with visible top-of-foot fur — the singular hobbit signal.</div>
          </div>
          <div className="rule">
            <div className="k">Costume</div>
            <div className="v">
              <b>Traveler attire.</b> Linen shirt + open vest + knee breeches + <b>traveling cloak</b> with amber clasp at the neck, draping behind. Cloak length to mid-calf, visible behind the figure. <b>No shoes ever.</b> No backpack (keeps silhouette clean); a small belt-pouch is OK.
            </div>
          </div>
          <div className="rule">
            <div className="k">Walking staff</div>
            <div className="v">Held in <b>left</b> hand (away from the dragon). Plain wood, knob at the top, slightly taller than the figure. Acts as the vertical anchor of the composition.</div>
          </div>
          <div className="rule">
            <div className="k">Action</div>
            <div className="v"><b>Ring offering.</b> Right arm extended forward+up toward the dragon. Ring held simply between thumb and forefinger, or on an open palm. Drawn as a small ellipse with a slight inner-thickness line — no gem, no engraving. One tiny amber glint allowed.</div>
          </div>
          <div className="rule">
            <div className="k">Hair</div>
            <div className="v">Curly, bowl-cut, no parting. Same texture on the head as on the tops of the feet — visual rhyme.</div>
          </div>
          <div className="rule">
            <div className="k">Face</div>
            <div className="v">Round, ruddy, generous nose, small ears (slightly pointed but not exaggerated). Drawn in 3/4 profile facing the dragon. Two dot-eyes — only the dragon-side one fully visible. Mouth is a single curve — usually faint smile or focused calm.</div>
          </div>
          <div className="rule">
            <div className="k">Texture</div>
            <div className="v">
              <b>Watercolour wash</b> on vest, breeches, and feet — saffron / honey-yellow at ~30–50% saturation, allowed to puddle and pool at edges (visible in the canonical, particularly on the breeches). Cloak stays grey ink wash. Skin, hair, staff, and ring stay paper-white / inked. <em>v0.2 used a washi-paper fill — superseded by the hand-illustration's actual watercolour register.</em>
            </div>
          </div>
          <div className="rule">
            <div className="k">Palette</div>
            <div className="v">
              <span className="swatch"><i style={{background:'#171614'}}/> ink #171614</span>{' '}
              <span className="swatch"><i style={{background:'#d68b1a'}}/> amber #d68b1a</span>{' '}
              <span className="swatch"><i style={{background:'#d8c9a8'}}/> washi cream</span>{' '}
              <span className="swatch"><i style={{background:'#fff'}}/> paper #ffffff</span>
              <div style={{marginTop:4}}>Three amber accents allowed: dragon's eye, dragon's cigarette tip, hobbit's cloak clasp. Plus a tiny amber glint on the ring. Nothing else colored.</div>
            </div>
          </div>
          <div className="rule">
            <div className="k">Forbidden</div>
            <div className="v">Specific named-character likenesses (no film-portrait Bilbo or Frodo — keep the figure generic traveler). Bear-like proportions or honey pots. Pointy elf-ears. Anime stylisation on the hobbit (that's the dragon's lane). Soft pencil shading. Background scenery. Sword or weaponry — the only object he carries is the ring.</div>
          </div>
          <div className="rule">
            <div className="k">Test scales</div>
            <div className="v">Same as dragon: <span className="mono">22pt / 153px / 337px / 1024px+</span>. Ring + amber glint must read at every size — the action is the message.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function HobbitVariants() {
  // v0.3 — Canonical hand-illustration is now the BASE for all variants.
  // assets/shaddack-fourier-galaxy/hobbit-dragon-scene.png is the H1 ship.
  // H2..H8 are described as deltas; full per-variant illustrator briefs
  // are rendered to exports/H1.png..H8.png + matching SVG (download
  // index at exports/index.html).
  const cards = [
    {code:'H2', name:'ring on cupped palm', tier:'B',
     cue:'Both hands together at waist height, ring resting on open palms held low. Reverent / cautious offering — body posture less assertive than H1.',
     change:'right arm → down to waist · left hand joins · staff tucked'},
    {code:'H3', name:'ring on staff-tip', tier:'B · chapter divider',
     cue:'Hobbit raises the walking staff vertical; the gold ring balances on the upper knob. Dragon\'s eye meets the ring exactly.',
     change:'ring → staff-top · right hand → empty, open palm'},
    {code:'H4', name:'ring on the ground', tier:'B · chapter divider',
     cue:'Hobbit gestures palm-down at a ring lying on the ground tufts between him and the dragon. Decision rests with the dragon.',
     change:'ring → ground line · right arm → palm-down gesture'},
    {code:'H5', name:'kneeling, ring up', tier:'C · dramatic',
     cue:'Hobbit on one knee, both arms raised, ring held overhead with both hands. Most-supplicating variant. Head at dragon-chest height.',
     change:'stand → kneel · arms → overhead two-handed · staff laid down'},
    {code:'H6', name:'ring held back', tier:'C · narrative beat',
     cue:'Hesitation. Ring withdrawn behind the cloak; reader sees only the closed fist behind the hobbit\'s back.',
     change:'right arm → tucked behind cloak · gaze still on dragon'},
    {code:'H7', name:'dragon accepts', tier:'A · resolution',
     cue:'The cigarette is gone; the gold ring sits where the cigarette was. Hobbit\'s right hand empty, palm-up at waist; faint smile.',
     change:'erase cigarette + smoke · ring → dragon\'s mouth · hand → empty'},
    {code:'H8', name:'on the dragon, ring on horn', tier:'C · wild card',
     cue:'Hobbit perched on the dragon\'s neck has hung the ring on one of the dragon\'s horns. Companion atop the great creature, not rider.',
     change:'hobbit → on dragon\'s neck · ring → rear horn · staff across lap'},
  ];

  return (
    <div className="sheet">
      <div>
        <div className="small-caps" style={{color:'var(--keep)'}}>Section 06 · variants · v0.3</div>
        <h2>Hobbit + dragon — canonical scene + 7 scene deltas</h2>
      </div>
      <p className="lead">
        The hand-illustrated <span className="mono">hobbit-dragon-scene.png</span>
        is H1, the canonical port. Every other variant below is described as a
        <b> delta from H1</b> — small, surgical changes the illustrator can apply
        without redrawing the whole composition. Detailed per-variant briefs +
        annotation overlays live at <span className="mono">exports/H1\u2026H8</span>
        (.svg editable / .png 2400px).
      </p>

      {/* === Featured H1 — canonical hand-illustrated scene === */}
      <div style={{marginTop:6,padding:14,background:'#fcfaf6',border:'1px solid var(--line)',borderRadius:4}}>
        <div className="small-caps" style={{color:'var(--keep)'}}>★ H1 · canonical port — ring offering · SHIP FIRST</div>
        <div className="row" style={{gap:24,marginTop:8,alignItems:'flex-start'}}>
          <div className="specimen" style={{width:420,height:316,padding:0,overflow:'hidden',background:'#fff'}}>
            <img src={IMG.scene} alt="canonical scene" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
          </div>
          <div className="grow" style={{maxWidth:420}}>
            <p style={{fontSize:13,lineHeight:1.55,color:'var(--ink)',marginBottom:10}}>
              <b>Hobbit-traveler offering a ring to the dragon.</b> Walking staff
              in left hand, right arm extended forward and up. Eyes meet. The
              cigarette smoke and the held-up ring share the negative space
              between them.
            </p>
            <div className="notes">
              <div className="note">
                <div className="pinNum amber">1</div>
                <div><b>Three amber accents.</b> Cloak clasp · held ring · cigarette ember + dragon's eye. Reading order: dragon → ring → hobbit's face.</div>
              </div>
              <div className="note">
                <div className="pinNum amber">2</div>
                <div><b>Watercolour wash</b>, not washi fill. Saffron / honey-yellow on vest, breeches, feet; visible pooling at edges. Cloak grey-ink. Skin paper-white.</div>
              </div>
              <div className="note">
                <div className="pinNum">3</div>
                <div><b>Composition is locked.</b> Do not rescale the hobbit or move the dragon. All H2–H8 variants are deltas from this position.</div>
              </div>
              <div className="note">
                <div className="pinNum">4</div>
                <div><b>Source</b>: <span className="mono">assets/shaddack-fourier-galaxy/hobbit-dragon-scene.png</span> — hand-illustration + watercolour. Anchors the cover, §06, and the §07 resolution.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h3 style={{marginTop:18}}>H2 → H8 · scene deltas from H1</h3>
      <p style={{fontSize:12,color:'var(--ink-soft)',marginTop:0}}>
        Each card shows the rendered illustrator brief — full sheet at{' '}
        <span className="mono">exports/H[n].png</span> / editable at <span className="mono">exports/H[n].svg</span>.
      </p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:14,marginTop:6}}>
        {cards.map(v => (
          <a key={v.code} href={`exports/${v.code}.svg`} target="_blank" rel="noopener"
             className="band-card" style={{padding:0,overflow:'hidden',textDecoration:'none',color:'inherit',display:'flex',flexDirection:'column'}}>
            <div style={{width:'100%',aspectRatio:'19/12',background:'#f3ede2',overflow:'hidden'}}>
              <img src={`exports/${v.code}.png`} alt={`${v.code} reference`}
                   style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
            </div>
            <div style={{padding:'10px 12px'}}>
              <div className="band-code" style={{color: v.tier.startsWith('A') ? 'var(--keep)' : 'var(--ink)'}}>{v.code} · <span style={{fontSize:10,fontWeight:600,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-soft)'}}>{v.tier}</span></div>
              <div className="band-name">{v.name}</div>
              <div className="band-cue" style={{fontSize:11.5}}>{v.cue}</div>
              <div style={{marginTop:6,fontSize:10.5,color:'var(--vermilion)',fontFamily:'JetBrains Mono, monospace'}}>
                Δ {v.change}
              </div>
            </div>
          </a>
        ))}
      </div>

      <hr />
      <p style={{fontSize:12,color:'var(--ink-soft)'}}>
        <b>Recommend</b>: H1 (canonical) is already in hand. Commission{' '}
        <b>H7</b> next as the resolution book-end (cigarette → ring in mouth,
        hobbit's hand empty). <b>H3</b> and <b>H4</b> are the strongest
        chapter-divider candidates.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function App() {
  return (
    <DesignCanvas>
      <DCSection id="inventory" title="01 · What shipped" subtitle="Three assets, three usages — all at print scale">
        <DCArtboard id="inv" label="Inventory + usage map" width={900} height={840}>
          <InventorySheet />
        </DCArtboard>
      </DCSection>

      <DCSection id="critique" title="02 · Critique" subtitle="Keep / change / works-at-scale">
        <DCArtboard id="crit-icon" label="dragon-icon · keep" width={820} height={780}>
          <CritiqueIcon />
        </DCArtboard>
        <DCArtboard id="crit-cover" label="dragon-cover · change" width={820} height={780}>
          <CritiqueCover />
        </DCArtboard>
        <DCArtboard id="crit-thumb" label="dragon-thumbnail · in situ" width={920} height={800}>
          <CritiqueThumb />
        </DCArtboard>
      </DCSection>

      <DCSection id="grammar" title="03 · Character grammar" subtitle="Locked rules for any future variant">
        <DCArtboard id="grammar-lock" label="One-page standards" width={1000} height={880}>
          <GrammarLock />
        </DCArtboard>
      </DCSection>

      <DCSection id="cover" title="04 · Cover refinement" subtitle="Three options, ranked cheapest → most thorough">
        <DCArtboard id="cover-a" label="A · icon-as-cover" width={560} height={900}>
          <CoverProposalA />
        </DCArtboard>
        <DCArtboard id="cover-b" label="B · full-bleed + title-block" width={560} height={860}>
          <CoverProposalB />
        </DCArtboard>
        <DCArtboard id="cover-c" label="C · cartouche-over" width={560} height={880}>
          <CoverProposalC />
        </DCArtboard>
      </DCSection>

      <DCSection id="bands" title="05 · Per-band chapter marks" subtitle="B0–B7 — one continuing dragon, eight props">
        <DCArtboard id="band-marks" label="B0 → B7 thumbnail brief" width={1100} height={920}>
          <BandMarks />
        </DCArtboard>
      </DCSection>

      <DCSection id="hobbit" title="06 · Hobbit replacement variant" subtitle="Girl → hobbit (pen-ink register). Anime dragon × children's-book hobbit.">
        <DCArtboard id="hobbit-brief" label="Style brief — two registers, one page" width={1000} height={860}>
          <StyleBrief />
        </DCArtboard>
        <DCArtboard id="hobbit-grammar" label="Hobbit grammar — locked rules" width={1000} height={1080}>
          <HobbitGrammar />
        </DCArtboard>
        <DCArtboard id="hobbit-variants" label="H1 → H8 composition variants" width={1100} height={1760}>
          <HobbitVariants />
        </DCArtboard>
      </DCSection>

      <DCSection id="handoff" title="07 · Handoff" subtitle="Decisions you owe + brief for next illustration pass">
        <DCArtboard id="handoff-sheet" label="Decisions + brief + open questions" width={1000} height={740}>
          <Handoff />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
