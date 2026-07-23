import React, { useState, useEffect } from 'react';
import { Copy, Link as LinkIcon, Check } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'];

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (copiedLink) {
      const timer = setTimeout(() => setCopiedLink(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedLink]);

  useEffect(() => {
    if (copiedMessage) {
      const timer = setTimeout(() => setCopiedMessage(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copiedMessage]);

  const handleGenerate = () => {
    if (!guestName.trim()) {
      toast.error('Please enter a guest name');
      return;
    }
    const baseUrl = window.location.origin;
    const url = new URL(baseUrl);
    url.searchParams.set('prefix', prefix);
    url.searchParams.set('guest', guestName.trim());
    setGeneratedLink(url.toString());
  };

  const getMessage = () => {
    return `Dear ${prefix} ${guestName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${generatedLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Priyanga & Nipunika`;
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    setCopiedLink(true);
    toast.success('Link copied to clipboard!');
  };

  const handleCopyMessage = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(getMessage());
    setCopiedMessage(true);
    toast.success('Full message copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-brand-ivory font-sans p-6 sm:p-12">
      <Toaster position="top-center" />
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgba(176,137,104,0.15)]">
        <h1 className="text-3xl font-display text-brand-beige-deep mb-8 text-center">Wedding Invitation Link Generator</h1>
        
        <div className="space-y-6">
          <div>
            <label className="block text-stone-700 font-medium mb-2">Select Prefix</label>
            <select
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full p-3 border border-brand-beige/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-beige-deep bg-white"
            >
              {PREFIXES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-stone-700 font-medium mb-2">Guest Name</label>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Sanjaya"
              className="w-full p-3 border border-brand-beige/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-beige-deep bg-white"
            />
          </div>

          <button
            onClick={handleGenerate}
            className="w-full py-3 bg-brand-beige-deep text-white rounded-lg font-medium hover:bg-brand-beige-deep/90 transition-colors flex items-center justify-center gap-2"
          >
            <LinkIcon className="w-5 h-5" />
            Generate Link
          </button>

          {generatedLink && (
            <div className="mt-8 space-y-6 pt-8 border-t border-brand-beige/20 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <label className="block text-stone-700 font-medium mb-2">Generated Link</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={generatedLink}
                    className="flex-1 p-3 border border-brand-beige/50 rounded-lg bg-stone-50 text-stone-600"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="px-4 py-3 bg-white border border-brand-beige-deep text-brand-beige-deep rounded-lg hover:bg-brand-beige/10 transition-colors flex items-center gap-2"
                    title="Copy Link Only"
                  >
                    {copiedLink ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-2">Message Preview</label>
                <textarea
                  readOnly
                  value={getMessage()}
                  rows={12}
                  className="w-full p-4 border border-brand-beige/50 rounded-lg bg-stone-50 text-stone-700 whitespace-pre-wrap font-sans resize-none"
                />
                <button
                  onClick={handleCopyMessage}
                  className="mt-4 w-full py-3 bg-white border-2 border-brand-beige-deep text-brand-beige-deep rounded-lg font-medium hover:bg-brand-beige/10 transition-colors flex items-center justify-center gap-2"
                >
                  {copiedMessage ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  Copy Full Message
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
