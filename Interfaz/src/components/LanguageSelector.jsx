import React from 'react'
import { useTranslation } from 'react-i18next'

export default function LanguageSelector(){
  const { i18n } = useTranslation()
  const change = (e) => { i18n.changeLanguage(e.target.value) }
  return (
    <select onChange={change} value={i18n.language} aria-label="Select language">
      <option value="es">Español</option>
      <option value="en">English</option>
      <option value="pt">Português</option>
    </select>
  )
}
