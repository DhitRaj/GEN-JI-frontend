import Navbar from './Navbar';

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#eceae4]">
      <div className="editorial-wrap">
        <Navbar />
      </div>
    </header>
  );
}
