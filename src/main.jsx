
// import { lazy, StrictMode, Suspense } from "react";
// import { createRoot } from "react-dom/client";

// import {
//     BrowserRouter as Router,
//     Routes,
//     Route
// } from "react-router-dom";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import "./index.css";

// import { UpdateForm } from "./UpdateForm";
// import { AddForm } from "./AddForm";

// const Home = lazy(() => import("./Home"));

// const StudentsApp = lazy(() => import("./StudentApp.jsx"));

// createRoot(document.getElementById("root")).render(

//     <StrictMode>

//         <Router>

//             <ToastContainer
//                 position="top-right"
//                 autoClose={2000}
//             />

//             <Suspense fallback={<p>Loading...</p>}>

//                 <Routes>

//                     <Route
//                         path="/"
//                         element={<Home />}
//                     />

//                     <Route
//                         path="/login"
//                         element={<StudentsApp />}
//                     />

//                     <Route
//                         path="/add"
//                         element={<AddForm />}
//                     />

//                     <Route
//                         path="/update/:id"
//                         element={<UpdateForm />}
//                     />

//                     <Route
//                         path="/logout"
//                         element={<Home />}
//                     />

//                 </Routes>

//             </Suspense>

//         </Router>

//     </StrictMode>

// );


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
