import './App.css';
import Header from './components/header';
import Body from './components/body';
import Footer from './components/footer';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <Body />
      <Footer />
    </div>
  );
}

export default App;
