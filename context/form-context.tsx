import { createContext, ReactNode, useContext, useState } from 'react'

// Types
export type TipoPergunta =
  | 'sim_nao'
  | 'multipla_escolha'
  | 'unica_escolha'
  | 'texto_livre'
  | 'inteiro'
  | 'numero'

export interface OpcaoResposta {
  id: string
  id_pergunta: string
  resposta: string
  ordem: number
  resposta_aberta: boolean
}

export interface Pergunta {
  id: string
  id_formulario: string
  titulo: string
  codigo: string
  orientacao_resposta: string
  ordem: number
  obrigatoria: boolean
  sub_pergunta: boolean
  tipo_pergunta: TipoPergunta
  opcoes?: OpcaoResposta[]
}

export interface Formulario {
  id: string
  titulo: string
  descricao: string
  ordem: number
  perguntas: Pergunta[]
}

// Context
interface FormContextType {
  formulario: Formulario
  setFormulario: (formulario: Formulario) => void
  updateFormulario: (updates: Partial<Formulario>) => void
  addPergunta: () => void
  updatePergunta: (id: string, updates: Partial<Pergunta>) => void
  deletePergunta: (id: string) => void
  reorderPerguntas: (startIndex: number, endIndex: number) => void
}

const FormContext = createContext<FormContextType | undefined>(undefined)

export function useFormContext() {
  const context = useContext(FormContext)
  if (!context) {
    throw new Error('useFormContext must be used within FormProvider')
  }
  return context
}

export function FormProvider({ children }: { children: ReactNode }) {
  const [formulario, setFormulario] = useState<Formulario>({
    id: '1',
    titulo: '',
    descricao: '',
    ordem: 1,
    perguntas: [],
  })

  const updateFormulario = (updates: Partial<Formulario>) => {
    setFormulario((prev) => ({ ...prev, ...updates }))
  }

  const addPergunta = () => {
    const newPergunta: Pergunta = {
      id: Date.now().toString(),
      id_formulario: formulario.id,
      titulo: '',
      codigo: `P${formulario.perguntas.length + 1}`,
      orientacao_resposta: '',
      ordem: formulario.perguntas.length + 1,
      obrigatoria: false,
      sub_pergunta: false,
      tipo_pergunta: 'texto_livre',
      opcoes: [],
    }

    setFormulario((prev) => ({
      ...prev,
      perguntas: [...prev.perguntas, newPergunta],
    }))
  }

  const updatePergunta = (id: string, updates: Partial<Pergunta>) => {
    setFormulario((prev) => ({
      ...prev,
      perguntas: prev.perguntas.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }))
  }

  const deletePergunta = (id: string) => {
    setFormulario((prev) => ({
      ...prev,
      perguntas: prev.perguntas.filter((p) => p.id !== id),
    }))
  }

  const reorderPerguntas = (startIndex: number, endIndex: number) => {
    setFormulario((prev) => {
      const newPerguntas = [...prev.perguntas]
      const [removed] = newPerguntas.splice(startIndex, 1)
      newPerguntas.splice(endIndex, 0, removed)

      // Update ordem
      return {
        ...prev,
        perguntas: newPerguntas.map((p, index) => ({ ...p, ordem: index + 1 })),
      }
    })
  }

  return (
    <FormContext.Provider
      value={{
        formulario,
        setFormulario,
        updateFormulario,
        addPergunta,
        updatePergunta,
        deletePergunta,
        reorderPerguntas,
      }}
    >
      {children}
    </FormContext.Provider>
  )
}
