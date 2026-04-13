import { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";

// Генерируем фейковые атаки, летящие в Алматы (координаты 43.222, 76.851)
const arcsData = Array.from({ length: 20 }).map(() => ({
  startLat: (Math.random() - 0.5) * 180,
  startLng: (Math.random() - 0.5) * 360,
  endLat: 43.222,
  endLng: 76.851,
  color: Math.random() > 0.7 ? "#ff2d55" : "#ff9f0a", // Красный (Critical) или Оранжевый (High)
}));

export const GlobeView = () => {
  const globeRef = useRef<any>();
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    // Обновляем размеры при ресайзе
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);

    // Настраиваем камеру (смотрим на Алматы при старте)
    if (globeRef.current) {
      globeRef.current.pointOfView(
        { lat: 43.2, lng: 76.8, altitude: 1.5 },
        2000,
      );
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.5;
    }
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="absolute inset-0 cursor-crosshair">
      <Globe
        ref={globeRef}
        width={dimensions.width}
        height={dimensions.height}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        backgroundColor="rgba(5, 11, 24, 0)" // Прозрачный, чтобы видеть фон
        arcsData={arcsData}
        arcStartLat={(d: any) => d.startLat}
        arcStartLng={(d: any) => d.startLng}
        arcEndLat={(d: any) => d.endLat}
        arcEndLng={(d: any) => d.endLng}
        arcColor={(d: any) => d.color}
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={1500}
        arcsTransitionDuration={0}
      />
    </div>
  );
};
