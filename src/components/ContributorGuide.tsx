import { motion } from 'motion/react';
import { PenTool, Target, Layers, FileText, CheckCircle } from 'lucide-react';

export default function ContributorGuide() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#F8F7F5] min-h-screen text-[#111111] py-14 px-6 text-left"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Title */}
        <div className="space-y-3">
          <span className="font-mono text-[9px] tracking-widest text-[#7C3AED] uppercase font-black block">
            GUIDE // COMMUNITY MANUAL
          </span>
          <h1 className="font-sans text-4xl font-black tracking-tighter leading-none uppercase">
            Contributor Guide
          </h1>
          <p className="font-sans text-sm text-[#666666] max-w-xl font-normal leading-relaxed">
            Discover how to draft elegant research material, publish to socials, format tables, submit to moderators, and clear rewards seamlessly.
          </p>
          <div className="h-1 w-12 bg-[#7C3AED] mt-4"></div>
        </div>

        {/* Content sections list */}
        <div className="space-y-8 bg-white border border-[#E5E5E5] p-6 sm:p-10 rounded-sm">
          
          <div className="space-y-2">
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-[#111111] flex items-center gap-2">
              <PenTool className="w-5 h-5 text-[#7C3AED]" /> 
              Drafting Educational Articles
            </h3>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              We look for articles detailing specific technical solutions in the protocol. When composing drafts, focus heavily on accuracy, clear visual spacing, and simplicity over complex equations. Avoid price talk, token release times, or marketing hype.
            </p>
          </div>

          <div className="space-y-2 border-t border-[#F3F1EE] pt-6">
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-[#111111] flex items-center gap-2">
              <Target className="w-5 h-5 text-[#7C3AED]" /> 
              Publishing Targets & Rules
            </h3>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              You can publish your work on Medium, Substack, LinkedIn, or as standard Twitter (X) threads. All final versions must list standard disclaimers clarifying that your work is independent research and not financial advice.
            </p>
          </div>

          <div className="space-y-2 border-t border-[#F3F1EE] pt-6">
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-[#111111] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#7C3AED]" /> 
              Submission Workflow
            </h3>
            <p className="font-sans text-xs text-[#666666] leading-relaxed">
              Once published, submit the live URL directly inside the <strong className="text-[#111111]">#article-submissions</strong> channel of our Discord server, specifying your connected account.
            </p>
            <div className="p-3 bg-[#F8F7F5] border border-[#E5E5E5] rounded-sm text-xs font-mono text-[#666666] space-y-1.5 mt-3">
              <div className="flex gap-2"><span>1.</span> <span>Moderator reviews content for plagiarism and accuracy (usually 48h).</span></div>
              <div className="flex gap-2"><span>2.</span> <span>Once stamp-approved, the ledger updates to credit +400 Bags into your profile.</span></div>
              <div className="flex gap-2"><span>3.</span> <span>Elite topics are promoted directly into client homepage articles database.</span></div>
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
}
