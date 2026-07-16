import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import ConcreteBackground from "./components/ConcreteBackground.jsx";
import ArchiveWall from "./components/ArchiveWall.jsx";
import ArtifactModal from "./components/ArtifactModal.jsx";
import EnterScreen from "./components/EnterScreen.jsx";
import { getArtifactById } from "./data/artifacts.js";
import { useReducedMotion } from "./hooks/useReducedMotion.js";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const reducedMotion = useReducedMotion();

  const handleSelect = useCallback((artifact) => setSelectedId(artifact.id), []);
  const handleClose = useCallback(() => setSelectedId(null), []);
  const selectedArtifact = selectedId ? getArtifactById(selectedId) : null;

  return (
    <>
      <AnimatePresence>{!entered && <EnterScreen onEnter={() => setEntered(true)} />}</AnimatePresence>

      {entered && (
        <>
          <ConcreteBackground />
          <ArchiveWall selectedId={selectedId} onSelect={handleSelect} reducedMotion={reducedMotion} />
          <AnimatePresence>
            {selectedArtifact && (
              <ArtifactModal artifact={selectedArtifact} onClose={handleClose} reducedMotion={reducedMotion} />
            )}
          </AnimatePresence>
        </>
      )}
    </>
  );
}
