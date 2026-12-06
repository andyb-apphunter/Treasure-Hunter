// Card Hunter: the fact cards.
// Each card: cat, name, em (emoji picture), r (rarity), f (facts), s (stats), q (quiz: [question, right answer, wrong, wrong, wrong]).
(function (root) {
  'use strict';
  const CATS = {
    spiders: { name: 'Spiders', em: '🕷️', col: '#5b3f8c' },
    insects: { name: 'Insects & Bugs', em: '🐞', col: '#3f8c4a' },
    space: { name: 'Space', em: '🪐', col: '#1b2a5e' },
    aussie: { name: 'Aussie Animals', em: '🦘', col: '#c0662b' },
    animals: { name: 'World Animals', em: '🦁', col: '#b08a1a' },
    ocean: { name: 'Ocean', em: '🐠', col: '#1f78a8' },
    birds: { name: 'Birds', em: '🦜', col: '#2a9d8f' },
    reptiles: { name: 'Reptiles & Frogs', em: '🦎', col: '#5c8a1f' },
    dinos: { name: 'Dinosaurs', em: '🦖', col: '#8c3f3f' }
  };
  const RARITY = {
    common: { name: 'Common', stars: 1, col: '#8a8f98' },
    uncommon: { name: 'Uncommon', stars: 2, col: '#3aa772' },
    rare: { name: 'Rare', stars: 3, col: '#2a7de1' },
    epic: { name: 'Epic', stars: 4, col: '#9b4fd6' },
    legendary: { name: 'Legendary', stars: 5, col: '#e0a000' }
  };
  const CARDS = [];
  const C = (cat, name, em, r, f, s, q) => CARDS.push({ id: CARDS.length + 1, cat, name, em, r, f, s: s || {}, q: q || [] });

  // ---------------- SPIDERS ----------------
  C('spiders', 'Huntsman Spider', '🕷️', 'common',
    ['Huntsman spiders are big and flat, so they can squeeze under bark and behind curtains.', 'They don\'t catch food in webs. They chase and grab insects instead.', 'They can run sideways, like a crab.'],
    { Legs: 8, Eyes: 8, Web: 'No' },
    [['How does a huntsman spider catch its food?', 'It chases and grabs it', 'It spins a big web', 'It digs a trap', 'It eats leaves']]);
  C('spiders', 'Redback Spider', '🕷️', 'uncommon',
    ['The female redback has a bright red stripe on her back.', 'Redbacks build messy, tangled webs in dry, sheltered spots like under outdoor chairs.', 'Their bite needs a doctor, so never touch one. Doctors have a medicine for it called antivenom.'],
    { Legs: 8, Lives: 'All of Australia' },
    [['What colour is the stripe on a female redback\'s back?', 'Red', 'Blue', 'Yellow', 'Green']]);
  C('spiders', 'Sydney Funnel-web', '🕷️', 'rare',
    ['It lives in and around Sydney, and nowhere else in the world.', 'It is one of the most dangerous spiders on Earth, so never go near one.', 'Its burrow has silk trip lines around the door to tell it when food walks by.'],
    { Legs: 8, Lives: 'Sydney area' },
    [['Which city is the funnel-web spider named after?', 'Sydney', 'Melbourne', 'Perth', 'Darwin']]);
  C('spiders', 'Peacock Spider', '🕷️', 'epic',
    ['A peacock spider is tiny, about the size of a grain of rice.', 'The male has a colourful fan on his back, like a peacock\'s tail.', 'He waves his legs and dances to impress the female.'],
    { Legs: 8, Size: 'Rice grain', Lives: 'Australia' },
    [['What does a male peacock spider do to impress a female?', 'He dances and shows his colourful fan', 'He sings a song', 'He builds a nest', 'He brings her a flower']]);
  C('spiders', 'Golden Orb-weaver', '🕷️', 'uncommon',
    ['Its silk shines gold in the sunlight.', 'Its webs can be more than a metre wide.', 'The female is many times bigger than the male.'],
    { Legs: 8, Web: 'Golden' },
    [['What colour does an orb-weaver\'s silk look in the sun?', 'Gold', 'Black', 'Red', 'Purple']]);
  C('spiders', 'Jumping Spider', '🕷️', 'common',
    ['Jumping spiders have two huge front eyes and see really well.', 'They can jump many times their own body length.', 'Before they jump, they tie on a safety line of silk.'],
    { Legs: 8, Eyes: 8 },
    [['What does a jumping spider tie on before it jumps?', 'A safety line of silk', 'A leaf parachute', 'Nothing at all', 'A tiny rope of grass']]);
  C('spiders', 'Trapdoor Spider', '🕷️', 'uncommon',
    ['It lives in a burrow with a lid made of silk and soil.', 'It hides under the lid and pops out to grab passing insects.', 'The oldest spider ever recorded was a trapdoor spider in Western Australia that lived to 43!'],
    { Legs: 8, Home: 'Burrow' },
    [['How old was the oldest spider ever recorded?', '43 years', '2 years', '10 years', '100 years']]);
  C('spiders', 'White-tailed Spider', '🕷️', 'common',
    ['It has a white spot at the end of its body.', 'It hunts at night.', 'Its favourite food is other spiders!'],
    { Legs: 8, Hunts: 'At night' },
    [['What is a white-tailed spider\'s favourite food?', 'Other spiders', 'Grass', 'Honey', 'Fish']]);
  C('spiders', 'Wolf Spider', '🕷️', 'common',
    ['A mother wolf spider carries her babies on her back.', 'Their eyes shine like little stars in torchlight.', 'They hunt on the ground and don\'t build webs to catch food.'],
    { Legs: 8, Web: 'No' },
    [['Where does a mother wolf spider carry her babies?', 'On her back', 'In her mouth', 'In a web bag on a tree', 'She doesn\'t carry them']]);
  C('spiders', 'Diving Bell Spider', '🕷️', 'rare',
    ['It lives almost its whole life underwater in ponds.', 'It makes a bubble of air held in silk, like an underwater tent.', 'It lives in Europe and Asia.'],
    { Legs: 8, Lives: 'Underwater' },
    [['What does the diving bell spider build underwater?', 'A bubble of air', 'A sandcastle', 'A shell', 'A nest of sticks']]);
  C('spiders', 'Goliath Birdeater', '🕷️', 'legendary',
    ['It is one of the biggest spiders in the world. Its legs can stretch about 30 cm, as big as a dinner plate.', 'It lives in South American rainforests.', 'Even with its name, it mostly eats insects, worms and frogs, and hardly ever birds.'],
    { Legs: 8, Size: 'Dinner plate', Lives: 'South America' },
    [['Where does the Goliath birdeater live?', 'South American rainforests', 'The Arctic', 'Sydney', 'The desert in Egypt']]);
  C('spiders', 'Black House Spider', '🕷️', 'common',
    ['It builds lacy, messy webs in the corners of windows.', 'It is shy and hides in its funnel-shaped retreat.', 'It is very common around Australian homes.'],
    { Legs: 8, Lives: 'Australia' },
    [['Where do black house spiders often build their webs?', 'In window corners', 'Under the sea', 'Up in the clouds', 'Inside fridges']]);

  // ---------------- INSECTS & BUGS ----------------
  C('insects', 'Honey Bee', '🐝', 'common',
    ['Bees do a "waggle dance" to tell each other where the flowers are.', 'A worker bee makes only about a twelfth of a teaspoon of honey in its whole life.', 'Each hive has one queen bee who lays the eggs.'],
    { Legs: 6, Wings: 4 },
    [['How do honey bees tell each other where the flowers are?', 'They do a waggle dance', 'They draw a map', 'They shout', 'They follow the Sun only']]);
  C('insects', 'Ant', '🐜', 'common',
    ['Ants can carry things many times heavier than their own body.', 'They live in big groups called colonies, with a queen.', 'They leave smelly trails so other ants can follow them.'],
    { Legs: 6, Lives: 'In a colony' },
    [['How do ants follow each other\'s trail?', 'By smell', 'By colour', 'By sound', 'By reading signs']]);
  C('insects', 'Ladybird', '🐞', 'common',
    ['Ladybirds eat tiny bugs called aphids that hurt plants, so gardeners love them.', 'Their bright colours warn birds that they taste yucky.', 'In America they are called ladybugs.'],
    { Legs: 6, Spots: 'Lots' },
    [['Why are ladybirds so brightly coloured?', 'To warn birds they taste bad', 'To look pretty for parties', 'To keep warm', 'To glow at night']]);
  C('insects', 'Dragonfly', '🪰', 'uncommon',
    ['Dragonflies can fly backwards and hover in one spot.', 'Their huge eyes let them see almost all the way around.', 'Long ago, before the dinosaurs, giant dragonfly-like insects had wings as wide as 70 cm!'],
    { Legs: 6, Wings: 4 },
    [['Which way can a dragonfly fly that most insects can\'t?', 'Backwards', 'Upside down underwater', 'Into space', 'Through walls']]);
  C('insects', 'Monarch Butterfly', '🦋', 'uncommon',
    ['Butterflies taste with their feet!', 'Monarch caterpillars eat milkweed, which makes them taste horrible to birds.', 'In North America, monarchs fly thousands of kilometres each year to stay warm.'],
    { Legs: 6, Wings: 4 },
    [['What does a butterfly taste with?', 'Its feet', 'Its wings', 'Its eyes', 'Its antennae only']]);
  C('insects', 'Cicada', '🪲', 'common',
    ['Male cicadas are some of the loudest insects in the world.', 'Baby cicadas live underground for years, drinking juice from tree roots.', 'Aussie cicadas have fun names like Green Grocer, Black Prince and Yellow Monday.'],
    { Legs: 6, Sound: 'Very loud' },
    [['Where do baby cicadas live?', 'Underground', 'In birds\' nests', 'In the ocean', 'On the Moon']]);
  C('insects', 'Stick Insect', '🌿', 'uncommon',
    ['Stick insects look just like twigs so birds can\'t spot them.', 'The Lord Howe Island stick insect was thought to be extinct, but some were found alive on a rocky island called Ball\'s Pyramid in 2001.', 'Some stick insects can be longer than a ruler.'],
    { Legs: 6, Hiding: 'Expert' },
    [['What do stick insects look like?', 'Twigs', 'Rocks', 'Flowers', 'Bubbles']]);
  C('insects', 'Praying Mantis', '🦗', 'uncommon',
    ['It holds its front legs together as if it is praying.', 'It can turn its head to look over its shoulder.', 'It waits very still, then snatches insects super fast.'],
    { Legs: 6, Hunts: 'Ambush' },
    [['Why is it called a praying mantis?', 'Its front legs look like praying hands', 'It goes to church', 'It sings', 'It lives in temples']]);
  C('insects', 'Firefly', '✨', 'rare',
    ['Fireflies can make their own light. This is called bioluminescence.', 'They flash patterns to find each other in the dark.', 'Their light hardly makes any heat at all.'],
    { Legs: 6, Glows: 'Yes' },
    [['What special thing can fireflies make?', 'Their own light', 'Honey', 'Fire', 'Music']]);
  C('insects', 'Hercules Beetle', '🪲', 'epic',
    ['It is one of the longest beetles in the world. Males can be about 17 cm long including the horn.', 'Males use their giant horns to wrestle each other.', 'It lives in the rainforests of Central and South America.'],
    { Legs: 6, Strength: 'Super strong' },
    [['What do male Hercules beetles use their horns for?', 'Wrestling each other', 'Digging for water', 'Playing music', 'Catching fish']]);
  C('insects', 'Christmas Beetle', '🪲', 'common',
    ['Christmas beetles are shiny gold, green or brown.', 'They come out in Australia around Christmas time in summer.', 'They munch on gum tree leaves.'],
    { Legs: 6, Season: 'Summer' },
    [['When do Christmas beetles come out in Australia?', 'Around Christmas, in summer', 'Only in winter', 'On Easter Sunday', 'Every night all year']]);
  C('insects', 'Termite', '🐜', 'uncommon',
    ['Termites eat wood, which is why houses get checked for them.', 'A termite queen can lay thousands of eggs a day.', 'In northern Australia, "magnetic termites" build tall flat mounds that all point north and south.'],
    { Legs: 6, Food: 'Wood' },
    [['What do termites love to eat?', 'Wood', 'Ice cream', 'Fish', 'Rocks']]);
  C('insects', 'Mosquito', '🦟', 'common',
    ['Only female mosquitoes bite. They need blood to make their eggs.', 'Male mosquitoes drink nectar from plants.', 'The buzz you hear is their wings beating hundreds of times a second.'],
    { Legs: 6, Wings: 2 },
    [['Which mosquitoes bite people?', 'Only the females', 'Only the males', 'Both', 'The babies']]);
  C('insects', 'Bogong Moth', '🦋', 'rare',
    ['Every spring, millions of bogong moths fly to cool caves in the Australian Alps to escape the heat.', 'Scientists found they use the stars to find their way at night.', 'Aboriginal people have roasted bogong moths as food for thousands of years.'],
    { Legs: 6, Travels: 'Up to 1,000 km' },
    [['Where do bogong moths go to escape the summer heat?', 'Cool caves in the Australian Alps', 'The beach', 'Under the sea', 'The desert']]);

  // ---------------- SPACE ----------------
  C('space', 'Mercury', '🪨', 'common',
    ['Mercury is the closest planet to the Sun.', 'It is the smallest planet.', 'A year on Mercury is only 88 Earth days long.'],
    { 'From Sun': '1st', Moons: 0 },
    [['Which planet is closest to the Sun?', 'Mercury', 'Earth', 'Neptune', 'Jupiter']]);
  C('space', 'Venus', '🟠', 'uncommon',
    ['Venus is the hottest planet, about 465°C, because its thick clouds trap heat.', 'It spins the opposite way to Earth, so the Sun rises in the west.', 'A day on Venus is longer than its year!'],
    { 'From Sun': '2nd', Moons: 0 },
    [['Which is the hottest planet?', 'Venus', 'Mercury', 'Mars', 'Uranus']]);
  C('space', 'Earth', '🌏', 'common',
    ['Earth is the only planet we know of with life.', 'About 70% of Earth is covered by water.', 'Earth is the third planet from the Sun.'],
    { 'From Sun': '3rd', Moons: 1 },
    [['How much of Earth is covered by water?', 'About 70%', 'About 10%', 'About 30%', 'All of it']]);
  C('space', 'The Moon', '🌕', 'common',
    ['12 astronauts have walked on the Moon.', 'There is no wind on the Moon, so their footprints could last millions of years.', 'The same side of the Moon always faces Earth.'],
    { Gravity: '1/6 of Earth', 'Distance': '384,000 km' },
    [['How many people have walked on the Moon?', '12', '1', '3', '100']]);
  C('space', 'Mars', '🔴', 'uncommon',
    ['Mars looks red because its dust is full of rust.', 'It has Olympus Mons, the tallest volcano in the solar system, more than twice as tall as Mount Everest.', 'Robot rovers like Curiosity and Perseverance drive around exploring it.'],
    { 'From Sun': '4th', Moons: 2 },
    [['Why does Mars look red?', 'Its dust is rusty', 'It is on fire', 'It is covered in tomatoes', 'It is very hot lava']]);
  C('space', 'Jupiter', '🟤', 'rare',
    ['Jupiter is the biggest planet. More than 1,300 Earths could fit inside it.', 'Its Great Red Spot is a giant storm bigger than Earth.', 'It is made mostly of gas, so you couldn\'t stand on it.'],
    { 'From Sun': '5th', Moons: '90+' },
    [['Which is the biggest planet?', 'Jupiter', 'Saturn', 'Earth', 'Mars']]);
  C('space', 'Saturn', '🪐', 'rare',
    ['Saturn\'s famous rings are made of ice and rock.', 'Saturn is so light for its size that it would float in a giant bath of water.', 'It has more moons than any other planet.'],
    { 'From Sun': '6th', Rings: 'Yes' },
    [['What are Saturn\'s rings made of?', 'Ice and rock', 'Gold', 'Fire', 'Clouds of sugar']]);
  C('space', 'Uranus', '🔵', 'uncommon',
    ['Uranus is tipped on its side, so it rolls around the Sun like a ball.', 'It looks blue-green because of a gas called methane.', 'It was the first planet found using a telescope, in 1781.'],
    { 'From Sun': '7th', Moons: '28+' },
    [['What is strange about how Uranus spins?', 'It is tipped on its side', 'It doesn\'t spin', 'It spins in a square', 'It bounces']]);
  C('space', 'Neptune', '🔷', 'uncommon',
    ['Neptune is the farthest planet from the Sun.', 'It is the windiest planet, with winds over 2,000 km/h.', 'One year on Neptune lasts 165 Earth years.'],
    { 'From Sun': '8th', Year: '165 Earth years' },
    [['Which planet is farthest from the Sun?', 'Neptune', 'Mercury', 'Saturn', 'Earth']]);
  C('space', 'Pluto', '🤍', 'epic',
    ['Pluto is a dwarf planet. It used to be called the ninth planet until 2006.', 'It has a big heart-shaped icy patch.', 'It was named in 1930 by an 11-year-old girl called Venetia Burney.'],
    { Type: 'Dwarf planet', Moons: 5 },
    [['Who suggested the name Pluto?', 'An 11-year-old girl', 'A king', 'A robot', 'An astronaut on the Moon']]);
  C('space', 'The Sun', '☀️', 'legendary',
    ['The Sun is a star, a giant ball of super-hot gas.', 'More than a million Earths could fit inside it.', 'Its light takes about 8 minutes to reach us. Never look straight at the Sun!'],
    { Type: 'Star', Age: '4.6 billion years' },
    [['How long does light from the Sun take to reach Earth?', 'About 8 minutes', 'About 1 second', 'About 1 year', 'About 1 day']]);
  C('space', 'Black Hole', '⚫', 'legendary',
    ['A black hole\'s gravity is so strong that not even light can escape.', 'Some form when giant stars collapse.', 'The first photo of a black hole was taken in 2019.'],
    { Gravity: 'Extreme', Light: 'Can\'t escape' },
    [['What can\'t escape from a black hole?', 'Light', 'Only rocks', 'Only water', 'Nothing gets pulled in']]);
  C('space', 'International Space Station', '🛰️', 'rare',
    ['The space station zooms around Earth about every 90 minutes.', 'That means astronauts on board see about 16 sunrises every day!', 'It is about as big as a football field, and people have lived on it nonstop since 2000.'],
    { Speed: '28,000 km/h', Crew: 'Usually 7' },
    [['About how often does the space station go around Earth?', 'Every 90 minutes', 'Once a year', 'Once a week', 'Every 10 seconds']]);
  C('space', 'Halley\'s Comet', '☄️', 'rare',
    ['Comets are like dirty snowballs made of ice and dust.', 'A comet\'s tail always points away from the Sun.', 'Halley\'s Comet comes back every 75 or 76 years. Next time is 2061.'],
    { Returns: 'Every 76 years', Next: '2061' },
    [['When will Halley\'s Comet come back next?', '2061', 'Next week', '2030', 'Never']]);
  C('space', 'The Milky Way', '🌌', 'epic',
    ['The Milky Way is our home galaxy, shaped like a giant spiral.', 'It has hundreds of billions of stars.', 'On a dark night away from city lights you can see it as a cloudy band across the sky.'],
    { Shape: 'Spiral', Stars: '100+ billion' },
    [['What is the name of our galaxy?', 'The Milky Way', 'The Chocolate Way', 'Andromeda', 'The Big Dipper']]);

  // ---------------- AUSSIE ANIMALS ----------------
  C('aussie', 'Kangaroo', '🦘', 'common',
    ['A baby kangaroo is called a joey. When it is born it is only about the size of a jellybean.', 'Red kangaroos can hop faster than 50 km/h.', 'When moving slowly, they use their strong tail like a fifth leg.'],
    { Legs: 4, Baby: 'Joey' },
    [['What is a baby kangaroo called?', 'A joey', 'A kit', 'A cub', 'A puggle']]);
  C('aussie', 'Koala', '🐨', 'common',
    ['Koalas eat gum leaves, which are poisonous to most animals.', 'They sleep for up to 20 hours a day.', 'Koalas aren\'t bears. They are marsupials with a pouch.'],
    { Legs: 4, Sleep: 'Up to 20 hrs' },
    [['What do koalas eat?', 'Gum (eucalyptus) leaves', 'Fish', 'Ants', 'Bananas']]);
  C('aussie', 'Platypus', '🦫', 'rare',
    ['The platypus is a mammal that lays eggs!', 'It finds food underwater by sensing tiny electric signals with its bill.', 'Male platypuses have a venomous spur on their back legs.'],
    { Legs: 4, 'Lays eggs': 'Yes' },
    [['What is special about how platypuses have babies?', 'They lay eggs', 'The dad has them', 'They grow on trees', 'They are born in the sky']]);
  C('aussie', 'Echidna', '🦔', 'uncommon',
    ['The echidna is covered in spines and also lays eggs.', 'A baby echidna is called a puggle.', 'It has no teeth and uses a long sticky tongue to catch ants and termites.'],
    { Legs: 4, Baby: 'Puggle' },
    [['What is a baby echidna called?', 'A puggle', 'A joey', 'A spikelet', 'A chick']]);
  C('aussie', 'Wombat', '🐻', 'uncommon',
    ['Wombat poo is shaped like cubes!', 'A wombat\'s pouch faces backwards so dirt doesn\'t get in while it digs.', 'Wombats dig long burrows with lots of tunnels.'],
    { Legs: 4, Home: 'Burrow' },
    [['What shape is wombat poo?', 'Cubes', 'Stars', 'Long spaghetti', 'Perfect balls']]);
  C('aussie', 'Tasmanian Devil', '😈', 'rare',
    ['Tasmanian devils make loud, spooky screeches.', 'They have one of the strongest bites for their size of any mammal.', 'In the wild, they only live in Tasmania.'],
    { Legs: 4, Lives: 'Tasmania' },
    [['Where do Tasmanian devils live in the wild?', 'Tasmania', 'Antarctica', 'Africa', 'Sydney Harbour']]);
  C('aussie', 'Quokka', '🐹', 'uncommon',
    ['Quokkas look like they are always smiling.', 'Most of them live on Rottnest Island near Perth.', 'They are marsupials, so mums carry babies in a pouch.'],
    { Legs: 4, Lives: 'Rottnest Island' },
    [['Which island is famous for its quokkas?', 'Rottnest Island', 'Tasmania', 'Christmas Island', 'Hawaii']]);
  C('aussie', 'Dingo', '🐕', 'uncommon',
    ['Dingoes are Australia\'s wild dogs.', 'They hardly ever bark. They howl to talk to each other.', 'They came to Australia thousands of years ago.'],
    { Legs: 4, Call: 'Howl' },
    [['How do dingoes mostly call to each other?', 'They howl', 'They bark all day', 'They whistle', 'They quack']]);
  C('aussie', 'Sugar Glider', '🐿️', 'uncommon',
    ['Sugar gliders glide from tree to tree using flaps of skin like a parachute.', 'They can glide as far as 50 metres.', 'They love sweet tree sap and nectar.'],
    { Legs: 4, Glide: 'Up to 50 m' },
    [['How do sugar gliders get from tree to tree?', 'They glide with skin flaps', 'They fly with feathers', 'They take the bus', 'They swim']]);
  C('aussie', 'Flying Fox', '🦇', 'common',
    ['Flying foxes are big bats. Their wings can stretch about a metre wide.', 'They help forests grow by spreading seeds and pollen.', 'Thousands live in parks around Sydney and hang upside down to sleep.'],
    { Legs: 2, Wings: 2 },
    [['How do flying foxes help forests?', 'They spread seeds and pollen', 'They water the trees', 'They chop old trees down', 'They scare away rain']]);
  C('aussie', 'Numbat', '🐈', 'rare',
    ['A numbat can eat up to 20,000 termites a day!', 'Its sticky tongue is about 10 cm long.', 'It is the animal emblem of Western Australia.'],
    { Legs: 4, Food: 'Termites' },
    [['What do numbats eat?', 'Termites', 'Gum leaves', 'Fish', 'Honey']]);
  C('aussie', 'Bilby', '🐰', 'rare',
    ['Bilbies have huge ears to help them hear and stay cool.', 'They dig spiral burrows in the desert.', 'In Australia, the Easter Bilby is a friendly rival to the Easter Bunny.'],
    { Legs: 4, Lives: 'Desert' },
    [['Which holiday has the bilby as a mascot in Australia?', 'Easter', 'Christmas', 'Halloween', 'Australia Day']]);
  C('aussie', 'Thylacine', '🐅', 'legendary',
    ['The thylacine is also called the Tasmanian tiger because of its stripes.', 'It was a marsupial with a pouch, not a real tiger.', 'The last known thylacine died in Hobart Zoo in 1936.'],
    { Legs: 4, Status: 'Extinct' },
    [['What other name does the thylacine have?', 'Tasmanian tiger', 'Sydney lion', 'Desert wolf', 'Koala cat']]);

  // ---------------- WORLD ANIMALS ----------------
  C('animals', 'African Elephant', '🐘', 'common',
    ['It is the biggest animal that lives on land.', 'An elephant\'s trunk has tens of thousands of muscles.', 'Elephants can\'t jump!'],
    { Legs: 4, Weight: 'Up to 6 tonnes' },
    [['What is the biggest animal that lives on land?', 'The African elephant', 'The giraffe', 'The hippo', 'The rhino']]);
  C('animals', 'Giraffe', '🦒', 'common',
    ['Giraffes are the tallest animals in the world.', 'Their dark tongue can be about 50 cm long.', 'A giraffe has 7 bones in its neck, the same number as you!'],
    { Legs: 4, Height: 'Up to 5.5 m' },
    [['How many bones are in a giraffe\'s neck?', '7', '1', '50', '100']]);
  C('animals', 'Cheetah', '🐆', 'uncommon',
    ['The cheetah is the fastest animal on land. It can run around 100 km/h.', 'It can only run that fast for a short time.', 'Black "tear marks" under its eyes help block the sun\'s glare.'],
    { Legs: 4, Speed: '~100 km/h' },
    [['What is the fastest animal on land?', 'The cheetah', 'The horse', 'The kangaroo', 'The ostrich']]);
  C('animals', 'Lion', '🦁', 'common',
    ['Lions are the only cats that live in groups, called prides.', 'A lion\'s roar can be heard up to 8 km away.', 'The females do most of the hunting.'],
    { Legs: 4, Group: 'Pride' },
    [['What is a group of lions called?', 'A pride', 'A herd', 'A flock', 'A school']]);
  C('animals', 'Tiger', '🐯', 'uncommon',
    ['Tigers are the biggest wild cats.', 'Every tiger has its own pattern of stripes, like a fingerprint.', 'Unlike most cats, tigers love to swim.'],
    { Legs: 4, Stripes: 'Unique' },
    [['What is special about a tiger\'s stripes?', 'Every tiger\'s pattern is different', 'They glow in the dark', 'They wash off in rain', 'All tigers have the same stripes']]);
  C('animals', 'Polar Bear', '🐻‍❄️', 'rare',
    ['Under its white fur, a polar bear\'s skin is black.', 'Its fur hairs are actually see-through, not white.', 'It lives in the Arctic and hunts seals on the sea ice.'],
    { Legs: 4, Lives: 'Arctic' },
    [['What colour is a polar bear\'s skin?', 'Black', 'White', 'Pink', 'Blue']]);
  C('animals', 'Giant Panda', '🐼', 'rare',
    ['Pandas spend about 12 hours a day eating bamboo.', 'A newborn panda is tiny, about the size of a stick of butter.', 'They have a special wrist bone that works like a thumb for holding bamboo.'],
    { Legs: 4, Food: 'Bamboo' },
    [['What do giant pandas mostly eat?', 'Bamboo', 'Fish', 'Meat', 'Apples']]);
  C('animals', 'Gorilla', '🦍', 'uncommon',
    ['Gorillas are the biggest apes.', 'A gorilla family is led by a big male called a silverback.', 'Gorillas and humans share about 98% of their DNA.'],
    { Legs: 2, Arms: 2 },
    [['What is the leader of a gorilla family called?', 'A silverback', 'A goldtooth', 'A king kong', 'A big boss']]);
  C('animals', 'Sloth', '🦥', 'uncommon',
    ['Sloths move so slowly that green algae grows in their fur.', 'They climb down from their tree only about once a week, to do a poo!', 'They can hold their breath underwater for up to 40 minutes.'],
    { Legs: 4, Speed: 'Very slow' },
    [['About how often does a sloth come down from its tree to poo?', 'Once a week', 'Every hour', 'Once a year', 'Never']]);
  C('animals', 'Hippopotamus', '🦛', 'uncommon',
    ['Hippos make a red, oily sweat that works like sunscreen.', 'They can\'t really swim. They walk or bounce along the bottom of rivers.', 'Hippos are one of the most dangerous animals in Africa.'],
    { Legs: 4, Lives: 'African rivers' },
    [['What does a hippo\'s red sweat do?', 'Works like sunscreen', 'Makes it smell nice', 'Makes it fly', 'Turns it invisible']]);
  C('animals', 'Snow Leopard', '🐆', 'epic',
    ['Snow leopards live high in the mountains of Central Asia.', 'They wrap their long fluffy tail around themselves like a scarf.', 'Unlike lions and tigers, they can\'t roar.'],
    { Legs: 4, Lives: 'Mountains' },
    [['What does a snow leopard use its fluffy tail for?', 'Keeping warm, like a scarf', 'Catching fish', 'Digging holes', 'Swatting bees']]);
  C('animals', 'Pangolin', '🦔', 'epic',
    ['Pangolins are the only mammals covered in scales.', 'When scared, they roll up into a tight ball.', 'Their sticky tongue can be longer than their body.'],
    { Legs: 4, Armour: 'Scales' },
    [['What covers a pangolin\'s body?', 'Scales', 'Feathers', 'Spines', 'Slime']]);

  // ---------------- OCEAN ----------------
  C('ocean', 'Blue Whale', '🐋', 'legendary',
    ['The blue whale is the biggest animal that has ever lived, bigger than any dinosaur.', 'Its heart is about the size of a small car.', 'It eats tiny shrimp-like animals called krill, up to about 4 tonnes a day.'],
    { Length: 'Up to 30 m', Food: 'Krill' },
    [['What is the biggest animal that has ever lived?', 'The blue whale', 'T. rex', 'The elephant', 'The great white shark']]);
  C('ocean', 'Great White Shark', '🦈', 'epic',
    ['Great white sharks can smell a tiny bit of blood from far away.', 'They have rows of teeth and grow new ones when old ones fall out.', 'They can be over 6 metres long.'],
    { Length: 'Up to 6 m', Teeth: 'Hundreds' },
    [['What happens when a great white shark loses a tooth?', 'A new one grows', 'It gets false teeth', 'It can\'t eat any more', 'It glues it back in']]);
  C('ocean', 'Octopus', '🐙', 'rare',
    ['An octopus has three hearts and blue blood.', 'It can change colour in a flash to hide.', 'It is very clever and can open jars to get food out.'],
    { Arms: 8, Hearts: 3 },
    [['How many hearts does an octopus have?', '3', '1', '2', '8']]);
  C('ocean', 'Dolphin', '🐬', 'uncommon',
    ['Dolphins sleep with half their brain at a time so they can keep breathing.', 'Each dolphin has its own whistle, like a name.', 'They use clicks and echoes to find food. This is called echolocation.'],
    { Breathes: 'Air', Group: 'Pod' },
    [['How does a dolphin sleep?', 'With half its brain at a time', 'Upside down on the beach', 'It never sleeps at all', 'In a nest of seaweed']]);
  C('ocean', 'Clownfish', '🐠', 'common',
    ['Clownfish live in stinging sea anemones. A special slime keeps them safe.', 'All clownfish start out as males. The biggest can become a female.', 'They live on coral reefs, including the Great Barrier Reef.'],
    { Home: 'Sea anemone' },
    [['Where do clownfish live?', 'In sea anemones', 'In caves under the sand', 'In shells', 'In rivers']]);
  C('ocean', 'Green Sea Turtle', '🐢', 'uncommon',
    ['Mother turtles go back to the beach where they hatched to lay their eggs.', 'How warm the sand is decides if the babies are boys or girls.', 'Grown-up green turtles eat seagrass and algae.'],
    { Legs: 4, Lives: '80+ years' },
    [['What decides if baby turtles are boys or girls?', 'How warm the sand is', 'The day of the week', 'The colour of the egg', 'The moon']]);
  C('ocean', 'Seahorse', '🐴', 'rare',
    ['With seahorses, the dad has the babies!', 'They swim standing up straight.', 'They hold onto seaweed with their curly tail so they don\'t float away.'],
    { Swims: 'Upright' },
    [['Which seahorse parent gives birth to the babies?', 'The dad', 'The mum', 'The grandma', 'They hatch from shells on the beach']]);
  C('ocean', 'Jellyfish', '🪼', 'common',
    ['Jellyfish have no brain, no heart and no bones.', 'They were around long before the dinosaurs.', 'Box jellyfish in northern Australia are very dangerous, so always swim between the flags.'],
    { Brain: 'No', Bones: 'No' },
    [['Which of these does a jellyfish NOT have?', 'A brain', 'Tentacles', 'A body', 'A way to move']]);
  C('ocean', 'Sea Star', '⭐', 'common',
    ['Sea stars (starfish) can grow back a lost arm.', 'They eat by pushing their stomach out of their body!', 'They have no blood. They pump sea water around instead.'],
    { Arms: 5, Blood: 'No' },
    [['What can a sea star do if it loses an arm?', 'Grow a new one', 'Glue it back', 'Nothing', 'Swap it with a friend']]);
  C('ocean', 'Weedy Seadragon', '🐉', 'epic',
    ['Weedy seadragons are only found in the seas of southern Australia, including Sydney.', 'Leafy bits on their body make them look like floating seaweed.', 'Like seahorses, the dad looks after the eggs, carrying them on his tail.'],
    { Lives: 'Southern Australia' },
    [['How does a weedy seadragon hide?', 'It looks like floating seaweed', 'It digs a hole', 'It turns into a rock', 'It hides in a shell']]);
  C('ocean', 'Manta Ray', '🐟', 'rare',
    ['Manta rays can be 7 metres wide from wingtip to wingtip.', 'They have the biggest brain of any fish.', 'They are gentle and eat tiny plankton.'],
    { Width: 'Up to 7 m', Food: 'Plankton' },
    [['Which fish has the biggest brain?', 'The manta ray', 'The goldfish', 'The clownfish', 'The shark']]);
  C('ocean', 'Blue-ringed Octopus', '🐙', 'epic',
    ['It is only about the size of a golf ball.', 'It is one of the most venomous animals in the ocean, so never touch one.', 'Its blue rings flash when it is scared. It lives in Aussie rock pools.'],
    { Arms: 8, Size: 'Golf ball' },
    [['What should you do if you see a blue-ringed octopus in a rock pool?', 'Leave it alone and tell an adult', 'Pick it up', 'Poke it with a stick', 'Take it home']]);
  C('ocean', 'Whale Shark', '🦈', 'rare',
    ['The whale shark is the biggest fish in the world.', 'Even though it is huge, it eats tiny plankton and is gentle.', 'People swim with them at Ningaloo Reef in Western Australia.'],
    { Length: 'Up to 18 m', Food: 'Plankton' },
    [['What is the biggest fish in the world?', 'The whale shark', 'The blue whale', 'The great white shark', 'The tuna']]);

  // ---------------- BIRDS ----------------
  C('birds', 'Kookaburra', '🐦', 'common',
    ['Kookaburras are famous for their call that sounds like loud laughing.', 'They are the biggest kind of kingfisher.', 'They eat lizards, insects, worms and even small snakes.'],
    { Legs: 2, Call: 'Laugh' },
    [['What does a kookaburra\'s call sound like?', 'Laughing', 'A dog barking', 'A car horn', 'A cat meowing']]);
  C('birds', 'Sulphur-crested Cockatoo', '🦜', 'common',
    ['Cockatoos are very clever and very loud.', 'In Sydney, some cockatoos have learned to open wheelie bin lids to find food!', 'They can live for more than 60 years.'],
    { Legs: 2, Crest: 'Yellow' },
    [['What have some Sydney cockatoos learned to open?', 'Wheelie bin lids', 'Car doors', 'Fridges', 'Lunchboxes at school']]);
  C('birds', 'Emu', '🐦', 'uncommon',
    ['The emu is the second-biggest bird in the world, and it can\'t fly.', 'It can run at about 50 km/h.', 'The emu dad sits on the eggs and looks after the chicks.'],
    { Legs: 2, Flies: 'No' },
    [['Which emu parent sits on the eggs?', 'The dad', 'The mum', 'Neither', 'The grandparents']]);
  C('birds', 'Cassowary', '🦤', 'epic',
    ['Cassowaries live in the rainforests of far north Queensland.', 'They have a hard helmet on their head called a casque.', 'Each foot has a dagger-like claw, so people must keep well away.'],
    { Legs: 2, Flies: 'No' },
    [['What is the helmet on a cassowary\'s head called?', 'A casque', 'A crown', 'A crest', 'A beak hat']]);
  C('birds', 'Superb Lyrebird', '🦚', 'rare',
    ['Lyrebirds are amazing copycats. They can copy other birds, and even chainsaws and camera clicks!', 'The male\'s tail feathers are shaped like an old harp called a lyre.', 'They live in forests in south-eastern Australia.'],
    { Legs: 2, Skill: 'Copying sounds' },
    [['What is a lyrebird famous for?', 'Copying sounds', 'Swimming underwater', 'Flying backwards', 'Building ice nests']]);
  C('birds', 'Australian Magpie', '🐦‍⬛', 'common',
    ['Magpies have a beautiful warbling song.', 'In spring, some swoop on people to protect their nests.', 'They can remember people\'s faces for years.'],
    { Legs: 2, Colours: 'Black & white' },
    [['Why do some magpies swoop in spring?', 'To protect their nests', 'To say hello', 'To steal hats', 'Because they are bored']]);
  C('birds', 'Little Penguin', '🐧', 'uncommon',
    ['The little penguin is the smallest penguin in the world.', 'There is a colony of them in Sydney, at Manly.', 'They come ashore after dark to their burrows.'],
    { Legs: 2, Height: 'About 33 cm' },
    [['What is the smallest penguin in the world?', 'The little penguin', 'The emperor penguin', 'The king penguin', 'The tiny Arctic penguin']]);
  C('birds', 'Emperor Penguin', '🐧', 'rare',
    ['Emperor penguins are the biggest penguins.', 'The dad keeps the egg warm on his feet through the freezing Antarctic winter.', 'They huddle together in big groups to stay warm.'],
    { Legs: 2, Lives: 'Antarctica' },
    [['Where does an emperor penguin dad keep the egg?', 'On his feet', 'In a tree nest', 'In the sea', 'Under a rock']]);
  C('birds', 'Peregrine Falcon', '🦅', 'epic',
    ['When it dives, the peregrine falcon is the fastest animal on Earth, over 300 km/h.', 'It lives on every continent except Antarctica.', 'Some even nest on tall city buildings.'],
    { Legs: 2, Dive: '300+ km/h' },
    [['What is the fastest animal on Earth?', 'The peregrine falcon', 'The cheetah', 'The racehorse', 'The kangaroo']]);
  C('birds', 'Owl', '🦉', 'uncommon',
    ['Owls can\'t move their eyes, so they turn their heads instead, a long way round.', 'Special feathers let them fly almost silently.', 'Most owls hunt at night.'],
    { Legs: 2, Hunts: 'At night' },
    [['Why do owls turn their heads so much?', 'They can\'t move their eyes', 'They are dizzy', 'To dance', 'They are stretching']]);
  C('birds', 'Hummingbird', '🐦', 'rare',
    ['Hummingbirds are the only birds that can fly backwards.', 'Their wings beat so fast that they hum.', 'Their hearts can beat more than 1,000 times a minute.'],
    { Legs: 2, Lives: 'The Americas' },
    [['What can hummingbirds do that no other birds can?', 'Fly backwards', 'Swim', 'Talk', 'Glow']]);
  C('birds', 'Ostrich', '🦤', 'uncommon',
    ['The ostrich is the biggest bird in the world, and it lays the biggest eggs.', 'Its eyes are bigger than its brain!', 'It can\'t fly, but it can run about 70 km/h.'],
    { Legs: 2, Flies: 'No' },
    [['What is the biggest bird in the world?', 'The ostrich', 'The emu', 'The eagle', 'The pelican']]);
  C('birds', 'Rainbow Lorikeet', '🦜', 'common',
    ['Rainbow lorikeets have feathers of blue, green, orange and yellow.', 'Their tongue is like a little brush for collecting nectar.', 'They fly around Sydney in noisy flocks.'],
    { Legs: 2, Food: 'Nectar' },
    [['What is a rainbow lorikeet\'s tongue like?', 'A little brush', 'A spoon', 'A straw', 'A fork']]);

  // ---------------- REPTILES & FROGS ----------------
  C('reptiles', 'Saltwater Crocodile', '🐊', 'epic',
    ['Saltwater crocodiles are the biggest reptiles in the world.', 'They have one of the strongest bites ever measured.', 'They live in northern Australia. Always obey crocodile warning signs!'],
    { Legs: 4, Length: 'Up to 6 m' },
    [['What is the biggest reptile in the world?', 'The saltwater crocodile', 'The Komodo dragon', 'The blue-tongue lizard', 'The tortoise']]);
  C('reptiles', 'Blue-tongue Lizard', '🦎', 'common',
    ['When scared, it opens its mouth wide and shows its bright blue tongue.', 'It is a gardener\'s friend because it eats snails.', 'Blue-tongues give birth to live babies instead of laying eggs.'],
    { Legs: 4, Tongue: 'Blue' },
    [['Why does a blue-tongue lizard show its tongue?', 'To scare away enemies', 'To taste the air for cake', 'To say hello', 'To cool down']]);
  C('reptiles', 'Frill-necked Lizard', '🦎', 'rare',
    ['When scared, it opens a big frill around its neck to look scary.', 'Then it runs away on its back legs!', 'It lives in northern Australia.'],
    { Legs: 4, Lives: 'Northern Australia' },
    [['What does a frill-necked lizard do after opening its frill?', 'Runs away on its back legs', 'Flies away', 'Sings', 'Goes to sleep']]);
  C('reptiles', 'Thorny Devil', '🦎', 'rare',
    ['The thorny devil is covered in spikes.', 'It can drink with its skin! Tiny grooves carry water to its mouth.', 'It lives in the Australian desert and eats thousands of ants.'],
    { Legs: 4, Food: 'Ants' },
    [['How can a thorny devil drink?', 'Through grooves in its skin', 'With a straw', 'Through its ears', 'It never drinks']]);
  C('reptiles', 'Green Tree Frog', '🐸', 'common',
    ['Green tree frogs have sticky toe pads for climbing.', 'They often live near houses, even in drainpipes.', 'They can live for more than 15 years.'],
    { Legs: 4, Toes: 'Sticky' },
    [['What helps green tree frogs climb?', 'Sticky toe pads', 'Tiny claws', 'A long tail', 'Wings']]);
  C('reptiles', 'Cane Toad', '🐸', 'common',
    ['Cane toads were brought to Queensland in 1935 to eat beetles in sugar cane fields.', 'They didn\'t eat the beetles, and they spread across northern Australia.', 'They are poisonous to animals that try to eat them.'],
    { Legs: 4, Status: 'Pest' },
    [['Why were cane toads brought to Australia?', 'To eat beetles in cane fields', 'As pets', 'To sing at night', 'To clean rivers']]);
  C('reptiles', 'Corroboree Frog', '🐸', 'epic',
    ['Corroboree frogs have bright yellow and black stripes.', 'They only live in the Snowy Mountains area of New South Wales and the ACT.', 'They are critically endangered, so zoos are helping to breed more.'],
    { Legs: 4, Colours: 'Yellow & black' },
    [['What colours is a corroboree frog?', 'Yellow and black', 'Red and blue', 'Green only', 'Pink and white']]);
  C('reptiles', 'Komodo Dragon', '🐉', 'legendary',
    ['The Komodo dragon is the biggest lizard in the world, up to 3 metres long.', 'It lives on a few islands in Indonesia.', 'It flicks its forked tongue to smell food a long way away.'],
    { Legs: 4, Length: 'Up to 3 m' },
    [['Where do Komodo dragons live?', 'On islands in Indonesia', 'In Antarctica', 'In New York', 'In the Sahara']]);
  C('reptiles', 'Galápagos Tortoise', '🐢', 'rare',
    ['Galápagos tortoises can live for more than 100 years.', 'They are the biggest tortoises in the world.', 'They can go a whole year without eating or drinking.'],
    { Legs: 4, Lives: '100+ years' },
    [['How long can a Galápagos tortoise live?', 'More than 100 years', 'About 5 years', 'About 1 month', 'Forever']]);
  C('reptiles', 'Chameleon', '🦎', 'uncommon',
    ['Chameleons can change colour to show their mood and to warm up.', 'Each eye can move on its own, so they can look two ways at once.', 'Their sticky tongue can be longer than their body.'],
    { Legs: 4, Eyes: 'Move separately' },
    [['What can a chameleon\'s eyes do?', 'Look two different ways at once', 'Glow in the dark', 'See through walls', 'Pop out']]);
  C('reptiles', 'Eastern Brown Snake', '🐍', 'rare',
    ['It is one of the most venomous snakes in the world.', 'Snakes would rather get away from you than bite you.', 'If you see a snake: stand still, then back away slowly and tell an adult.'],
    { Legs: 0, Lives: 'Eastern Australia' },
    [['What should you do if you see a snake?', 'Stand still, back away slowly and tell an adult', 'Run at it', 'Pick it up', 'Throw sticks at it']]);
  C('reptiles', 'Axolotl', '🦎', 'epic',
    ['Axolotls can grow back lost legs, and even parts of their heart and brain!', 'They keep their frilly baby gills their whole life.', 'In the wild, they live in lakes near Mexico City.'],
    { Legs: 4, Gills: 'Frilly' },
    [['What amazing thing can an axolotl do?', 'Grow back lost body parts', 'Fly', 'Breathe fire', 'Turn into a frog overnight']]);
  C('reptiles', 'Lace Monitor', '🦎', 'uncommon',
    ['Lace monitors are big goannas that can grow to 2 metres long.', 'They are great tree climbers.', 'They sometimes lay their eggs inside termite mounds to keep them warm.'],
    { Legs: 4, Length: 'Up to 2 m' },
    [['Where do lace monitors sometimes lay their eggs?', 'Inside termite mounds', 'In the sea', 'In birds\' nests', 'On the beach']]);

  // ---------------- DINOSAURS ----------------
  C('dinos', 'Tyrannosaurus rex', '🦖', 'legendary',
    ['T. rex had teeth as long as bananas.', 'It had tiny arms, but they were very strong.', 'It lived about 68 to 66 million years ago.'],
    { Legs: 2, Food: 'Meat' },
    [['What were T. rex\'s teeth about as long as?', 'Bananas', 'Grains of rice', 'Pencils', 'Cars']]);
  C('dinos', 'Triceratops', '🦕', 'rare',
    ['Triceratops had three horns on its face.', 'It had a big bony frill around its neck.', 'It ate plants and may have used its horns to fight T. rex.'],
    { Legs: 4, Horns: 3 },
    [['How many horns did Triceratops have?', '3', '1', '2', '10']]);
  C('dinos', 'Stegosaurus', '🦕', 'rare',
    ['Stegosaurus had big bony plates along its back.', 'Its tail had four sharp spikes for defence.', 'It had a tiny brain for such a big animal.'],
    { Legs: 4, Food: 'Plants' },
    [['What did Stegosaurus have on its tail?', 'Sharp spikes', 'A club', 'Feathers', 'A fin']]);
  C('dinos', 'Velociraptor', '🦖', 'uncommon',
    ['Real velociraptors were about the size of a turkey.', 'They were covered in feathers.', 'They had a big curved claw on each foot.'],
    { Legs: 2, Size: 'Turkey' },
    [['What were velociraptors covered in?', 'Feathers', 'Fur', 'Shells', 'Slime']]);
  C('dinos', 'Brachiosaurus', '🦕', 'epic',
    ['Brachiosaurus could stretch its long neck up about 9 metres, as high as a three-storey building.', 'Its front legs were longer than its back legs.', 'It ate leaves from the tops of trees.'],
    { Legs: 4, Height: '~12 m' },
    [['What did Brachiosaurus eat?', 'Leaves from tall trees', 'Fish', 'Other dinosaurs', 'Rocks']]);
  C('dinos', 'Pteranodon', '🦅', 'uncommon',
    ['Pteranodons were flying reptiles. They weren\'t dinosaurs!', 'Their wings could stretch more than 6 metres.', 'They swooped over the sea to catch fish.'],
    { Wings: 2, Type: 'Pterosaur' },
    [['Was Pteranodon a dinosaur?', 'No, it was a flying reptile', 'Yes, a flying dinosaur', 'No, it was a bird', 'No, it was a bat']]);
  C('dinos', 'Ankylosaurus', '🦕', 'rare',
    ['Ankylosaurus was covered in bony armour, like a tank.', 'It had a heavy club on the end of its tail.', 'It ate low plants.'],
    { Legs: 4, Armour: 'Bony plates' },
    [['What did Ankylosaurus have on the end of its tail?', 'A heavy club', 'A feather', 'A sail', 'Nothing']]);
  C('dinos', 'Spinosaurus', '🦖', 'epic',
    ['Spinosaurus had a huge sail on its back.', 'It was even longer than T. rex.', 'It probably swam and hunted fish.'],
    { Legs: 2, Food: 'Fish' },
    [['What did Spinosaurus have on its back?', 'A big sail', 'Wings', 'A shell', 'Three horns']]);
  C('dinos', 'Muttaburrasaurus', '🦕', 'rare',
    ['It was found in Queensland near a town called Muttaburra, in 1963.', 'It had a big bump on its snout.', 'It was a plant-eater that could walk on two or four legs.'],
    { Legs: 4, Found: 'Queensland' },
    [['Which Australian state was Muttaburrasaurus found in?', 'Queensland', 'Tasmania', 'Victoria', 'New South Wales']]);
  C('dinos', 'Australovenator', '🦖', 'rare',
    ['Australovenator was a fast meat-eater from Australia.', 'Scientists nicknamed the first skeleton they found "Banjo".', 'It had big claws on its hands for grabbing prey.'],
    { Legs: 2, Found: 'Queensland' },
    [['What nickname did scientists give the first Australovenator skeleton?', 'Banjo', 'Bluey', 'Skippy', 'Rex']]);
  C('dinos', 'Diplodocus', '🦕', 'uncommon',
    ['Diplodocus was one of the longest dinosaurs, about 26 metres long.', 'Its long tail may have cracked like a whip.', 'It swallowed leaves without chewing them.'],
    { Legs: 4, Length: '~26 m' },
    [['What might Diplodocus have done with its tail?', 'Cracked it like a whip', 'Used it to fly', 'Stored food in it', 'Nothing, it had no tail']]);
  C('dinos', 'Archaeopteryx', '🪶', 'epic',
    ['Archaeopteryx was part dinosaur, part bird.', 'It had feathers and wings, but also teeth and a bony tail.', 'It helped scientists learn that birds came from dinosaurs.'],
    { Legs: 2, Feathers: 'Yes' },
    [['What did Archaeopteryx show scientists?', 'Birds came from dinosaurs', 'Dinosaurs could swim', 'Fish could fly', 'Dinosaurs lived on the Moon']]);

  // Extra info for every card, in card order: [Wikipedia page for the photo, where it lives/is found, what it eats/is made of]
  const EXTRA = [
    ["Huntsman spider", "Australia and other warm places, under bark, in sheds and even in cars", "Insects like cockroaches and moths"],
    ["Latrodectus hasselti", "All over Australia, in dry, sheltered spots", "Insects, other spiders, even small lizards"],
    ["Sydney funnel-web spider", "The Sydney area, in burrows in damp soil and under logs", "Beetles, cockroaches, snails and small frogs"],
    ["Maratus volans", "Australia, in leaf litter and low bushes", "Small insects"],
    ["Trichonephila edulis", "Eastern Australia, in gardens and bushland", "Flying insects like flies, beetles and moths"],
    ["Jumping spider", "Almost everywhere in the world, in gardens and on walls", "Flies and other small insects"],
    ["Trapdoor spider", "Australia and other warm countries, in burrows in the ground", "Beetles, crickets and other insects"],
    ["Lampona cylindrata", "Southern and eastern Australia, often inside houses", "Other spiders, especially black house spiders"],
    ["Wolf spider", "All over the world, on the ground in grass and gardens", "Insects like crickets and beetles"],
    ["Diving bell spider", "Ponds and slow streams in Europe and Asia", "Small water insects and tiny shrimp-like animals"],
    ["Goliath birdeater", "Rainforests of northern South America, in burrows", "Mostly insects and worms, sometimes frogs"],
    ["Badumna insignis", "Australia, around windows, walls and tree trunks", "Flies, moths and other insects"],
    ["Western honey bee", "Almost everywhere in the world, in hives", "Nectar and pollen from flowers"],
    ["Ant", "Every continent except Antarctica", "Almost anything: seeds, sweet food and other insects"],
    ["Coccinellidae", "Gardens and farms all over the world", "Aphids and other tiny plant bugs"],
    ["Dragonfly", "Near ponds, lakes and rivers everywhere except Antarctica", "Mosquitoes, flies and other flying insects"],
    ["Monarch butterfly", "North and South America, and also Australia", "Milkweed leaves (caterpillars) and flower nectar (butterflies)"],
    ["Cicada", "Trees all over the world. Australia has hundreds of kinds", "Sap (plant juice) sucked from trees and roots"],
    ["Phasmatodea", "Warm forests around the world, including lots in Australia", "Leaves, such as gum leaves"],
    ["Mantis", "Gardens and grasslands in warm places around the world", "Insects like flies, crickets and moths"],
    ["Firefly", "Warm, damp fields and forests in many countries", "Babies eat snails and worms; many grown-ups eat nectar"],
    ["Hercules beetle", "Rainforests of Central and South America", "Rotting fruit (babies eat rotting wood)"],
    ["Anoplognathus", "Eastern and southern Australia, around gum trees", "Gum (eucalyptus) leaves"],
    ["Termite", "Warm places around the world, especially Australia and Africa", "Wood, grass and dead plants"],
    ["Mosquito", "Everywhere except Antarctica, near still water", "Females drink blood; males drink plant nectar"],
    ["Bogong moth", "South-eastern Australia and the Australian Alps", "Nectar from flowers (caterpillars eat plants)"],
    ["Mercury (planet)", "1st planet from the Sun", "Rock and metal"],
    ["Venus", "2nd planet from the Sun", "Rock, wrapped in thick clouds"],
    ["Earth", "3rd planet from the Sun", "Rock and metal, with oceans and air"],
    ["Moon", "Going around Earth, about 384,000 km away", "Rock and dust"],
    ["Mars", "4th planet from the Sun", "Rock covered in rusty red dust"],
    ["Jupiter", "5th planet from the Sun", "Mostly hydrogen and helium gas"],
    ["Saturn", "6th planet from the Sun", "Mostly hydrogen and helium gas"],
    ["Uranus", "7th planet from the Sun", "Icy water, methane and ammonia"],
    ["Neptune", "8th planet from the Sun", "Icy water, methane and ammonia"],
    ["Pluto", "The Kuiper Belt, way past Neptune", "Rock and ice"],
    ["Sun", "The centre of our solar system", "Super-hot hydrogen and helium gas"],
    ["Black hole", "All over the universe. A giant one sits in the middle of our galaxy", "Squashed-up matter with super-strong gravity"],
    ["International Space Station", "Going around Earth, about 400 km up", "Metal rooms joined together, with big solar panels"],
    ["Halley's Comet", "Travels from near the Sun out past Neptune and back", "Ice, dust and rock"],
    ["Milky Way", "We live inside it!", "Stars, gas, dust and planets"],
    ["Kangaroo", "Grasslands, bush and outback all over Australia", "Grass and other plants"],
    ["Koala", "Gum tree forests in eastern and south-eastern Australia", "Gum (eucalyptus) leaves"],
    ["Platypus", "Rivers and creeks in eastern Australia and Tasmania", "Worms, shrimps and insect larvae from the river bottom"],
    ["Short-beaked echidna", "All over Australia, and in New Guinea", "Ants and termites"],
    ["Common wombat", "South-eastern Australia and Tasmania, in burrows", "Grass, roots and bark"],
    ["Tasmanian devil", "Tasmania", "Mostly dead animals, plus small animals they catch"],
    ["Quokka", "Rottnest Island and the south-west of Western Australia", "Leaves, grass and shrubs"],
    ["Dingo", "Mainland Australia", "Kangaroos, rabbits, rats and other animals"],
    ["Sugar glider", "Forests of northern and eastern Australia, and New Guinea", "Tree sap, nectar and insects"],
    ["Grey-headed flying fox", "Eastern Australia, from Queensland to Victoria", "Nectar, pollen and fruit"],
    ["Numbat", "Woodlands in the south-west of Western Australia", "Termites"],
    ["Greater bilby", "Deserts of central and western Australia", "Insects, seeds, bulbs and fungi"],
    ["Thylacine", "Once all over Australia, and last of all in Tasmania", "Meat, like wallabies and birds"],
    ["African bush elephant", "Grasslands and forests of Africa", "Grass, leaves, bark and fruit"],
    ["Giraffe", "Grasslands (savanna) of Africa", "Leaves, especially from acacia trees"],
    ["Cheetah", "Grasslands of Africa, and a few in Iran", "Gazelles, impalas and other antelope"],
    ["Lion", "Grasslands of Africa, and a few in India", "Zebras, wildebeest and buffalo"],
    ["Tiger", "Forests of Asia, like India and Russia", "Deer and wild pigs"],
    ["Polar bear", "The Arctic, on the sea ice", "Seals"],
    ["Giant panda", "Mountain bamboo forests in China", "Bamboo"],
    ["Gorilla", "Rainforests of central Africa", "Leaves, stems and fruit"],
    ["Sloth", "Rainforests of Central and South America", "Leaves"],
    ["Hippopotamus", "Rivers and lakes in Africa", "Grass, eaten on land at night"],
    ["Snow leopard", "High mountains of Central Asia, like the Himalayas", "Wild sheep and goats"],
    ["Pangolin", "Africa and Asia", "Ants and termites"],
    ["Blue whale", "Every ocean in the world", "Krill (tiny shrimp-like animals)"],
    ["Great white shark", "Cool coastal seas around the world, including Australia", "Seals, fish and dolphins"],
    ["Octopus", "Every ocean, from rock pools to the deep sea", "Crabs, shellfish and fish"],
    ["Common bottlenose dolphin", "Seas around the world, including off Sydney", "Fish and squid"],
    ["Ocellaris clownfish", "Coral reefs in the Indian and Pacific Oceans", "Tiny plankton and algae"],
    ["Green sea turtle", "Warm seas around the world, including the Great Barrier Reef", "Seagrass and algae"],
    ["Seahorse", "Shallow seas around the world, including Sydney Harbour", "Tiny shrimps and plankton"],
    ["Jellyfish", "Every ocean", "Plankton, fish eggs and small fish"],
    ["Starfish", "Every ocean, including Aussie rock pools", "Mussels, clams and other shellfish"],
    ["Weedy seadragon", "Seas of southern Australia, like Sydney and Tasmania", "Tiny shrimp-like animals called mysids"],
    ["Manta ray", "Warm oceans around the world", "Plankton"],
    ["Blue-ringed octopus", "Rock pools and reefs around Australia and the Pacific", "Crabs and shrimps"],
    ["Whale shark", "Warm oceans around the world, like Ningaloo Reef", "Plankton and small fish"],
    ["Laughing kookaburra", "Eastern Australia, in woodlands and parks", "Lizards, insects, worms and small snakes"],
    ["Sulphur-crested cockatoo", "Northern and eastern Australia, and New Guinea", "Seeds, nuts, berries and roots"],
    ["Emu", "Most of mainland Australia", "Plants, seeds, fruit and insects"],
    ["Southern cassowary", "Rainforests of far north Queensland and New Guinea", "Fallen fruit"],
    ["Superb lyrebird", "Forests of south-eastern Australia", "Insects, worms and spiders from the forest floor"],
    ["Australian magpie", "All over Australia", "Worms, beetles and other insects"],
    ["Little penguin", "Coasts of southern Australia and New Zealand", "Small fish, squid and krill"],
    ["Emperor penguin", "Antarctica", "Fish, krill and squid"],
    ["Peregrine falcon", "Every continent except Antarctica", "Other birds, caught in the air"],
    ["Owl", "Every continent except Antarctica", "Mice, insects and other small animals"],
    ["Hummingbird", "North and South America", "Flower nectar and tiny insects"],
    ["Common ostrich", "Africa", "Plants, seeds and some insects"],
    ["Rainbow lorikeet", "Northern and eastern Australia", "Nectar, pollen and fruit"],
    ["Saltwater crocodile", "Rivers and coasts of northern Australia and South-East Asia", "Fish, birds and big animals"],
    ["Tiliqua scincoides", "Eastern Australia, in gardens and bush", "Snails, insects, flowers and fruit"],
    ["Frill-necked lizard", "Northern Australia and New Guinea", "Insects like ants and termites, and small lizards"],
    ["Thorny devil", "Deserts of central and western Australia", "Ants"],
    ["Australian green tree frog", "Northern and eastern Australia, and New Guinea", "Insects like crickets and moths"],
    ["Cane toad", "Northern Australia (they first came from South and Central America)", "Insects, and almost anything that fits in their mouth"],
    ["Southern corroboree frog", "The Snowy Mountains area of NSW and the ACT", "Ants, beetles and other small insects"],
    ["Komodo dragon", "Islands in Indonesia, like Komodo Island", "Deer, pigs and water buffalo"],
    ["Galápagos tortoise", "The Galápagos Islands in Ecuador", "Grass, leaves and cactus"],
    ["Chameleon", "Mostly Africa and Madagascar", "Insects like crickets and grasshoppers"],
    ["Eastern brown snake", "Eastern and central Australia", "Mice, rats and other small animals"],
    ["Axolotl", "Lakes near Mexico City", "Worms, insects and small fish"],
    ["Lace monitor", "Forests of eastern Australia", "Insects, eggs, birds and dead animals"],
    ["Tyrannosaurus", "Western North America", "Meat, including big dinosaurs like Triceratops"],
    ["Triceratops", "Western North America", "Tough plants like ferns and palms"],
    ["Stegosaurus", "Western USA and Portugal", "Low plants like ferns and mosses"],
    ["Velociraptor", "Mongolia and China", "Small animals like lizards and baby dinosaurs"],
    ["Brachiosaurus", "Western USA", "Leaves from tall trees"],
    ["Pteranodon", "Kansas and other parts of the USA", "Fish"],
    ["Ankylosaurus", "Western North America", "Low-growing plants"],
    ["Spinosaurus", "North Africa (Egypt and Morocco)", "Fish, and maybe small animals"],
    ["Muttaburrasaurus", "Queensland, Australia", "Plants"],
    ["Australovenator", "Near Winton, Queensland", "Meat, including other dinosaurs"],
    ["Diplodocus", "Western USA", "Leaves and other plants"],
    ["Archaeopteryx", "Germany", "Small animals like insects and lizards"],
  ];
  EXTRA.forEach((x, i) => { const c = CARDS[i]; c.w = x[0]; c.lv = x[1]; c.ea = x[2]; });

  // Extra quiz questions made from the stats
  const an = n => (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n;
  function statQuestions(card) {
    const out = [];
    if (typeof card.s.Legs === 'number' && (card.cat === 'spiders' || card.cat === 'insects' || card.s.Legs === 0)) {
      const opts = [0, 2, 4, 6, 8, 10].filter(n => n !== card.s.Legs).sort(() => Math.random() - 0.5).slice(0, 3);
      out.push(Object.assign([`How many legs does ${an(card.name)} have?`, String(card.s.Legs), ...opts.map(String)], { lvl: 1 }));
    }
    if (card.cat === 'space' && card.s['From Sun']) {
      const all = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'].filter(x => x !== card.s['From Sun']).sort(() => Math.random() - 0.5).slice(0, 3);
      out.push(Object.assign([`Where is ${card.name} in order from the Sun?`, card.s['From Sun'], ...all], { lvl: 3 }));
    }
    if (card.cat === 'spiders' || card.cat === 'insects') {
      const right = card.cat === 'spiders' ? 'A spider' : 'An insect';
      if (!/spider/i.test(card.name)) out.push(Object.assign([`Is ${an(card.name)} a spider or an insect?`, right, right === 'A spider' ? 'An insect' : 'A spider', 'A fish'], { lvl: 1 }));
    }
    // Where it lives / what it eats, with wrong answers taken from other cards
    const pick3 = (field, ok) => {
      const seen = new Set([card[field]]), res = [];
      for (const o of CARDS.slice().sort(() => Math.random() - 0.5)) {
        if (!o[field] || seen.has(o[field]) || !ok(o)) continue;
        if (o[field].split(' ')[0] === card[field].split(' ')[0]) continue;   // avoid near-identical answers
        seen.add(o[field]); res.push(o[field]); if (res.length === 3) break;
      }
      return res;
    };
    const L = labels(card.cat);
    if (card.ea) {
      const w = card.cat === 'space' ? pick3('ea', o => o.cat === 'space') : pick3('ea', o => o.cat !== card.cat && o.cat !== 'space');
      if (w.length === 3) out.push(Object.assign([L.eaQ(card.name), card.ea, ...w], { lvl: card.cat === 'space' ? 3 : 2 }));
    }
    if (card.lv && card.cat !== 'space') {
      const w = pick3('lv', o => o.cat !== card.cat && o.cat !== 'space' && o.cat !== 'dinos');
      if (w.length === 3) out.push(Object.assign([L.lvQ(card.name), card.lv, ...w], { lvl: 3 }));
    }
    return out;
  }
  function labels(cat) {
    if (cat === 'space') return { lv: '📍 Where', ea: '🧱 Made of', eaQ: n => `What is ${n} made of?` };
    if (cat === 'dinos') return { lv: '📍 Fossils found', ea: '🍽️ Ate', eaQ: n => `What did ${n} eat?`, lvQ: n => `Where have ${n} fossils been found?` };
    return { lv: '📍 Lives', ea: '🍽️ Eats', eaQ: n => `What does ${an(n)} eat?`, lvQ: n => `Where does ${an(n)} live?` };
  }

  const API = { CATS, RARITY, CARDS, statQuestions, labels };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.CH_CARDS = API;
})(typeof window !== 'undefined' ? window : globalThis);
