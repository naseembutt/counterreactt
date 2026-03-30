// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
// export default function CountButtons({ setCount }) {
//   return (
//     <>
//       <div className="button-container">
//         <button
//           className="count-btn"
//           onClick={() => {
//             setCount((prev) => prev - 1);
//           }}
//         >
//           <MinusIcon className="count-btn-icon" />
//         </button>

//         <button
//           className="count-btn"
//           onClick={() => {
//             setCount((prev) => prev + 1);
//           }}
//         >
//           <PlusIcon className="count-btn-icon" />
//         </button>
//       </div>
//     </>
//   );
// }






// import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
// export default function CountButtons({ setCount }) {
//   return (
//     <div className="button-container">
//       <button
//         className="count-btn"
//         onClick={() => {
//           setCount((prev) => prev - 1);
//         }}
//       >
//         <MinusIcon className="count-btn-icon" />
//       </button>

//       <button
//         className="count-btn"
//         onClick={() => {
//           setCount((prev) => {
//             if (prev >= 5) return 5; // 5 se upar nahi jaye ga
//             return prev + 1;
//           });
//         }}
//       >
//         <PlusIcon className="count-btn-icon" />
//       </button>
//     </div>
//   );
// }






import { MinusIcon, PlusIcon } from "@radix-ui/react-icons";
export default function CountButtons({ setCount }) {
  return (
    <div className="button-container">
      <button
        className="count-btn"
        onClick={() => {
          setCount((prev) => {
            if (prev <= -5) return -5; // -5 
            return prev - 1;
          });
        }}
      >
        <MinusIcon className="count-btn-icon" />
      </button>

      <button
        className="count-btn"
        onClick={() => {
          setCount((prev) => {
            if (prev >= 5) return 5; // +5 
            return prev + 1;
          });
        }}
      >
        <PlusIcon className="count-btn-icon" />
      </button>
    </div>
  );
}