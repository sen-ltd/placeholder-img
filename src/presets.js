export const PRESETS = [
  { name: 'Square',           w: 400,  h: 400  },
  { name: 'HD 16:9',          w: 1280, h: 720  },
  { name: 'Full HD',          w: 1920, h: 1080 },
  { name: '4:3',              w: 800,  h: 600  },
  { name: 'OGP',              w: 1200, h: 630  },
  { name: 'Twitter Card',     w: 1200, h: 675  },
  { name: 'Instagram Square', w: 1080, h: 1080 },
  { name: 'Instagram Story',  w: 1080, h: 1920 },
  { name: 'YouTube Thumbnail',w: 1280, h: 720  },
  { name: 'Favicon',          w: 32,   h: 32   },
  { name: 'Logo Small',       w: 200,  h: 60   },
];

export const BULK_SETS = [
  {
    name: 'Social Media',
    sizes: [
      { label: 'OGP',              w: 1200, h: 630  },
      { label: 'Twitter Card',     w: 1200, h: 675  },
      { label: 'Instagram Square', w: 1080, h: 1080 },
      { label: 'Instagram Story',  w: 1080, h: 1920 },
    ],
  },
  {
    name: 'Web Standard',
    sizes: [
      { label: 'Favicon',    w: 32,  h: 32  },
      { label: 'Icon',       w: 64,  h: 64  },
      { label: 'Thumbnail',  w: 300, h: 200 },
      { label: 'Banner',     w: 728, h: 90  },
    ],
  },
  {
    name: 'Responsive',
    sizes: [
      { label: 'xs',  w: 320,  h: 180 },
      { label: 'sm',  w: 640,  h: 360 },
      { label: 'md',  w: 1280, h: 720 },
      { label: 'lg',  w: 1920, h: 1080 },
    ],
  },
];
