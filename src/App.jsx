import { useState } from "react";
import "./App.css";
import Button from "react-bootstrap/Button";
import {Route, Routes } from "react-router-dom";
import Chat from "./Pages/Chat/Chat";
import Login from "./Pages/Auth/Login";
import Signup from "./Pages/Auth/Signup";
import Home from "./Pages/Home/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} exact />
      </Routes>
      <Routes>
        <Route path="/chat/" element={<Chat />} exact />
      </Routes>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
      <Routes>
        <Route path="/signup" element={<Signup />} />
      </Routes>
      </>
  );
}

export default App;
