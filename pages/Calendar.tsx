
import React, { useState, useEffect, useMemo } from 'react';
import { ICONS, STRINGS } from '../constants';
import { Language, FarmActivity } from '../types';

// --- EXPANDED CROP DATABASE ---
const TUTORIALS = [
  // --- GRAINS & CEREALS ---
  {
    id: 'rice',
    name: 'Rice (Paddy)',
    emoji: '🍚',
    duration: '120-150 Days',
    category: 'Grains',
    steps: [
      { title: 'Field Preparation', desc: 'Flood field and plough thoroughly (Puddling) to create an impervious layer.', icon: '🚜' },
      { title: 'Seed Selection', desc: 'Soak seeds in salt water to remove light/bad seeds. Incubate for 24 hours.', icon: '🌾' },
      { title: 'Nursery Raising', desc: 'Sow seeds in a raised bed nursery. Seedlings ready in 20-25 days.', icon: '🌱' },
      { title: 'Transplanting', desc: 'Plant 2-3 seedlings per hill, spaced 20cm x 15cm apart.', icon: '✋' },
      { title: 'Water Management', desc: 'Maintain 2-5cm water level until grain filling stage. Drain before harvest.', icon: '💧' },
      { title: 'Harvesting', desc: 'Harvest when 80% of panicles turn golden yellow.', icon: '🧺' }
    ]
  },
  {
    id: 'wheat',
    name: 'Wheat',
    emoji: '🌾',
    duration: '100-120 Days',
    category: 'Grains',
    steps: [
      { title: 'Soil Prep', desc: 'Plough land 2-3 times. Ensure fine tilth and level seedbed.', icon: '🚜' },
      { title: 'Sowing', desc: 'Sow in rows 20-22cm apart. Depth 4-5cm. Best time: Nov-Dec.', icon: '🌱' },
      { title: 'First Irrigation', desc: 'Critical: Water 21 days after sowing (CRI stage) for root development.', icon: '💧' },
      { title: 'Fertilizer', desc: 'Apply Nitrogen split doses at tillering and jointing stages.', icon: '🧪' },
      { title: 'Weed Control', desc: 'Check for broadleaf weeds 30 days after sowing. Apply herbicide if needed.', icon: '🌿' },
      { title: 'Harvesting', desc: 'Harvest when grain becomes hard and straw turns dry/brittle.', icon: '🚜' }
    ]
  },
  {
    id: 'corn',
    name: 'Corn (Maize)',
    emoji: '🌽',
    duration: '90-120 Days',
    category: 'Grains',
    steps: [
      { title: 'Land Prep', desc: 'Deep ploughing required. Add organic compost (FYM) before last plough.', icon: '🚜' },
      { title: 'Sowing', desc: 'Plant seeds 4-5cm deep. Spacing: 60cm row-to-row, 20cm plant-to-plant.', icon: '🌱' },
      { title: 'Nutrient Management', desc: 'Maize is a heavy feeder. Apply N-P-K (120:60:40) in splits.', icon: '🧪' },
      { title: 'Earthing Up', desc: 'Support plant base with soil 30 days after sowing to prevent lodging.', icon: '⛏️' },
      { title: 'Watering', desc: 'Critical stages: Knee high, Tasseling (flowering), and Silking.', icon: '💧' },
      { title: 'Harvest', desc: 'Harvest when cob husk turns dry and pale brown.', icon: '🧺' }
    ]
  },
  {
    id: 'sorghum',
    name: 'Sorghum (Jowar)',
    emoji: '🌾',
    duration: '100-115 Days',
    category: 'Grains',
    steps: [
      { title: 'Sowing', desc: 'Sow when soil temp is >15°C. Depth 3-4cm.', icon: '🌱' },
      { title: 'Thinning', desc: 'Thin out weak seedlings 15 days after sowing to maintain population.', icon: '✂️' },
      { title: 'Weed Control', desc: 'Keep field weed-free during first 30-40 days.', icon: '🌿' },
      { title: 'Harvest', desc: 'Harvest when grains are hard and moisture <14%.', icon: '🚜' }
    ]
  },

  // --- VEGETABLES ---
  {
    id: 'tomato',
    name: 'Tomato',
    emoji: '🍅',
    duration: '60-80 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Soil Preparation', desc: 'Mix compost and manure. Ensure pH is 6.0-6.8 for best nutrient uptake.', icon: '🌱' },
      { title: 'Nursery', desc: 'Sow in seedling trays. Seedlings ready to transplant in 25-30 days.', icon: '🪨' },
      { title: 'Transplanting', desc: 'Plant 45-60cm apart in raised beds. Stake tall varieties immediately.', icon: '🚜' },
      { title: 'Pruning', desc: 'Remove "suckers" (side shoots) weekly to focus energy on fruit production.', icon: '✂️' },
      { title: 'Watering', desc: 'Water at the base to keep leaves dry and prevent fungal diseases.', icon: '💧' },
      { title: 'Harvesting', desc: 'Pick when fruit is firm and fully colored. Store in cool place.', icon: '🧺' }
    ]
  },
  {
    id: 'potato',
    name: 'Potato',
    emoji: '🥔',
    duration: '90-120 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Seed Prep', desc: 'Use certified disease-free tubers. Cut large ones, ensuring 2 eyes per piece.', icon: '🔪' },
      { title: 'Planting', desc: 'Plant in furrows 50cm apart. Depth 10-15cm. Cover with soil.', icon: '🌱' },
      { title: 'Earthing Up', desc: 'Add soil to base of plants when 15-20cm tall to cover developing tubers.', icon: '⛏️' },
      { title: 'Irrigation', desc: 'Keep soil moist but not waterlogged. Stop watering 10 days before harvest.', icon: '💧' },
      { title: 'Harvesting', desc: 'Harvest when vines turn yellow and die back. Cure skin for 2 days.', icon: '🧺' }
    ]
  },
  {
    id: 'onion',
    name: 'Onion',
    emoji: '🧅',
    duration: '120-150 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Nursery', desc: 'Sow seeds in raised beds. Seedlings ready in 6-8 weeks.', icon: '🌱' },
      { title: 'Transplanting', desc: 'Trim tops and roots. Plant 10-15cm apart in rows.', icon: '✋' },
      { title: 'Weeding', desc: 'Onions compete poorly with weeds. Keep field weed-free.', icon: '🌿' },
      { title: 'Bulb Formation', desc: 'Apply Potash (K) to help bulb sizing. Do not cover bulbs too deep.', icon: '🧪' },
      { title: 'Harvest', desc: 'Harvest when 50% of plant tops (necks) fall over naturally.', icon: '🧺' }
    ]
  },
  {
    id: 'carrot',
    name: 'Carrot',
    emoji: '🥕',
    duration: '70-90 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Soil Prep', desc: 'Deep, loose, sandy soil is essential for straight roots. Remove stones.', icon: '🚜' },
      { title: 'Sowing', desc: 'Sow directly in field (no transplanting). Mix seeds with sand for even spacing.', icon: '🌱' },
      { title: 'Thinning', desc: 'Thin seedlings to 5-7cm apart once they are 2 inches tall.', icon: '✂️' },
      { title: 'Watering', desc: 'Consistent moisture prevents cracking. Avoid dry-wet cycles.', icon: '💧' },
      { title: 'Harvest', desc: 'Loosen soil with a fork before pulling. Harvest when diameter reaches 1 inch.', icon: '🧺' }
    ]
  },
  {
    id: 'eggplant',
    name: 'Eggplant (Brinjal)',
    emoji: '🍆',
    duration: '100-120 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Sowing', desc: 'Start in nursery. Transplant after 4-5 weeks when 4 leaves appear.', icon: '🌱' },
      { title: 'Spacing', desc: 'Requires space. Plant 60cm apart. Stake plants if fruits are heavy.', icon: '📏' },
      { title: 'Fertilizer', desc: 'Heavy feeder. Apply compost monthly and liquid fertilizer every 2 weeks.', icon: '🧪' },
      { title: 'Pest Watch', desc: 'Monitor for shoot borer. Remove wilted tips immediately.', icon: '🐛' },
      { title: 'Harvest', desc: 'Cut fruit when glossy and firm. Dull skin means it is overripe.', icon: '✂️' }
    ]
  },
  {
    id: 'okra',
    name: 'Okra',
    emoji: '🌿',
    duration: '50-65 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Sowing', desc: 'Soak seeds for 24 hours. Sow directly 30cm apart in sun.', icon: '☀️' },
      { title: 'Soil', desc: 'Thrives in warm, well-drained soil rich in organic matter.', icon: '🌱' },
      { title: 'Watering', desc: 'Drought tolerant but produces best with regular watering.', icon: '💧' },
      { title: 'Harvest', desc: 'Harvest pods when young and tender (2-3 inches). Pick every 2 days.', icon: '✂️' }
    ]
  },
  {
    id: 'chilli',
    name: 'Chilli',
    emoji: '🌶️',
    duration: '90-120 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Nursery', desc: 'Sow seeds in trays. Keep warm. Germination takes 8-10 days.', icon: '🌱' },
      { title: 'Transplant', desc: 'Move to field after 40 days. Space 45cm apart.', icon: '🚜' },
      { title: 'Care', desc: 'Avoid overhead watering to prevent flower drop. Use mulch.', icon: '💧' },
      { title: 'Pest Control', desc: 'Watch for leaf curl virus (thrips/mites). Use sticky traps.', icon: '🛡️' },
      { title: 'Harvest', desc: 'Pick green for spice, or leave to turn red for drying.', icon: '🧺' }
    ]
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    emoji: '🥬',
    duration: '85-110 Days',
    category: 'Vegetables',
    steps: [
        { title: 'Nursery', desc: 'Raise seedlings in shade. Transplant at 4-week stage.', icon: '🌱' },
        { title: 'Spacing', desc: 'Plant 45x45cm apart. Needs cool weather for head formation.', icon: '📏' },
        { title: 'Pest Watch', desc: 'Monitor for Diamondback Moth larvae. Use Neem spray.', icon: '🐛' },
        { title: 'Harvest', desc: 'Harvest when heads feel solid and firm to touch.', icon: '🔪' }
    ]
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    emoji: '🥦',
    duration: '90-120 Days',
    category: 'Vegetables',
    steps: [
        { title: 'Sowing', desc: 'Similar to cabbage. Sensitive to temperature fluctuations.', icon: '🌱' },
        { title: 'Blanching', desc: 'Tie outer leaves over the curd to keep it white and protect from sun.', icon: '☂️' },
        { title: 'Harvest', desc: 'Cut while curds are compact and white. Loose curds are over-mature.', icon: '🔪' }
    ]
  },
  {
    id: 'spinach',
    name: 'Spinach',
    emoji: '🥬',
    duration: '40-50 Days',
    category: 'Vegetables',
    steps: [
        { title: 'Sowing', desc: 'Direct sow in rows. Grows fast in cool weather.', icon: '🌱' },
        { title: 'Nitrogen', desc: 'Apply nitrogen-rich fertilizer for lush green leaves.', icon: '🧪' },
        { title: 'Watering', desc: 'Keep soil moist. Dryness causes bolting (flowering).', icon: '💧' },
        { title: 'Harvest', desc: 'Cut outer leaves, allowing new inner leaves to grow (multiple cuts).', icon: '✂️' }
    ]
  },
  {
    id: 'pumpkin',
    name: 'Pumpkin',
    emoji: '🎃',
    duration: '90-120 Days',
    category: 'Vegetables',
    steps: [
        { title: 'Planting', desc: 'Plant in hills (mounds) spaced 2m apart. Needs lot of space.', icon: '⛰️' },
        { title: 'Pollination', desc: 'Bees are essential. If fruit drops, try hand pollination.', icon: '🐝' },
        { title: 'Support', desc: 'Place straw under developing fruit to prevent rot.', icon: '🌾' },
        { title: 'Harvest', desc: 'Harvest when rind is hard and sounds hollow when tapped.', icon: '🧺' }
    ]
  },
  {
    id: 'cucumber',
    name: 'Cucumber',
    emoji: '🥒',
    duration: '50-70 Days',
    category: 'Vegetables',
    steps: [
      { title: 'Sowing', desc: 'Plant directly in mounds or pots. Warm soil is crucial.', icon: '🌱' },
      { title: 'Trellising', desc: 'Train vines up a trellis to keep fruit straight and clean.', icon: '🪜' },
      { title: 'Watering', desc: 'Inconsistent watering causes bitter fruit.', icon: '💧' },
      { title: 'Harvest', desc: 'Pick daily when medium size. Large ones become bitter.', icon: '🧺' }
    ]
  },

  // --- CASH CROPS ---
  {
    id: 'cotton',
    name: 'Cotton',
    emoji: '☁️',
    duration: '150-180 Days',
    category: 'Cash Crops',
    steps: [
      { title: 'Land Prep', desc: 'Deep ploughing required. Form ridges and furrows.', icon: '🚜' },
      { title: 'Sowing', desc: 'Treat seeds with Imidacloprid. Sow on side of ridges.', icon: '🌱' },
      { title: 'Gap Filling', desc: 'Re-sow gaps within 10 days if germination fails.', icon: '🔍' },
      { title: 'Topping', desc: 'Nip terminal bud after 90 days to encourage bolls.', icon: '✂️' },
      { title: 'Picking', desc: 'Pick bolls in morning when dew dries up.', icon: '🧺' }
    ]
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    emoji: '🎋',
    duration: '10-12 Months',
    category: 'Cash Crops',
    steps: [
      { title: 'Planting', desc: 'Plant setts (stem cuttings) in deep furrows. Ensure good moisture.', icon: '🌱' },
      { title: 'Weeding', desc: 'Critical in first 3-4 months. Use pre-emergence herbicides.', icon: '🌿' },
      { title: 'Earthing Up', desc: 'Apply soil to base at 4 months to prevent lodging.', icon: '⛏️' },
      { title: 'Propping', desc: 'Tie canes together (trash twist) to prevent falling in wind.', icon: '🔗' },
      { title: 'Harvest', desc: 'Cut at ground level. Process immediately to prevent sugar loss.', icon: '🔪' }
    ]
  },
  {
    id: 'soybean',
    name: 'Soybean',
    emoji: '🫘',
    duration: '85-100 Days',
    category: 'Cash Crops',
    steps: [
      { title: 'Inoculation', desc: 'Treat seeds with Rhizobium culture for nitrogen fixation.', icon: '🧪' },
      { title: 'Sowing', desc: 'Sow in rows 45cm apart immediately after rain/irrigation.', icon: '🌱' },
      { title: 'Weed Mgmt', desc: 'Keep field weed-free for first 45 days. Use crop canopy to suppress later.', icon: '🌿' },
      { title: 'Harvest', desc: 'Harvest when leaves fall off and pods turn brown/dry.', icon: '🚜' }
    ]
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    emoji: '🌻',
    duration: '90-100 Days',
    category: 'Cash Crops',
    steps: [
        { title: 'Sowing', desc: 'Sow 60x30cm apart. Needs full sun.', icon: '☀️' },
        { title: 'Pollination', desc: 'Introduce bee hives for better seed setting.', icon: '🐝' },
        { title: 'Filling', desc: 'Irrigate during button, flowering, and seed filling stages.', icon: '💧' },
        { title: 'Harvest', desc: 'Harvest when back of head turns lemon yellow.', icon: '🧺' }
    ]
  },
  {
    id: 'groundnut',
    name: 'Groundnut',
    emoji: '🥜',
    duration: '100-120 Days',
    category: 'Cash Crops',
    steps: [
        { title: 'Sowing', desc: 'Select plump kernels. Treat with Trichoderma.', icon: '🌱' },
        { title: 'Earthing Up', desc: 'Do NOT disturb soil after 45 days (peg formation starts).', icon: '⚠️' },
        { title: 'Gypsum', desc: 'Apply gypsum at flowering to improve pod filling.', icon: '🧪' },
        { title: 'Harvest', desc: 'Pull plants when leaves yellow and inside shell turns dark.', icon: '🧺' }
    ]
  },

  // --- FRUITS ---
  {
    id: 'banana',
    name: 'Banana',
    emoji: '🍌',
    duration: '11-12 Months',
    category: 'Fruits',
    steps: [
      { title: 'Sucker Selection', desc: 'Use sword suckers (narrow leaves) or Tissue Culture plants.', icon: '🌱' },
      { title: 'Planting', desc: 'Dig pits 2x2x2 ft. Fill with compost. Space 1.8m apart.', icon: '🕳️' },
      { title: 'Desuckering', desc: 'Remove unwanted side suckers regularly to boost main plant.', icon: '✂️' },
      { title: 'Propping', desc: 'Support bunch-bearing plants with bamboo poles.', icon: '🎋' },
      { title: 'Harvest', desc: 'Harvest when fingers are plump and angles disappear.', icon: '🧺' }
    ]
  },
  {
    id: 'mango',
    name: 'Mango',
    emoji: '🥭',
    duration: 'Perennial',
    category: 'Fruits',
    steps: [
      { title: 'Planting', desc: 'Plant grafts during rainy season. Space 10m x 10m.', icon: '🌱' },
      { title: 'Training', desc: 'Train to single stem up to 1m, then allow branching (Scaffold).', icon: '🌳' },
      { title: 'Nutrition', desc: 'Apply manure ring around the drip line (canopy edge).', icon: '🧪' },
      { title: 'Protection', desc: 'Protect from powdery mildew during flowering.', icon: '🛡️' },
      { title: 'Harvest', desc: 'Pick when "tapka" stage (natural drop) begins or specific gravity > 1.02.', icon: '🧺' }
    ]
  },
  {
    id: 'papaya',
    name: 'Papaya',
    emoji: '🍈',
    duration: '9-10 Months',
    category: 'Fruits',
    steps: [
      { title: 'Sowing', desc: 'Raise seedlings in polybags. Transplant after 2 months.', icon: '🌱' },
      { title: 'Planting', desc: 'Plant 1.8m apart. Avoid waterlogged soil (causes root rot).', icon: '⚠️' },
      { title: 'Sexing', desc: 'Remove extra male plants (keep 1 male per 10 females) if dioecious.', icon: '♂️' },
      { title: 'Fertilizer', desc: 'Heavy feeder. 200g N, 200g P, 400g K per plant per year.', icon: '🧪' },
      { title: 'Harvest', desc: 'Harvest when skin color changes from green to yellowish tinge.', icon: '🧺' }
    ]
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    emoji: '🍉',
    duration: '80-100 Days',
    category: 'Fruits',
    steps: [
        { title: 'Sowing', desc: 'Needs warm soil. Plant in pits with compost.', icon: '☀️' },
        { title: 'Watering', desc: 'Reduce watering as fruit ripens to increase sweetness.', icon: '💧' },
        { title: 'Protection', desc: 'Place fruit on straw/board to prevent ground rot.', icon: '🛡️' },
        { title: 'Harvest', desc: 'Harvest when tendril nearest to fruit dries up completely.', icon: '🧺' }
    ]
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    emoji: '🍎',
    duration: 'Perennial',
    category: 'Fruits',
    steps: [
        { title: 'Planting', desc: 'Arid crop. Space 4-5m apart.', icon: '🌱' },
        { title: 'Bahar Treatment', desc: 'Withhold water to induce flowering (Ambe/Mrig Bahar).', icon: '🌸' },
        { title: 'Thinning', desc: 'Remove excess fruits to get better size.', icon: '✂️' },
        { title: 'Harvest', desc: 'Harvest when skin turns metallic red and gives metallic sound.', icon: '🧺' }
    ]
  },
  {
    id: 'guava',
    name: 'Guava',
    emoji: '🍏',
    duration: 'Perennial',
    category: 'Fruits',
    steps: [
        { title: 'Pruning', desc: 'Regular pruning stimulates new growth and fruiting.', icon: '✂️' },
        { title: 'Bending', desc: 'Bend branches to induce latent buds to flower.', icon: '🌿' },
        { title: 'Pest', desc: 'Bag fruits to protect from fruit flies.', icon: '🛡️' },
        { title: 'Harvest', desc: 'Harvest when color changes from dark green to light green.', icon: '🧺' }
    ]
  },

  // --- HERBS & SPICES ---
  {
    id: 'ginger',
    name: 'Ginger',
    emoji: '🫚',
    duration: '8-9 Months',
    category: 'Herbs & Spices',
    steps: [
        { title: 'Planting', desc: 'Plant rhizome bits. Mulch heavily immediately.', icon: '🌱' },
        { title: 'Shade', desc: 'Thrives in partial shade. Good intercrop for orchards.', icon: '☂️' },
        { title: 'Earthing Up', desc: 'Cover exposed rhizomes with soil periodically.', icon: '⛏️' },
        { title: 'Harvest', desc: 'Harvest when leaves turn yellow and dry up completely.', icon: '🧺' }
    ]
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    emoji: '🟡',
    duration: '9 Months',
    category: 'Herbs & Spices',
    steps: [
        { title: 'Soil', desc: 'Needs friable, well-drained loamy soil.', icon: '🌱' },
        { title: 'Mulching', desc: 'Critical. Mulch with leaves 2-3 times during crop cycle.', icon: '🌿' },
        { title: 'Watering', desc: 'Avoid water stagnation (causes rhizome rot).', icon: '⚠️' },
        { title: 'Curing', desc: 'Boil rhizomes in water until soft, then dry in sun.', icon: '☀️' }
    ]
  },
  {
    id: 'garlic',
    name: 'Garlic',
    emoji: '🧄',
    duration: '130-150 Days',
    category: 'Herbs & Spices',
    steps: [
        { title: 'Planting', desc: 'Plant individual cloves, pointed end up. Space 10cm.', icon: '🌱' },
        { title: 'Fertilizer', desc: 'Needs good sulfur content for pungency.', icon: '🧪' },
        { title: 'Irrigation', desc: 'Stop watering when tops begin to dry.', icon: '💧' },
        { title: 'Curing', desc: 'Dry bulbs in shade for 1-2 weeks before storage.', icon: '🌬️' }
    ]
  }
];

const Calendar: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = STRINGS[lang];
  const [activities, setActivities] = useState<FarmActivity[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  
  // Feature States
  const [showPendingPopup, setShowPendingPopup] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<typeof TUTORIALS[0] | null>(null);
  const [guideSearch, setGuideSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const saved = localStorage.getItem('activities');
    if (saved) {
      const parsed: FarmActivity[] = JSON.parse(saved);
      setActivities(parsed);
      
      const pendingCount = parsed.filter(a => !a.completed).length;
      if (pendingCount > 0) {
        setTimeout(() => setShowPendingPopup(true), 500);
      }
    } else {
      const initial: FarmActivity[] = [
        { id: '1', title: 'Fertilize Tomato plants', description: 'Apply NPK 10-10-10', date: new Date().toISOString().split('T')[0], completed: false, priority: 'high' },
        { id: '2', title: 'Check irrigation', description: 'Check for pipe leaks', date: new Date().toISOString().split('T')[0], completed: true, priority: 'medium' },
      ];
      setActivities(initial);
      localStorage.setItem('activities', JSON.stringify(initial));
    }
  }, []);

  const saveActivities = (updated: FarmActivity[]) => {
    setActivities(updated);
    localStorage.setItem('activities', JSON.stringify(updated));
  };

  const toggleComplete = (id: string) => {
    const updated = activities.map(a => a.id === id ? { ...a, completed: !a.completed } : a);
    saveActivities(updated);
  };

  const deleteActivity = (id: string) => {
    const activity = activities.find(a => a.id === id);
    if (!activity?.completed) {
      alert("Only completed tasks can be deleted!");
      return;
    }
    const updated = activities.filter(a => a.id !== id);
    saveActivities(updated);
  };

  const addActivity = () => {
    if (!newTitle.trim()) return;
    const activity: FarmActivity = {
      id: Date.now().toString(),
      title: newTitle,
      description: 'Added manually',
      date: new Date().toISOString().split('T')[0],
      completed: false,
      priority: 'medium'
    };
    saveActivities([activity, ...activities]);
    setNewTitle('');
    setShowAdd(false);
  };

  const categories = ['All', ...Array.from(new Set(TUTORIALS.map(t => t.category)))];

  const filteredTutorials = useMemo(() => {
    return TUTORIALS.filter(crop => {
        const matchesSearch = crop.name?.toLowerCase().includes(guideSearch.toLowerCase());
        const matchesCategory = activeCategory === 'All' || crop.category === activeCategory;
        return matchesSearch && matchesCategory;
    });
  }, [guideSearch, activeCategory]);

  const pendingTasks = activities.filter(a => !a.completed);

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-500 pb-20 relative">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.calendar}</h1>
          <p className="text-slate-500 font-medium">Field operations & Guides</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => { setShowTutorial(true); setSelectedCrop(null); }}
            className="bg-slate-100 text-emerald-700 p-3 rounded-2xl font-bold text-sm border border-slate-200 hover:bg-emerald-50 transition-colors flex items-center gap-2"
           >
             <ICONS.Leaf className="w-5 h-5" />
             <span className="hidden sm:inline">Crop Library</span>
           </button>
           <button 
             onClick={() => setShowAdd(!showAdd)}
             className="bg-emerald-600 text-white p-3 rounded-2xl shadow-lg active:scale-95 transition-all"
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
           </button>
        </div>
      </header>

      {/* --- ADD TASK FORM --- */}
      {showAdd && (
        <div className="bg-white border-2 border-emerald-500 rounded-3xl p-4 shadow-xl space-y-3 animate-in slide-in-from-top-4">
          <input
            type="text"
            placeholder="New farm activity..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button 
            onClick={addActivity}
            className="w-full py-3 bg-emerald-600 text-white font-bold rounded-2xl"
          >
            Create Task
          </button>
        </div>
      )}

      {/* --- TASK LIST --- */}
      <div className="space-y-4">
        {activities.map(activity => (
          <div 
            key={activity.id} 
            className={`p-5 rounded-3xl border transition-all flex items-center space-x-4 ${
              activity.completed ? 'bg-emerald-50/50 border-emerald-100' : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <button 
              onClick={() => toggleComplete(activity.id)}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                activity.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300'
              }`}
            >
              {activity.completed && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
            </button>
            <div className="flex-1">
              <h3 className={`font-bold ${activity.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                {activity.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">{activity.date}</p>
            </div>
            {activity.completed && (
              <button 
                onClick={() => deleteActivity(activity.id)}
                className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                title="Delete completed task"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
              </button>
            )}
            {!activity.completed && (
              <div className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                activity.priority === 'high' ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {activity.priority}
              </div>
            )}
          </div>
        ))}
        {activities.length === 0 && (
          <div className="text-center py-20 bg-slate-100/50 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
            No activities scheduled yet.
          </div>
        )}
      </div>

      {/* --- FEATURE: PENDING TASKS POPUP --- */}
      {showPendingPopup && pendingTasks.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in" onClick={() => setShowPendingPopup(false)}>
           <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-6 shadow-2xl animate-slideUp" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
                       <ICONS.Calendar className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="text-lg font-black text-slate-900 leading-none">Daily Briefing</h3>
                       <p className="text-slate-500 text-sm font-medium mt-1">You have {pendingTasks.length} pending tasks</p>
                    </div>
                 </div>
                 <button onClick={() => setShowPendingPopup(false)} className="text-slate-400 hover:text-slate-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
              </div>
              
              <div className="space-y-3 mb-6">
                 {pendingTasks.slice(0, 3).map(task => (
                    <div key={task.id} className="bg-slate-50 p-3 rounded-2xl flex items-center gap-3 border border-slate-100">
                       <div className={`w-2 h-2 rounded-full ${task.priority === 'high' ? 'bg-rose-500' : 'bg-blue-500'}`}></div>
                       <span className="text-sm font-bold text-slate-700 truncate">{task.title}</span>
                    </div>
                 ))}
                 {pendingTasks.length > 3 && <p className="text-center text-xs text-slate-400 font-bold">+{pendingTasks.length - 3} more</p>}
              </div>

              <button 
                onClick={() => setShowPendingPopup(false)}
                className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-colors"
              >
                Got it, let's work!
              </button>
           </div>
        </div>
      )}

      {/* --- FEATURE: CROP ENCYCLOPEDIA MODAL --- */}
      {showTutorial && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setShowTutorial(false)}
        >
           <div 
             className="bg-white w-full h-[95vh] sm:h-[85vh] sm:max-w-2xl rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-slideUp"
             onClick={(e) => e.stopPropagation()}
           >
              {/* Header */}
              <div className="p-6 pb-2 bg-white z-10 border-b border-slate-100/50">
                 <div className="flex justify-between items-center mb-4">
                    <div>
                       <h2 className="text-2xl font-black text-slate-900">Crop Library</h2>
                       <p className="text-slate-500 font-medium text-sm">Comprehensive farming guides</p>
                    </div>
                    <button 
                      onClick={() => setShowTutorial(false)} 
                      className="p-3 bg-slate-100 rounded-full hover:bg-rose-100 hover:text-rose-600 transition-colors flex items-center justify-center"
                      title="Exit Library"
                    >
                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                 </div>

                 {/* Controls: Search & Tabs - ONLY Show if no crop selected */}
                 {!selectedCrop && (
                   <div className="space-y-4 pb-2 animate-in fade-in">
                      {/* Search */}
                      <div className="relative">
                         <ICONS.Scan className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                         <input 
                           type="text" 
                           placeholder="Search (e.g., Ginger, Wheat)..."
                           value={guideSearch}
                           onChange={(e) => setGuideSearch(e.target.value)}
                           className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm font-bold"
                         />
                      </div>

                      {/* Categories */}
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                         {categories.map(cat => (
                            <button
                              key={cat}
                              onClick={() => setActiveCategory(cat)}
                              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                                activeCategory === cat 
                                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {cat}
                            </button>
                         ))}
                      </div>
                   </div>
                 )}
              </div>

              {/* Main Content Area */}
              <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
                 
                 {/* VIEW 1: GRID LIST */}
                 {!selectedCrop && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-4">
                       <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                          {filteredTutorials.map(crop => (
                             <button
                               key={crop.id}
                               onClick={() => setSelectedCrop(crop)}
                               className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 hover:scale-105 transition-all flex flex-col items-center text-center gap-2"
                             >
                                <span className="text-4xl">{crop.emoji}</span>
                                <span className="text-xs font-bold text-slate-700 leading-tight">{crop.name}</span>
                             </button>
                          ))}
                          {filteredTutorials.length === 0 && (
                             <div className="col-span-full text-center py-12 text-slate-400">
                                No crops found matching "{guideSearch}"
                             </div>
                          )}
                       </div>

                       {/* Explicit Exit Button at bottom of list */}
                       <div className="pt-8 border-t border-slate-200 text-center">
                          <button 
                            onClick={() => setShowTutorial(false)}
                            className="px-8 py-3 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-100 transition-colors flex items-center gap-2 mx-auto"
                          >
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                             Exit Library
                          </button>
                       </div>
                    </div>
                 )}

                 {/* VIEW 2: DETAIL GUIDE */}
                 {selectedCrop && (
                    <div className="animate-in slide-in-from-right-8">
                       <div className="flex justify-between items-center mb-4">
                          <button 
                            onClick={() => setSelectedCrop(null)}
                            className="flex items-center text-sm font-bold text-slate-500 hover:text-emerald-600 transition-colors"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                            Back to Library
                          </button>
                          
                          <button 
                             onClick={() => setShowTutorial(false)}
                             className="text-xs font-bold text-rose-500 hover:text-rose-700"
                          >
                             Close All
                          </button>
                       </div>

                       <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm">
                          <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-6">
                             <div>
                                <div className="flex items-center gap-3 mb-2">
                                   <span className="text-4xl bg-slate-50 p-2 rounded-2xl border border-slate-100">{selectedCrop.emoji}</span>
                                   <div>
                                      <h3 className="text-2xl font-black text-slate-900 leading-none">{selectedCrop.name}</h3>
                                      <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">{selectedCrop.category}</span>
                                   </div>
                                </div>
                             </div>
                             <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-black rounded-full uppercase tracking-wider whitespace-nowrap">
                                {selectedCrop.duration}
                             </span>
                          </div>

                          {/* Stepper */}
                          <div className="relative pl-4 space-y-8">
                             <div className="absolute top-2 left-[27px] bottom-4 w-0.5 bg-slate-200"></div>

                             {selectedCrop.steps.map((step, idx) => (
                                <div key={idx} className="relative flex gap-5 group">
                                   <div className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center text-2xl shadow-sm z-10 shrink-0 group-hover:border-emerald-400 group-hover:scale-110 transition-all duration-300">
                                      {step.icon}
                                   </div>
                                   
                                   <div className="py-1">
                                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Step {idx + 1}</span>
                                      <h4 className="font-bold text-slate-800 text-lg leading-tight">{step.title}</h4>
                                      <p className="text-sm text-slate-500 font-medium mt-1 leading-relaxed">{step.desc}</p>
                                   </div>
                                </div>
                             ))}
                          </div>
                       </div>

                       <div className="mt-6 flex flex-col gap-3">
                          <button 
                             onClick={() => {
                                 setNewTitle(`Start planting ${selectedCrop.name}`);
                                 setShowTutorial(false);
                                 setShowAdd(true);
                                 setSelectedCrop(null);
                             }}
                             className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all"
                          >
                             Start Farming {selectedCrop.name}
                          </button>
                          
                          <button 
                            onClick={() => setShowTutorial(false)}
                            className="w-full py-4 bg-slate-100 text-slate-500 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-colors"
                          >
                             Exit Library
                          </button>
                       </div>
                    </div>
                 )}
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default Calendar;
