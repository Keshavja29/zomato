import React, { useState } from 'react';
import { Screen, Product } from './types';
import { BottomNav } from './components/Navigation';
import { Toast } from './components/Toast';
import { AppProvider, useApp } from './context/AppContext';

// Screens
import { SplashScreen } from './screens/Splash';
import { OnboardingScreen } from './screens/Onboarding';
import { AuthScreen } from './screens/Auth';
import { HomeScreen } from './screens/Home';
import { ProductDetailSheet } from './screens/ProductDetailSheet';
import { ExploreScreen } from './screens/Explore';
import { CartScreen } from './screens/Cart';
import { PaymentScreen } from './screens/Payment';
import { TrackingScreen } from './screens/Tracking';
import { ProfileScreen } from './screens/Profile';
import { CameraScreen } from './screens/Camera';

const InnerApp: React.FC = () => {
  const { login, logout } = useApp();
  const [screen, setScreen] = useState<Screen>(Screen.SPLASH);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string, show: boolean }>({ msg: '', show: false });

  // Navigation Helper
  const navigate = (s: Screen) => {
    setScreen(s);
    window.scrollTo(0, 0);
  };

  const handleLogin = () => {
      login();
      navigate(Screen.HOME);
  }

  const handleLogout = () => {
      logout();
      navigate(Screen.AUTH);
  }

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsSheetOpen(true);
  };

  const handleCloseSheet = () => {
    setIsSheetOpen(false);
    setTimeout(() => setSelectedProduct(null), 300); 
  };

  const handleAddToCart = () => {
    setIsSheetOpen(false);
    setToast({ msg: 'Added to Cart!', show: true });
  };

  const showNav = [Screen.HOME, Screen.EXPLORE, Screen.TRACKING, Screen.PROFILE].includes(screen);

  return (
    <div className="h-full w-full bg-background-dark max-w-md mx-auto relative shadow-2xl overflow-hidden font-display">
      {screen === Screen.SPLASH && <SplashScreen onFinish={() => navigate(Screen.ONBOARDING)} />}
      
      {screen === Screen.ONBOARDING && <OnboardingScreen onFinish={() => navigate(Screen.AUTH)} />}
      
      {screen === Screen.AUTH && <AuthScreen onLogin={handleLogin} />}

      {/* Main Screens */}
      {screen === Screen.HOME && <HomeScreen onOpenProduct={handleOpenProduct} />}
      {screen === Screen.EXPLORE && <ExploreScreen />}
      {screen === Screen.TRACKING && <TrackingScreen onBack={() => navigate(Screen.HOME)} />}
      {screen === Screen.PROFILE && <ProfileScreen onLogout={handleLogout} />}
      {screen === Screen.CAMERA && <CameraScreen onBack={() => navigate(Screen.HOME)} />}

      {/* Full Page Overlays */}
      {screen === Screen.CART && <CartScreen onNavigate={navigate} onBack={() => navigate(Screen.HOME)} />}
      {screen === Screen.PAYMENT && <PaymentScreen onNavigate={navigate} onBack={() => navigate(Screen.CART)} />}

      {/* Shared Components */}
      {showNav && <BottomNav currentScreen={screen} onNavigate={navigate} />}

      <ProductDetailSheet 
        product={selectedProduct} 
        isOpen={isSheetOpen} 
        onClose={handleCloseSheet} 
        onAddToCart={handleAddToCart}
      />

      <Toast 
        message={toast.msg} 
        isVisible={toast.show} 
        onClose={() => setToast({ ...toast, show: false })} 
      />
    </div>
  );
};

const App: React.FC = () => {
    return (
        <AppProvider>
            <InnerApp />
        </AppProvider>
    );
}

export default App;
