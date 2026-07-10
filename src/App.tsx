import { Navigate, Route, Routes } from 'react-router-dom';
import { PageMeta } from './components/PageMeta';
import { AppLayout } from './layout/AppLayout';
import { ChallengeDetailPage } from './pages/ChallengeDetailPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { FlashcardStudyPage } from './pages/FlashcardStudyPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { GetStartedPage } from './pages/GetStartedPage';
import { NodeBasicsPage } from './pages/NodeBasicsPage';
import { NodePatternDetailPage } from './pages/NodePatternDetailPage';
import { NodePatternsPage } from './pages/NodePatternsPage';
import { SystemDesignDetailPage } from './pages/SystemDesignDetailPage';
import { SystemDesignPage } from './pages/SystemDesignPage';
import './styles/app.css';

function App() {
  return (
    <>
      <PageMeta />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/get-started" replace />} />
          <Route path="get-started" element={<GetStartedPage />} />
          <Route path="node-basics" element={<NodeBasicsPage />} />
          <Route path="challenges/:difficulty/:slug" element={<ChallengeDetailPage />} />
          <Route path="challenges/:difficulty" element={<ChallengesPage />} />
          <Route path="challenges" element={<ChallengesPage />} />
          <Route path="flashcards" element={<FlashcardsPage />} />
          <Route path="flashcards/:slug" element={<FlashcardStudyPage />} />
          <Route path="node-patterns" element={<NodePatternsPage />} />
          <Route path="node-patterns/:slug" element={<NodePatternDetailPage />} />
          <Route path="system-design" element={<SystemDesignPage />} />
          <Route path="system-design/:slug" element={<SystemDesignDetailPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
