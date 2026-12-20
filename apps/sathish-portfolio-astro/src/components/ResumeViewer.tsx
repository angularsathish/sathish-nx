// src/components/ResumeViewer.tsx
import React, { useState, useEffect, useRef } from 'react';
import { pdf } from '@react-pdf/renderer';
import ResumePDF from './ResumePDF';
import ResumePDF2Page from './ResumePDF2Page';
import type { SidebarTheme } from './ResumePDF2Page';
import ResumeMobileView from './ResumeMobileView';

type TemplateType = '1-page' | '2-page';

const RESUME_NATURAL_W = 794;

function ScaledPreview({ children }: { children: React.ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ scale: 1, h: 0 });

  useEffect(() => {
    const update = () => {
      if (!outerRef.current || !innerRef.current) return;
      const aw = outerRef.current.clientWidth;
      const s = aw >= RESUME_NATURAL_W ? 1 : aw / RESUME_NATURAL_W;
      setState({ scale: s, h: Math.round(innerRef.current.scrollHeight * s) });
    };
    update();
    const ro = new ResizeObserver(update);
    if (outerRef.current) ro.observe(outerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outerRef} style={{ width: '100%', overflow: 'hidden', height: state.h || 'auto',
      display: 'flex', justifyContent: 'center' }}>
      <div
        ref={innerRef}
        style={{ width: RESUME_NATURAL_W, flexShrink: 0,
          transformOrigin: 'top center', transform: `scale(${state.scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

const SIDEBAR_OPTIONS: { theme: SidebarTheme; bg: string; label: string }[] = [
  { theme: 'green', bg: '#065f46', label: 'Forest Green' },
  { theme: 'navy',  bg: '#0f2d52', label: 'Deep Navy'    },
  { theme: 'slate', bg: '#1e293b', label: 'Dark Slate'   },
];

const ResumeViewer = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('1-page');
  const [sidebarTheme, setSidebarTheme] = useState<SidebarTheme>('green');
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePdfBlob = async (template: TemplateType, theme: SidebarTheme = sidebarTheme) => {
    setIsGenerating(true);
    try {
      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
      const pdfComponent = template === '1-page'
        ? <ResumePDF />
        : <ResumePDF2Page sidebarTheme={theme} />;
      const blob = await pdf(pdfComponent).toBlob();
      setPdfBlobUrl(URL.createObjectURL(blob));
    } catch (error) {
      console.error('Error generating PDF blob:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    generatePdfBlob('1-page');
    return () => { if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl); };
  }, []);

  const handleTemplateChange = (template: TemplateType) => {
    setSelectedTemplate(template);
    generatePdfBlob(template, sidebarTheme);
  };

  const handleThemeChange = (theme: SidebarTheme) => {
    setSidebarTheme(theme);
    if (selectedTemplate === '2-page') generatePdfBlob('2-page', theme);
  };

  if (!isMounted) return null;

  /* helper: sidebar preview bg based on current sidebarTheme */
  const sbBg = SIDEBAR_OPTIONS.find(o => o.theme === sidebarTheme)!.bg;
  const sbFill = sidebarTheme === 'navy' ? '#60a5fa' : sidebarTheme === 'slate' ? '#10b981' : '#34d399';

  return (
    <section className="mt-10 py-12 sm:py-16 lg:py-20" style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16" data-sr>
          <span className="section-label">Resume</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            My <span style={{ color: 'var(--accent)' }}>Resume</span>
          </h2>
          <p className="text-sm sm:text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            View and download my professional resume in two formats
          </p>
        </div>

        {/* Template Selection */}
        <div className="mb-6">
          <h3 className="text-sm sm:text-base font-semibold mb-3 text-center" style={{ color: 'var(--text)' }}>
            Choose Resume Template
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md sm:max-w-2xl mx-auto">

            {/* Template 1 — Modern Compact */}
            <div
              onClick={() => handleTemplateChange('1-page')}
              className="cursor-pointer rounded-xl transition-all p-3"
              style={{
                border: selectedTemplate === '1-page' ? '2px solid var(--accent)' : '2px solid var(--border)',
                background: selectedTemplate === '1-page' ? 'var(--accent-bg)' : 'var(--bg-card)',
                boxShadow: selectedTemplate === '1-page' ? '0 0 0 3px var(--accent-border)' : 'none',
              }}
            >
              <div className="aspect-[4/5] rounded-lg mb-2 relative overflow-hidden bg-white" style={{ border: '1px solid var(--border)' }}>
                <div className="absolute top-2 left-2 right-2">
                  <div className="h-2.5 rounded-sm mb-0.5" style={{ background: '#059669' }} />
                  <div className="h-1 w-3/4 bg-gray-200 rounded-sm mb-0.5" />
                  <div className="flex gap-1 mb-1.5">
                    {[1,2,3].map(n => <div key={n} className="h-0.5 bg-gray-200 rounded flex-1" />)}
                  </div>
                  <div className="h-0.5 mb-0.5" style={{ background: '#059669' }} />
                  <div className="space-y-0.5 mb-1.5">
                    <div className="h-0.5 bg-gray-200 rounded w-full" />
                    <div className="h-0.5 bg-gray-200 rounded w-5/6" />
                  </div>
                  <div className="h-0.5 mb-0.5" style={{ background: '#059669' }} />
                  <div className="h-1 bg-gray-300 rounded-sm w-3/5 mb-0.5" />
                  <div className="space-y-0.5 mb-1.5 pl-1">
                    <div className="h-0.5 bg-gray-200 rounded" /><div className="h-0.5 bg-gray-200 rounded w-4/5" />
                  </div>
                  <div className="h-1 bg-gray-300 rounded-sm w-3/5 mb-0.5" />
                  <div className="space-y-0.5 mb-1.5 pl-1">
                    <div className="h-0.5 bg-gray-200 rounded" /><div className="h-0.5 bg-gray-200 rounded w-4/5" />
                  </div>
                  <div className="h-0.5 mb-1" style={{ background: '#059669' }} />
                  <div className="grid grid-cols-2 gap-1 mb-1.5">
                    {[0,1,2,3].map(n => (
                      <div key={n} className="rounded-sm p-0.5" style={{ background: '#f0fdf4', border: '0.5px solid #bbf7d0' }}>
                        <div className="h-0.5 bg-gray-400 rounded mb-0.5" /><div className="h-0.5 bg-gray-200 rounded w-4/5" />
                      </div>
                    ))}
                  </div>
                  <div className="h-0.5 mb-1" style={{ background: '#059669' }} />
                  <div className="flex flex-wrap gap-0.5">
                    {[5,4,6,5,4].map((w, i) => <div key={i} className="h-1 rounded-full" style={{ width: `${w * 4}px`, background: '#f0fdf4', border: '0.5px solid #bbf7d0' }} />)}
                  </div>
                </div>
                <div className="absolute bottom-1.5 right-1.5 text-white text-[9px] px-1.5 py-0.5 rounded font-bold" style={{ background: '#059669' }}>1 PAGE</div>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-xs sm:text-sm mb-0.5" style={{ color: 'var(--text)' }}>Modern Compact</h4>
                <p className="text-[10px] sm:text-xs hidden sm:block" style={{ color: 'var(--text-muted)' }}>Clean single-page resume</p>
              </div>
              {selectedTemplate === '1-page' && (
                <div className="mt-2 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    <i className="fas fa-check-circle" /> Selected
                  </span>
                </div>
              )}
            </div>

            {/* Template 2 — Professional Detailed */}
            <div
              onClick={() => handleTemplateChange('2-page')}
              className="cursor-pointer rounded-xl transition-all p-3"
              style={{
                border: selectedTemplate === '2-page' ? '2px solid var(--accent)' : '2px solid var(--border)',
                background: selectedTemplate === '2-page' ? 'var(--accent-bg)' : 'var(--bg-card)',
                boxShadow: selectedTemplate === '2-page' ? '0 0 0 3px var(--accent-border)' : 'none',
              }}
            >
              <div className="aspect-[4/5] rounded-lg mb-2 relative overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                <div className="absolute inset-0 flex">
                  {/* sidebar preview (reflects chosen theme) */}
                  <div className="w-2/5 h-full p-1.5" style={{ background: sbBg }}>
                    <div className="h-2 w-3/4 rounded-sm mb-2" style={{ background: sbFill }} />
                    <div className="h-0.5 mb-1" style={{ background: sbFill }} />
                    <div className="space-y-0.5 mb-2">
                      <div className="h-0.5 rounded w-full" style={{ background: `${sbFill}55` }} />
                      <div className="h-0.5 rounded w-3/4" style={{ background: `${sbFill}55` }} />
                    </div>
                    <div className="h-0.5 mb-1" style={{ background: sbFill }} />
                    {[80,88,90,78,82].map((w, i) => (
                      <div key={i} className="mb-0.5">
                        <div className="h-0.5 rounded-full" style={{ background: `${sbFill}44`, marginBottom: 1 }}>
                          <div className="h-0.5 rounded-full" style={{ width: `${w}%`, background: sbFill }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* content preview */}
                  <div className="w-3/5 h-full p-1.5 bg-white">
                    <div className="h-2 bg-gray-800 rounded-sm w-4/5 mb-0.5" />
                    <div className="h-1 w-1/2 rounded-sm mb-1" style={{ background: '#10b981' }} />
                    <div className="h-0.5 w-1/4 mb-1.5" style={{ background: '#10b981' }} />
                    <div className="h-0.5 mb-0.5" style={{ background: '#10b981' }} />
                    <div className="space-y-0.5 mb-1.5">
                      <div className="h-0.5 bg-gray-200 rounded" /><div className="h-0.5 bg-gray-200 rounded w-5/6" />
                    </div>
                    <div className="h-0.5 mb-0.5" style={{ background: '#10b981' }} />
                    <div className="h-1 bg-gray-300 rounded-sm w-3/4 mb-0.5" />
                    <div className="space-y-0.5 mb-1.5 pl-1">
                      <div className="h-0.5 bg-gray-200 rounded" /><div className="h-0.5 bg-gray-200 rounded w-4/5" />
                    </div>
                    <div className="h-1 bg-gray-300 rounded-sm w-3/4 mb-0.5" />
                    <div className="space-y-0.5 pl-1">
                      <div className="h-0.5 bg-gray-200 rounded" /><div className="h-0.5 bg-gray-200 rounded w-4/5" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-1.5 right-1.5 text-white text-[9px] px-1.5 py-0.5 rounded font-bold" style={{ background: 'var(--accent)' }}>2 PAGES</div>
              </div>
              <div className="text-center">
                <h4 className="font-semibold text-xs sm:text-sm mb-0.5" style={{ color: 'var(--text)' }}>Professional Detailed</h4>
                <p className="text-[10px] sm:text-xs hidden sm:block" style={{ color: 'var(--text-muted)' }}>2-page resume with sidebar</p>
              </div>
              {selectedTemplate === '2-page' && (
                <div className="mt-2 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    <i className="fas fa-check-circle" /> Selected
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar colour picker — only visible when 2-page is selected */}
        {selectedTemplate === '2-page' && (
          <div className="flex justify-center items-center gap-3 mb-6">
            <span className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--text-muted)' }}>Sidebar Style:</span>
            <div className="flex gap-2.5">
              {SIDEBAR_OPTIONS.map(opt => (
                <button
                  key={opt.theme}
                  onClick={() => handleThemeChange(opt.theme)}
                  title={opt.label}
                  className="rounded-full transition-transform hover:scale-110 focus:outline-none"
                  style={{
                    width: 30, height: 30,
                    background: opt.bg,
                    border: sidebarTheme === opt.theme ? '3px solid #fff' : '3px solid transparent',
                    outline: sidebarTheme === opt.theme ? `2px solid ${opt.bg}` : 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 6px rgba(0,0,0,.25)',
                  }}
                />
              ))}
            </div>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {SIDEBAR_OPTIONS.find(o => o.theme === sidebarTheme)!.label}
            </span>
          </div>
        )}

        {/* Download button — outside the preview card */}
        {!isGenerating && pdfBlobUrl && (
          <div className="mb-4">
            <button
              onClick={() => {
                const a = document.createElement('a');
                a.href = pdfBlobUrl;
                a.download = selectedTemplate === '1-page'
                  ? 'Sathish_Kumar_Resume_Compact.pdf'
                  : `Sathish_Kumar_Resume_Detailed_${sidebarTheme}.pdf`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-opacity hover:opacity-80"
              style={{ background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer' }}
            >
              <i className="fas fa-download" />
              Download Resume {selectedTemplate === '1-page' ? '(1-Page PDF)' : '(2-Page PDF)'}
            </button>
          </div>
        )}

        {/* PDF Preview / HTML View */}
        <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          <div style={{ background: 'var(--bg-hover)', padding: '2rem 1rem' }}>
            {isGenerating ? (
              <div className="flex items-center justify-center rounded-xl h-[500px] sm:h-[650px] lg:h-[900px]" style={{ background: 'var(--bg-hover)' }}>
                <div className="text-center">
                  <i className="fas fa-spinner fa-spin text-4xl mb-4" style={{ color: 'var(--accent)' }} />
                  <p style={{ color: 'var(--text-muted)' }}>Generating Resume…</p>
                </div>
              </div>
            ) : pdfBlobUrl ? (
              <ScaledPreview>
                <ResumeMobileView template={selectedTemplate} sidebarTheme={sidebarTheme} />
              </ScaledPreview>
            ) : (
              <div className="flex items-center justify-center rounded-xl h-[500px] sm:h-[650px] lg:h-[900px]" style={{ background: 'var(--bg-hover)' }}>
                <div className="text-center">
                  <i className="fas fa-spinner fa-spin text-4xl mb-4" style={{ color: 'var(--accent)' }} />
                  <p style={{ color: 'var(--text-muted)' }}>Preparing Resume…</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Choose between two professional resume templates above.
            {selectedTemplate === '2-page' && ' Pick a sidebar colour to customise the look.'}
            <br />
            Scroll to view the full resume, or download the PDF for offline viewing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResumeViewer;
