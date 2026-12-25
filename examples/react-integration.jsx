import React, { useState } from 'react';
import { StoryViewer, DEMO_STORY } from '@micropasts/story-viewer';

export default function ReactIntegrationExample() {
  const [layout, setLayout] = useState('split-left');
  const [theme, setTheme] = useState('dark');

  return (
    <div style={{ padding: '1.5rem', background: '#020617', minHeight: '100vh', color: '#f8fafc' }}>
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.125rem' }}>React Story Viewer Integration</h1>
        <select value={layout} onChange={(e) => setLayout(e.target.value)}>
          <option value="split-left">Split Left</option>
          <option value="split-right">Split Right</option>
          <option value="overlay">Overlay</option>
          <option value="minimal">Minimal</option>
        </select>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="auto">Auto</option>
        </select>
      </div>

      <div style={{ height: '680px', width: '100%' }}>
        <StoryViewer
          storyData={DEMO_STORY}
          theme={theme}
          layout={layout}
          mode="guided"
          onStoryLoaded={(detail) => console.log('Loaded:', detail)}
          onBeatChange={(detail) => console.log('Beat:', detail)}
          onModeChange={(detail) => console.log('Mode:', detail)}
          onViewStateCaptured={(detail) => console.log('Captured:', detail)}
          onStoryError={(detail) => console.error('Error:', detail)}
        />
      </div>
    </div>
  );
}
