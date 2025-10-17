import { Character, CreateCharacterDto, EquipmentsResponse, GameClass } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

type HttpOptions = RequestInit & { json?: any };

async function http<T>(path: string, opts: HttpOptions = {}): Promise<T> {
    const headers: HeadersInit = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    const body = opts.json !== undefined ? JSON.stringify(opts.json) : opts.body;

    const res = await fetch(`${BASE_URL}${path}`, { ...opts, headers, body, cache: 'no-store' });
    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
    }
    return res.json() as Promise<T>;
}

// Characters
export const CharactersAPI = {
    list: () => http<Character[]>('/characters'),
    get: (id: number) => http<Character>(`/characters/${id}`),
    create: (data: CreateCharacterDto) => http<Character>('/characters', { method: 'POST', json: data }),
    update: (id: number, data: Partial<CreateCharacterDto>) => http<Character>(`/characters/${id}`, { method: 'PATCH', json: data }),
    remove: (id: number) => http<{}>(`/characters/${id}`, { method: 'DELETE' }),
    equipments: () => http<EquipmentsResponse>('/characters/equipments')
};

// Classes
export const ClassesAPI = {
    list: () => http<GameClass[]>('/classes')
};

export default http;
