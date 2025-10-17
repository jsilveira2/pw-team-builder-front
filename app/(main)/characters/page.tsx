'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { InputText } from 'primereact/inputtext';

import { CharactersAPI } from '@/app/service/api';
import type { Character } from '@/types';

export default function CharactersPage() {
    const [items, setItems] = useState<Character[]>([]);
    const [globalFilter, setGlobalFilter] = useState('');
    const toast = useRef<Toast>(null);
    const router = useRouter();

    const load = async () => {
        try {
            const data = await CharactersAPI.list();
            setItems(data);
        } catch (e: any) {
            toast.current?.show({ severity: 'error', summary: 'Erro', detail: e.message });
        }
    };

    useEffect(() => {
        load();
    }, []);

    const remove = (id: number) => {
        confirmDialog({
            message: 'Deseja remover este personagem?',
            header: 'Confirmar',
            icon: 'pi pi-exclamation-triangle',
            acceptClassName: 'p-button-danger',
            accept: async () => {
                try {
                    await CharactersAPI.remove(id);
                    setItems((prev) => prev.filter((x) => x.id !== id));
                    toast.current?.show({ severity: 'success', summary: 'Removido' });
                } catch (e: any) {
                    toast.current?.show({ severity: 'error', summary: 'Erro', detail: e.message });
                }
            }
        });
    };

    const rankTag = (rank: Character['rank']) => {
        const styleMap: Record<string, React.CSSProperties> = {
            U: {
                background: 'linear-gradient(135deg, #00BFFF, #007FFF)',
                color: '#ffffff',
                boxShadow: '0 0 6px rgba(0,191,255,0.7)'
            },
            S_PLUS: {
                background: 'linear-gradient(135deg, #FF8C00, #FF4500)',
                color: '#fff8dc',
                boxShadow: '0 0 6px rgba(255,140,0,0.7)'
            },
            S: {
                background: 'linear-gradient(135deg, #FFD700, #FFA500)',
                color: '#333',
                boxShadow: '0 0 6px rgba(255,215,0,0.6)'
            },
            A: {
                background: 'linear-gradient(135deg, #E0E0E0, #C0C0C0)',
                color: '#333',
                boxShadow: '0 0 4px rgba(192,192,192,0.6)'
            },
            B: {
                background: 'linear-gradient(135deg, #CD7F32, #8B4513)',
                color: '#fff8dc',
                boxShadow: '0 0 4px rgba(205,127,50,0.6)'
            },
            C: {
                background: 'linear-gradient(135deg, #A9A9A9, #696969)',
                color: '#f0f0f0',
                boxShadow: 'inset 0 0 2px rgba(0,0,0,0.3)'
            }
        };

        const label = rank.replace('_PLUS', '+');
        const style = styleMap[rank] ?? {};

        return (
            <Tag
                value={label}
                style={{
                    ...style,
                    fontWeight: 700,
                    border: 'none',
                    padding: '0.35rem 0.75rem',
                    fontSize: '0.9rem',
                    letterSpacing: '0.05rem',
                    textShadow: '0 0 3px rgba(0,0,0,0.3)'
                }}
                rounded
            />
        );
    };

    const left = <Button label="Novo Personagem" icon="pi pi-plus" onClick={() => router.push('/characters/new')} />;
    const right = (
        <span className="p-input-icon-left">
            <i className="pi pi-search" />
            <InputText value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} placeholder="Buscar..." />
        </span>
    );

    return (
        <div className="surface-card p-3 border-round">
            <Toast ref={toast} />
            <ConfirmDialog />
            <h2 className="mb-3">Personagens</h2>

            <Toolbar left={left} right={right} className="mb-3" />

            <DataTable value={items} paginator rows={10} rowsPerPageOptions={[10, 20, 50]} stripedRows globalFilter={globalFilter} emptyMessage="Nenhum personagem encontrado." scrollable scrollHeight="flex">
                <Column field="nick" header="Nick" sortable />
                <Column field="Class.code" header="Classe" sortable body={(r) => r.Class?.code} />
                <Column field="score" header="Pontuação" sortable />
                <Column header="Rank" body={(r) => rankTag(r.rank)} sortable sortField="rank" />
                <Column
                    header="Ações"
                    body={(row: Character) => (
                        <div className="flex gap-2">
                            <Button icon="pi pi-pencil" rounded text onClick={() => router.push(`/characters/${row.id}/edit`)} />
                            <Button icon="pi pi-trash" rounded text severity="danger" onClick={() => remove(row.id)} />
                        </div>
                    )}
                    style={{ width: '8rem' }}
                />
            </DataTable>
        </div>
    );
}
