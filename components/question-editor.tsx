'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import {
  OpcaoResposta,
  Pergunta,
  TipoPergunta,
  useFormContext,
} from '@/context/form-context'

interface QuestionEditorProps {
  pergunta: Pergunta
  onClose: () => void
}

export function QuestionEditor({ pergunta, onClose }: QuestionEditorProps) {
  const { updatePergunta } = useFormContext()
  const [localPergunta, setLocalPergunta] = useState<Pergunta>(pergunta)

  const handleSave = () => {
    updatePergunta(pergunta.id, localPergunta)
    onClose()
  }

  const handleTipoPerguntaChange = (tipo: TipoPergunta) => {
    const updatedPergunta = { ...localPergunta, tipo_pergunta: tipo }

    // Se mudou para um tipo que não precisa de opções, limpa as opções
    if (!['multipla_escolha', 'unica_escolha'].includes(tipo)) {
      updatedPergunta.opcoes = []
    } else if (!updatedPergunta.opcoes || updatedPergunta.opcoes.length === 0) {
      // Se mudou para um tipo que precisa de opções, adiciona uma opção padrão
      updatedPergunta.opcoes = [
        {
          id: Date.now().toString(),
          id_pergunta: pergunta.id,
          resposta: '',
          ordem: 1,
          resposta_aberta: false,
        },
      ]
    }

    setLocalPergunta(updatedPergunta)
  }

  const addOpcao = () => {
    const newOpcao: OpcaoResposta = {
      id: Date.now().toString(),
      id_pergunta: pergunta.id,
      resposta: '',
      ordem: (localPergunta.opcoes?.length || 0) + 1,
      resposta_aberta: false,
    }

    setLocalPergunta((prev) => ({
      ...prev,
      opcoes: [...(prev.opcoes || []), newOpcao],
    }))
  }

  const updateOpcao = (opcaoId: string, updates: Partial<OpcaoResposta>) => {
    setLocalPergunta((prev) => ({
      ...prev,
      opcoes:
        prev.opcoes?.map((o) =>
          o.id === opcaoId ? { ...o, ...updates } : o
        ) || [],
    }))
  }

  const deleteOpcao = (opcaoId: string) => {
    setLocalPergunta((prev) => ({
      ...prev,
      opcoes: prev.opcoes?.filter((o) => o.id !== opcaoId) || [],
    }))
  }

  const needsOptions = ['multipla_escolha', 'unica_escolha'].includes(
    localPergunta.tipo_pergunta
  )

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="titulo">Título da Pergunta</Label>
          <Input
            id="titulo"
            value={localPergunta.titulo}
            onChange={(e) =>
              setLocalPergunta((prev) => ({ ...prev, titulo: e.target.value }))
            }
            placeholder="Digite o título da pergunta"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="codigo">Código</Label>
          <Input
            id="codigo"
            value={localPergunta.codigo}
            onChange={(e) =>
              setLocalPergunta((prev) => ({ ...prev, codigo: e.target.value }))
            }
            placeholder="Ex: P1, Q1, etc."
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="orientacao">Orientação/Instrução</Label>
        <Textarea
          id="orientacao"
          value={localPergunta.orientacao_resposta}
          onChange={(e) =>
            setLocalPergunta((prev) => ({
              ...prev,
              orientacao_resposta: e.target.value,
            }))
          }
          placeholder="Instruções para responder a pergunta"
          rows={2}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="tipo">Tipo de Pergunta</Label>
          <Select
            value={localPergunta.tipo_pergunta}
            onValueChange={handleTipoPerguntaChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="texto_livre">Texto Livre</SelectItem>
              <SelectItem value="sim_nao">Sim/Não</SelectItem>
              <SelectItem value="unica_escolha">Única Escolha</SelectItem>
              <SelectItem value="multipla_escolha">Múltipla Escolha</SelectItem>
              <SelectItem value="inteiro">Número Inteiro</SelectItem>
              <SelectItem value="numero">Número Decimal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="obrigatoria"
              checked={localPergunta.obrigatoria}
              onCheckedChange={(checked) =>
                setLocalPergunta((prev) => ({ ...prev, obrigatoria: checked }))
              }
            />
            <Label htmlFor="obrigatoria">Pergunta obrigatória</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="sub_pergunta"
              checked={localPergunta.sub_pergunta}
              onCheckedChange={(checked) =>
                setLocalPergunta((prev) => ({ ...prev, sub_pergunta: checked }))
              }
            />
            <Label htmlFor="sub_pergunta">Sub-pergunta</Label>
          </div>
        </div>
      </div>

      {needsOptions && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Opções de Resposta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {localPergunta.opcoes?.map((opcao, index) => (
              <div
                key={opcao.id}
                className="flex items-center gap-3 p-3 border rounded-lg"
              >
                <GripVertical className="h-4 w-4 text-gray-400" />
                <div className="flex-1 space-y-2">
                  <Input
                    value={opcao.resposta}
                    onChange={(e) =>
                      updateOpcao(opcao.id, { resposta: e.target.value })
                    }
                    placeholder={`Opção ${index + 1}`}
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => deleteOpcao(opcao.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}

            <Button
              onClick={addOpcao}
              variant="outline"
              className="w-full bg-transparent"
            >
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Opção
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={handleSave}>Salvar Pergunta</Button>
      </div>
    </div>
  )
}
