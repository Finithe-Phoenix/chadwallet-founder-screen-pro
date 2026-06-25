'use client';

import { useEffect, useRef, useState } from 'react';
import { AreaSeries, ColorType, createChart, type IChartApi, type ISeriesApi, type Time } from 'lightweight-charts';
import { generatePriceHistory } from '@/lib/mock-data';
import { cn, formatCurrency } from '@/lib/utils';
import type { PricePoint, Token } from '@/types/token';

export function PriceChart({ token }: { token: Token }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Area'> | null>(null);
  const [points, setPoints] = useState<PricePoint[]>(() => generatePriceHistory(token));
  const [loaded, setLoaded] = useState(false);
  const lastPoint = points[points.length - 1];
  const firstPoint = points[0];
  const trend = lastPoint && firstPoint ? ((lastPoint.value - firstPoint.value) / firstPoint.value) * 100 : token.change24h;

  useEffect(() => {
    let alive = true;
    fetch(`/api/tokens/${encodeURIComponent(token.address)}/price-history`)
      .then((response) => response.json())
      .then((body: { data?: PricePoint[] }) => {
        if (alive && body.data?.length) setPoints(body.data);
      })
      .catch(() => {
        if (alive) setPoints(generatePriceHistory(token));
      })
      .finally(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      height: 360,
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: 'rgba(255,255,255,0.55)'
      },
      grid: {
        vertLines: { color: 'rgba(0,230,118,0.06)' },
        horzLines: { color: 'rgba(0,230,118,0.06)' }
      },
      rightPriceScale: {
        borderColor: 'rgba(0,230,118,0.12)'
      },
      timeScale: {
        borderColor: 'rgba(0,230,118,0.12)',
        timeVisible: true,
        secondsVisible: false
      },
      crosshair: {
        mode: 1
      }
    });

    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: '#00e676',
      topColor: 'rgba(0,230,118,0.32)',
      bottomColor: 'rgba(0,230,118,0.02)',
      lineWidth: 2,
      priceLineColor: '#00e676'
    });

    chartRef.current = chart;
    seriesRef.current = areaSeries;

    const handleResize = () => chart.applyOptions({ width: containerRef.current?.clientWidth });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    const series = seriesRef.current;
    if (!series) return;
    series.setData(
      points.map((point) => ({
        time: point.time as Time,
        value: point.value
      }))
    );
    chartRef.current?.timeScale().fitContent();
  }, [points]);

  return (
    <div className="rounded-[1.8rem] border border-white/10 bg-black/35 p-4" data-tour="chart">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-chad-green">TradingView Lightweight Charts</p>
          <h3 className="text-2xl font-black text-white">${token.symbol} / USD</h3>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-white">{formatCurrency(lastPoint?.value ?? token.price, token.price < 0.01 ? 6 : 2)}</p>
          <p className={trend >= 0 ? 'font-black text-chad-green' : 'font-black text-chad-red'}>{trend >= 0 ? '+' : ''}{trend.toFixed(2)}% chart</p>
        </div>
      </div>
      <div className="relative h-[360px] w-full">
        <div
          className={cn('h-full w-full transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0')}
          ref={containerRef}
        />
        {!loaded ? <div className="skeleton absolute inset-0 rounded-2xl" aria-hidden /> : null}
      </div>
    </div>
  );
}
