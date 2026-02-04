import React, { useEffect, useRef, useState } from 'react';
import ReactECharts from 'echarts-for-react';

type ProvinceCount = {
  code: string;
  name: string;
  count: number;
};

type Props = {
  filter?: string;
};

const ProvinceCountsChart: React.FC<Props> = ({ filter }) => {
  const [data, setData] = useState<ProvinceCount[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg' | 'svg'>('png');
  const [error, setError] = useState<string | null>(null);
  const chartRef = useRef<any>(null);

  // Mapping from common province codes to full province names
  const PROVINCE_NAMES: Record<string, string> = {
    'NL': 'Newfoundland and Labrador',
    'PE': 'Prince Edward Island',
    'NS': 'Nova Scotia',
    'NB': 'New Brunswick',
    'QC': 'Quebec',
    'ON': 'Ontario',
    'MB': 'Manitoba',
    'SK': 'Saskatchewan',
    'AB': 'Alberta',
    'BC': 'British Columbia',
    'YT': 'Yukon',
    'NT': 'Northwest Territories',
    'NU': 'Nunavut',
    // lowercase alternatives
    'NL.': 'Newfoundland and Labrador'
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    // Use CSV-based counts so numbers match the map (map reads ODRSF.csv)
    const q = filter && filter !== 'All' ? `?type=${encodeURIComponent(filter)}` : '';
    fetch(`/api/provinces/counts-from-csv${q}`)
      .then((res) => {
        if (!res.ok) throw new Error(`API returned ${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((json) => {
        // normalize and map codes to full names when possible
        const normalized: ProvinceCount[] = (json as any[]).map(item => {
          const rawCode = (item.code || '').toString();
          const rawName = (item.name || '').toString();
          const code = rawCode ? rawCode.toUpperCase() : (rawName ? rawName.toUpperCase() : '');
          // prefer the explicit name from the backend; fallback to mapping or the code
          const name = rawName || PROVINCE_NAMES[code] || code;
          return { code, name, count: Number(item.count) || 0 } as ProvinceCount;
        });
        const sorted: ProvinceCount[] = normalized.sort((a, b) => b.count - a.count);
        setData(sorted);
      })
      .catch((err) => {
        console.error('Failed to load province counts', err);
        setError(err.message || 'Failed to fetch province counts');
      })
      .finally(() => setLoading(false));
  }, [filter]);

  // title should reflect the active filter (blank replaced by filter)
  const filterLabel = filter && filter !== 'All' ? filter : 'All';
  const titleText = `${filterLabel} facility count by province`;

  const option = {
    // make most text white to stand out on dark backgrounds
    textStyle: { color: '#ffffff' },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      // dark semi-transparent background so white text is visible
      backgroundColor: 'rgba(0,0,0,0.75)',
      borderColor: 'rgba(255,255,255,0.15)',
      borderWidth: 1,
      padding: 10,
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.5);',
      textStyle: { color: '#ffffff' },
      formatter: function (params: any) {
        const item = params[0];
        const idx = item.dataIndex;
        const p: ProvinceCount | undefined = data[idx];
        const code = p?.code ? ` (${p.code})` : '';
        const displayName = p ? (p.name || p.code) : item.name;
        return `${displayName}${code}<br/>Facilities: ${item.value}`;
      }
    },
    xAxis: {
      type: 'category',
      // show the full province name on the axis for readability
      data: data.map((d: ProvinceCount) => d.name),
      axisLabel: {
        rotate: 45,
        interval: 0,
        color: '#ffffff'
      },
      name: 'Province',
      nameTextStyle: { color: '#ffffff' },
      axisLine: { lineStyle: { color: '#ffffff' } },
      splitLine: { show: false }
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#ffffff' },
      nameTextStyle: { color: '#ffffff' },
      axisLine: { lineStyle: { color: '#ffffff' } },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } }
    },
    series: [{
      name: 'Facilities',
      type: 'bar',
      data: data.map((d: ProvinceCount) => d.count),
      itemStyle: { color: '#4f83cc' },
      label: { show: true, position: 'top', color: '#ffffff' }
    }]
  };

  const exportChart = () => {
    const echartsInstance = chartRef.current?.getEchartsInstance();
    if (!echartsInstance) return;
    const opts: any = { type: exportFormat, pixelRatio: 2, backgroundColor: '#ffffff' };
    const url = echartsInstance.getDataURL(opts);
    const ext = exportFormat === 'jpeg' ? 'jpg' : exportFormat;
    const link = document.createElement('a');
    link.href = url;
    link.download = `province-facility-counts.${ext}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div style={{ width: '100%', maxWidth: 900, margin: '1rem auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{titleText}</h3>
        <div>
          <label style={{ marginRight: 8 }}>Export:</label>
          <select value={exportFormat} onChange={(e) => setExportFormat(e.target.value as any)}>
            <option value="png">PNG</option>
            <option value="jpeg">JPEG</option>
            <option value="svg">SVG</option>
          </select>
          <button style={{ marginLeft: 8 }} onClick={exportChart}>Download</button>
        </div>
      </div>
      {loading ? (
        <div>Loading province counts...</div>
      ) : error ? (
        <div style={{ color: 'red' }}>
          Error loading province counts: {error}
          <div style={{ marginTop: 8 }}>
            Try: `curl http://localhost:8080/api/provinces/counts` or check backend logs.
          </div>
        </div>
      ) : data.length === 0 ? (
        <div>No facility data available. Confirm your database has been seeded.</div>
      ) : (
        <ReactECharts ref={chartRef} option={option} style={{ height: '420px', width: '100%' }} />
      )}
    </div>
  );
};

export default ProvinceCountsChart;
