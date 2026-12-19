/**
 * 104 Distinct Beautiful Colors — 13 Cohesive 8-Color Chromatic Bands
 * Red, Green, and Blue each have 2 bands (16 colors); every other family has 1 band (8 colors).
 */

export const SPECTRUM_GROUPS = [
  { id: 'pink', label: 'Pinks', dot: '#E85A8E' },
  { id: 'red', label: 'Reds & Corals', dot: '#EC2A28' },
  { id: 'orange', label: 'Oranges & Terracotta', dot: '#DF5A2B' },
  { id: 'yellow', label: 'Yellows & Golds', dot: '#F5C418' },
  { id: 'green', label: 'Greens & Mints', dot: '#1EB355' },
  { id: 'teal', label: 'Aquas & Teals', dot: '#21837B' },
  { id: 'blue', label: 'Blues & Navies', dot: '#2463FF' },
  { id: 'violet', label: 'Purples & Violets', dot: '#A04ECD' },
  { id: 'earth', label: 'Browns & Sands', dot: '#985930' },
  { id: 'neutral', label: 'Whites, Grays & Blacks', dot: '#2E2F34' },
];

export const BEAUTIFUL_COLORS = [
  // Pinks (8)
  { name: 'Blush White', hex: '#FCE0EB', group: 'pink' },
  { name: 'Baby Pink', hex: '#F4B8CE', group: 'pink' },
  { name: 'Rose Pink', hex: '#E392AE', group: 'pink' },
  { name: 'Bubblegum Pink', hex: '#FF75B5', group: 'pink' },
  { name: 'Peony Pink', hex: '#E85A8E', group: 'pink' },
  { name: 'Hot Pink', hex: '#FF368B', group: 'pink' },
  { name: 'Fuchsia', hex: '#E024A8', group: 'pink' },
  { name: 'Raspberry', hex: '#931D50', group: 'pink' },

  // Reds — Wine & Dusty (8)
  { name: 'Blush Clay', hex: '#E2ACA3', group: 'red' },
  { name: 'Dusty Rose', hex: '#CF8A98', group: 'red' },
  { name: 'Dusty Mauve', hex: '#9D7182', group: 'red' },
  { name: 'Berry Rose', hex: '#C63467', group: 'red' },
  { name: 'Cardinal', hex: '#C41E3A', group: 'red' },
  { name: 'Plum Brown', hex: '#683949', group: 'red' },
  { name: 'Burgundy', hex: '#55172F', group: 'red' },
  { name: 'Oxblood', hex: '#2D1014', group: 'red' },

  // Reds — Corals & Crimsons (8)
  { name: 'Soft Peach', hex: '#FAC5AD', group: 'red' },
  { name: 'Salmon Coral', hex: '#ED8B7A', group: 'red' },
  { name: 'Coral', hex: '#FF6461', group: 'red' },
  { name: 'Scarlet', hex: '#EC2A28', group: 'red' },
  { name: 'Vermilion', hex: '#D14332', group: 'red' },
  { name: 'Muted Red', hex: '#B46260', group: 'red' },
  { name: 'Brick Red', hex: '#9C3A30', group: 'red' },
  { name: 'Maroon', hex: '#7B1C25', group: 'red' },

  // Oranges & Terracotta (8)
  { name: 'Apricot', hex: '#FFB36B', group: 'orange' },
  { name: 'Tangerine', hex: '#FF8A2B', group: 'orange' },
  { name: 'Signal Orange', hex: '#FF531A', group: 'orange' },
  { name: 'Persimmon', hex: '#DF5A2B', group: 'orange' },
  { name: 'Copper', hex: '#C76B30', group: 'orange' },
  { name: 'Terracotta', hex: '#C67B5A', group: 'orange' },
  { name: 'Burnt Sienna', hex: '#AE522C', group: 'orange' },
  { name: 'Rust', hex: '#7D3219', group: 'orange' },

  // Yellows & Golds (8)
  { name: 'Cream', hex: '#FAF0D2', group: 'yellow' },
  { name: 'Butter Yellow', hex: '#F7E79B', group: 'yellow' },
  { name: 'Lemon', hex: '#F6E822', group: 'yellow' },
  { name: 'Sun Yellow', hex: '#F5C418', group: 'yellow' },
  { name: 'Mango', hex: '#FFAE19', group: 'yellow' },
  { name: 'Marigold', hex: '#E39A1A', group: 'yellow' },
  { name: 'Ochre', hex: '#B77E22', group: 'yellow' },
  { name: 'Antique Gold', hex: '#835A14', group: 'yellow' },

  // Greens — Lime & Olive (8)
  { name: 'Pistachio', hex: '#D4E1A4', group: 'green' },
  { name: 'Chartreuse', hex: '#C6E229', group: 'green' },
  { name: 'Pear Green', hex: '#9CD434', group: 'green' },
  { name: 'Lime', hex: '#7CE846', group: 'green' },
  { name: 'Matcha', hex: '#82A42B', group: 'green' },
  { name: 'Soft Olive', hex: '#9CA777', group: 'green' },
  { name: 'Olive', hex: '#5D6830', group: 'green' },
  { name: 'Dark Moss', hex: '#3E471E', group: 'green' },

  // Greens — Mint & Forest (8)
  { name: 'Mint Cream', hex: '#B4EAD3', group: 'green' },
  { name: 'Sage', hex: '#A2C4AA', group: 'green' },
  { name: 'Bright Mint', hex: '#1BE099', group: 'green' },
  { name: 'Jade', hex: '#28BA82', group: 'green' },
  { name: 'Kelly Green', hex: '#1EB355', group: 'green' },
  { name: 'Emerald', hex: '#187F49', group: 'green' },
  { name: 'Forest Green', hex: '#0F422E', group: 'green' },
  { name: 'Pine Black', hex: '#10231B', group: 'green' },

  // Aquas & Teals (8)
  { name: 'Robin Egg', hex: '#8AD4D4', group: 'teal' },
  { name: 'Aqua', hex: '#6CE0F0', group: 'teal' },
  { name: 'Turquoise', hex: '#22C7C4', group: 'teal' },
  { name: 'Bright Teal', hex: '#0CB0A1', group: 'teal' },
  { name: 'Sea Glass', hex: '#64918F', group: 'teal' },
  { name: 'Teal', hex: '#21837B', group: 'teal' },
  { name: 'Slate Teal', hex: '#2D6064', group: 'teal' },
  { name: 'Deep Teal', hex: '#104A52', group: 'teal' },

  // Blues — Sky & Navy (8)
  { name: 'Ice Blue', hex: '#DFEEF8', group: 'blue' },
  { name: 'Sky Blue', hex: '#9BD5F3', group: 'blue' },
  { name: 'Cyan', hex: '#00B4EE', group: 'blue' },
  { name: 'Air Blue', hex: '#6AAAD0', group: 'blue' },
  { name: 'Cerulean', hex: '#1B91D6', group: 'blue' },
  { name: 'Ocean Slate', hex: '#397490', group: 'blue' },
  { name: 'Marine Blue', hex: '#124B6E', group: 'blue' },
  { name: 'Navy', hex: '#152E52', group: 'blue' },

  // Blues — Periwinkle & Cobalt (8)
  { name: 'Pale Periwinkle', hex: '#C7D3FA', group: 'blue' },
  { name: 'Periwinkle', hex: '#9EB6EB', group: 'blue' },
  { name: 'Cornflower', hex: '#5A84F5', group: 'blue' },
  { name: 'Indigo Iris', hex: '#6E72D9', group: 'blue' },
  { name: 'Electric Blue', hex: '#2463FF', group: 'blue' },
  { name: 'Cobalt', hex: '#1F43C4', group: 'blue' },
  { name: 'Steel Blue', hex: '#627E9B', group: 'blue' },
  { name: 'Denim Blue', hex: '#315078', group: 'blue' },

  // Purples & Violets (8)
  { name: 'Lavender', hex: '#D8BEF2', group: 'violet' },
  { name: 'Wisteria', hex: '#B4A4D8', group: 'violet' },
  { name: 'Bright Lilac', hex: '#DE78FF', group: 'violet' },
  { name: 'Magenta', hex: '#C934EB', group: 'violet' },
  { name: 'Orchid', hex: '#A04ECD', group: 'violet' },
  { name: 'Electric Violet', hex: '#753AF5', group: 'violet' },
  { name: 'Royal Purple', hex: '#5841C6', group: 'violet' },
  { name: 'Midnight Purple', hex: '#171127', group: 'violet' },

  // Browns & Sands (8)
  { name: 'Sand', hex: '#E6D4BC', group: 'earth' },
  { name: 'Warm Wheat', hex: '#CFB173', group: 'earth' },
  { name: 'Greige', hex: '#B7A995', group: 'earth' },
  { name: 'Camel', hex: '#B4906E', group: 'earth' },
  { name: 'Taupe', hex: '#887A6D', group: 'earth' },
  { name: 'Caramel', hex: '#985930', group: 'earth' },
  { name: 'Chestnut', hex: '#6D4A31', group: 'earth' },
  { name: 'Espresso', hex: '#442816', group: 'earth' },

  // Whites, Grays & Blacks (8)
  { name: 'Off White', hex: '#FAF9F5', group: 'neutral' },
  { name: 'Warm Ivory', hex: '#EAE4D8', group: 'neutral' },
  { name: 'Light Stone', hex: '#C8C5BD', group: 'neutral' },
  { name: 'Silver', hex: '#ABB1B9', group: 'neutral' },
  { name: 'Pewter', hex: '#888782', group: 'neutral' },
  { name: 'Slate Gray', hex: '#575550', group: 'neutral' },
  { name: 'Charcoal', hex: '#2E2F34', group: 'neutral' },
  { name: 'Soft Black', hex: '#131315', group: 'neutral' },
];
