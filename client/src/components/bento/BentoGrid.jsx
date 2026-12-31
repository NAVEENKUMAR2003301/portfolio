// Grid wrapper: auto-rows + responsive bento spans
export default function BentoGrid({ children }) {
  return (
    <div className="mx-auto grid w-full max-w-6xl auto-rows-[minmax(140px,auto)] grid-cols-2 gap-4 p-4 md:grid-cols-4 md:gap-5 md:p-6 lg:grid-cols-6">
      {children}
    </div>
  );
}