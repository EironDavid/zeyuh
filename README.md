# For You ❤️

A beautiful React website to share memories, milestones, and messages.

## Features

- **Intro Section**: A warm welcome message
- **Photos Section**: Display your favorite moments together
- **Timeline**: Showcase shared milestones and key dates
- **Gallery**: Highlight favorite things
- **Message Board**: Write and save personal notes
- **Music Player**: Select and control background music with volume control

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your photos to the `public/photos` folder

3. Add your music files to `public/music/` folder:
   - `background.mp3` (default track)
   - Add more tracks and update `src/components/MusicPlayer.js` to include them

4. Update the content:
   - Edit `src/components/Photos.js` to add your photo filenames
   - Edit `src/components/Timeline.js` to add your milestones
   - Edit `src/components/Gallery.js` to add favorite things
   - Edit `src/components/Intro.js` to customize the intro message
   - Edit `src/components/MusicPlayer.js` to add more music tracks to the playlist

5. Start the development server:
```bash
npm start
```

## Folder Structure

```
public/
  photos/          # Add your photos here
  music/           # Add background.mp3 or background.ogg here
src/
  components/      # React components
  App.js           # Main app component
  index.js         # Entry point
```

## Customization

- Music auto-plays at 20% volume when the website loads
- Music player with track selection and volume control (fixed bottom-right)
- All sections are fully customizable
- Messages are saved in browser localStorage
- Responsive design for all screen sizes

