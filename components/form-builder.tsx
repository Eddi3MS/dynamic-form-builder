'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Pergunta, TipoPergunta, useFormContext } from '@/context/form-context'
import { Edit, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { QuestionEditor } from './question-editor'

export function FormBuilder() {
  return (
    <div className="space-y-6">
      <FormHeader />
      <QuestionsList />
      <AddQuestionButton />
    </div>
  )
}

function FormHeader() {
  const { formulario, updateFormulario } = useFormContext()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações do Formulário</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="titulo">Título do Formulário</Label>
          <Input
            id="titulo"
            value={formulario.titulo}
            onChange={(e) => updateFormulario({ titulo: e.target.value })}
            placeholder="Digite o título do formulário"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="descricao">Descrição</Label>
          <Textarea
            id="descricao"
            value={formulario.descricao}
            onChange={(e) => updateFormulario({ descricao: e.target.value })}
            placeholder="Digite uma descrição para o formulário"
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function QuestionsList() {
  const { formulario } = useFormContext()

  return (
    <div className="space-y-4">
      {formulario.perguntas.map((pergunta, index) => (
        <QuestionCard key={pergunta.id} pergunta={pergunta} index={index} />
      ))}
    </div>
  )
}

function QuestionCard({
  pergunta,
  index,
}: {
  pergunta: Pergunta
  index: number
}) {
  const { deletePergunta } = useFormContext()
  const [isEditing, setIsEditing] = useState(false)

  const getTipoPerguntaLabel = (tipo: TipoPergunta) => {
    const labels = {
      sim_nao: 'Sim/Não',
      multipla_escolha: 'Múltipla Escolha',
      unica_escolha: 'Única Escolha',
      texto_livre: 'Texto Livre',
      inteiro: 'Número Inteiro',
      numero: 'Número Decimal',
    }
    return labels[tipo]
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="text-lg">
                {pergunta.titulo || `Pergunta ${index + 1}`}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {pergunta.codigo}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {getTipoPerguntaLabel(pergunta.tipo_pergunta)}
                </Badge>
                {pergunta.obrigatoria && (
                  <Badge variant="destructive" className="text-xs">
                    Obrigatória
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => deletePergunta(pergunta.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      {isEditing && (
        <CardContent>
          <QuestionEditor
            pergunta={pergunta}
            onClose={() => setIsEditing(false)}
          />
        </CardContent>
      )}
    </Card>
  )
}

function AddQuestionButton() {
  const { addPergunta } = useFormContext()

  return (
    <Button onClick={addPergunta} className="w-full" variant="ghost">
      <Plus className="h-4 w-4 mr-2" />
      Adicionar Pergunta
    </Button>
  )
}
