const Footer = () => {
  return (
    <footer className="border-t border-zinc-200  gap-2 bg-primary px-4 py-4 flex items-center justify-center text-center text-sm text-white sm:px-6">
      <div>
        <h3 className="font-medium"> Mark Laurence Pangan &middot; </h3>
      </div>
      <a
        href="https://marklaurencepangan.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white underline hover:text-white/80"
      >
        Portfolio
      </a>
    </footer>
  );
};

export default Footer;
