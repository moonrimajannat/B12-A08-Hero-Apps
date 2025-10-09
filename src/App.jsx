import React from "react";


function App() {
  return (
    <>
    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/apps" element={<Apps />} />
  <Route path="/installation" element={<Installation />} />
</Routes>

    </>
  );
}

export default App;
