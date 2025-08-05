'use client'

import { useState } from 'react'
import { FormBuilder } from '@/components/form-builder'
import { FormPreview } from '@/components/form-preview'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Eye, Edit3 } from 'lucide-react'
import { FormProvider } from '@/context/form-context'

export default function Page() {
  const [activeTab, setActiveTab] = useState('builder')

  return (
    <FormProvider>
      <div className="min-h-screen bg-gray-50 px-2">
        <div className="container mx-auto py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Criador de Formulários Dinâmicos
            </h1>
            <p className="text-gray-600">
              Crie formulários personalizados com diferentes tipos de perguntas
            </p>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="builder" className="flex items-center gap-2">
                <Edit3 className="h-4 w-4" />
                Editor
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Visualização
              </TabsTrigger>
            </TabsList>

            <TabsContent value="builder">
              <FormBuilder />
            </TabsContent>

            <TabsContent value="preview">
              <FormPreview />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </FormProvider>
  )
}
