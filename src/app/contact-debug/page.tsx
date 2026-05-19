'use client'

import { useState } from 'react'

export default function ContactDebugPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [logs, setLogs] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const addLog = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    const timestamp = new Date().toLocaleTimeString()
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'
    setLogs(prev => [...prev, `[${timestamp}] ${icon} ${message}`])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setLogs([])
    setStatus('idle')

    addLog('جاري بدء الإرسال...', 'info')
    addLog(`البيانات: ${JSON.stringify(formData)}`, 'info')

    // Validate
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      addLog('❌ خطأ: جميع الحقول مطلوبة', 'error')
      setStatus('error')
      setIsSubmitting(false)
      return
    }

    try {
      addLog('جاري الاتصال بـ /api/contact...', 'info')

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      addLog(`تم استلام الرد: Status ${response.status}`, 'info')
      addLog(`Response OK: ${response.ok}`, 'info')

      let result
      try {
        result = await response.json()
        addLog(`الرد: ${JSON.stringify(result)}`, 'info')
      } catch (jsonError) {
        addLog(`❌ خطأ في قراءة الرد: ${jsonError}`, 'error')
        setStatus('error')
        setIsSubmitting(false)
        return
      }

      if (response.ok) {
        addLog('✅ تم الإرسال بنجاح!', 'success')
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        addLog(`❌ خطأ من السيرفر: ${result.error || 'Unknown error'}`, 'error')
        setStatus('error')
      }
    } catch (error) {
      addLog(`❌ حدث خطأ: ${error instanceof Error ? error.message : 'Unknown error'}`, 'error')
      setStatus('error')
    } finally {
      setIsSubmitting(false)
      addLog('=== انتهى الإرسال ===', 'info')
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-[#D4A373] mb-6 text-center">🔍 صفحة تصحيح الفورم</h1>

        <div className="bg-[#111827]/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-[#CBD5E1]">فورم الاتصال</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">الاسم *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="أدخل اسمك"
                className="w-full px-4 py-3 bg-[#0B1120] border border-white/10 rounded-xl text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">الإيميل *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-[#0B1120] border border-white/10 rounded-xl text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">الموضوع *</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="موضوع الرسالة"
                className="w-full px-4 py-3 bg-[#0B1120] border border-white/10 rounded-xl text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#CBD5E1] mb-2">الرسالة *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="اكتب رسالتك هنا..."
                rows={5}
                className="w-full px-4 py-3 bg-[#0B1120] border border-white/10 rounded-xl text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#D4A373]/50 focus:outline-none resize-none"
                required
              />
            </div>

            {status === 'success' && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-300">
                ✅ تم الإرسال بنجاح! تحقق من إيميلك.
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-300">
                ❌ حدث خطأ! راجع السجلات بالأسفل.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-[#D4A373] to-[#C89B6D] hover:from-[#C89B6D] hover:to-[#B8895E] text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02]"
            >
              {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </button>
          </form>
        </div>

        <div className="bg-[#111827]/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-[#CBD5E1] flex items-center gap-2">
            📋 سجل العمليات (Logs)
            <button
              onClick={() => setLogs([])}
              className="text-xs px-3 py-1 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
            >
              مسح
            </button>
          </h2>

          <div className="bg-black/30 rounded-xl p-4 max-h-96 overflow-y-auto font-mono text-sm space-y-1">
            {logs.length === 0 ? (
              <div className="text-[#64748B] text-center py-8">
                لم تبدأ أي عملية بعد. املأ الفورم واضغط "إرسال".
              </div>
            ) : (
              logs.map((log, index) => (
                <div
                  key={index}
                  className={`py-1 px-2 rounded ${
                    log.includes('✅') ? 'text-emerald-400 bg-emerald-500/5' :
                    log.includes('❌') ? 'text-red-400 bg-red-500/5' :
                    'text-[#CBD5E1]'
                  }`}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-[#D4A373] hover:text-[#C89B6D] underline"
          >
            العودة للصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  )
}
