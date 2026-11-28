(() => {
  const groups = [
    { id: 'romantic', themes: [
      ['pink-hearts', 'Pink Hearts', '♡', 'romantic'], ['rose-celebration', 'Rose Celebration', '✿', 'romantic'], ['love-sparkles', 'Love & Sparkles', '✦', 'romantic']
    ]},
    { id: 'cute', themes: [
      ['cute-balloons', 'Cute Balloons', '●', 'cute'], ['teddy-celebration', 'Teddy Celebration', '♧', 'cute'], ['pastel-cake', 'Pastel Cake', '▰', 'cute']
    ]},
    { id: 'luxury', themes: [
      ['royal-gold', 'Royal Gold', '✧', 'luxury'], ['pink-champagne', 'Pink Champagne Style', '✴', 'luxury'], ['black-gold', 'Elegant Black & Gold', '✦', 'luxury']
    ]},
    { id: 'fun', themes: [
      ['rainbow-party', 'Rainbow Party', '◉', 'fun'], ['color-explosion', 'Color Explosion', '✹', 'fun'], ['confetti-blast', 'Confetti Blast', '✳', 'fun']
    ]},
    { id: 'minimal', themes: [
      ['minimal-pink', 'Minimal Pink', '·', 'minimal'], ['elegant-type', 'Elegant Typography', 'Aa', 'minimal'], ['soft-floral', 'Soft Floral', '❀', 'minimal']
    ]},
    { id: 'special', themes: [
      ['birthday-stars', 'Birthday Stars', '✦', 'special'], ['magical-night', 'Magical Night', '☾', 'special'], ['dreamy-clouds', 'Dreamy Clouds', '☁', 'special']
    ]}
  ];
  const templates = groups.flatMap(group => group.themes.map(([id, name, mark, category]) => ({ id, name, mark, category })));
  window.BDAYORA_TEMPLATES = templates;
  window.BDAYORA_CATEGORIES = groups.map(group => group.id);
})();
