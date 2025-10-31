// Room configuration and sequences
export const rooms = [
  {
    id: 'livingRoom',
    name: 'Living Room',
    position: 'left-2 top-2',
    icon: 'https://images.unsplash.com/photo-1630343710506-89f8b9f21d31?auto=format&fit=crop&q=80&w=500&h=500',
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    position: 'left-1/3 top-2',
    icon: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=500&h=500',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    position: 'right-2 top-2',
    icon: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=500&h=500',
  },
  {
    id: 'dining',
    name: 'Dining Room',
    position: 'left-1/3 bottom-2',
    icon: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=500&h=500',
  }
] as const;

// Define the sequence of rooms to visit
export const roomSequence = ['livingRoom', 'kitchen', 'bedroom', 'dining'] as const;