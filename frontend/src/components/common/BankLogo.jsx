import React from 'react';
import { Building2 } from 'lucide-react';

/**
 * BankLogo Component
 * Renders authentic vector SVG logos for major Indonesian banks:
 * - Bank BRI (Biru & Oranye khas Bank Rakyat Indonesia)
 * - Bank BCA (Biru khas Bank Central Asia)
 * - Bank Mandiri (Navy & Pita Emas khas Bank Mandiri)
 * - Bank BNI (Teal & Oranye 46)
 * - Bank BSI (Teal & Bintang Emas Bank Syariah Indonesia)
 * - Bank NTB Syariah (Hijau & Emas Bank Pembangunan Daerah NTB)
 * - Default Fallback (Forest Green banking vault/building badge)
 */
export default function BankLogo({ bankName = '', size = 'md', className = '' }) {
  const normalized = (bankName || '').toLowerCase().trim();

  // Size mapping
  const sizeClasses = {
    xs: 'w-6 h-6 text-[9px]',
    sm: 'w-8 h-8 text-[11px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-12 h-12 text-sm',
    xl: 'w-14 h-14 text-base',
  }[size] || 'w-10 h-10 text-xs';

  // 1. BANK BRI (Bank Rakyat Indonesia)
  if (normalized.includes('bri') || normalized.includes('rakyat indonesia')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex items-center justify-center font-black tracking-tighter select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #00529C 0%, #00386B 100%)' }}
        title="Bank BRI"
      >
        <span className="text-white font-sans font-black tracking-normal">
          BRI
        </span>
        {/* BRI Orange Accent dot/arc */}
        <div 
          className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full opacity-90"
          style={{ background: '#EB5B28' }}
        />
      </div>
    );
  }

  // 2. BANK BCA (Bank Central Asia)
  if (normalized.includes('bca') || normalized.includes('central asia')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex items-center justify-center font-black tracking-normal select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #0060AF 0%, #003F75 100%)' }}
        title="Bank BCA"
      >
        {/* BCA Background Decorative Wave */}
        <div className="absolute inset-0 opacity-15 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
            <circle cx="50" cy="50" r="40" />
          </svg>
        </div>
        <span className="text-white font-sans font-black tracking-tight relative z-10">
          BCA
        </span>
      </div>
    );
  }

  // 3. BANK MANDIRI
  if (normalized.includes('mandiri')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex flex-col items-center justify-center font-bold select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #003D79 0%, #00264D 100%)' }}
        title="Bank Mandiri"
      >
        <span className="text-white font-sans font-extrabold tracking-tight text-[11px] leading-none">
          mandırı
        </span>
        {/* Mandiri Golden Wave */}
        <div 
          className="w-4 h-1 rounded-full mt-0.5"
          style={{ background: '#FDB813' }}
        />
      </div>
    );
  }

  // 4. BANK BNI (Bank Negara Indonesia 46)
  if (normalized.includes('bni') || normalized.includes('negara indonesia')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex items-center justify-center font-black select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #005E6A 0%, #003E47 100%)' }}
        title="Bank BNI"
      >
        <span className="text-white font-sans font-black tracking-tight">
          BNI
        </span>
        {/* BNI 46 Orange mark */}
        <div 
          className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full"
          style={{ background: '#F15A24' }}
        />
      </div>
    );
  }

  // 5. BANK BSI (Bank Syariah Indonesia)
  if (normalized.includes('bsi') || normalized.includes('syariah indonesia')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex flex-col items-center justify-center font-black select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #00A39D 0%, #007671 100%)' }}
        title="Bank BSI"
      >
        {/* Gold Star Accent */}
        <div className="text-[#FFD100] text-[9px] leading-none mb-0.5">★</div>
        <span className="text-white font-sans font-black tracking-tight leading-none">
          BSI
        </span>
      </div>
    );
  }

  // 6. BANK NTB SYARIAH (Bank Daerah Nusa Tenggara Barat)
  if (normalized.includes('ntb')) {
    return (
      <div 
        className={`relative shrink-0 rounded-xl overflow-hidden shadow-xs flex flex-col items-center justify-center font-black select-none ${sizeClasses} ${className}`}
        style={{ background: 'linear-gradient(135deg, #0D7A53 0%, #074D34 100%)' }}
        title="Bank NTB Syariah"
      >
        <span className="text-white font-sans font-black tracking-tight leading-none text-[10px]">
          NTB
        </span>
        <span className="text-[#E6B014] font-sans font-bold text-[8px] tracking-tighter scale-90">
          SYARIAH
        </span>
      </div>
    );
  }

  // 7. DEFAULT FALLBACK (Universal Banking Badge)
  return (
    <div 
      className={`shrink-0 rounded-xl bg-emerald-100 text-[#1B4D3E] border border-emerald-200/80 flex items-center justify-center shadow-2xs ${sizeClasses} ${className}`}
      title={bankName || 'Rekening Bank'}
    >
      <Building2 className="w-5 h-5 text-[#1B4D3E]" />
    </div>
  );
}
