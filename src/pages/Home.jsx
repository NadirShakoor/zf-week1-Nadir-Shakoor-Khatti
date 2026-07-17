import  { useEffect } from 'react';
import Hero from '../components/Hero';

function Home(props) {
  const setPage = props.setPage;

  useEffect(function() {
    document.title = "Home | My Portfolio";
  }, []);

  return (
    <main className="container">
      <Hero setPage={setPage} />
    </main>
  );
}

export default Home;