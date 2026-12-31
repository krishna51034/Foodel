import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Restaurants from "./components/Restaurants";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";
import CartDrawer from "./components/cart-drawer";
import Loginpage from "./components/Loginpage";
import Signup from "./components/Signup";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [authView, setAuthView] = useState("login"); // "login" | "signup" | "home"

  // Persist registered user schema so Login validates against Signup
  const [registeredUser, setRegisteredUser] = useState(() => {
    try {
      const saved = localStorage.getItem("quickplate_registered_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [userProfile, setUserProfile] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    userType: "PERSONAL",
    role: "ROLE_USER",
    companyName: "",
    referralCodeUsed: "",
    avatar: "",
    address: "Kukatpally, Hyderabad, Telangana",
  });

  const handleAddToCart = (dish, kitchenName) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...dish, kitchenName, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleClearCart = () => setCartItems([]);

  // Called after Signup OTP "OK"
  const handleSignupComplete = (userPayload) => {
    setRegisteredUser(userPayload);
    try {
      localStorage.setItem(
        "quickplate_registered_user",
        JSON.stringify(userPayload)
      );
    } catch {
      // ignore storage errors
    }

    setUserProfile((prev) => ({
      ...prev,
      name: userPayload.userName,
      email: userPayload.emailId,
      mobileNumber: userPayload.mobileNumber,
      userType: userPayload.userType,
      role: userPayload.role,
      companyName: userPayload.companyName || "",
      referralCodeUsed: userPayload.referralCodeUsed || "",
    }));
    setAuthView("home");
  };

  // Called after Login validates against registeredUser
  const handleLoginSuccess = (matchedUser) => {
    setUserProfile((prev) => ({
      ...prev,
      name: matchedUser.userName,
      email: matchedUser.emailId,
      mobileNumber: matchedUser.mobileNumber || "",
      userType: matchedUser.userType || "PERSONAL",
      role: matchedUser.role || "ROLE_USER",
      companyName: matchedUser.companyName || "",
      referralCodeUsed: matchedUser.referralCodeUsed || "",
    }));
    setAuthView("home");
  };

  const handleUpdateProfile = (updates) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  };

  const handleLogout = () => {
    setUserProfile((prev) => ({
      ...prev,
      name: "",
      email: "",
      mobileNumber: "",
      companyName: "",
      referralCodeUsed: "",
      avatar: "",
    }));
    setAuthView("login");
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  if (authView === "login") {
    return (
      <Loginpage
        onBack={() => setAuthView("home")}
        onSwitchToSignup={() => setAuthView("signup")}
        registeredUser={registeredUser}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (authView === "signup") {
    return (
      <Signup
        onBack={() => setAuthView("home")}
        onSwitchToLogin={() => setAuthView("login")}
        onSignupComplete={handleSignupComplete}
      />
    );
  }

  return (
    <div className="App">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
        userProfile={userProfile}
        onUpdateProfile={handleUpdateProfile}
        onLogout={handleLogout}
      />
      <Home onAddToCart={handleAddToCart} />
      <Restaurants
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
      />
      <About />
      <Services />
      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
