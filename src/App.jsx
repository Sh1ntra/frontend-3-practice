import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import BookingScreen from './screens/BookingScreen.jsx';

export default function App() {
  return (
    <div className="page">
      <Header />
      <BookingScreen />
      <Footer />
    </div>
  );
}
