'use client'

import FormButton from '@/components/common/form-button'
import { Card } from '@/components/ui/card'
import { languages } from '@/lib/data'
import { Select, SelectItem } from '@nextui-org/select'
import { Input, Textarea } from '@nextui-org/input'
import React, { useRef, useState } from 'react'
import { createTemplate } from '@/actions/template'
import { useFormState } from 'react-dom'
import { Button } from '@nextui-org/button'
import { Modal, ModalContent, ModalHeader, ModalBody, useDisclosure } from '@nextui-org/modal'

type Template = {
  id: string
  name: string
  templateText: string | null
}

interface Props {
  templates: Template[]
}

const TemplatesSettings = ({ templates }: Props) => {
  const [templateFormState, createTemplateAction] = useFormState(createTemplate, {
    errors: {}
  })
  const { isOpen, onOpen, onOpenChange } = useDisclosure()
  const [activeTemplate, setActiveTemplate] = useState<Template | null>(null)

  const refForm = useRef<HTMLFormElement>(null)

  if (Object.keys(templateFormState?.errors || {}).length === 0) {
    refForm.current?.reset()
  }

  const templateTextHandler = (template: Template) => {
    setActiveTemplate(template)
    onOpen()
  }

  return (
    <section className="mt-10">
      <h1 className="text-slate-800 dark:text-slate-300 text-2xl">Create Template</h1>
      <Card className="p-5 md:p-7 mt-1 flex flex-col gap-3">
        <form ref={refForm} action={createTemplateAction} className="p-5 border rounded">
          <h2 className="mb-3 text-lg text-slate-800 dark:text-slate-300">Template details</h2>
          <div className="flex flex-col my-5">
            <Input
              label="Name"
              name="name"
              minLength={1}
              maxLength={20}
              isInvalid={!!templateFormState?.errors.name}
              errorMessage={templateFormState?.errors.name?.[0]}
              labelPlacement="outside"
              placeholder="SOAP"
            />
          </div>
          <div className="flex flex-col my-5">
            <Select
              label="Select language"
              name="language"
              fullWidth
              defaultSelectedKeys={['en']}
              labelPlacement="outside"
              className="max-w-xs"
              isInvalid={!!templateFormState?.errors.language}
              errorMessage={templateFormState?.errors.language?.[0]}
            >
              {languages.map(lang => (
                <SelectItem key={lang}>{lang}</SelectItem>
              ))}
            </Select>
          </div>
          <Textarea
            label="Template"
            placeholder="Your template goes here"
            name="template"
            labelPlacement="outside"
            isInvalid={!!templateFormState?.errors.template}
            errorMessage={templateFormState?.errors.template?.[0]}
            minRows={50}
            fullWidth
          />
          <div className="mt-5">
            <FormButton>Save Template</FormButton>
          </div>
        </form>
      </Card>

      <h1 className="text-slate-800 dark:text-slate-300 text-2xl mt-10">Your Templates</h1>
      <Card className="px-5 py-3 md:p-7 mt-1 flex flex-wrap gap-3">
        {templates.map(template => (
          <>
            <Button
              key={template.id}
              variant="bordered"
              onClick={() => templateTextHandler(template)}
              className="py-2 px-4 border rounded flex justify-between items-center"
            >
              <h1>{template.name}</h1>
            </Button>
            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
              <ModalContent>
                <ModalHeader>{activeTemplate?.name}</ModalHeader>
                <ModalBody>
                  <p>{activeTemplate?.templateText}</p>
                </ModalBody>
                {/* <ModalFooter className='justify-between'>
                  <form className="">
                    <div className="flex gap-1">
                      <Input placeholder='Template Name' variant='bordered'/>
                      <FormButton color='danger'>Delete</FormButton>
                    </div>
                  </form>
                </ModalFooter> */}
              </ModalContent>
            </Modal>
          </>
        ))}
      </Card>
    </section>
  )
}

export default TemplatesSettings
