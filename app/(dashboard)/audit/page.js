'use client'

import TokenAudit from '@/app/components/tools/TokenAudit'

export default function AuditPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Auditoria de Tokens</h2>
        <p className="text-surface-500 mt-1">Monitore o uso de tokens e custos da sua conta</p>
      </div>
      <TokenAudit />
    </div>
  )
}
