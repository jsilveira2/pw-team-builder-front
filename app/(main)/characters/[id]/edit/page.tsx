'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import CharacterForm from '@/app/components/CharacterForm';
import { CharactersAPI } from '@/app/service/api';
import type { CreateCharacterDto, Character } from '@/types';

export default function EditCharacterPage() {
  const params = useParams() as { id: string };
  const id = Number(params.id);
  const [initial, setInitial] = useState<Partial<CreateCharacterDto> | null>(null);

  useEffect(() => {
    CharactersAPI.get(id).then((c: Character) => {
      const dto: CreateCharacterDto = {
        nick: c.nick,
        classId: c.classId,
        setTier: c.setTier,
        weaponTier: c.weaponTier,
        energia10: c.energia10,
        niveisBB: c.niveisBB,
        pedrasSet: c.pedrasSet,
        conduite: c.conduite,
        gravuraSet: c.gravuraSet,
        anel1: c.anel1,
        anel2: c.anel2,
        acessorios: c.acessorios,
        manta: c.manta,
        livro: c.livro,
        refinoLivro: c.refinoLivro,
        cristaisSet: c.cristaisSet,
        runaTier: c.runaTier,
        comboAvatar: c.comboAvatar
      };
      setInitial(dto);
    });
  }, [id]);

  if (!initial) return null; // pode trocar por skeleton

  return <CharacterForm id={id} initial={initial} />;
}
