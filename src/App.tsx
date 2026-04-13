/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<RouteTransition><Dashboard /></RouteTransition>} />
      </Routes>
    </Router>
  );
}

function RouteTransition({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in duration-700">
      {children}
    </div>
  );
}

