'use client'

import { useState } from 'react'
import { Dumbbell, Sparkles, Copy, Check, Loader2 } from 'lucide-react'

interface GeneratedContent {
  platform: string
  content: string
  hashtags: string[]
  studyReference: string
}

export default function Home() {
  const [topic, setTopic] = useState('')
  const [platform, setPlatform] = useState('instagram')
  const [loading, setLoading] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!topic.trim()) return

    setLoading(true)
    setGeneratedContent(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, platform }),
      })

      if (!response.ok) throw new Error('Error al generar contenido')

      const data = await response.json()
      setGeneratedContent(data)
    } catch (error) {
      console.error('Error:', error)
      alert('Hubo un error al generar el contenido. Por favor intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    if (!generatedContent) return

    const fullText = `${generatedContent.content}\n\n${generatedContent.hashtags.join(' ')}\n\n📚 Referencia: ${generatedContent.studyReference}`

    navigator.clipboard.writeText(fullText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Dumbbell className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Agente de Contenido Gym
            </h1>
          </div>
          <p className="text-purple-200 text-lg">
            Genera contenido para redes sociales basado en estudios científicos
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl mb-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="topic" className="block text-white font-semibold mb-2">
                Tema o pregunta
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ej: ¿Cuántas series son óptimas para hipertrofia?"
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-purple-200 border border-purple-300/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>

            <div>
              <label htmlFor="platform" className="block text-white font-semibold mb-2">
                Plataforma
              </label>
              <select
                id="platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-purple-300/30 focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="instagram" className="bg-slate-800">Instagram</option>
                <option value="twitter" className="bg-slate-800">Twitter/X</option>
                <option value="tiktok" className="bg-slate-800">TikTok</option>
                <option value="facebook" className="bg-slate-800">Facebook</option>
              </select>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 rounded-lg hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generando contenido...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generar Contenido
                </>
              )}
            </button>
          </div>
        </div>

        {/* Generated Content */}
        {generatedContent && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-yellow-400" />
                Contenido Generado
              </h2>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar
                  </>
                )}
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-purple-300 font-semibold mb-2 uppercase text-sm">
                  Contenido Principal
                </h3>
                <p className="text-white text-lg leading-relaxed whitespace-pre-wrap">
                  {generatedContent.content}
                </p>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-purple-300 font-semibold mb-2 uppercase text-sm">
                  Hashtags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {generatedContent.hashtags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="text-purple-300 font-semibold mb-2 uppercase text-sm">
                  📚 Referencia Científica
                </h3>
                <p className="text-white text-sm leading-relaxed">
                  {generatedContent.studyReference}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-purple-300 text-sm">
          <p>Contenido generado con IA basado en investigación científica</p>
        </div>
      </div>
    </main>
  )
}
