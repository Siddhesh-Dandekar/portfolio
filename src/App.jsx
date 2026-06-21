import './App.css';
import Header from './components/header';
import Body from './components/body';
import Footer from './components/footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import SpotifyWidget from './components/SpotifyWidget';

function App() {
  return (
    <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <Body />
      <SpotifyWidget />
      <Footer />
    </div>
  );
}

export default App;
