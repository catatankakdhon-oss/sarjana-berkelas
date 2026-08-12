export default function NewBadge({ createdAt }) {
    const publicationDate = new Date(createdAt);
    const now = new Date();
    const diffInDays = (now - publicationDate) / (1000 * 60 * 60 * 24);
  
    if (diffInDays <= 7) {
      return (
        <span className="bg-[#0066CC] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
          Terbaru
        </span>
      );
    }
    return null;
  }