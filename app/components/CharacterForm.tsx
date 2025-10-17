'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { Card } from 'primereact/card';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
import { Divider } from 'primereact/divider';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Tag } from 'primereact/tag';

import { CharactersAPI, ClassesAPI } from '@/app/service/api';
import type { CreateCharacterDto, GameClass, EquipmentsResponse } from '@/types';

type Props = {
  id?: number;
  initial?: Partial<CreateCharacterDto>;
};

export default function CharacterForm({ id, initial }: Props) {
  const router = useRouter();
  const toast = useRef<Toast>(null);

  const [classes, setClasses] = useState<GameClass[]>([]);
  const [equipments, setEquipments] = useState<EquipmentsResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, reset, watch } = useForm<CreateCharacterDto>({
    defaultValues: { ...initial, energia10: initial?.energia10 ?? false },
  });

  // 🔹 Carrega classes
  useEffect(() => {
    ClassesAPI.list()
      .then((data) => setClasses(data))
      .catch((e) => console.error(e));
  }, []);

  // 🔹 Carrega equipamentos do backend
  useEffect(() => {
    CharactersAPI.equipments()
      .then((res) => setEquipments(res))
      .catch((err) => console.error('Erro ao carregar equipamentos:', err));
  }, []);

  // 🔹 Reset quando edição
  useEffect(() => {
    if (initial) reset(initial);
  }, [initial, reset]);

  // 🔹 Opções de classe formatadas
  const classOptions = useMemo(
    () =>
      classes.map((c) => ({
        label: c.name,
        value: c.id,
        roles: c.roles.map((r) => r.Role.name).join(', '),
        code: c.code,
      })),
    [classes]
  );

  // 🔹 Submissão
  const onSubmit = async (data: CreateCharacterDto) => {
    try {
      setLoading(true);
      if (id) await CharactersAPI.update(id, data);
      else await CharactersAPI.create(data);

      toast.current?.show({
        severity: 'success',
        summary: 'Sucesso',
        detail: id ? 'Personagem atualizado!' : 'Personagem criado!',
      });

      setTimeout(() => router.push('/characters'), 800);
    } catch (e: any) {
      toast.current?.show({
        severity: 'error',
        summary: 'Erro',
        detail: e.message || 'Falha ao salvar o personagem',
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedClassId = watch('classId');
  const selectedClass = classes.find((c) => c.id === selectedClassId);

  return (
    <Card className="surface-card shadow-2 p-4 border-round">
      <Toast ref={toast} />
      <div className="flex align-items-center justify-content-between mb-4">
        <h2 className="m-0 font-semibold text-xl">
          {id ? 'Editar Personagem' : 'Cadastrar Personagem'}
        </h2>
        {selectedClass && <Tag value={selectedClass.code} severity="info" rounded />}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid formgrid p-fluid">
        {/* NICKNAME */}
        <div className="col-12 md:col-6">
          <label htmlFor="nick">Nickname</label>
          <Controller
            name="nick"
            control={control}
            rules={{ required: 'Informe o nickname' }}
            render={({ field }) => <InputText id="nick" {...field} />}
          />
        </div>

        {/* CLASSE */}
        <div className="col-12 md:col-6">
          <label htmlFor="classId">Classe</label>
          <Controller
            name="classId"
            control={control}
            rules={{ required: 'Selecione uma classe' }}
            render={({ field }) => (
              <Dropdown
                id="classId"
                options={classOptions}
                optionLabel="label"
                optionValue="value"
                placeholder="Selecione..."
                filter
                value={field.value}
                onChange={(e) => field.onChange(e.value)}
                itemTemplate={(option) => (
                  <div className="flex flex-column">
                    <span className="font-medium">{option.label}</span>
                    <small className="text-color-secondary">{option.roles}</small>
                  </div>
                )}
                valueTemplate={() => {
                  const selected = classOptions.find((opt) => opt.value === field.value);
                  return selected ? (
                    <div className="flex flex-column">
                      <span className="font-medium">{selected.label}</span>
                      <small className="text-color-secondary">{selected.roles}</small>
                    </div>
                  ) : (
                    <span>Selecione...</span>
                  );
                }}
              />
            )}
          />
        </div>

        <Divider align="center">
          <span className="text-600">Equipamentos</span>
        </Divider>

        {/* CAMPOS DINÂMICOS */}
        {equipments &&
          Object.entries(equipments.equipments).map(([key, cat]) => (
            <div key={key} className="col-12 md:col-6">
              <label htmlFor={key}>{cat.label}</label>
              <Controller
                name={key as keyof CreateCharacterDto}
                control={control}
                render={({ field }) => (
                  <Dropdown
                    id={key}
                    {...field}
                    options={cat.options.map((o, i) => ({
                      label: `${o.label}`,
                      value: o.key,
                    }))}
                    placeholder="Selecione..."
                    value={field.value}
                    onChange={(e) => field.onChange(e.value)}
                  />
                )}
              />
            </div>
          ))}

        {/* ENERGIA 10 */}
        <div className="col-12 mt-2">
          <div className="flex align-items-center gap-2">
            <Controller
              name="energia10"
              control={control}
              render={({ field }) => (
                <Checkbox
                  inputId="energia10"
                  checked={field.value}
                  onChange={(e) => field.onChange(e.checked)}
                />
              )}
            />
            <label htmlFor="energia10" className="cursor-pointer">
              {equipments?.energia10?.label || 'Energia 10 ativa'}
            </label>
          </div>
        </div>

        {/* BOTÃO */}
        <div className="col-12 mt-4">
          <Button
            type="submit"
            label={id ? 'Salvar Alterações' : 'Cadastrar'}
            loading={loading}
            icon="pi pi-save"
            className="w-full"
          />
        </div>
      </form>
    </Card>
  );
}
