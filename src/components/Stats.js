export default function Stats({ items }) {
  if (items.length === 0) return (
    <footer className="stats">
      <em>Start adding some items to your packing list 🚀</em>
    </footer>
  );

  const numItems = items.length;
  const numPacked = items.filter(item => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100 ? "you got everything and ready to go! 👌" :
          `
        👜 you have ${numItems} items, and you already packed ${numPacked} items (${percentage}%) 
        `}
      </em>
    </footer>
  );
}
