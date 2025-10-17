'use client';

import { useEffect, useState, useContext } from 'react';
import { Chart } from 'primereact/chart';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { DashboardAPI } from '@/app/service/dashboard.service';
import { LayoutContext } from '../../layout/context/layoutcontext';

export default function Dashboard() {
    const { layoutConfig } = useContext(LayoutContext);

    const [summary, setSummary] = useState<any>(null);
    const [byClass, setByClass] = useState<any[]>([]);
    const [top, setTop] = useState<any[]>([]);
    const [created, setCreated] = useState<any[]>([]);
    const [chartOptions, setChartOptions] = useState<any>({});

    // 🔹 Mapa de cores dos ranks (igual à lista de personagens)
    const rankColors: Record<string, string> = {
        U: '#9b59b6',
        'S+': '#f39c12',
        S: '#e67e22',
        A: '#2ecc71',
        B: '#f1c40f',
        C: '#3498db'
    };

    // 🔹 Carrega dados
    useEffect(() => {
        (async () => {
            const [sum, cls, top5, createdOverTime] = await Promise.all([
                DashboardAPI.getSummary() as Promise<any>,
                DashboardAPI.getByClass() as Promise<any[]>,
                DashboardAPI.getTop() as Promise<any[]>,
                DashboardAPI.getCreatedOverTime() as Promise<any[]>
            ]);

            // Converte todos os "S_PLUS" recebidos para "S+"
            const normalizeRank = (r: string) => (r === 'S_PLUS' ? 'S+' : r);

            sum.byRank = Object.keys(sum.byRank).reduce((acc, key) => {
                acc[normalizeRank(key)] = sum.byRank[key];
                return acc;
            }, {} as Record<string, number>);

            top5.forEach((t) => (t.rank = normalizeRank(t.rank)));

            setSummary(sum);
            setByClass(cls);
            setTop(top5);
            setCreated(createdOverTime);
        })();
    }, []);

    // 🔹 Tema gráfico
    useEffect(() => {
        const baseColor = layoutConfig.colorScheme === 'light' ? '#495057' : '#ebedef';
        const gridColor = layoutConfig.colorScheme === 'light' ? '#ebedef' : 'rgba(160,167,181,.3)';
        setChartOptions({
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: baseColor } } },
            scales: {
                x: { ticks: { color: baseColor }, grid: { color: gridColor } },
                y: { ticks: { color: baseColor }, grid: { color: gridColor } }
            }
        });
    }, [layoutConfig.colorScheme]);

    if (!summary) return <p>Carregando...</p>;

    // 🔹 Pie (Ranks)
    const ranks = Object.keys(summary.byRank);
    const rankPieData = {
        labels: ranks,
        datasets: [
            {
                data: ranks.map((r) => summary.byRank[r]),
                backgroundColor: ranks.map((r) => rankColors[r] || '#95a5a6'),
                borderColor: '#fff',
                borderWidth: 2
            }
        ]
    };

    // 🔹 Bar (Classes)
    const classBarData = {
        labels: byClass.map((c) => c.classCode),
        datasets: [
            {
                label: 'Qtd. Personagens',
                backgroundColor: '#00bb7e',
                data: byClass.map((c) => c.count)
            }
        ]
    };

    // 🔹 Line (Criações mensais)
    const createdLineData = {
        labels: created.map((r) => r.month),
        datasets: [
            {
                label: 'Personagens Criados',
                data: created.map((r) => Number(r.count)),
                borderColor: '#2f4860',
                backgroundColor: '#2f4860',
                tension: 0.4,
                fill: false
            }
        ]
    };

    // 🔹 Rank colorido na tabela TOP 5
    const rankBodyTemplate = (rowData: any) => {
        const color = rankColors[rowData.rank] || '#95a5a6';
        return (
            <span
                style={{
                    backgroundColor: color,
                    color: '#fff',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '0.85rem'
                }}
            >
                {rowData.rank}
            </span>
        );
    };

    return (
        <div className="grid">
            {/* KPIs com ícones */}
            <div className="col-12 md:col-3">
                <Card>
                    <div className="flex align-items-center justify-content-between">
                        <div>
                            <span className="block text-500 mb-2">Total Personagens</span>
                            <h2 className="m-0">{summary.total}</h2>
                        </div>
                        <i className="pi pi-users text-4xl text-primary"></i>
                    </div>
                </Card>
            </div>

            <div className="col-12 md:col-3">
                <Card>
                    <div className="flex align-items-center justify-content-between">
                        <div>
                            <span className="block text-500 mb-2">Média de Pontuação</span>
                            <h2 className="m-0">{summary.averageScore}</h2>
                        </div>
                        <i className="pi pi-chart-line text-4xl text-blue-500"></i>
                    </div>
                </Card>
            </div>

            <div className="col-12 md:col-3">
                <Card>
                    <div className="flex align-items-center justify-content-between">
                        <div>
                            <span className="block text-500 mb-2">Maior Score</span>
                            <h2 className="m-0">{summary.highestScore}</h2>
                        </div>
                        <i className="pi pi-trophy text-4xl text-yellow-500"></i>
                    </div>
                </Card>
            </div>

            <div className="col-12 md:col-3">
                <Card>
                    <div className="flex align-items-center justify-content-between">
                        <div>
                            <span className="block text-500 mb-2">Menor Score</span>
                            <h2 className="m-0">{summary.lowestScore}</h2>
                        </div>
                        <i className="pi pi-arrow-down text-4xl text-red-400"></i>
                    </div>
                </Card>
            </div>

            {/* Ranks (Pizza) */}
            <div className="col-12 md:col-6 lg:col-6">
                <Card title="Distribuição por Rank" className="h-full">
                    <Chart type="pie" data={rankPieData} options={{ maintainAspectRatio: false }} style={{ height: '22rem' }} />
                </Card>
            </div>

            {/* Classes (Barra) */}
            <div className="col-12 md:col-6 lg:col-6">
                <Card title="Personagens por Classe" className="h-full">
                    <Chart type="bar" data={classBarData} options={chartOptions} style={{ height: '22rem' }} />
                </Card>
            </div>

            {/* Linha temporal */}
            <div className="col-12 lg:col-8">
                <Card title="Criações ao longo do tempo">
                    <Chart type="line" data={createdLineData} options={chartOptions} style={{ height: '20rem' }} />
                </Card>
            </div>

            {/* TOP 5 */}
            <div className="col-12 lg:col-4">
                <Card title="Top 5 Personagens">
                    <DataTable value={top} rows={5} responsiveLayout="scroll">
                        <Column field="nick" header="Nickname" />
                        <Column field="Class.code" header="Classe" />
                        <Column field="rank" header="Rank" body={rankBodyTemplate} />
                        <Column field="score" header="Pontuação" />
                    </DataTable>
                </Card>
            </div>
        </div>
    );
}
