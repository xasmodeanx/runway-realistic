// RR-REQ-019 to 024. Stable order is part of the save format. Column 1 holds
// IDs 0–99 (including Luna, Pip and Nova). Each next tier adds 100.
const rarity=['Regular','Rare','Ultra Rare','Legendary'];
const species={k:'kitten',b:'bunny',o:'owl',u:'unicorn',h:'penguin',p:'panda',d:'dragon',f:'fox',
  r:'frog',n:'fawn',m:'butterfly',s:'seal',a:'axolotl',w:'whale',t:'turtle',x:'octopus'};
const categories=`
Moon|Luna Orbit Eclipse Selene|kbou
Cloud|Pip Nimbus Floss Breezy|bhpd
Star|Nova Twinkle Astro Vega|dokf
Leaf|Sprig Fern Maple Clover|frbu
Castle|Penny Knight Duke Queenie|kfdn
Fairy|Pixie Pollen Tinker Glimmer|bmkf
Scuba|Snorkel Bubbles Finn Reef|sawt
Underwater|Tide Coral Kelp Marina|watx
Sun|Sunny Ray Goldie Solstice|fokd
Rainbow|Skye Prism Chroma Spectrum|ubmd
Rose|Bud Rosy Petal Briar|bfmu
Daisy|Dot Sunnybell Meadow Honeybee|krbm
Tulip|Bulb Tilly Blossom Flora|bmkf
Lotus|Pond Lily Dew Zen|ratn
Orchid|Lilac Iris Violet Amethyst|mkfu
Mushroom|Button Spot Morel Chanterelle|rbof
Bamboo|Panda Bao Matcha Jade|pbfr
Cactus|Spike Prickle Aloe Saguaro|rtdf
Jungle|Mango Vine Rio Canopy|pfro
Forest|Acorn Hazel Oakley Moss|fbon
Cherry|Poppy Sakura Blush Hanami|kbmu
Willow|Wisp Brook Whisper Sylvie|bonf
Pine|Cone Timber Everest Evergreen|fnbo
Garden|Pea Basil Marigold Rosemary|brmk
Butterfly|Flutter Wings Monarch Mariposa|mbuf
Honey|Bee Nectar Amber Buzz|bpmf
Dragonfly|Zip Shimmer Ripple Dragonwing|mrda
Ladybug|Speck Ruby Scarlet Lucky|mkbr
Lavender|Lavvy Mist Thistle Lilou|bnmk
Autumn|Pumpkin Russet Copper Ember|fkno
Snow|Flake Snowball Frosty Blizzard|bhsp
Glacier|Iceberg Bluebell Crystal Avalanche|shwd
Winter|Mittens Holly Icicle Snowdrop|knbh
Rain|Drop Puddle Splash Drizzle|rbat
Storm|Bolt Thunder Flash Tempest|fdon
Wind|Gust Kite Whirl Zephyr|mbou
Fire|Spark Cinder Blaze Phoenix|kfdo
Volcano|Pebble Lava Magma Inferno|trdf
Mountain|Rocky Summit Alpine Echo|nopf
Desert|Dusty Sandy Dune Mirage|ftdk
Beach|Shelly Coco Flip Pearl|stkb
Mermaid|Aqua Siren Melody Lagoon|awxs
Pirate|Patch Captain Jolly Treasure|kfox
Lighthouse|Beacon Harbor Gull Sailor|ohsw
River|Minnow Reed Rapids Delta|rats
Pond|Lilybug Tadpole Skipper Lotus|rtab
Waterfall|Spray Misty Cascade Rapidsong|hawd
Deep Sea|Ink Squirt Glow Abyss|xwas
Arctic|Chilly Floe Snowglow Polar|hswn
Island|Kiwi Palm Guava Paradise|toms
Cupcake|Sprinkles Swirl Frosting Velvet|kbpu
Cookie|Chip Crumble Biscuit Macaroon|pbfk
Donut|Glaze Loop Sugar Jelly|kbrp
Candy|Taffy Minty Bonbon Licorice|bfud
Chocolate|Cocoa Truffle Brownie Ganache|pkbf
Ice Cream|Scoop Sundae Vanilla Neapolitan|hspu
Strawberry|Berry Jam Shortcake Sorbet|bkmu
Peach|Fuzz Peachy Nectarine Peaches|bfnk
Lemon|Zest Lemony Citrus Sunnydrop|rmbf
Watermelon|Pipkin Melon Slice Picnic|trbp
Apple|Pips Gala Cider Honeycrisp|nrbf
Blueberry|Blue Muffin Indigo Huckleberry|hbkw
Bubble Tea|Boba Chai Tapioca Jasmine|pkrb
Popcorn|Kernel Butter Caramel Cinema|bhfo
Pancake|Stack Waffle Syrup Buttercup|pkbn
Gem|Opal Garnet Topaz Diamond|knud
Gold|Nugget Midas Gildy Crown|fopd
Silver|Sterling Shine Chrome Moonbeam|kbnu
Prism|Facet Gleam Halo Radiance|mwud
Treasure|Coin Trinket Locket Fortune|tofk
Princess|Belle Duchess Tiara Majesty|kbnu
Wizard|Wand Merlin Spell Rune|orkd
Enchanted|Charm Fable Mystic Avalon|mfud
Knight|Shield Lance Armor Valor|pnfd
Royal|Prince Regent Scepter Monarchia|nkbu
Dragon|Drake Scales Wyvern Sapphire|dfnt
Unicorn|Dream Opaline Starlight Wish|ubmk
Wishing Well|Plink Hope Miracle Destiny|rawf
Potion|Fizz Flask Sage Elixir|rkdo
Haunted|Boo Ghostie Shadow Midnight|kofm
Space|Comet Cosmo Saturn Galaxy|okwd
Planet|Mars Jupiter Venus Neptune|frtw
Rocket|Jet Booster Dash Apollo|hdfx
Alien|Zig Zog Quasar Nebula|xrad
Robot|Beep Pixel Gadget Gizmo|prhk
Music|Note Tune Harmony Aria|kbom
Rock Star|Riff Bowie Jazz Encore|fdkp
Ballet|Tutu Twirl Ribbon Pirouette|bnmu
Circus|Pogo Confetti Juggle Dazzle|pfsb
Carnival|Ticket Merry Carousel Parade|krun
Fashion|Stitch Satin Sequin Vogue|kbfu
Art|Doodle Paint Palette Fresco|prmx
Library|Page Story Quill Sonnet|okbf
Toy|Teddy Marble Puzzle Jingle|pkbr
Sleepover|Snuggle Pillow Slumber Dreamer|bkpo
Dreamland|Yawn Trance Lullaby Reverie|uomb
Magic Carpet|Tassel Silk Paisley Genie|kbfd
Firefly|Blink Flicker Lantern Lumina|mrbf
Time|Tick Tock Chrono Eternity|othd
Sunset|Peachglow Dusk Horizon Solara|fnwd
`.trim().split('\n').map(row=>{
  const [name,names,animals]=row.split('|');
  return {name,names:names.split(' '),animals};
});
const colors=['#bca2ff','#ffedf5','#71efc4','#95e584','#ffc782','#ffa8df','#7bdbff','#79f4ef','#ffdb63','#e0aaff'];
const powers=['Style Scout','Double Vision','Triple Spark','Runway Magic'];
const treats=['Blueberry stars','Carrot cupcakes','Toasted marshmallows','Honey crisps','Peach tarts',
  'Mint drops','Rainbow toast','Sugar pearls','Apple pie','Berry pops'];
const stories=[
  'collects shiny buttons and naps in the pockets of ball gowns.',
  'bounces from cloud to cloud, leaving tiny rainbow paw prints.',
  'sneezes glitter whenever the runway lights turn on.',
  'hides tiny wishes in the folds of every ribbon.',
  'paints new colors in the sky just before sunset.',
  'dreams up new hats and makes them out of flowers.',
  'can hear a gem sparkle from a mile away.',
  'builds a cozy fort out of scarves every night.',
  'learned to dance by copying raindrops.',
  'likes to sew little stars onto pajamas.'
];
const collection=Array.from({length:400},(_,id)=>{
  const family=id%100, tier=Math.floor(id/100), cat=categories[family];
  const name=cat.names[tier], animal=cat.animals[tier];
  return {id,name,animal,tier,family,category:cat.name,rarity:rarity[tier],
    color:colors[(family+Math.floor(family/10)*3+tier*3)%10],
    label:name+' the '+species[animal], power:powers[tier],
    story:name+' '+stories[(family+3*tier)%stories.length],
    treat:treats[(family+tier)%treats.length]};
});
const pets=collection.map(p=>p.label);
const items=['jeweled brooch','seashell pin','lightning badge','snowflake pin','flower charm','moon brooch'];
const charmFor=(id,theme)=>({theme,owner:id,label:collection[id].name+'’s '+items[theme]});
const powerUses=id=>collection[id].tier+1;

// Return a never-owned ID, or -1 when the book is complete. Each remaining
// pet gets its rarity weight. The weights renormalize as the book fills.
function drawPet(pack,random) {
  const seen=new Set(pack), pool=collection.filter(p=>!seen.has(p.id));
  const weight=p=>[8,4,2,1][p.tier];
  let index=random()*pool.reduce((sum,p)=>sum+weight(p),0);
  for(const p of pool) if((index-=weight(p))<0) return p.id;
  return -1;
}
