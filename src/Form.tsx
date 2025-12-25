import { createContext, useContext, useEffect, useState } from 'react'
import React from 'react'

type FormContextType = {
  field: Record<string, string>
  updateField: (id: string, value: string) => void
}

const FormContext = createContext<FormContextType | undefined>(undefined)

type FormProps = {
  setFormData: (data: Record<string, string>) => void
  children: React.ReactNode
}

export const Form = ({ children, setFormData }: FormProps) => {
  const [field, setField] = useState({})

  const updateField = (id: string, value: string) => {
    setField((prev) => {
      const newFields = { ...prev, [id]: value }
      return newFields
    })
  }

  useEffect(() => {
    setFormData(field)
  }, [setFormData, field])

  const contextValue = { field, updateField }

  return (
    <FormContext.Provider value={contextValue}>{children}</FormContext.Provider>
  )
}

export const useFormContext = () => {
  const context = useContext(FormContext)
  if (!context) {
    throw new Error(
      'useFormContext должен использоваться внутри компонента Form'
    )
  }
  return context
}

type InputProps = {
  id: string
  placeholder: string
}

export const Input = ({ id, placeholder }: InputProps) => {
  const { field, updateField } = useFormContext()
  const value = field[id] || ''

  return (
    <input
      value={value}
      onChange={(e) => updateField(id, e.target.value)}
      placeholder={placeholder}
    />
  )
}

type ButtonProps = {
  onClick: () => void
  children: React.ReactNode
}

export const Button = ({ onClick, children }: ButtonProps) => {
  return <button onClick={onClick}>{children}</button>
}

type RowProps = {
  children: React.ReactNode
}
export const Row = ({ children }: RowProps) => {
  return <div className="row">{children}</div>
}

Form.Input = Input
Form.Button = Button
Form.Row = Row
