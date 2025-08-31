const defaultTask = [
  {
    id: crypto.randomUUID(),
    title: "Learn React",
    description:
      "I want to Learn React such thanI can treat it like my slave and make it do whatever I want to do.",
    tags: ["web", "react", "js"],
    priority: "High",
    isFavorite: true,
  },
  {
    id: crypto.randomUUID(),
    title: "Machine Learning",
    description:
      "Complete Data Scient, Machine Learning, Artificial Intiligence",
    tags: ["python", "tensorflow", "pytorch"],
    priority: "Medium",
    isFavorite: false,
  },
];

export default defaultTask;

// <tr class="border-b border-[#2E3443] [&>td]:align-baseline [&>td]:px-4 [&>td]:py-2">
//   <td>
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       class="icon icon-tabler icon-tabler-star"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       stroke-width="2"
//       stroke="currentColor"
//       fill="none"
//       stroke-linecap="round"
//       stroke-linejoin="round"
//     >
//       <path stroke="none" d="M0 0h24v24H0z" fill="none" />
//       <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
//     </svg>
//   </td>
//   <td>Data Handling</td>
//   <td>
//     <div>
//       Integrate a web API with a third-party database using secure methods,
//       focusing on seamless data exchange and data integrity.
//     </div>
//   </td>
//   <td>
//     <ul class="flex justify-center gap-1.5 flex-wrap">
//       <li>
//         <span class="inline-block h-5 whitespace-nowrap rounded-[45px] bg-[#2F43F8BF] px-2.5 text-sm capitalize text-[#F4F5F6]">
//           Web
//         </span>
//       </li>
//       <li>
//         <span class="inline-block h-5 whitespace-nowrap rounded-[45px] bg-[#AE6D0BDB] px-2.5 text-sm capitalize text-[#F4F5F6]">
//           Python
//         </span>
//       </li>
//       <li>
//         <span class="inline-block h-5 whitespace-nowrap rounded-[45px] bg-[#10FBEDB2] px-2.5 text-sm capitalize text-[#F4F5F6]">
//           Security
//         </span>
//       </li>
//     </ul>
//   </td>
//   <td class="text-center">High</td>
//   <td>
//     <div class="flex items-center justify-center space-x-3">
//       <button class="text-red-500">Delete</button>
//       <button class="text-blue-500">Edit</button>
//     </div>
//   </td>
// </tr>;
