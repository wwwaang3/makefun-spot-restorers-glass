// Curated catalog of 12 museum tableaux across 3 escalating wings (144 total forgeries),
// plus renderTableau() and structural validation verifyAllTableaux().

import { WINGS } from './config.js';
import { drawRoomArchitecture, finishAtmosphere } from './architecture.js';
import { drawAtelierProps } from './props-atelier.js';
import { drawVaultProps } from './props-vault.js';

const d = (id, x, y, r, label, note, hint) => ({ id, x, y, r, label, note, hint });

export const TABLEAUX = [
  {
    id: 1, wing: 1, title: "Horologist's Sunlit Atelier", artistTag: 'Guild Master · Morning Light', elementCount: 22,
    diffs: [
      d('c1-clock', 0.22, 0.18, 0.056, 'Clock XII→IX', 'Top numeral XII forged to IX', 'Check the tall walnut wall clock dial'),
      d('c1-moth', 0.52, 0.20, 0.052, 'Window Moth', 'Window moth perched flipped right', 'Examine the sunlit leaded window panes'),
      d('c1-blueprint', 0.80, 0.26, 0.056, 'Gear Blueprint', 'Blueprint rings dropped 3 to 2', 'Check the concentric gear blueprint'),
      d('c1-lamp', 0.84, 0.46, 0.056, 'Lamp Finial', 'Lamp finial swapped ball to spire', 'Inspect the top of the green banker lamp'),
      d('c1-tins', 0.14, 0.56, 0.056, 'Spring Tins', 'Mainspring tins reduced 3 to 2', 'Count the stacked brass mainspring tins'),
      d('c1-gem', 0.36, 0.54, 0.054, 'Escapement Gem', 'Escapement ruby swapped to sapphire', 'Look inside the brass escapement'),
      d('c1-oil', 0.62, 0.54, 0.056, 'Oil Can Spout', 'Oil can spout curved opposite way', 'Trace the curved spout of the brass oiler'),
      d('c1-watch', 0.24, 0.78, 0.056, 'Watch Hands', 'Pocket watch hands shifted from 10:10', 'Read the foreground pocket watch hands'),
      d('c1-caliper', 0.50, 0.80, 0.058, 'Caliper Jaw', 'Caliper sliding jaw shifted wide', 'Measure the sliding jaw of the calipers'),
      d('c1-ledger', 0.76, 0.78, 0.056, 'Wax Ledger', 'Ledger wax seal dyed emerald green', 'Check the ribbon wax seal on the ledger'),
    ],
  },
  {
    id: 2, wing: 1, title: 'Gilded Glass Solarium', artistTag: 'Conservatory · Botanical Glass', elementCount: 20,
    diffs: [
      d('c2-arch', 0.20, 0.16, 0.054, 'Arch Finial', 'Conservatory finial swapped to orb', 'Inspect the upper left arch finial'),
      d('c2-oculus', 0.50, 0.18, 0.058, 'Oculus Crest', 'Stained oculus sun forged to crescent', 'Study the center stained-glass oculus'),
      d('c2-ferns', 0.82, 0.22, 0.056, 'Fern Baskets', 'Fern basket chain and fronds altered', 'Check the suspended fern basket'),
      d('c2-cage', 0.18, 0.44, 0.058, 'Songbird Cage', 'Canary turned opposite direction', 'Observe the canary inside the brass cage'),
      d('c2-orchid', 0.50, 0.44, 0.058, 'Orchid Blooms', 'Orchid stem missing middle bloom', 'Count the blooms along the orchid stem'),
      d('c2-scarab', 0.80, 0.50, 0.054, 'Bell-Jar Scarab', 'Scarab dyed violet instead of emerald', 'Look inside the right glass dome'),
      d('c2-urn', 0.16, 0.74, 0.056, 'Ceramic Urn', 'Urn stripe changed cobalt to terracotta', 'Inspect the stripe on the left floor urn'),
      d('c2-plinth', 0.40, 0.72, 0.056, 'Plinth IV→VI', 'Marble plinth numeral altered IV to VI', 'Read the Roman numeral on the plinth'),
      d('c2-can', 0.68, 0.70, 0.058, 'Watering Rose', 'Watering rose swapped to narrow tip', 'Check the tip of the copper watering can'),
      d('c2-mosaic', 0.84, 0.86, 0.058, 'Mosaic Border', 'Mosaic diamonds swapped to teal squares', 'Inspect the mosaic tiles along the floor'),
    ],
  },
  {
    id: 3, wing: 1, title: 'Venetian Violin Luthier', artistTag: 'Canal Workshop · Amber Varnish', elementCount: 20,
    diffs: [
      d('c3-scroll', 0.18, 0.16, 0.054, 'Violin Scroll', 'Hanging violin scroll carved mirrored', 'Inspect the volute atop the left violin'),
      d('c3-canal', 0.52, 0.22, 0.056, 'Canal Gondola', 'Mooring pole and lantern missing', 'Peer through the Venetian canal window'),
      d('c3-pegs', 0.34, 0.24, 0.054, 'Tuning Pegs', 'Viola pegbox missing fourth peg', 'Count the pegs on the second violin neck'),
      d('c3-purfling', 0.18, 0.44, 0.056, 'Bone Purfling', 'Ivory purfling border absent on bout', 'Trace the pale inlay border of the violin'),
      d('c3-vials', 0.78, 0.36, 0.058, 'Varnish Vials', 'Emerald vial stopper swapped to blue', 'Check the bottle stoppers on the shelf'),
      d('c3-candle', 0.84, 0.58, 0.054, 'Bench Candle', 'Workbench candle flame leaning right', 'Observe the candle flame on the bench'),
      d('c3-cello', 0.46, 0.64, 0.060, 'Cello f-Holes', 'Cello f-holes straightened into bars', 'Examine the soundholes on the cello'),
      d('c3-clef', 0.20, 0.78, 0.056, 'Clef Signature', 'Treble clef altered to bass clef', 'Read the musical clef on the score'),
      d('c3-rosin', 0.64, 0.80, 0.054, 'Rosin Block', 'Amber rosin swapped to dark square', 'Inspect the rosin cake on crimson velvet'),
      d('c3-plane', 0.84, 0.84, 0.054, 'Brass Plane', 'Plane iron blade retracted low', 'Study the steel blade in the brass plane'),
    ],
  },
  {
    id: 4, wing: 1, title: "Illuminator's Scriptorium", artistTag: 'Gothic Alcove · Vellum & Gold', elementCount: 21,
    diffs: [
      d('c4-rose', 0.50, 0.20, 0.058, 'Rose Tracery', 'Rose window reduced 8 petals to 6', 'Count the petals in the rose window'),
      d('c4-hourglass', 0.16, 0.42, 0.054, 'Hourglass Sand', 'Upper hourglass bulb filled with sand', 'Check which bulb holds the golden sand'),
      d('c4-mortars', 0.82, 0.42, 0.058, 'Pigment Mortars', 'Lapis and cinnabar mortars swapped', 'Compare the colors of the two bowls'),
      d('c4-initial', 0.44, 0.52, 0.058, 'Initial A→Ω', 'Drop-cap initial changed A to Ω', 'Read the capital letter on the folio'),
      d('c4-quill', 0.64, 0.48, 0.056, 'Peacock Quill', 'Feather eye dyed crimson and emerald', 'Inspect the plume in the brass inkwell'),
      d('c4-lens', 0.26, 0.64, 0.054, 'Crystal Lens', 'Reading lens specular highlight shifted', 'Notice the reflection inside the lens'),
      d('c4-clasp', 0.80, 0.66, 0.056, 'Folio Clasp', 'Manuscript brass strap unlatched', 'Check the brass buckle on the blue folio'),
      d('c4-scrolls', 0.18, 0.84, 0.056, 'Scroll Ribbons', 'Scroll ribbons swapped gold to red', 'Observe the ribbons on the stacked scrolls'),
      d('c4-tassel', 0.50, 0.82, 0.056, 'Lectern Tassel', 'Lectern tassel shortened and recolored', 'Check the braided tassel at center bench'),
      d('c4-signet', 0.74, 0.84, 0.054, 'Signet Ring', 'Gold signet ring displaced off seal', 'Look beside the foreground wax seal'),
    ],
  },
  {
    id: 5, wing: 2, title: 'Flemish Still-Life Salon', artistTag: 'Grand Gallery · Baroque Chiaroscuro', elementCount: 23,
    diffs: [
      d('c5-tapestry', 0.16, 0.20, 0.052, 'Tapestry Crest', 'Heraldic shield chevron inverted', 'Examine the shield on the left curtain'),
      d('c5-frame', 0.62, 0.14, 0.052, 'Frame Corner', 'Frame corner rosette swapped to square', 'Study the upper-right painting corner'),
      d('c5-damask', 0.86, 0.24, 0.052, 'Damask Motif', 'Damask diamond altered to rosette', 'Look at the motif on the upper right wall'),
      d('c5-bust', 0.16, 0.44, 0.056, 'Marble Bust', 'Marble bust laurel gilt instead of green', 'Inspect the wreath atop the marble bust'),
      d('c5-delft', 0.38, 0.44, 0.056, 'Delftware Vase', 'Vase medallion swapped to stripes', 'Compare the cobalt glazing on the vase'),
      d('c5-candelabra', 0.82, 0.46, 0.056, 'Candelabra', 'Center candelabra wick snuffed out', 'Count the lit flames on the candelabra'),
      d('c5-ewer', 0.56, 0.52, 0.056, 'Silver Ewer', 'Silver ewer handle mounted opposite', 'Check which side holds the ewer handle'),
      d('c5-goblet', 0.26, 0.72, 0.054, 'Wine Goblet', 'Crystal claret goblet half drained', 'Observe the ruby wine inside the goblet'),
      d('c5-citrus', 0.48, 0.76, 0.052, 'Citrus Wedges', 'Sliced citrus reduced 6 wedges to 4', 'Count the pale wedges in the orange'),
      d('c5-pearls', 0.68, 0.74, 0.054, 'Pearl Strand', 'Pearl necklace missing ruby drop', 'Check the drop hanging from the pearls'),
      d('c5-lute', 0.84, 0.78, 0.056, 'Lute Strings', 'Pocket lute reduced 5 strings to 2', 'Count the taut strings across the lute'),
      d('c5-tassel', 0.14, 0.86, 0.052, 'Velvet Tassel', 'Tablecloth gold tassel trimmed short', 'Compare the tassel at bottom-left drape'),
    ],
  },
  {
    id: 6, wing: 2, title: 'Celestial Orrery Chamber', artistTag: 'Observatory · Prussian Indigo & Brass', elementCount: 23,
    diffs: [
      d('c6-cornice', 0.18, 0.11, 0.050, 'Oak Cornice', 'Left oak cornice rosette missing', 'Look along the upper-left oak cornice'),
      d('c6-oculus', 0.50, 0.16, 0.056, 'Vaulted Oculus', 'Starry dome missing bright gold star', 'Count the gold stars inside the oculus'),
      d('c6-lunar', 0.84, 0.20, 0.054, 'Lunar Phases', 'Center lunar phase forged to crescent', 'Study the moons on the framed chart'),
      d('c6-plumb', 0.14, 0.42, 0.054, 'Plumb Bob', 'Brass plumb bob swung sharply left', 'Check if the plumb bob hangs straight'),
      d('c6-astrolabe', 0.32, 0.36, 0.054, 'Astrolabe Hand', 'Astrolabe pointer rotated angle', 'Observe the needle across the astrolabe'),
      d('c6-telescope', 0.78, 0.41, 0.056, 'Telescope Cap', 'Brass lens cap dangling open', 'Inspect the front objective of the scope'),
      d('c6-zodiac', 0.54, 0.50, 0.054, 'Zodiac Numeral', 'Meridian numeral forged XII to VIII', 'Read the Roman numeral atop the ring'),
      d('c6-orrery', 0.54, 0.68, 0.058, 'Orrery Rings', 'Sapphire orb shifted across orbit', 'Locate the sapphire sphere in the orrery'),
      d('c6-globe', 0.18, 0.74, 0.056, 'Globe Cartouche', 'Globe continent recolored gold to jade', 'Inspect the continent painted on the globe'),
      d('c6-lantern', 0.84, 0.64, 0.054, 'Desk Lantern', 'Desk lantern dyed emerald instead of gold', 'Compare the hue of the desk lantern'),
      d('c6-sextant', 0.36, 0.84, 0.054, 'Sextant Arc', 'Sextant index arm swung opposite', 'Check the vernier arm on the sextant'),
      d('c6-atlas', 0.76, 0.84, 0.056, 'Atlas Ribbon', 'Atlas ribbon dyed blue instead of red', 'Look at the silk bookmark on the atlas'),
    ],
  },
  {
    id: 7, wing: 2, title: 'Porcelain Tea Pavilion', artistTag: 'East Wing · Shoji & Celadon', elementCount: 22,
    diffs: [
      d('c7-lantern', 0.16, 0.22, 0.056, 'Lantern Fringe', 'Lantern crimson tassel trimmed short', 'Compare the tassel under the lantern'),
      d('c7-bamboo', 0.46, 0.24, 0.058, 'Shoji Bamboo', 'Shoji bamboo shadow missing leaves', 'Count bamboo leaves on the shoji screen'),
      d('c7-scroll', 0.80, 0.24, 0.056, 'Scroll Seal', 'Red artist seal shifted upper left', 'Locate the crimson chop seal on the scroll'),
      d('c7-lattice', 0.14, 0.52, 0.056, 'Screen Lattice', 'Teak diamonds swapped to vertical bars', 'Examine the fretwork in the left screen'),
      d('c7-vase', 0.34, 0.48, 0.056, 'Pagoda Vase', 'Vase pagoda reduced 3 tiers to 2', 'Count the pagoda roofs on the vase'),
      d('c7-bonsai', 0.64, 0.46, 0.056, 'Bonsai Blossoms', 'Sakura blossoms bleached pink to ivory', 'Observe the blossom hue on the bonsai'),
      d('c7-incense', 0.84, 0.54, 0.056, 'Incense Smoke', 'Incense plume curling opposite way', 'Trace the smoke above the jade burner'),
      d('c7-teapot', 0.48, 0.64, 0.052, 'Teapot Finial', 'Teapot lotus knob flattened into disk', 'Inspect the lid knob on the teapot'),
      d('c7-teacup', 0.66, 0.68, 0.050, 'Teacup Rim', 'Porcelain teacup missing gold rim', 'Look at the top lip of the teacup'),
      d('c7-tray', 0.26, 0.78, 0.056, 'Tray Cranes', 'Lacquer tray reduced 2 cranes to 1', 'Count the golden cranes on the tray'),
      d('c7-fan', 0.82, 0.82, 0.056, 'Folding Fan', 'Silk fan bamboo ribs reduced 7 to 4', 'Count the ribs across the folding fan'),
      d('c7-koi', 0.52, 0.86, 0.058, 'Koi Carp', 'Indoor pond koi reduced 3 fish to 2', 'Count the koi swimming inside the basin'),
    ],
  },
  {
    id: 8, wing: 2, title: "Royal Cartographer's Hall", artistTag: 'Admiralty Archive · Parchment & Brass', elementCount: 22,
    diffs: [
      d('c8-barograph', 0.18, 0.20, 0.052, 'Barograph Dial', 'Barograph pointer tilted high right', 'Read the needle on the left wall dial'),
      d('c8-astrolabe', 0.50, 0.18, 0.054, 'Wall Astrolabe', 'Hanging astrolabe sighting bar flipped', 'Check the bar on the center astrolabe'),
      d('c8-bell', 0.84, 0.20, 0.054, 'Harbor Bell', 'Bronze harbor bell clapper missing', 'Inspect beneath the rim of the bell'),
      d('c8-sandglass', 0.16, 0.44, 0.054, 'Sandglass Gems', 'Sandglass ruby swapped to emerald', 'Look at the top gem on the sandglass'),
      d('c8-bottle', 0.38, 0.42, 0.056, 'Bottle Flag', 'Ship-in-bottle pennant dyed navy', 'Check the pennant inside the glass bottle'),
      d('c8-spyglass', 0.78, 0.44, 0.056, 'Spyglass Rings', 'Brass spyglass drawn extra ring', 'Count the extension tubes on the spyglass'),
      d('c8-compass', 0.56, 0.56, 0.054, 'Compass Rose', 'Compass rose reduced 8 points to 4', 'Count the crimson compass rose points'),
      d('c8-serpent', 0.42, 0.74, 0.054, 'Sea Serpent', 'Chart sea-serpent reduced 3 coils to 2', 'Count the coils of the drawn sea-serpent'),
      d('c8-dividers', 0.68, 0.74, 0.054, 'Brass Dividers', 'Brass dividers splayed wide open', 'Compare the angle of the divider legs'),
      d('c8-tubes', 0.18, 0.82, 0.054, 'Map Ribbons', 'Chart tube ribbon changed green to gold', 'Check the ribbon around the front scroll'),
      d('c8-decree', 0.52, 0.88, 0.054, 'Royal Decree', 'Royal decree ribbon tails removed', 'Inspect beneath the decree wax stamp'),
      d('c8-folio', 0.84, 0.82, 0.056, 'Folio Clasp', 'Atlas folio brass lock unbuckled', 'Check the lock strap on the leather folio'),
    ],
  },
  {
    id: 9, wing: 3, title: "Alchemist's Candlelit Vault", artistTag: 'Vault I · Candlelit Chiaroscuro', elementCount: 25,
    diffs: [
      d('c9-moon', 0.50, 0.14, 0.048, 'Moon Medallion', 'Lancet full moon forged to crescent', 'Look inside the upper Gothic window'),
      d('c9-keys', 0.14, 0.20, 0.048, 'Skeleton Keys', 'Brass skeleton keys reduced 3 to 2', 'Count the brass keys on the iron ring'),
      d('c9-candles', 0.84, 0.20, 0.050, 'Shelf Candles', 'Shelf candle heights swapped tall↔short', 'Compare heights of the 3 shelf candles'),
      d('c9-drawer', 0.20, 0.42, 0.052, 'BELLADONNA Tag', 'Plaque forged BELLADONNA to MANDRAKE', 'Read the brass tag on the oak drawer'),
      d('c9-owl', 0.78, 0.40, 0.048, 'Owl Eye Jewels', 'Stone owl eyes swapped amber to emerald', 'Inspect the jewel eyes of the stone owl'),
      d('c9-alembic', 0.48, 0.44, 0.054, 'Emerald Alembic', 'Alembic glass coils reduced 4 to 3', 'Count the spiral loops above the alembic'),
      d('c9-lavender', 0.88, 0.54, 0.048, 'Lavender Sprig', 'Dried lavender reduced 3 stalks to 2', 'Count the lavender stalks on right wall'),
      d('c9-phials', 0.28, 0.62, 0.050, 'Reagent Phials', 'Amber and cobalt phials swapped sides', 'Check the color order of the three phials'),
      d('c9-scale', 0.66, 0.62, 0.052, 'Balance Weights', 'Scale tilted with extra brass weight', 'Inspect the balance beam and right pan'),
      d('c9-glow', 0.46, 0.70, 0.048, 'Mortar Glow', 'Mortar glow shifted cyan to violet', 'Notice the glowing vapor above the mortar'),
      d('c9-studs', 0.46, 0.84, 0.048, 'Mortar Studs', 'Bronze mortar studs reduced 5 to 3', 'Count the amber studs along mortar base'),
      d('c9-crate', 0.14, 0.82, 0.052, 'Crate XII→VII', 'Vault crate stencil forged XII to VII', 'Read the painted numeral on the crate'),
      d('c9-sigil', 0.66, 0.86, 0.048, 'Alchemical Sigil', 'Brass sigil altered hexagon to triangle', 'Study the shape inside the brass disc'),
      d('c9-grimoire', 0.84, 0.80, 0.050, 'Grimoire Clasp', 'Grimoire clasp missing central ruby', 'Check the clasp on the crimson grimoire'),
    ],
  },
  {
    id: 10, wing: 3, title: 'Imperial Jewelry Treasury', artistTag: 'Vault II · Royal Vitrines', elementCount: 25,
    diffs: [
      d('c10-chandelier', 0.50, 0.12, 0.050, 'Chandelier Drops', 'Crystal drops reduced 5 to 3', 'Count the hanging crystal prisms above'),
      d('c10-vitrine', 0.14, 0.24, 0.048, 'Vitrine Corner', 'Vitrine corner missing ruby rosette', 'Inspect the top-left vitrine bracket'),
      d('c10-egg', 0.26, 0.42, 0.050, 'Fabergé Egg', 'Enamel egg crosshatch changed to stripes', 'Study the gold pattern on the blue egg'),
      d('c10-tiara', 0.50, 0.38, 0.050, 'Tiara Gems', 'Tiara peak swapped ruby to emerald', 'Examine the center gem on the tiara'),
      d('c10-choker', 0.74, 0.42, 0.050, 'Choker Clasp', 'Pearl choker missing drop & cut altered', 'Check the sapphire clasp on the choker'),
      d('c10-pendant', 0.88, 0.52, 0.048, 'Emerald Pendant', 'Emerald pendant missing pearl teardrop', 'Look beneath the emerald on the right'),
      d('c10-cameo', 0.14, 0.56, 0.048, 'Cameo Profile', 'Cameo portrait facing opposite side', 'Observe which way the cameo faces'),
      d('c10-compass', 0.38, 0.62, 0.048, 'Gold Compass', 'Compass needle flipped SW instead of NE', 'Read the crimson pocket compass needle'),
      d('c10-cufflinks', 0.64, 0.62, 0.050, 'Cufflink Pair', 'Sapphire cufflinks cut octagon to round', 'Inspect the cut of both cufflinks'),
      d('c10-mirror', 0.82, 0.72, 0.050, 'Hand Mirror', 'Silver mirror monogram R erased', 'Check the chased silver mirror back'),
      d('c10-pillow', 0.16, 0.84, 0.048, 'Pillow Tassel', 'Velvet pillow gold tassel missing', 'Look along the crimson velvet pillow'),
      d('c10-signet', 0.34, 0.84, 0.048, 'Signet Crest', 'Signet ring gem swapped ruby to amber', 'Inspect the ring inside the velvet box'),
      d('c10-loupe', 0.54, 0.84, 0.050, 'Loupe Handle', 'Ivory loupe handle rotated opposite', 'Check which way the ivory handle points'),
      d('c10-key', 0.74, 0.86, 0.050, 'Gilded Key Bow', 'Key bow altered single loop to twin ring', 'Examine the bow loop on the gold key'),
    ],
  },
  {
    id: 11, wing: 3, title: 'Grand Opera Dressing Salon', artistTag: 'Vault III · Belle Époque Backstage', elementCount: 25,
    diffs: [
      d('c11-chandelier', 0.50, 0.12, 0.050, 'Chandelier Wicks', 'Chandelier third candle wick unlit', 'Count the lit wicks on the chandelier'),
      d('c11-curtain', 0.14, 0.28, 0.050, 'Curtain Tie', 'Curtain gold tieback hanging lower', 'Compare the height of the gold tieback'),
      d('c11-portrait', 0.84, 0.24, 0.050, 'Diva Portrait', 'Portrait brooch swapped emerald to ruby', 'Examine the brooch in the diva portrait'),
      d('c11-bulbs', 0.48, 0.25, 0.056, 'Vanity Bulbs', 'Top crown vanity mirror bulb dark', 'Check all five bulbs arching the vanity'),
      d('c11-powder', 0.26, 0.56, 0.048, 'Powder Crest', 'Silver compact crest altered lyre to star', 'Read the crest on the silver powder box'),
      d('c11-mask', 0.48, 0.58, 0.052, 'Mask Plume', 'Masquerade feather dyed crimson from gold', 'Observe the tall plume on the mask'),
      d('c11-atomizer', 0.70, 0.56, 0.048, 'Atomizer Bulb', 'Perfume atomizer bulb swapped rose to teal', 'Check the squeeze bulb on the atomizer'),
      d('c11-comb', 0.86, 0.54, 0.048, 'Hair Comb', 'Tortoiseshell comb reduced 6 teeth to 4', 'Count the carved teeth on the hair comb'),
      d('c11-glasses', 0.16, 0.72, 0.048, 'Opera Glasses', 'Opera glasses brass handle shifted right', 'Check which side holds the opera handle'),
      d('c11-gloves', 0.36, 0.76, 0.048, 'Glove Bow', 'Silk gloves missing rose wrist ribbon', 'Look for the ribbon bow on the gloves'),
      d('c11-playbill', 0.58, 0.78, 0.050, 'Playbill ACT', 'Opera playbill altered ACT I to ACT III', 'Read the act number on the playbill'),
      d('c11-bouquet', 0.82, 0.78, 0.050, 'Bouquet Ribbon', 'Rose bouquet wrap swapped gold to violet', 'Check the ribbon wrapping the red roses'),
      d('c11-music', 0.24, 0.88, 0.048, 'Music Box Key', 'Music box winding key pulled detached', 'Inspect the brass key beside music box'),
      d('c11-slipper', 0.72, 0.90, 0.048, 'Slipper Buckle', 'Slipper buckle rounded and gilded', 'Examine the buckle on the satin slipper'),
    ],
  },
  {
    id: 12, wing: 3, title: 'Antiquarian Clockwork Vault', artistTag: 'Vault IV · Grand Strongroom Finale', elementCount: 26,
    diffs: [
      d('c12-crest', 0.50, 0.14, 0.050, 'Stained Crest', 'Vault diamond dyed cobalt from gold', 'Look at the stained-glass vault crest'),
      d('c12-lion', 0.14, 0.22, 0.048, 'Lion Corbel', 'Stone lion eyes changed amber to emerald', 'Inspect the jewel eyes of the stone lion'),
      d('c12-barometer', 0.84, 0.22, 0.048, 'Barometer Dial', 'Barometer needle swung left to STORM', 'Read the needle on the brass barometer'),
      d('c12-astrolabe', 0.28, 0.31, 0.048, 'Astrolabe Finial', 'Astrolabe finial changed spire to trefoil', 'Check the crown of the brass astrolabe'),
      d('c12-keyhole', 0.74, 0.42, 0.050, 'Vault Keyhole', 'Iron lockplate keyhole covered by flap', 'Examine the keyhole on the lockplate'),
      d('c12-zodiac', 0.50, 0.44, 0.052, 'Zodiac Dial', 'Zodiac hand rotated across calendar', 'Check the pointer inside the zodiac dial'),
      d('c12-candles', 0.14, 0.56, 0.050, 'Candlesticks', 'Twin brass candlestick heights swapped', 'Compare heights of the desk candlesticks'),
      d('c12-songbird', 0.36, 0.62, 0.050, 'Songbird Wing', 'Brass songbird wing raised open in flight', 'Inspect the wing on the brass songbird'),
      d('c12-cylinder', 0.64, 0.64, 0.050, 'Music Cylinder', 'Music cylinder missing left ruby jewel', 'Look beside the cylinder in music box'),
      d('c12-blotter', 0.88, 0.66, 0.048, 'Blotter Corner', 'Emerald desk blotter gilt corner missing', 'Inspect top-right corner of green blotter'),
      d('c12-ledger', 0.18, 0.84, 0.050, 'Ledger Numeral', 'Velvet ledger stamped IX instead of IV', 'Read the Roman numeral on the red ledger'),
      d('c12-tourbillon', 0.42, 0.84, 0.050, 'Tourbillon', 'Tourbillon balance bridge rotated 45°', 'Study the cross-bridge in the tourbillon'),
      d('c12-chrono', 0.64, 0.84, 0.050, 'Chronometer', 'Ship chronometer hand tilted opposite', 'Read the hand on the ship chronometer'),
      d('c12-deed', 0.84, 0.86, 0.050, 'Deed Ribbon', 'Deed ribbon seal dyed sapphire from red', 'Check the silk ribbon beneath deed seal'),
    ],
  },
];

export function renderTableau(ctx, tableau, isForgery) {
  ctx.clearRect(0, 0, 840, 700);
  drawRoomArchitecture(ctx, tableau.id, isForgery);
  if (tableau.id <= 8) drawAtelierProps(ctx, tableau.id, isForgery);
  else drawVaultProps(ctx, tableau.id, isForgery);
  finishAtmosphere(ctx);
}

export function getWingMeta(wingId) {
  return WINGS.find((w) => w.id === wingId) || WINGS[0];
}

export function verifyAllTableaux() {
  const issues = [];
  let totalDiffs = 0;
  let minPairDist = Infinity;
  if (TABLEAUX.length !== 12) issues.push(`Expected 12 tableaux, got ${TABLEAUX.length}`);
  for (const t of TABLEAUX) {
    const wing = getWingMeta(t.wing);
    if (t.diffs.length !== wing.diffTarget) issues.push(`Case ${t.id} expected ${wing.diffTarget} diffs, got ${t.diffs.length}`);
    if (t.elementCount < 18) issues.push(`Case ${t.id} elementCount ${t.elementCount} < 18`);
    totalDiffs += t.diffs.length;
    for (let i = 0; i < t.diffs.length; i += 1) {
      const a = t.diffs[i];
      if (a.x < 0.05 || a.x > 0.95 || a.y < 0.05 || a.y > 0.95) issues.push(`Case ${t.id} diff ${a.id} out of bounds`);
      if (a.r < 0.036 || a.r > 0.075) issues.push(`Case ${t.id} diff ${a.id} radius out of range`);
      for (let j = i + 1; j < t.diffs.length; j += 1) {
        const b = t.diffs[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < minPairDist) minPairDist = dist;
        if (dist < 0.10) issues.push(`Case ${t.id} pair ${a.id}/${b.id} too close (${dist.toFixed(4)})`);
      }
    }
  }
  if (totalDiffs !== 144) issues.push(`Expected 144 total diffs, got ${totalDiffs}`);
  return { ok: issues.length === 0, scenes: TABLEAUX.length, totalDiffs, minPairDist: Number(minPairDist.toFixed(4)), issues };
}
