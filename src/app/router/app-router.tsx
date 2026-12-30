import Home from '@/pages/home/ui/home-page';
import IntervalQuizPage from '@/pages/interval-quiz/ui/interval-quiz-page';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import RootLayout from '../layouts/root-layout';

// $======================== AppRouter ========================$ //

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/intervals' element={<IntervalQuizPage />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
