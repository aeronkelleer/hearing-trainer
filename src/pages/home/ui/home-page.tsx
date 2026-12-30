import { Link } from 'react-router';
import s from './home-page.module.scss';

// #======================== HomePage ========================# //

const QUIZZES = [
  {
    id: 'intervals',
    title: 'Интервалы',
    description: 'Определение гармонических интервалов на слух',
    path: '/intervals',
    available: true,
  },
  {
    id: 'triads',
    title: 'Трезвучия',
    description: 'Определение трезвучий на слух',
    path: '/triads',
    available: false,
  },
] as const;

export default function Home() {
  return (
    <main className={s.home}>
      <h1>Музыкальный тренажёр</h1>

      <div className={s.quizzes}>
        {QUIZZES.map((quiz) =>
          quiz.available ? (
            <Link key={quiz.id} to={quiz.path} className={s.quiz}>
              <h2>{quiz.title}</h2>
              <p>{quiz.description}</p>
            </Link>
          ) : (
            <div key={quiz.id} className={s.quiz}>
              <h2>{quiz.title}</h2>
              <p>{quiz.description}</p>
              <span>Скоро</span>
            </div>
          ),
        )}
      </div>
    </main>
  );
}
