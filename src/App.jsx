
// import CountButtons from "./components/CountButtons";
// import Count from "./components/Count";
// import Reset from "./components/Reset";
// import Title from "./components/Title";
// import { useState } from "react";
// export default function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <>
//       <main>
//         <div className="card">
//           <Title />
//           <Count count={count} />
//           <Reset />
//           <CountButtons setCount={setCount} />
//         </div>
//       </main>
//     </>
//   );
// }






// import CountButtons from "./components/CountButtons";
// import Count from "./components/Count";
// import Reset from "./components/Reset";
// import Title from "./components/Title";
// import { useState } from "react";
// export default function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <main>
//       <div className="card">
//         <Title />
//         <Count count={count} />
//         {/* Yahan setCount pass karna zaroori hai */}
//         <Reset setCount={setCount} />
//         <CountButtons setCount={setCount} />
//       </div>
//     </main>
//   );
// }






import { useState } from "react";
import "./App.css";
import CountButtons from "./components/CountButtons";
import Count from "./components/Count";
import Reset from "./components/Reset";
import Title from "./components/Title";
export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <div className="card">
        <Title />
        <Count count={count} />
        <Reset setCount={setCount} />
        <CountButtons setCount={setCount} />
      </div>
    </main>
  );
}


