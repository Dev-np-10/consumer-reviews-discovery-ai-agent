import React from 'react';
import Markdown from 'react-markdown';
import { Info } from 'lucide-react';
import { readmeContent } from '../content/readmeContent';

const headingClass = (level: number) => {
  switch (level) {
    case 1:
      return 'text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950';
    case 2:
      return 'text-lg font-bold text-neutral-900 mt-10 pb-1.5 border-b border-neutral-200';
    case 3:
      return 'text-sm font-bold text-neutral-900 mt-6';
    default:
      return 'text-sm font-semibold text-neutral-900 mt-4';
  }
};

export const AboutSection: React.FC = () => (
  <div className="space-y-6">
    <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6 shadow-xs flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-neutral-900 text-white flex items-center justify-center shrink-0">
        <Info className="w-4 h-4" />
      </div>
      <div>
        <h2 className="text-sm font-bold text-neutral-950">About This Application</h2>
        <p className="text-xs text-neutral-500 mt-0.5">
          Documentation of the platform's features, workflows, and methodology — maintained together with the
          project's README.
        </p>
      </div>
    </div>

    <article className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-10 shadow-xs max-w-5xl mx-auto prose-neutral text-sm leading-relaxed">
      <Markdown
        components={{
          h1: ({ children }) => <h1 className={headingClass(1)}>{children}</h1>,
          h2: ({ children }) => <h2 className={headingClass(2)}>{children}</h2>,
          h3: ({ children }) => <h3 className={headingClass(3)}>{children}</h3>,
          h4: ({ children }) => <h4 className={headingClass(4)}>{children}</h4>,
          p: ({ children }) => <p className="text-sm text-neutral-700 my-3 leading-relaxed">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-6 my-3 space-y-1.5 text-sm text-neutral-700">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-6 my-3 space-y-1.5 text-sm text-neutral-700">{children}</ol>,
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-neutral-950">{children}</strong>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-neutral-300 bg-neutral-50 px-4 py-2.5 my-4 text-xs text-neutral-600 rounded-r-md">
              {children}
            </blockquote>
          ),
          pre: ({ children }) => (
            <pre className="bg-neutral-50 border border-neutral-200 rounded-lg p-4 my-4 overflow-x-auto text-[11px] leading-snug">
              {children}
            </pre>
          ),
          code: ({ children }) => <code className="font-mono text-[11px] text-neutral-800">{children}</code>,
          hr: () => <hr className="my-8 border-neutral-200" />,
        }}
      >
        {readmeContent}
      </Markdown>
    </article>
  </div>
);
