import './App.css';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
// Import the complete tree component
import { ChristmasTree } from './ChristmasTree'; 

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 7, 15] }}> {/* <-- FIX: Increased Y and Z */}
        <ChristmasTree />
        <OrbitControls /> 
      </Canvas>
    </div>
  );
}

export default App;