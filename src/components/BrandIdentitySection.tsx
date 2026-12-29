import React, { useState } from 'react';
import { Palette, Type, Feather, PenTool, Copy, Check, Info, Box } from 'lucide-react';
import { ColorSwatch, TypographySpec, BrandSpecs } from '../types';
import { useLanguage } from './LanguageContext';

interface BrandIdentitySectionProps {
  colorPalette?: ColorSwatch[];
  typography?: TypographySpec;
  brandSpecs?: BrandSpecs;
}

export const BrandIdentitySection: React.FC<BrandIdentitySectionProps> = ({
  colorPalette,
  typography,
  brandSpecs,
}) => {
  const { language } = useLanguage();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  if (!colorPalette && !typography && !brandSpecs) return null;

  return (
    <div className="space-y-8 pt-4">
      <div className="flex items-center gap-3 border-b border-[#E3ECEA] pb-4">
        <PenTool className="w-5 h-5 text-[#629F96]" />
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#182026]">
            {language === 'ar' ? 'مواصفات الهوية البصرية ونظام التصميم' : language === 'fr' ? 'Charte Graphique & Design System' : 'Brand Identity & Design System Specs'}
          </h2>
          <p className="text-xs text-[#64717A] font-medium">
            {language === 'ar' ? 'دليل الهوية · لوحة الألوان · الخطوط' : 'Charte Graphique · Palette de Couleurs · Typographie'}
          </p>
        </div>
      </div>

      {colorPalette && colorPalette.length > 0 && (
        <div className="space-y-4 p-6 sm:p-8 rounded-3xl bg-white border border-[#E3ECEA] shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#182026] flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#629F96]" />
              {language === 'ar' ? 'لوحة الألوان المتناسقة' : 'Palette de Couleurs'}
            </h3>
            <span className="text-xs font-medium text-[#629F96]">
              {colorPalette.length} {language === 'ar' ? 'تدرجات' : 'Nuances'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 pt-2">
            {colorPalette.map((swatch, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden bg-[#F8FBFA] border border-[#E3ECEA] hover:border-[#629F96] transition-all p-3 space-y-3"
              >
                <div
                  className="w-full h-24 rounded-xl border border-[#DCE7E5] flex items-center justify-center relative shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <button
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="opacity-0 group-hover:opacity-100 px-2.5 py-1 rounded-full bg-white/90 text-[#182026] text-[10px] font-mono font-semibold flex items-center gap-1 transition-opacity shadow-sm cursor-pointer"
                    title="Copier le code HEX"
                  >
                    {copiedHex === swatch.hex ? (
                      <>
                        <Check className="w-3 h-3 text-[#629F96]" />
                        <span>COPIÉ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{swatch.hex}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-xs text-[#182026] truncate">
                      {swatch.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#629F96] font-semibold">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64717A] leading-tight">
                    {swatch.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {typography && (
        <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#E3ECEA] shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#182026] flex items-center gap-2">
              <Type className="w-5 h-5 text-[#629F96]" />
              Typographie &amp; Hiérarchie
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2.5">
              <span className="text-xs font-semibold text-[#629F96] block">01. Titres d&apos;Affichage</span>
              <p className="text-xl font-bold text-[#182026]">{typography.displayFont}</p>
              <p className="text-xs text-[#55626B] leading-relaxed">{typography.displayUsage}</p>
              {typography.sampleText && (
                <p className="text-xs italic text-[#629F96] pt-2 border-t border-[#E3ECEA]">
                  &laquo;&nbsp;{typography.sampleText}&nbsp;&raquo;
                </p>
              )}
            </div>

            {typography.arabicFont && (
              <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2.5">
                <span className="text-xs font-semibold text-[#629F96] block">02. Calligraphie Arabe</span>
                <p className="text-xl font-bold text-[#182026]">{typography.arabicFont}</p>
                <p className="text-xs text-[#55626B] leading-relaxed">{typography.arabicUsage}</p>
                {typography.arabicSampleText && (
                  <p className="text-sm text-[#4E8A81] text-right font-bold pt-2 border-t border-[#E3ECEA]">
                    &laquo;&nbsp;{typography.arabicSampleText}&nbsp;&raquo;
                  </p>
                )}
              </div>
            )}

            <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2.5">
              <span className="text-xs font-semibold text-[#629F96] block">03. Corps de Texte &amp; UI</span>
              <p className="text-xl font-bold text-[#182026]">{typography.bodyFont}</p>
              <p className="text-xs text-[#55626B] leading-relaxed">{typography.bodyUsage}</p>
              <p className="text-xs tracking-wider text-[#55626B] pt-2 border-t border-[#E3ECEA]">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
              </p>
            </div>
          </div>
        </div>
      )}

      {brandSpecs?.scentPyramid && (
        <div className="space-y-6 p-6 sm:p-8 rounded-3xl bg-white border border-[#E3ECEA] shadow-sm">
          <h3 className="text-lg font-bold text-[#182026] flex items-center gap-2">
            <Feather className="w-5 h-5 text-[#629F96]" />
            Pyramide Olfactive
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2">
              <span className="text-xs font-bold text-[#629F96] block">01. Notes de Tête</span>
              <h4 className="text-base font-bold text-[#182026]">Première Impression</h4>
              <ul className="space-y-1.5 text-sm text-[#55626B]">
                {brandSpecs.scentPyramid.top.map((note, idx) => (
                  <li key={idx}>· {note}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2">
              <span className="text-xs font-bold text-[#629F96] block">02. Notes de Cœur</span>
              <h4 className="text-base font-bold text-[#182026]">L&apos;Essence Centrale</h4>
              <ul className="space-y-1.5 text-sm text-[#55626B]">
                {brandSpecs.scentPyramid.heart.map((note, idx) => (
                  <li key={idx}>· {note}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8FBFA] border border-[#E3ECEA] space-y-2">
              <span className="text-xs font-bold text-[#629F96] block">03. Notes de Fond</span>
              <h4 className="text-base font-bold text-[#182026]">Sillage Durable &amp; Oud</h4>
              <ul className="space-y-1.5 text-sm text-[#55626B]">
                {brandSpecs.scentPyramid.base.map((note, idx) => (
                  <li key={idx}>· {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {brandSpecs && (brandSpecs.logoConcept || brandSpecs.packagingSpecs) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brandSpecs.logoConcept && (
            <div className="p-6 rounded-3xl bg-white border border-[#E3ECEA] space-y-2.5">
              <h4 className="text-base font-bold text-[#182026] flex items-center gap-2">
                <Info className="w-4 h-4 text-[#629F96]" />
                Concept du Logo &amp; Monogramme
              </h4>
              <p className="text-sm text-[#55626B] leading-relaxed">{brandSpecs.logoConcept}</p>
            </div>
          )}

          {brandSpecs.packagingSpecs && (
            <div className="p-6 rounded-3xl bg-white border border-[#E3ECEA] space-y-2.5">
              <h4 className="text-base font-bold text-[#182026] flex items-center gap-2">
                <Box className="w-4 h-4 text-[#629F96]" />
                Spécifications Packaging &amp; Flacon
              </h4>
              <p className="text-sm text-[#55626B] leading-relaxed">{brandSpecs.packagingSpecs}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
