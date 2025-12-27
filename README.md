# How to Make Pho - Interactive 3D Guide

An immersive, interactive 3D web experience that teaches you how to make authentic Vietnamese pho soup. Navigate through cooking steps with smooth camera animations and explore 3D ingredient models.

## Features

- **Interactive 3D Scene**: Explore pho ingredients in an immersive 3D environment
- **Step-by-Step Tutorial**: 6 cooking steps with progressive ingredient reveals
- **Smooth Animations**: GSAP-powered camera transitions between steps
- **Hover Effects**: Interactive 3D models that respond to mouse interactions
- **Keyboard Controls**: Navigate with arrow keys, spacebar, or number keys (1-6)
- **Desktop Optimized**: Best viewed on desktop browsers
- **Performance Optimized**: Efficient rendering with React Three Fiber

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **3D Rendering**: React Three Fiber (@react-three/fiber)
- **3D Helpers**: React Three Drei (@react-three/drei)
- **Animations**: GSAP & @react-spring/three
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/natcasd/pho-interactive.git
cd pho-interactive
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Keyboard Shortcuts

- **→ (Right Arrow)**: Next step
- **← (Left Arrow)**: Previous step
- **Space**: Next step (alternative)
- **1-6**: Jump to specific step
- **Mouse Drag**: Rotate view
- **Scroll**: Zoom in/out

## Project Structure

```
pho_interactive/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Main page
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/
│   ├── 3d/                  # 3D components
│   │   ├── Scene.tsx        # Main 3D canvas
│   │   ├── PhoScene.tsx     # Pho ingredients scene
│   │   ├── CameraController.tsx  # GSAP camera animations
│   │   └── ingredients/     # 3D ingredient models
│   │       ├── Bowl.tsx
│   │       ├── Broth.tsx
│   │       ├── Noodles.tsx
│   │       ├── Beef.tsx
│   │       ├── Herbs.tsx
│   │       └── Aromatics.tsx
│   └── ui/                  # UI components
│       ├── Header.tsx
│       ├── StepNavigation.tsx
│       ├── KeyboardControls.tsx
│       └── HelpOverlay.tsx
└── lib/
    └── store/
        └── useStepStore.ts  # Zustand state management
```

## Cooking Steps

1. **Prepare the Broth**: Rich, aromatic beef broth foundation
2. **Cook the Noodles**: Fresh rice noodles
3. **Prepare the Beef**: Thinly sliced raw beef
4. **Gather Fresh Herbs**: Basil, cilantro, mint, bean sprouts
5. **Add Aromatics**: Lime, chilies, hoisin sauce, sriracha
6. **Assemble Your Pho**: Final composition

## Deployment

This project is deployed on Vercel. Any push to the `main` branch will automatically trigger a new deployment.

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/natcasd/pho-interactive)

## Performance Optimization

- Dynamic imports for 3D scene (client-side only)
- Render on demand (only updates when scene changes)
- Optimized 3D geometry (low poly counts)
- Efficient state management with Zustand
- Tree-shakeable imports

## Future Enhancements

- [ ] Add realistic 3D models (replace placeholder geometry)
- [ ] Steam particle effects for hot broth
- [ ] Sound effects for interactions
- [ ] Mobile/tablet responsive design
- [ ] Multiple pho recipes (beef, chicken, vegetarian)
- [ ] Share functionality
- [ ] Recipe export/print

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or personal use.

## Acknowledgments

- Built with [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- Animated with [GSAP](https://gsap.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com)

---

**Built with [Claude Code](https://claude.com/claude-code)**
