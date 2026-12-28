import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyRouteMeta } from "@/lib/routeMeta";

const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    applyRouteMeta(pathname);
  }, [pathname]);

  return null;
};

export default RouteMeta;
