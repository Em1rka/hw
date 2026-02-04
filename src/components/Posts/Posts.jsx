import { useEffect, useState } from 'react';
import PostCard from '../PostCard/PostCard';
import './Posts.css';

const cs2News = [
  {
    title: 'IEM Katowice 2025',
    body: 'Крупный турнир в Польше собрал сильнейшие команды мира и открыл главный сезон CS2 в 2025 году.'
  },
  {
    title: 'PGL Cluj-Napoca 2025',
    body: 'Зимний LAN-ивент 2025 года с плотной сеткой матчей и большим вниманием к форме команд после межсезонья.'
  },
  {
    title: 'BLAST.tv Austin Major 2025',
    body: 'Главный мейджор 2025 года в США: высокий уровень конкуренции, полные арены и решающие матчи в плей-офф.'
  },
  {
    title: 'IEM Cologne 2025',
    body: 'Традиционно один из самых престижных турниров лета, где топ-команды борются за статус перед концом сезона.'
  },
  {
    title: 'IEM Katowice 2026',
    body: 'Начало сезона 2026: быстрый темп, новые составы и важные игры, которые показывают текущий баланс сил.'
  },
  {
    title: 'ESL Pro League Season 21 (2026)',
    body: 'Весенний этап лиги 2026 года: много серий bo3, проверка глубины карты и стабильности на дистанции.'
  }
];

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Request failed');
        }
        return response.json();
      })
      .then((data) => {
        const preparedPosts = data.slice(0, 6).map((post, index) => ({
          ...post,
          title: cs2News[index].title,
          body: cs2News[index].body
        }));
        setPosts(preparedPosts);
      })
      .catch(() => {
        setError('Не удалось загрузить посты');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="posts__status">Загрузка постов...</p>;
  }

  if (error) {
    return <p className="posts__status posts__status_error">{error}</p>;
  }

  return (
    <section className="posts">
      <h2 className="posts__title">Турниры CS2 2025-2026</h2>
      <div className="posts__list">
        {posts.map((post) => (
          <PostCard key={post.id} title={post.title} body={post.body} />
        ))}
      </div>
    </section>
  );
}

export default Posts;
