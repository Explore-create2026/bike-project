import {useEffect} from 'react';
import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {Footer} from './components/Footer';
import {MobileStickyWhatsApp} from './components/MobileStickyWhatsApp';
import {Navbar} from './components/Navbar';
import {ShowroomProvider} from './context/ShowroomContext';
import {AboutPage} from './pages/AboutPage';
import {AdminDashboardPage} from './pages/AdminDashboardPage';
import {BikeDetailsPage} from './pages/BikeDetailsPage';
import {BrandsPage} from './pages/BrandsPage';
import {BuyBikesPage} from './pages/BuyBikesPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo({top: 0});
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ShowroomProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#080808] text-white">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/bikes" element={<BuyBikesPage />} />
              <Route path="/bikes/:id" element={<BikeDetailsPage />} />
              <Route path="/brands" element={<BrandsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileStickyWhatsApp />
        </div>
      </BrowserRouter>
    </ShowroomProvider>
  );
}
