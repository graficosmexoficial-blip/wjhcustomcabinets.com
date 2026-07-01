import { useLocation, Link } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();
  
  return (
    <div className="relative flex flex-col items-center justify-center h-screen text-center px-4 bg-background-50">
      <h1 className="absolute bottom-0 text-9xl md:text-[12rem] font-black text-background-100 select-none pointer-events-none z-0">
        404
      </h1>
      <div className="relative z-10">
        <h1 className="text-xl md:text-2xl font-semibold text-foreground-950 mt-6">Página no encontrada</h1>
        <p className="mt-2 text-base text-foreground-700 font-mono">{location.pathname}</p>
        <p className="mt-4 text-lg md:text-xl text-foreground-700">La página que buscas no existe.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 whitespace-nowrap bg-primary-500 hover:bg-primary-600 text-background-50 font-bold px-7 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
        >
          <i className="ri-arrow-left-line"></i>
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}