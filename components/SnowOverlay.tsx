// "use client";

// import Snowfall from "react-snowfall";

// export default function SnowOverlay() {
//   return (
//     <div
//       aria-hidden
//       style={{
//         position: "fixed",
//         inset: 0,
//         pointerEvents: "none",
//         zIndex: 9999,
//       }}
//     >
//       {/* Far background snow */}
//       <Snowfall
//         snowflakeCount={60}
//         radius={[0.6, 1.4]}
//         speed={[0.2, 0.6]}
//         wind={[-0.1, 0.2]}
//       />

//       {/* Mid layer */}
//       <Snowfall
//         snowflakeCount={100}
//         radius={[1.2, 3.2]}
//         speed={[0.5, 1.4]}
//         wind={[-0.3, 0.5]}
//       />

//       {/* Foreground with image flakes */}
//       <Snowfall
//         snowflakeCount={100}
//         radius={[3, 7]}
//         speed={[1.8, 2.8]}
//         wind={[-0.5, 0.7]}
//         rotationSpeed={[-1.2, 1.2]}
//       />
//     </div>
//   );
// }
