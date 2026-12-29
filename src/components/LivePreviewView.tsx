import React, { useState } from 'react';
import { ExternalLink, RefreshCw, Monitor, Smartphone, Globe } from 'lucide-react';

interface LivePreviewViewProps {
  url: string;
  title: string;
}

export const LivePreviewView: React.FC<LivePreviewViewProps> = ({ url, title }) => {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [key, setKey] = useState(0);
  const [iframeError, setIframeError] = useState(false);

  const handleRefresh = () => {
    setKey((prev) => prev + 1);
    setIframeError(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#E3ECEA] text-[#182026] shadow-sm">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-[#182026] uppercase tracking-wider">
            Aperçu Interactif en Direct
          </span>
          <span className="text-xs text-[#629F96] font-medium">· Application Web en Ligne</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-[#F2F8F7] border border-[#DCE7E5]">
            <button
              onClick={() => setDevice('desktop')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                device === 'desktop'
                  ? 'bg-white text-[#629F96] shadow-sm'
                  : 'text-[#55626B] hover:text-[#182026]'
              }`}
              title="Vue Bureau"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bureau</span>
            </button>
            <button
              onClick={() => setDevice('mobile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                device === 'mobile'
                  ? 'bg-white text-[#629F96] shadow-sm'
                  : 'text-[#55626B] hover:text-[#182026]'
              }`}
              title="Vue Mobile"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          <button
            onClick={handleRefresh}
            className="p-2 rounded-xl bg-[#F7FAF9] border border-[#DCE7E5] text-[#55626B] hover:text-[#629F96] hover:border-[#629F96] transition-all cursor-pointer"
            title="Recharger l'aperçu"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <span>Ouvrir le Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="relative w-full rounded-2xl bg-[#F7FAF9] border border-[#E3ECEA] overflow-hidden flex justify-center items-center py-4 px-2 min-h-[500px]">
        <div
          className={`transition-all duration-300 w-full ${
            device === 'mobile'
              ? 'max-w-[395px] h-[720px] rounded-[36px] border-[8px] border-[#182026] shadow-2xl overflow-hidden bg-white'
              : 'w-full h-[650px] rounded-xl overflow-hidden bg-white border border-[#E3ECEA]'
          }`}
        >
          {!iframeError ? (
            <iframe
              key={key}
              src={url}
              title={`Aperçu en direct - ${title}`}
              className="w-full h-full bg-white border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onError={() => setIframeError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4 bg-white">
              <Globe className="w-10 h-10 text-[#629F96]" />
              <h4 className="text-xl font-bold text-[#182026]">Vue Web Directe</h4>
              <p className="text-sm text-[#55626B] max-w-md">
                Découvrez la plateforme en ligne sur {url} directement dans un nouvel onglet.
              </p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm inline-flex items-center gap-2"
              >
                <span>Ouvrir {url}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
