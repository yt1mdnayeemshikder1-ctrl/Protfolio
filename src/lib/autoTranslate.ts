import { useEffect, useState } from 'react'
import type { SupportedLang } from '../data/translations'

const CACHE_KEY = 'ns-tr-v1'
const BENGALI_RE = /[\u0980-\u09FF]/

// Persistent cache so each string is translated once per language on a visitor's browser
const memoryCache = new Map<string, string>()
let cacheLoaded = false

function ensureCacheLoaded() {
  if (cacheLoaded || typeof window === 'undefined') return
  cacheLoaded = true
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as Record<string, string>
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string') memoryCache.set(k, v)
    }
  } catch {
    // Ignore storage read errors
  }
}

function saveCache() {
  if (typeof window === 'undefined') return
  try {
    const entries = Array.from(memoryCache.entries()).slice(-300)
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(Object.fromEntries(entries)))
  } catch {
    // Ignore quota errors
  }
}

export function detectSourceLang(text: string): 'bn' | 'en' {
  return BENGALI_RE.test(text) ? 'bn' : 'en'
}

// Split long paragraphs under MyMemory's ~500-char query limit
function chunkText(text: string, maxLen = 420): string[] {
  if (text.length <= maxLen) return [text]
  const sentences = text.match(/[^.!?\n।]+[.!?\n।]*\s*/g) ?? [text]
  const chunks: string[] = []
  let current = ''
  for (const part of sentences) {
    if ((current + part).length <= maxLen) {
      current += part
    } else {
      if (current.trim()) chunks.push(current.trim())
      if (part.length <= maxLen) {
        current = part
      } else {
        for (let i = 0; i < part.length; i += maxLen) {
          chunks.push(part.slice(i, i + maxLen))
        }
        current = ''
      }
    }
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

async function fetchTranslatedChunk(
  chunk: string,
  source: 'bn' | 'en',
  target: SupportedLang
): Promise<string> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    chunk
  )}&langpair=${source}|${target}`
  const res = await fetch(url)
  if (!res.ok) return chunk
  const data = (await res.json()) as {
    responseStatus?: number
    responseData?: { translatedText?: string }
  }
  const translated = data.responseData?.translatedText?.trim()
  if (!translated || (data.responseStatus && data.responseStatus >= 400)) {
    return chunk
  }
  return translated
}

export async function translateText(text: string, targetLang: SupportedLang): Promise<string> {
  const trimmed = text.trim()
  if (!trimmed) return text

  const source = detectSourceLang(trimmed)
  if (source === targetLang) return text

  ensureCacheLoaded()
  const key = `${source}|${targetLang}|${trimmed}`
  const cached = memoryCache.get(key)
  if (cached) return cached

  try {
    const chunks = chunkText(trimmed)
    const parts: string[] = []
    for (const chunk of chunks) {
      parts.push(await fetchTranslatedChunk(chunk, source, targetLang))
    }
    const result = parts.join(' ').trim() || text
    memoryCache.set(key, result)
    saveCache()
    return result
  } catch {
    return text
  }
}

function getCachedOrOriginal(texts: string[], targetLang: SupportedLang): string[] {
  ensureCacheLoaded()
  return texts.map((txt) => {
    const t = txt.trim()
    if (!t) return txt
    const src = detectSourceLang(t)
    if (src === targetLang) return txt
    return memoryCache.get(`${src}|${targetLang}|${t}`) ?? txt
  })
}

export function useTranslatedStrings(
  sourceTexts: string[],
  targetLang: SupportedLang,
  enabled: boolean
): string[] {
  const signature = `${targetLang}::${enabled ? '1' : '0'}::${sourceTexts.join('\u0001')}`
  const [state, setState] = useState<{ signature: string; values: string[] }>(() => ({
    signature,
    values: sourceTexts,
  }))

  useEffect(() => {
    if (!enabled || sourceTexts.length === 0) return

    ensureCacheLoaded()
    const needsFetch = sourceTexts.some((txt) => {
      const t = txt.trim()
      if (!t) return false
      const src = detectSourceLang(t)
      return src !== targetLang && !memoryCache.has(`${src}|${targetLang}|${t}`)
    })
    if (!needsFetch) return

    let cancelled = false
    Promise.all(sourceTexts.map((txt) => translateText(txt, targetLang))).then((translated) => {
      if (!cancelled) {
        setState({ signature, values: translated })
      }
    })

    return () => {
      cancelled = true
    }
    // signature captures targetLang, enabled, and all text contents deterministically
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature])

  if (!enabled) return sourceTexts
  if (state.signature === signature) return state.values
  return getCachedOrOriginal(sourceTexts, targetLang)
}
