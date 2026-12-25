export const STORY_TEMPLATES = [
  {
    id: 'single-artifact',
    name: 'Multi-Modal Object Study',
    description: '3 chapters · 6 steps: context, IIIF close reading with prompt, 3D inspection, Linked Art & custody.',
    story: {
      id: 'template-artifact-deep-dive',
      title: 'Ptolemaic Temple Sculpture & Epigraphy: Object Study',
      subtitle: 'A six-step multi-modal study combining archival close reading, 3D morphology, semantic records, and provenance',
      author: 'Curatorial Team',
      institution: 'Department of Antiquities',
      layout: 'folio',
      hero: {
        badge: 'Multi-Modal Object Study',
        ctaLabel: 'Begin Object Study',
      },
      chapters: [
        {
          id: 'ch-context',
          title: 'I. Context & Close Reading',
          beats: [
            {
              id: 'b-intro',
              title: 'Archaeological Context & Discovery',
              viewer: 'narrative',
              date: '1799-07-15',
              location: { place: 'Rashid (Rosetta), Egypt', lat: 31.4408, lng: 30.3822 },
              narrative:
                'Begin with a concise curatorial framing of the object’s discovery, material, and significance. Use inline glossary terms such as [[granodiorite|A coarse-grained intrusive igneous rock prized in ancient Egypt for royal stelae and colossal sculpture.]] and [[stela|An upright carved stone slab bearing commemorative or official inscriptions.]] to explain specialist vocabulary without cluttering the prose.',
              audioCue: {
                src: '',
                label: 'Curator introduction (0:30)',
                transcript:
                  'Add a spoken curator introduction URL here, along with a WCAG-accessible transcript for visitors reading silently.',
              },
              timelineEventId: 'ev-1',
            },
            {
              id: 'b-iiif-detail',
              title: 'High-Resolution Epigraphic Detail',
              viewer: 'iiif',
              src: 'https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json',
              date: '196 BCE',
              location: { place: 'Memphis, Egypt', lat: 29.8447, lng: 31.2508 },
              narrative:
                'Use an **IIIF** beat to guide visitors across specific bands of an inscription or manuscript. Manifest annotations appear automatically as clickable pills below, and a **Look Closer** prompt can zoom directly to a custom drawn region.',
              viewState: {
                canvasIndex: 0,
                regionBox: [0.12, 0.3, 0.76, 0.36],
              },
              prompt: {
                question: 'How does the script density change between the central Demotic register and the lower Greek lines?',
                answer: 'The Demotic script uses rapid, cursive ligatures carved in closely packed horizontal lines, whereas the Greek capitals are evenly spaced and monumental.',
                focusViewState: {
                  canvasIndex: 0,
                  regionBox: [0.16, 0.42, 0.68, 0.24],
                },
              },
              timelineEventId: 'ev-2',
            },
          ],
        },
        {
          id: 'ch-3d',
          title: 'II. 3D Form & Surface Craft',
          beats: [
            {
              id: 'b-3d-overview',
              title: 'Three-Quarter 3D Overview',
              viewer: 'glb',
              src: 'https://micropasts.github.io/glb-viewer/models/scarab.glb',
              date: 'c. 300 BCE',
              location: { place: 'Heliopolis, Egypt', lat: 30.1294, lng: 31.3075 },
              narrative:
                'Pair 2D epigraphy with a **3D GLB** model so visitors can appreciate volume, proportion, and sculptural symmetry. Capture distinct camera orbits across consecutive beats to direct attention like a gallery tour.',
              viewState: {
                camera: {
                  position: [2.1, 1.65, 2.6],
                  target: [0, 0.3, 0],
                  fov: 38,
                },
              },
              timelineEventId: 'ev-3',
            },
            {
              id: 'b-3d-tooling',
              title: 'Close Inspection of Tooling & Plinth',
              viewer: 'glb',
              src: 'https://micropasts.github.io/glb-viewer/models/scarab.glb',
              date: '1802',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'A second camera preset orbits down to the flank and dressed plinth base, highlighting the transition from polished carapace to rough stone mounting. Switch to **Freeform** to inspect freely.',
              viewState: {
                camera: {
                  position: [-2.0, 0.8, 1.9],
                  target: [0, 0.25, 0],
                  fov: 34,
                },
              },
              timelineEventId: 'ev-4',
            },
          ],
        },
        {
          id: 'ch-records',
          title: 'III. Semantic Metadata & Custody',
          beats: [
            {
              id: 'b-linked-art',
              title: 'Linked Art Entity Graph',
              viewer: 'linked-art',
              date: '1802',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Present structured **CIDOC-CRM / Linked Art** assertions connecting the object to its material, production workshop, and institutional accession.',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://example.org/objects/ea74',
                type: 'HumanMadeObject',
                _label: 'Colossal Granodiorite Scarab',
                classified_as: [{ id: 'http://vocab.getty.edu/aat/300047090', type: 'Type', _label: 'Sculpture' }],
                made_of: [{ id: 'http://vocab.getty.edu/aat/300011177', type: 'Material', _label: 'Granodiorite' }],
                produced_by: {
                  type: 'Production',
                  _label: 'Ptolemaic Workshop Carving',
                  timespan: { type: 'TimeSpan', _label: 'c. 300 BCE', begin_of_the_begin: '-0320-01-01', end_of_the_end: '-0280-12-31' },
                  took_place_at: [{ type: 'Place', _label: 'Heliopolis, Egypt' }],
                },
              },
              timelineEventId: 'ev-4',
            },
            {
              id: 'b-provenance',
              title: 'Custody & Research Timeline',
              viewer: 'provenance',
              date: '2022',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Close the study with a chronological custody view synchronized with the bottom timeline strip and **ChronoMap**.',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://example.org/objects/ea24',
                type: 'HumanMadeObject',
                _label: 'Inscribed Stela & Sculpture Study',
                produced_by: {
                  type: 'Production',
                  _label: 'Carved in Ptolemaic Egypt',
                  timespan: { type: 'TimeSpan', _label: '196 BCE', begin_of_the_begin: '-0196-01-01', end_of_the_end: '-0196-12-31' },
                  took_place_at: [{ type: 'Place', _label: 'Memphis, Egypt' }],
                },
                changed_ownership_through: [
                  {
                    type: 'Acquisition',
                    _label: 'Permanent Collection Accession',
                    timespan: { type: 'TimeSpan', _label: '1802', begin_of_the_begin: '1802-01-01', end_of_the_end: '1802-12-31' },
                    transferred_title_to: [{ type: 'Group', _label: 'National Collection' }],
                  },
                ],
              },
              timelineEventId: 'ev-5',
            },
          ],
        },
      ],
      timeline: {
        title: 'Object Custody Spine',
        events: [
          { id: 'ev-3', date: 'c. 300 BCE', year: -300, lat: 30.1294, lng: 31.3075, title: 'Sculpture carved in granodiorite', actor: 'Ptolemaic Workshop', place: 'Heliopolis, Egypt' },
          { id: 'ev-2', date: '196 BCE', year: -196, lat: 29.8447, lng: 31.2508, title: 'Decree inscribed on royal stela', actor: 'Temple Priesthood', place: 'Memphis, Egypt' },
          { id: 'ev-1', date: '1799-07-15', year: 1799, lat: 31.4408, lng: 30.3822, title: 'Rediscovered in masonry foundations', actor: 'Field Engineers', place: 'Rashid, Egypt' },
          { id: 'ev-4', date: '1802', year: 1802, lat: 51.5194, lng: -0.127, title: 'Entered permanent museum collection', actor: 'Department of Antiquities', place: 'London, UK' },
          { id: 'ev-5', date: '2022', year: 2022, lat: 51.5194, lng: -0.127, title: 'Digital research & exhibition publication', actor: 'Curatorial Team', place: 'London, UK' },
        ],
      },
    },
  },
  {
    id: 'findspot-journey',
    name: 'Findspot & Custody Journey',
    description: '3 chapters · 5 geolocated steps built for ChronoMap, provenance tracking, and archival inquiry.',
    story: {
      id: 'template-custody-journey',
      title: 'From Temple Precinct to Museum Gallery',
      subtitle: 'Tracing an ancient inscription across five locations and two millennia of movement and scholarship',
      author: 'Archival Research Group',
      institution: 'Museum Archives',
      layout: 'overlay',
      hero: {
        badge: 'Provenance Trail',
        ctaLabel: 'Follow the Journey',
      },
      chapters: [
        {
          id: 'ch-origin',
          title: 'I. Original Setting & Rediscovery',
          beats: [
            {
              id: 'b-temple',
              title: '196 BCE — Erected in the Temple Precinct',
              viewer: 'narrative',
              date: '196 BCE',
              location: { place: 'Memphis, Egypt', lat: 29.8447, lng: 31.2508 },
              narrative:
                'Originally set upright in a Ptolemaic temple courtyard, the decree was intended for public reading by priests, scribes, and officials. Every beat in this template includes a date and coordinates so **ChronoMap** automatically plots the full trajectory.',
              timelineEventId: 'ev-temple',
            },
            {
              id: 'b-field',
              title: '1799 — Uncovered During Fortification Work',
              viewer: 'iiif',
              src: 'https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json',
              date: '1799-07-15',
              location: { place: 'Rashid (Rosetta), Egypt', lat: 31.4408, lng: 30.3822 },
              narrative:
                'Reused as building stone in medieval foundations at Rashid, the slab was recognized immediately for its three parallel scripts and recorded via an ink [[squeeze|A wet-paper or inked impression taken directly from a carved stone inscription.]].',
              viewState: {
                canvasIndex: 0,
                regionBox: [0.1, 0.1, 0.8, 0.8],
              },
              prompt: {
                question: 'Why did field officers immediately recognize this broken block as historically exceptional?',
                answer: 'The final lines of the Greek script explicitly stated that the same text was repeated in two Egyptian scripts above it, promising a bilingual key to hieroglyphs.',
                focusViewState: {
                  canvasIndex: 0,
                  regionBox: [0.15, 0.65, 0.7, 0.25],
                },
              },
              timelineEventId: 'ev-exc',
            },
          ],
        },
        {
          id: 'ch-transit',
          title: 'II. Archival Copying & Transit',
          beats: [
            {
              id: 'b-cairo',
              title: '1800 — Rubbings & Lithographic Circulation',
              viewer: 'narrative',
              date: '1800',
              location: { place: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357 },
              narrative:
                'Transported to Cairo for study, the stone was inked like a printing block so paper impressions could be dispatched to European scholars before the monument ever left Egypt.',
              timelineEventId: 'ev-cairo',
            },
            {
              id: 'b-port',
              title: '1801–1802 — Alexandria Transfer & Sea Passage',
              viewer: 'narrative',
              date: '1801-09',
              location: { place: 'Alexandria, Egypt', lat: 31.2001, lng: 29.9187 },
              narrative:
                'Under Article XVI of the Treaty of Alexandria, the stone and accompanying monumental sculptures were crated at the harbour and shipped to Portsmouth in early 1802.',
              timelineEventId: 'ev-alex',
            },
          ],
        },
        {
          id: 'ch-collection',
          title: 'III. Museum Accession & Study',
          beats: [
            {
              id: 'b-museum',
              title: '1802 — Permanent Collection & Custody Spine',
              viewer: 'provenance',
              date: '1802-03',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Accessioned in 1802 and placed on public display shortly after. Open **ChronoMap** in the top toolbar to view all five geographical stages connected across time.',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://example.org/objects/custody-trail',
                type: 'HumanMadeObject',
                _label: 'Trilingual Decree Stela',
                produced_by: {
                  type: 'Production',
                  _label: 'Inscribed at Memphis',
                  timespan: { type: 'TimeSpan', _label: '196 BCE', begin_of_the_begin: '-0196-01-01', end_of_the_end: '-0196-12-31' },
                  took_place_at: [{ type: 'Place', _label: 'Memphis, Egypt' }],
                },
                changed_ownership_through: [
                  {
                    type: 'TransferOfCustody',
                    _label: 'Rediscovered at Fort Julien',
                    timespan: { type: 'TimeSpan', _label: '1799', begin_of_the_begin: '1799-07-15', end_of_the_end: '1799-07-15' },
                    took_place_at: [{ type: 'Place', _label: 'Rashid, Egypt' }],
                  },
                  {
                    type: 'Acquisition',
                    _label: 'Museum Accession',
                    timespan: { type: 'TimeSpan', _label: '1802', begin_of_the_begin: '1802-03-01', end_of_the_end: '1802-03-31' },
                    transferred_title_to: [{ type: 'Group', _label: 'National Museum' }],
                  },
                ],
              },
              timelineEventId: 'ev-acc',
            },
          ],
        },
      ],
      timeline: {
        title: 'Custody & Movement Spine',
        events: [
          { id: 'ev-temple', date: '196 BCE', year: -196, lat: 29.8447, lng: 31.2508, title: 'Erected in temple precinct', actor: 'Ptolemaic Priesthood', place: 'Memphis, Egypt' },
          { id: 'ev-exc', date: '1799-07-15', year: 1799, lat: 31.4408, lng: 30.3822, title: 'Uncovered in fort foundations', actor: 'Field Expedition', place: 'Rashid, Egypt' },
          { id: 'ev-cairo', date: '1800', year: 1800, lat: 30.0444, lng: 31.2357, title: 'Inked rubbings circulated', actor: 'Archival Draughtsmen', place: 'Cairo, Egypt' },
          { id: 'ev-alex', date: '1801-09', year: 1801, lat: 31.2001, lng: 29.9187, title: 'Transferred under Treaty of Alexandria', actor: 'Diplomatic Commission', place: 'Alexandria, Egypt' },
          { id: 'ev-acc', date: '1802-03', year: 1802, lat: 51.5194, lng: -0.127, title: 'Accessioned into museum register', actor: 'Department of Antiquities', place: 'London, UK' },
        ],
      },
    },
  },
  {
    id: 'conservation-compare',
    name: 'Conservation & Imaging Dossier',
    description: '3 chapters · 5 steps: condition survey, IIIF mapping, before/after slider, RTI raking light & log.',
    story: {
      id: 'template-conservation-compare',
      title: 'Surface Cleaning & Scientific Conservation Dossier',
      subtitle: 'A five-step conservation report combining condition notes, deep-zoom mapping, curtain comparison, and raking-light analysis',
      author: 'Conservation Studio',
      institution: 'Heritage Science Unit',
      layout: 'split-left',
      hero: {
        badge: 'Conservation Report',
        ctaLabel: 'Inspect Treatment',
      },
      chapters: [
        {
          id: 'ch-assessment',
          title: 'I. Pre-Treatment Condition Survey',
          beats: [
            {
              id: 'b-condition',
              title: 'Surface Accretions & Historical Coatings',
              viewer: 'narrative',
              date: '1998-11',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Document baseline condition before intervention: nineteenth-century wax coatings, chalk infill used to heighten legibility, and accumulated [[patina|A surface film formed by natural ageing, handling, or historic conservation treatments.]]. Record solvent tests and ethical conservation limits here.',
              timelineEventId: 'ev-survey',
            },
            {
              id: 'b-mapping',
              title: 'High-Resolution Condition Mapping',
              viewer: 'iiif',
              src: 'https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json',
              date: '1999-01',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Pinpoint vulnerable fractures, micro-flaking, or historic pigment traces using an IIIF manifest with region-linked condition prompts.',
              viewState: {
                canvasIndex: 0,
                regionBox: [0.15, 0.2, 0.7, 0.45],
              },
              prompt: {
                question: 'Why did conservators leave a small uncleaned witness square on the stone surface?',
                answer: 'Retaining an untreated reference patch preserves physical evidence of the historic chalk and wax coatings for future analytical sampling.',
                focusViewState: {
                  canvasIndex: 0,
                  regionBox: [0.62, 0.7, 0.2, 0.16],
                },
              },
              timelineEventId: 'ev-map',
            },
          ],
        },
        {
          id: 'ch-treatment',
          title: 'II. Comparative & Raking-Light Imaging',
          beats: [
            {
              id: 'b-compare',
              title: 'Before & After Surface Cleaning',
              viewer: 'compare',
              date: '1999-06',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Drag the vertical divider (or use the **Left / Right arrow keys**) to compare the uncleaned surface with the stabilized post-treatment state. Replace the image URLs in the beat editor with your own registered conservation photographs.',
              viewState: {
                beforeUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=1200&q=80',
                afterUrl: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=1200&q=80',
                beforeLabel: 'Before Treatment',
                afterLabel: 'After Treatment',
              },
              timelineEventId: 'ev-clean',
            },
            {
              id: 'b-rti',
              title: 'Raking-Light Surface Verification (RTI)',
              viewer: 'rti',
              src: 'synthetic://coin',
              date: '1999-07',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Verify that cleaning removed only overlying grime without abrading original chisel edges. Drag across the stage to sweep virtual raking light across micro-topography.',
              viewState: {
                lightAzimuth: 38,
                lightElevation: 18,
                shaderMode: 'specular',
              },
              timelineEventId: 'ev-rti',
            },
          ],
        },
        {
          id: 'ch-record',
          title: 'III. Post-Treatment Archive',
          beats: [
            {
              id: 'b-post-log',
              title: 'Treatment History & Environmental Spec',
              viewer: 'provenance',
              date: '1999-10',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Archive the full conservation lifecycle alongside long-term gallery environmental targets (relative humidity, lux limits, and periodic monitoring).',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://example.org/conservation/dossier-1999',
                type: 'HumanMadeObject',
                _label: 'Conserved Stone Monument',
                produced_by: {
                  type: 'Production',
                  _label: 'Baseline Condition Survey',
                  timespan: { type: 'TimeSpan', _label: '1998-11', begin_of_the_begin: '1998-11-01', end_of_the_end: '1998-11-30' },
                  took_place_at: [{ type: 'Place', _label: 'Conservation Studio' }],
                },
                changed_ownership_through: [
                  {
                    type: 'Activity',
                    _label: 'Surface Cleaning & Stabilization Completed',
                    timespan: { type: 'TimeSpan', _label: '1999-07', begin_of_the_begin: '1999-07-01', end_of_the_end: '1999-07-31' },
                  },
                ],
              },
              timelineEventId: 'ev-display',
            },
          ],
        },
      ],
      timeline: {
        title: 'Conservation Treatment Log',
        events: [
          { id: 'ev-survey', date: '1998-11', year: 1998, lat: 51.5194, lng: -0.127, title: 'Pre-treatment microscopy & solvent tests', actor: 'Conservation Studio', place: 'London' },
          { id: 'ev-map', date: '1999-01', year: 1999, lat: 51.5194, lng: -0.127, title: 'High-resolution condition mapping', actor: 'Imaging Lab', place: 'London' },
          { id: 'ev-clean', date: '1999-06', year: 1999, lat: 51.5194, lng: -0.127, title: 'Removal of historic wax & chalk coatings', actor: 'Stone Conservators', place: 'London' },
          { id: 'ev-rti', date: '1999-07', year: 1999, lat: 51.5194, lng: -0.127, title: 'Post-treatment raking-light verification', actor: 'Heritage Science Unit', place: 'London' },
          { id: 'ev-display', date: '1999-10', year: 1999, lat: 51.5194, lng: -0.127, title: 'Returned to climate-controlled gallery case', actor: 'Exhibition Team', place: 'London' },
        ],
      },
    },
  },
  {
    id: 'classroom-inquiry',
    name: 'Classroom Inquiry Trail',
    description: '3 chapters · 5 steps with Look Closer prompts, region zooms, glossary terms & revealable answers.',
    story: {
      id: 'template-classroom-inquiry',
      title: 'Unlocking Ancient Scripts: Guided Inquiry Trail',
      subtitle: 'An interactive five-step lesson using Look Closer prompts, zoomed evidence regions, and 3D inspection',
      author: 'Museum Learning Team',
      institution: 'Schools & Learning Programme',
      layout: 'folio',
      hero: {
        badge: 'Learning Trail · 5 Steps',
        ctaLabel: 'Start Investigation',
      },
      chapters: [
        {
          id: 'ch-observe',
          title: 'I. Observe the Evidence',
          beats: [
            {
              id: 'b-hook',
              title: 'Step 1: What Makes an Object a Historical Source?',
              viewer: 'narrative',
              date: '196 BCE',
              location: { place: 'Memphis, Egypt', lat: 29.8447, lng: 31.2508 },
              narrative:
                'Before reading any translation, historians examine an object’s **material**, **scale**, and **context**. In this trail you will inspect a royal [[stela|An upright stone slab carved with an official public inscription.]] and a colossal temple sculpture to ask how rulers communicated power in Ptolemaic Egypt.',
              prompt: {
                question: 'Why would a ruler choose hard dark stone instead of papyrus for a public temple decree?',
                answer: 'Stone endures for centuries in an open courtyard and signals permanence and royal authority, whereas papyrus was fragile and kept in temple archives.',
              },
              timelineEventId: 'ev-l1',
            },
            {
              id: 'b-scripts',
              title: 'Step 2: Spotting Three Different Scripts',
              viewer: 'iiif',
              src: 'https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json',
              date: '196 BCE',
              location: { place: 'Memphis, Egypt', lat: 29.8447, lng: 31.2508 },
              narrative:
                'Look across the face of the stone from top to bottom. Three distinct writing systems appear on the same slab: sacred **hieroglyphs**, everyday **Demotic**, and **Ancient Greek**. Click **Show on Stage** below to zoom straight into the transition between scripts.',
              viewState: {
                canvasIndex: 0,
                regionBox: [0.1, 0.08, 0.8, 0.84],
              },
              prompt: {
                question: 'Who in Ptolemaic Egypt was each of the three scripts intended to reach?',
                answer: 'Hieroglyphs addressed the gods and temple priesthood, Demotic served Egyptian literate administrators, and Greek was read by the Macedonian-Greek ruling court.',
                focusViewState: {
                  canvasIndex: 0,
                  regionBox: [0.16, 0.28, 0.68, 0.34],
                },
              },
              timelineEventId: 'ev-l2',
            },
          ],
        },
        {
          id: 'ch-craft',
          title: 'II. Examine Form & Symbolism',
          beats: [
            {
              id: 'b-scarab-study',
              title: 'Step 3: Symbolism in Three Dimensions',
              viewer: 'glb',
              src: 'https://micropasts.github.io/glb-viewer/models/scarab.glb',
              date: 'c. 300 BCE',
              location: { place: 'Heliopolis, Egypt', lat: 30.1294, lng: 31.3075 },
              narrative:
                'Examine this colossal granodiorite scarab beetle. Ancient Egyptians associated the dung beetle (*Khepri*) with the sun rolling across the sky each morning. Rotate the 3D model to study how the sculptor simplified natural anatomy into monumental geometry.',
              viewState: {
                camera: {
                  position: [2.2, 1.5, 2.5],
                  target: [0, 0.3, 0],
                  fov: 38,
                },
              },
              prompt: {
                question: 'Which parts of the sculpture were polished brightest, and why?',
                answer: 'The curved upper wing-cases were ground to a high sheen to catch sunlight in the temple precinct, while the hidden base was left roughly dressed to seat securely on its plinth.',
              },
              timelineEventId: 'ev-l3',
            },
          ],
        },
        {
          id: 'ch-interpret',
          title: 'III. Connect & Interpret',
          beats: [
            {
              id: 'b-data-literacy',
              title: 'Step 4: Reading a Museum Catalogue Record',
              viewer: 'linked-art',
              date: '1802',
              location: { place: 'London, UK', lat: 51.5194, lng: -0.127 },
              narrative:
                'Museums record standardized metadata—material, date, findspot, and acquisition—so researchers worldwide can link related objects. Explore the structured record for the colossal scarab.',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://www.britishmuseum.org/collection/object/Y_EA74',
                type: 'HumanMadeObject',
                _label: 'Colossal Granodiorite Scarab (EA74)',
                classified_as: [{ id: 'http://vocab.getty.edu/aat/300047090', type: 'Type', _label: 'Sculpture' }],
                made_of: [{ id: 'http://vocab.getty.edu/aat/300011177', type: 'Material', _label: 'Granodiorite' }],
              },
              timelineEventId: 'ev-l4',
            },
            {
              id: 'b-synthesis',
              title: 'Step 5: Tracing Two Thousand Years of History',
              viewer: 'provenance',
              date: '1822',
              location: { place: 'Paris, France', lat: 48.8566, lng: 2.3522 },
              narrative:
                'Review the full timeline from Ptolemaic carving to modern scholarship. Ask students to identify which event changed how the object was understood—from temple monument to building rubble to key to a lost language.',
              data: {
                '@context': 'https://linked.art/ns/v1/linked-art.json',
                id: 'https://www.britishmuseum.org/collection/object/Y_EA24',
                type: 'HumanMadeObject',
                _label: 'The Rosetta Stone (EA24)',
                produced_by: {
                  type: 'Production',
                  _label: 'Memphis Decree Inscribed',
                  timespan: { type: 'TimeSpan', _label: '196 BCE', begin_of_the_begin: '-0196-01-01', end_of_the_end: '-0196-12-31' },
                },
                changed_ownership_through: [
                  {
                    type: 'Acquisition',
                    _label: 'Public Display & Decipherment Era',
                    timespan: { type: 'TimeSpan', _label: '1802–1822', begin_of_the_begin: '1802-01-01', end_of_the_end: '1822-09-27' },
                  },
                ],
              },
              timelineEventId: 'ev-l5',
            },
          ],
        },
      ],
      timeline: {
        title: 'Inquiry Timeline',
        events: [
          { id: 'ev-l3', date: 'c. 300 BCE', year: -300, lat: 30.1294, lng: 31.3075, title: 'Colossal Scarab carved', actor: 'Ptolemaic Sculptors', place: 'Heliopolis' },
          { id: 'ev-l1', date: '196 BCE', year: -196, lat: 29.8447, lng: 31.2508, title: 'Memphis Decree enacted', actor: 'Priests of Memphis', place: 'Memphis' },
          { id: 'ev-l2', date: '1799', year: 1799, lat: 31.4408, lng: 30.3822, title: 'Three scripts rediscovered', actor: 'Fort Julien Engineers', place: 'Rashid' },
          { id: 'ev-l4', date: '1802', year: 1802, lat: 51.5194, lng: -0.127, title: 'Entered British Museum', actor: 'The British Museum', place: 'London' },
          { id: 'ev-l5', date: '1822', year: 1822, lat: 48.8566, lng: 2.3522, title: 'Hieroglyphs deciphered', actor: 'J.-F. Champollion', place: 'Paris' },
        ],
      },
    },
  },
];
