import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./pages/ListPage";
import DetailPage from "./pages/DetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect from / to /shopping-list */}
        <Route path="/" element={<Navigate to="/shopping-list" replace />} />

        {/* Main list page */}
        <Route path="/shopping-list" element={<ListPage />} />

        {/* Detail page */}
        <Route path="/shopping-list/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;