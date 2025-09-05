import React, {useState, useEffect} from 'react'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import LanguageSelector from './components/LanguageSelector'

export default function App(){
  const { t } = useTranslation()
  const [status, setStatus] = useState(t('status.checking'))

  useEffect(()=>{
    const base = import.meta.env.VITE_API_URL || 'http://localhost:8000'
    axios.get(base + '/health')
      .then(r=> setStatus(t('status.ok')))
      .catch(e=> setStatus(t('status.error')))
  },[])

  return (
    <div style={{fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto', padding: 20}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>{t('title')}</h1>
        <LanguageSelector />
      </header>
      <main style={{marginTop:20}}>
        <p>{t('welcome')}</p>
        <div style={{marginTop:16, padding:12, border:'1px solid #ddd', borderRadius:8}}>
          <strong>{t('backendStatus')}:</strong>
          <div style={{marginTop:8}}>{status}</div>
        </div>
        <div style={{marginTop:20}}>
          <a href="/dashboard" style={{padding: '8px 12px', background:'#0ea5a4', color:'#fff', borderRadius:6, textDecoration:'none'}}>{t('continue')}</a>
        </div>
      </main>
    </div>
  )
}
