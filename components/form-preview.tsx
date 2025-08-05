'use client'

import type React from 'react'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { AlertCircle } from 'lucide-react'
import { Pergunta, useFormContext } from '@/context/form-context'

export function FormPreview() {
  const { formulario } = useFormContext()
  const [respostas, setRespostas] = useState<Record<string, any>>({})

  const handleResposta = (perguntaId: string, valor: any) => {
    setRespostas((prev) => ({
      ...prev,
      [perguntaId]: valor,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Respostas:', respostas)
    alert('Formulário enviado! Verifique o console para ver as respostas.')
  }

  if (!formulario.titulo) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center text-gray-500">
            <AlertCircle className="h-12 w-12 mx-auto mb-4" />
            <p>Configure o título do formulário para visualizar a prévia</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">{formulario.titulo}</CardTitle>
        {formulario.descricao && (
          <p className="text-gray-600 mt-2">{formulario.descricao}</p>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {formulario.perguntas.map((pergunta) => (
            <QuestionPreview
              key={pergunta.id}
              pergunta={pergunta}
              valor={respostas[pergunta.id]}
              onChange={(valor) => handleResposta(pergunta.id, valor)}
            />
          ))}

          {formulario.perguntas.length > 0 && (
            <div className="pt-6 border-t">
              <Button type="submit" className="w-full">
                Enviar Formulário
              </Button>
            </div>
          )}

          {formulario.perguntas.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <p>Adicione perguntas ao formulário para visualizar a prévia</p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}

interface QuestionPreviewProps {
  pergunta: Pergunta
  valor: any
  onChange: (valor: any) => void
}

function QuestionPreview({ pergunta, valor, onChange }: QuestionPreviewProps) {
  const renderInput = () => {
    switch (pergunta.tipo_pergunta) {
      case 'texto_livre':
        return (
          <Textarea
            value={valor || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Digite sua resposta..."
            rows={3}
          />
        )

      case 'inteiro':
        return (
          <Input
            type="number"
            step="1"
            value={valor || ''}
            onChange={(e) => onChange(Number.parseInt(e.target.value) || '')}
            placeholder="Digite um número inteiro"
          />
        )

      case 'numero':
        return (
          <Input
            type="number"
            step="0.01"
            value={valor || ''}
            onChange={(e) => onChange(Number.parseFloat(e.target.value) || '')}
            placeholder="Digite um número decimal"
          />
        )

      case 'sim_nao':
        return (
          <RadioGroup value={valor || ''} onValueChange={onChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="sim" id={`${pergunta.id}-sim`} />
              <Label htmlFor={`${pergunta.id}-sim`}>Sim</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="nao" id={`${pergunta.id}-nao`} />
              <Label htmlFor={`${pergunta.id}-nao`}>Não</Label>
            </div>
          </RadioGroup>
        )

      case 'unica_escolha':
        return (
          <RadioGroup value={valor || ''} onValueChange={onChange}>
            {pergunta.opcoes?.map((opcao) => (
              <div key={opcao.id} className="flex items-center space-x-2">
                <RadioGroupItem
                  value={opcao.id}
                  id={`${pergunta.id}-${opcao.id}`}
                />
                <Label htmlFor={`${pergunta.id}-${opcao.id}`}>
                  {opcao.resposta}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )

      case 'multipla_escolha':
        return (
          <div className="space-y-3">
            {pergunta.opcoes?.map((opcao) => (
              <div key={opcao.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`${pergunta.id}-${opcao.id}`}
                  checked={(valor || []).includes(opcao.id)}
                  onCheckedChange={(checked) => {
                    const currentValues = valor || []
                    if (checked) {
                      onChange([...currentValues, opcao.id])
                    } else {
                      onChange(
                        currentValues.filter((v: string) => v !== opcao.id)
                      )
                    }
                  }}
                />
                <Label htmlFor={`${pergunta.id}-${opcao.id}`}>
                  {opcao.resposta}
                </Label>
              </div>
            ))}
          </div>
        )

      default:
        return <div>Tipo de pergunta não suportado</div>
    }
  }

  return (
    <div className="space-y-3 p-4 border rounded-lg">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Label className="text-base font-medium">
            {pergunta.titulo}
            {pergunta.obrigatoria && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </Label>
          {pergunta.orientacao_resposta && (
            <p className="text-sm text-gray-600 mt-1">
              {pergunta.orientacao_resposta}
            </p>
          )}
        </div>
        <div className="flex gap-1 ml-4">
          <Badge variant="outline" className="text-xs">
            {pergunta.codigo}
          </Badge>
          {pergunta.sub_pergunta && (
            <Badge variant="secondary" className="text-xs">
              Sub
            </Badge>
          )}
        </div>
      </div>
      <div className="mt-3">{renderInput()}</div>
    </div>
  )
}
