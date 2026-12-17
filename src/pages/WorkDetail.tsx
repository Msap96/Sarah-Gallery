import React, { useRef, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { useGallery } from '../contexts/GalleryContext';
import { ArtworkMedia } from '../components/ArtworkMedia';
import { formatDimensions } from '../lib/dimensions';
import { Modal } from '../components/Modal';
import { NotFound } from './NotFound';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

declare const __INQUIRY_FORM_ENABLED__: boolean;

export const WorkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { artworks, artistInfo } = useGallery();
  const work = artworks.find(a => a.id === id);

  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<'idle' | 'success' | 'error'>('idle');
  const [inquiryError, setInquiryError] = useState('');
  const submission = useRef<{ body: string; id: string } | null>(null);

  if (!work) {
    return <NotFound />;
  }

  const inquiryEmail = `mailto:${artistInfo.email}?subject=${encodeURIComponent(`Artwork inquiry: ${work.title}`)}`;
  const inquireStyle = 'flex w-full min-h-11 items-center justify-center py-3 bg-[#2D2926] text-[#F7F5F2] hover:bg-[#5E503F] transition-colors uppercase tracking-widest text-[10px] font-bold';

  const handleInquirySubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setInquiryResult('idle');
    try {
      const body = JSON.stringify({ name, email, message, artworkId: work.id, website });
      if (submission.current?.body !== body) submission.current = { body, id: crypto.randomUUID() };
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': submission.current.id },
        body,
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null;
      if (!response.ok || result?.ok !== true) throw new Error(result?.error || 'The inquiry form is temporarily unavailable. Please try again or email the studio.');
      submission.current = null;
      setInquiryResult('success');
      setName(''); setEmail(''); setMessage(''); setWebsite('');
    } catch (error) {
      setInquiryError(error instanceof Error && error.name === 'Error'
        ? error.message : 'The inquiry could not be confirmed. Please check your connection and try again, or email the studio.');
      setInquiryResult('error');
    } finally { setSending(false); }
  };

  return (
    <div className="flex-grow flex flex-col md:flex-row bg-[#F7F5F2]">
      <div className="artwork-stage w-full md:w-2/3 bg-[#EAE7E1] flex flex-col items-center px-5 py-4 sm:px-8 md:py-7 xl:px-14">
        <NavLink
          to="/gallery"
          className="self-start shrink-0 mb-3 min-h-11 flex items-center text-[10px] font-bold tracking-widest uppercase text-[#756654] hover:text-[#2D2926] transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to gallery
        </NavLink>
        <ArtworkMedia key={work.id} work={work} />
      </div>

      <div className="w-full md:w-1/3 p-8 border-l border-[#E5E1DA] md:p-12 flex flex-col justify-center min-h-[50vh] bg-[#F7F5F2]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl lg:text-3xl font-serif mb-1 italic text-[#2D2926]">{work.title}</h1>
          <p className="text-[10px] uppercase tracking-widest text-[#756654] mb-8">{work.medium}, {work.year}</p>

          <div className="space-y-4 text-[10px] uppercase tracking-widest text-[#2D2926] mb-12">
            <div className="flex justify-between border-b border-[#E5E1DA] pb-2">
              <span className="text-[#756654]">Dimensions</span>
              <span className="text-right">{formatDimensions(work)}</span>
            </div>
            {(work.price > 0 || work.status === 'available') && (
              <div className="flex justify-between border-b border-[#E5E1DA] pb-2">
                <span className="text-[#756654]">Price</span>
                <span className="text-right font-bold">
                  {work.price > 0 ? `$${work.price.toLocaleString()}` : 'Inquire for price'}
                </span>
              </div>
            )}
          </div>

          {work.description && (
            <div className="mb-12">
              <h3 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-[#756654]">About the work</h3>
              <p className="font-serif text-lg leading-relaxed italic text-[#5E503F]">{work.description}</p>
            </div>
          )}

          <div className="flex flex-col space-y-4 mt-auto">
            <h3 className="text-[10px] uppercase tracking-widest font-bold mb-2 text-[#756654]">Acquisition</h3>
            {work.status === 'sold' ? (
              <button disabled className="w-full py-3 border border-[#E5E1DA] text-[#756654] cursor-not-allowed uppercase tracking-widest text-[10px] font-bold">
                Sold
              </button>
            ) : work.status === 'not-for-sale' ? (
              <button disabled className="w-full py-3 border border-[#E5E1DA] text-[#756654] cursor-not-allowed uppercase tracking-widest text-[10px] font-bold">
                Not for Sale
              </button>
            ) : (
              <>
                {__INQUIRY_FORM_ENABLED__ ? (
                  <button
                    onClick={() => { setInquiryResult('idle'); setIsInquiryModalOpen(true); }}
                    className={inquireStyle}
                  >
                    Inquire about this work
                  </button>
                ) : (
                  <a href={inquiryEmail} className={inquireStyle}>Email about this work</a>
                )}
                <p className="text-xs text-[#756654]">Shipping available upon request</p>
              </>
            )}
          </div>
        </motion.div>
      </div>

      <Modal isOpen={isInquiryModalOpen} onClose={() => { if (!sending) setIsInquiryModalOpen(false); }} title="Inquire About Work">
        {inquiryResult === 'success' ? (
          <div role="status" className="text-sm leading-relaxed">
            <p>Your inquiry has been sent to the studio. Sarah can reply to your email address.</p>
            <button type="button" className="mt-6 border border-[#2D2926] px-4 py-3" onClick={() => setIsInquiryModalOpen(false)}>Done</button>
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="space-y-4" aria-busy={sending}>
            <p className="text-xs text-[#5E503F]">Ask about “{work.title}”. The studio will respond by email.</p>
            <label className="block text-xs" htmlFor="inquiry-name">Name</label>
            <input disabled={sending} id="inquiry-name" name="name" autoComplete="name" required maxLength={120} type="text" value={name} onChange={e => setName(e.target.value)} className="min-h-11 w-full bg-white/50 border border-[#E5E1DA] px-3 py-2 text-base" />
            <label className="block text-xs" htmlFor="inquiry-email">Email</label>
            <input disabled={sending} id="inquiry-email" name="email" autoComplete="email" required maxLength={254} type="email" value={email} onChange={e => setEmail(e.target.value)} className="min-h-11 w-full bg-white/50 border border-[#E5E1DA] px-3 py-2 text-base" />
            <label className="block text-xs" htmlFor="inquiry-message">Message (optional)</label>
            <textarea disabled={sending} id="inquiry-message" name="message" maxLength={5000} value={message} onChange={e => setMessage(e.target.value)} className="w-full bg-white/50 border border-[#E5E1DA] px-3 py-2 text-base resize-none" rows={3} />
            <div hidden aria-hidden="true">
              <label htmlFor="inquiry-website">Website</label>
              <input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} />
            </div>
            {inquiryResult === 'error' && <p role="alert" className="text-sm text-red-800">{inquiryError}</p>}
            <button disabled={sending} type="submit" className="w-full min-h-11 border border-[#2D2926] py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#2D2926] hover:text-[#F7F5F2] disabled:opacity-50">
              {sending ? 'Sending…' : 'Send inquiry'}
            </button>
            <p className="text-xs leading-relaxed text-[#5E503F]">Your name, email and message are used to respond to this inquiry.</p>
            <p className="text-xs">You can also email <a className="underline break-all" href={inquiryEmail}>{artistInfo.email}</a>.</p>
          </form>
        )}
      </Modal>
    </div>
  );
};
