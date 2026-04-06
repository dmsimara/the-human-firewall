
import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  Phone,
  RefreshCw,
  Share2,
  Shield,
  Terminal,
  Trophy,
  Usb,
  User,
} from 'lucide-react';
import { Card, ChallengeResult, CyberButton, FeedbackOverlay, ProgressBar, Scene } from './components/GameUI';

const challengeScenes: Scene[] = ['phishing', 'pretexting', 'usb', 'tailgating', 'social', 'final'];
const sceneOrder: Scene[] = [...challengeScenes, 'summary'];

const sceneMeta: Partial<Record<Scene, { chapter: string; subtitle: string }>> = {
  phishing: { chapter: 'Chapter 1 of 6', subtitle: 'Spot email red flags before you click.' },
  pretexting: { chapter: 'Chapter 2 of 6', subtitle: 'Pause and verify unexpected phone requests.' },
  usb: { chapter: 'Chapter 3 of 6', subtitle: 'Curiosity can be the trap.' },
  tailgating: { chapter: 'Chapter 4 of 6', subtitle: 'Kindness plus protocol beats social pressure.' },
  social: { chapter: 'Chapter 5 of 6', subtitle: 'Think before posting photos and captions.' },
  final: { chapter: 'Chapter 6 of 6', subtitle: 'Use your full defense playbook.' },
};

interface DialogueOption {
  text: string;
  next: number;
  success: boolean;
  feedback?: string;
  tip?: string;
}

interface DialogueStep {
  text: string;
  options: DialogueOption[];
}

const SceneShell = ({ children, hasHud = false }: { children: React.ReactNode; hasHud?: boolean }) => (
  <div
    className={`mx-auto flex w-full items-center justify-center py-6 ${
      hasHud ? 'min-h-[calc(100vh-16rem)] md:min-h-[calc(100vh-14rem)]' : 'min-h-[calc(100vh-8rem)] md:min-h-[calc(100vh-7rem)]'
    }`}
  >
    {children}
  </div>
);

const IdentityInput = ({ onComplete }: { onComplete: (nickname: string) => void }) => {
  const [input, setInput] = useState('');
  const codenames = ['Agent Falcon', 'CyberWolf', 'Firewall-X', 'NeonGhost', 'ByteSentinel', 'DataWraith'];

  const handleSubmit = (event?: React.FormEvent) => {
    event?.preventDefault();
    const finalNickname = input.trim() || codenames[Math.floor(Math.random() * codenames.length)];
    onComplete(finalNickname);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-md text-center">
      <div className="mb-6 flex justify-center">
        <User className="h-16 w-16 text-cyber-neon-cyan" />
      </div>
      <h2 className="mb-4 text-2xl font-bold tracking-tight uppercase neon-text-cyan">Choose Your Codename</h2>

      <Card className="mb-5 text-left">
        <p className="mb-4 text-sm text-gray-300">
          <AlertTriangle className="mr-2 inline h-4 w-4 text-cyber-neon-magenta" />
          <span className="font-bold text-cyber-neon-magenta">Safety rule:</span> use a nickname, not your real name.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="codename" className="mb-2 block text-xs font-mono uppercase tracking-[0.14em] text-gray-400">
              Agent Codename
            </label>
            <input
              id="codename"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Example: PixelShield"
              className="w-full rounded border border-gray-700 bg-gray-900 p-3 font-mono text-cyber-neon-cyan outline-none transition-colors focus:border-cyber-neon-cyan"
              maxLength={20}
              autoFocus
            />
          </div>
          <CyberButton type="submit" className="w-full">
            Confirm Identity
          </CyberButton>
        </form>
      </Card>
      <p className="text-xs font-mono italic text-gray-500">Leave blank if you want a random codename.</p>
    </motion.div>
  );
};

const IntroScene = ({ onStart }: { onStart: () => void }) => (
  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl text-center">
    <div className="mb-7 flex justify-center">
      <div className="relative">
        <Shield className="h-24 w-24 text-cyber-neon-cyan animate-pulse-cyan" />
        <Lock className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-cyber-neon-magenta" />
      </div>
    </div>
    <h1 className="mb-3 text-4xl font-bold tracking-tighter md:text-5xl neon-text-cyan">THE HUMAN FIREWALL</h1>
    <p className="mb-8 font-mono text-lg text-gray-300">Mission: Protect Nexus from social engineering attacks</p>

    <Card className="mb-8 text-left border-l-4 border-l-cyber-neon-cyan">
      <p className="mb-3 leading-relaxed text-gray-200">
        You are the newest security trainee at <span className="font-bold text-cyber-neon-cyan">Nexus Corp</span>. An attacker group called{' '}
        <span className="font-bold text-cyber-neon-magenta">The Void</span> is trying to trick staff through messages, calls, and fake urgency.
      </p>
      <p className="leading-relaxed text-gray-300">
        Your goal is simple: pause, spot the warning signs, and make safe choices in each scenario.
      </p>
    </Card>

    <Card className="mb-8 bg-gray-900/50 text-left border-cyber-neon-cyan/30">
      <p className="mb-3 text-xs font-mono uppercase tracking-[0.16em] text-cyber-neon-cyan">How to play</p>
      <ul className="space-y-1 text-sm text-gray-300">
        <li>1. Read each scene and choose the safest action.</li>
        <li>2. Learn from the feedback after every decision.</li>
        <li>3. Finish all 6 chapters and lock your final score.</li>
      </ul>
    </Card>

    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono uppercase tracking-[0.16em] text-gray-400 sm:text-sm">
        <span className="flex items-center gap-1"><Shield className="h-4 w-4" /> 6 Chapters</span>
        <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Fast rounds</span>
        <span className="flex items-center gap-1"><Trophy className="h-4 w-4" /> Score + rank</span>
      </div>
      <CyberButton onClick={onStart} className="w-full px-12 md:w-auto">
        Start Mission
      </CyberButton>
    </div>
  </motion.div>
);

const PhishingChallenge = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => {
  const [selectedHotspots, setSelectedHotspots] = useState<string[]>([]);

  const hotspots = [
    {
      id: 'sender',
      label: 'Suspicious sender',
      description: 'The email uses a public Gmail address, not the official school/corporate domain.',
      correct: true,
    },
    {
      id: 'urgency',
      label: 'Fake urgency',
      description: 'The message pushes panic with countdown pressure.',
      correct: true,
    },
    {
      id: 'link',
      label: 'Risky link',
      description: 'The button leads to an unknown short link, not a trusted portal.',
      correct: true,
    },
    {
      id: 'logo',
      label: 'Pixel logo',
      description: 'Visual quality alone is not a reliable phishing signal.',
      correct: false,
    },
  ];

  const toggleHotspot = (id: string) => {
    setSelectedHotspots((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = () => {
    const correctIds = hotspots.filter((hotspot) => hotspot.correct).map((hotspot) => hotspot.id);
    const missedIds = correctIds.filter((id) => !selectedHotspots.includes(id));
    const incorrectIds = selectedHotspots.filter((id) => !hotspots.find((hotspot) => hotspot.id === id)?.correct);
    const isSuccess = missedIds.length === 0 && incorrectIds.length === 0;

    const missedLabels = missedIds.map((id) => hotspots.find((hotspot) => hotspot.id === id)?.label).filter(Boolean);
    const incorrectLabels = incorrectIds.map((id) => hotspots.find((hotspot) => hotspot.id === id)?.label).filter(Boolean);

    const failureReasons: string[] = [];
    if (missedLabels.length > 0) {
      failureReasons.push(`You missed key red flags: ${missedLabels.join(', ')}.`);
    }
    if (incorrectLabels.length > 0) {
      failureReasons.push(
        `You marked ${incorrectLabels.join(', ')} but those are weak indicators by themselves. Focus on sender identity, urgency pressure, and destination link.`
      );
    }

    onComplete({
      success: isSuccess,
      scoreDelta: isSuccess ? 20 : -10,
      feedback: isSuccess
        ? 'Strong detection. You flagged the sender, urgency trick, and risky link before acting.'
        : failureReasons.join(' '),
      tip: 'Always verify sender domain and destination link before logging in or sharing details.',
    });
  };

  const hotspotButtonClass = (id: string, base: string) =>
    `rounded px-1 text-left ${base} ${
      selectedHotspots.includes(id)
        ? 'bg-cyber-neon-red/15 ring-2 ring-cyber-neon-red'
        : 'focus-visible:ring-2 focus-visible:ring-cyber-neon-cyan/60'
    }`;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center gap-3">
        <Mail className="h-8 w-8 text-cyber-neon-cyan" />
        <h2 className="text-2xl font-bold tracking-tight">CHALLENGE 01: INBOX ALERT</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card className="overflow-hidden rounded-md bg-white p-0 text-gray-900 shadow-inner">
            <div className="flex items-center gap-2 bg-gray-100 p-3 text-xs text-gray-700">
              <span className="font-bold">From:</span>
              <button
                type="button"
                onClick={() => toggleHotspot('sender')}
                className={hotspotButtonClass('sender', 'cursor-pointer')}
                aria-pressed={selectedHotspots.includes('sender')}
              >
                Nexus IT Support &lt;nexus-support-urgent@gmail.com&gt;
              </button>
            </div>
            <div className="p-5 sm:p-6 font-sans">
              <button
                type="button"
                onClick={() => toggleHotspot('urgency')}
                className={hotspotButtonClass('urgency', 'mb-4 block w-full text-xl font-bold')}
                aria-pressed={selectedHotspots.includes('urgency')}
              >
                Immediate Action Required: Account Security Issue
              </button>
              <p className="mb-4">Hi team member,</p>
              <p className="mb-4">
                We detected unusual activity. To avoid account lockout, confirm your login in the next 30 minutes.
              </p>
              <div className="my-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => toggleHotspot('link')}
                  className={`rounded bg-blue-600 px-8 py-3 font-bold text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    selectedHotspots.includes('link') ? 'ring-4 ring-cyber-neon-red' : ''
                  }`}
                  aria-pressed={selectedHotspots.includes('link')}
                >
                  VERIFY ACCOUNT
                </button>
              </div>
              <button
                type="button"
                onClick={() => toggleHotspot('logo')}
                className={hotspotButtonClass('logo', 'rounded px-2 py-1 text-sm text-gray-600')}
                aria-pressed={selectedHotspots.includes('logo')}
              >
                Company logo appears low quality.
              </button>
              <p className="mt-4 text-sm text-gray-500">Thanks, Security Team</p>
            </div>
          </Card>
          <p className="mt-3 text-sm italic text-gray-500">Tap/click any parts that look suspicious.</p>
        </div>

        <div className="space-y-4">
          <Card className="border-gray-800 bg-gray-900/50">
            <h4 className="mb-4 text-xs font-mono uppercase tracking-[0.16em] text-cyber-neon-cyan">Analysis Log</h4>
            <div className="space-y-2">
              {selectedHotspots.length === 0 && <p className="text-sm text-gray-500">No clues selected yet.</p>}
              {selectedHotspots.map((id) => {
                const hotspot = hotspots.find((item) => item.id === id);
                return hotspot ? (
                  <div key={id} className="rounded border border-gray-800 bg-gray-900/80 p-2 text-sm text-gray-300">
                    <p className="mb-1 flex items-center gap-2 font-semibold">
                      <AlertTriangle className="h-4 w-4 text-cyber-neon-magenta" />
                      {hotspot.label}
                    </p>
                    <p className="text-xs text-gray-400">{hotspot.description}</p>
                  </div>
                ) : null;
              })}
            </div>
          </Card>

          <CyberButton onClick={handleSubmit} className="w-full" disabled={selectedHotspots.length === 0}>
            Submit Report
          </CyberButton>
        </div>
      </div>
    </div>
  );
};

const PretextingChallenge = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => {
  const [step, setStep] = useState(0);

  const dialogue: DialogueStep[] = [
    {
      text: "Your phone rings: 'Hi, this is Mark from IT. We are doing a VPN check. Please confirm your employee ID and the last 4 digits of your company card.'",
      options: [
        {
          text: 'Give the details so the call ends quickly.',
          next: -1,
          success: false,
          feedback: 'Sensitive details were shared with an unverified caller.',
          tip: 'Legit IT teams do not ask for card digits over a call. Verify identity first.',
        },
        { text: 'Ask to call back through the official helpdesk number.', next: 1, success: true },
        { text: 'Ask for a ticket ID and manager contact, then verify independently.', next: 1, success: true },
      ],
    },
    {
      text: "The caller says: 'If we do not do this now, your VPN may be disabled all weekend.'",
      options: [
        {
          text: 'Share details because the threat sounds urgent.',
          next: -1,
          success: false,
          feedback: 'The urgency tactic worked. This is a classic pretexting trap.',
          tip: 'Pressure language is a red flag. Pause and follow security process anyway.',
        },
        {
          text: 'End the call and report the incident through official channels.',
          next: -1,
          success: true,
          feedback: 'Excellent. You refused social pressure and followed protocol.',
          tip: 'Real support staff will always accept verification and proper reporting flow.',
        },
      ],
    },
  ];

  const handleChoice = (option: DialogueOption) => {
    if (option.next === -1) {
      onComplete({
        success: option.success,
        scoreDelta: option.success ? 20 : -10,
        feedback: option.feedback ?? 'Scenario completed.',
        tip: option.tip ?? 'Verify first, then act.',
      });
      return;
    }

    setStep(option.next);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <Phone className="h-8 w-8 text-cyber-neon-magenta" />
        <h2 className="text-2xl font-bold tracking-tight">CHALLENGE 02: THE CALLER</h2>
      </div>

      <Card className="mb-8 border-l-4 border-l-cyber-neon-magenta">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-gray-800 p-3">
            <User className="h-6 w-6 text-gray-400" />
          </div>
          <p className="text-base italic leading-relaxed text-gray-200 sm:text-lg">{dialogue[step].text}</p>
        </div>
      </Card>

      <div className="space-y-3">
        {dialogue[step].options.map((option, index) => (
          <button
            key={option.text}
            type="button"
            onClick={() => handleChoice(option)}
            className="group w-full rounded-md border border-gray-800 bg-gray-900 p-4 text-left transition-all hover:border-cyber-neon-magenta hover:bg-cyber-neon-magenta/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-neon-magenta/60"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-gray-700 text-xs font-mono text-gray-400 group-hover:border-cyber-neon-magenta group-hover:text-cyber-neon-magenta">
                {index + 1}
              </div>
              <span className="text-sm text-gray-300 group-hover:text-white sm:text-base">{option.text}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const USBChallenge = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => (
  <div className="mx-auto max-w-2xl text-center">
    <div className="mb-6 flex items-center justify-center gap-3">
      <Usb className="h-8 w-8 text-cyber-neon-lime" />
      <h2 className="text-2xl font-bold tracking-tight">CHALLENGE 03: LOST USB</h2>
    </div>

    <div className="relative mb-8">
      <div className="flex h-44 items-center justify-center rounded-lg border-2 border-dashed border-gray-700 bg-gray-800">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <Usb className="h-20 w-20 text-cyber-neon-lime drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]" />
        </motion.div>
      </div>
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded border border-gray-800 bg-cyber-bg px-4 py-1 text-xs font-mono text-gray-500">
        PARKING LOT - 08:45
      </div>
    </div>

    <Card className="mb-8">
      <p className="text-gray-300">
        You find a USB labeled <span className="font-bold text-cyber-neon-lime">Q4 BONUS LIST</span> near the entrance. What is the safest move?
      </p>
    </Card>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <CyberButton
        variant="secondary"
        onClick={() =>
          onComplete({
            success: false,
            scoreDelta: -15,
            feedback: 'The USB launched malware and captured your login tokens.',
            tip: 'Never plug unknown devices into school or company machines. Report them to security staff.',
          })
        }
      >
        Plug it in to check
      </CyberButton>
      <CyberButton
        variant="success"
        onClick={() =>
          onComplete({
            success: true,
            scoreDelta: 20,
            feedback: 'Great call. You avoided a baiting attack and reported safely.',
            tip: 'Attackers often use curiosity labels like bonus list or private docs to trigger risky behavior.',
          })
        }
      >
        Hand it to Security
      </CyberButton>
    </div>
  </div>
);

const TailgatingChallenge = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => (
  <div className="mx-auto max-w-2xl">
    <div className="mb-6 flex items-center gap-3">
      <User className="h-8 w-8 text-cyber-neon-cyan" />
      <h2 className="text-2xl font-bold tracking-tight">CHALLENGE 04: DOOR TAILGATING</h2>
    </div>

    <Card className="mb-8">
      <p className="mb-4 text-gray-300">
        You badge into a restricted server room. Someone carrying pizza boxes rushes to the door and says:
      </p>
      <p className="text-lg italic text-cyber-neon-cyan">"Could you hold that? I am late for a meeting upstairs."</p>
    </Card>

    <div className="space-y-4">
      <button
        type="button"
        onClick={() =>
          onComplete({
            success: false,
            scoreDelta: -10,
            feedback: 'You allowed unverified physical access into a restricted area.',
            tip: 'Friendly pressure is a common trick. Everyone must badge in individually.',
          })
        }
        className="w-full rounded-lg border border-gray-800 bg-gray-900 p-5 text-left transition-all hover:border-cyber-neon-magenta hover:bg-cyber-neon-magenta/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-neon-magenta/60"
      >
        <h4 className="mb-1 font-bold text-cyber-neon-magenta">Hold the door open</h4>
        <p className="text-sm text-gray-400">Help first, verify later.</p>
      </button>

      <button
        type="button"
        onClick={() =>
          onComplete({
            success: true,
            scoreDelta: 20,
            feedback: 'Well done. You stayed polite and protected the restricted zone.',
            tip: 'A short script works: "Sorry, policy requires everyone to badge in."',
          })
        }
        className="w-full rounded-lg border border-gray-800 bg-gray-900 p-5 text-left transition-all hover:border-cyber-neon-cyan hover:bg-cyber-neon-cyan/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-neon-cyan/60"
      >
        <h4 className="mb-1 font-bold text-cyber-neon-cyan">Enforce check-in protocol</h4>
        <p className="text-sm text-gray-400">Direct them to reception for proper access.</p>
      </button>
    </div>
  </div>
);

const SocialMediaChallenge = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => (
  <div className="mx-auto max-w-2xl">
    <div className="mb-6 flex items-center gap-3">
      <Share2 className="h-8 w-8 text-cyber-neon-magenta" />
      <h2 className="text-2xl font-bold tracking-tight">CHALLENGE 05: OVER-SHARING</h2>
    </div>

    <Card className="mb-8 overflow-hidden bg-white p-0 text-gray-900">
      <div className="flex items-center gap-2 border-b p-4">
        <div className="h-10 w-10 rounded-full bg-blue-500" />
        <div>
          <p className="text-sm font-bold">Alex Rivera</p>
          <p className="text-xs text-gray-500">2 hours ago • Public</p>
        </div>
      </div>
      <div className="p-4">
        <p className="mb-4">First week at Nexus. Loving this setup! #NewJob #CyberSecurity</p>
        <div className="relative aspect-video overflow-hidden rounded-md bg-gray-200">
          <img src="https://picsum.photos/seed/desk/600/400" alt="Desk setup" className="h-full w-full object-cover opacity-80" referrerPolicy="no-referrer" />
          <div className="absolute right-4 top-4 rotate-3 border border-yellow-200 bg-yellow-100 p-2 shadow-md">
            <p className="text-[10px] font-mono text-gray-800">WIFI: Nexus_Guest<br />PASS: Welcome2024!</p>
          </div>
          <div className="absolute bottom-4 left-4 rounded bg-gray-800/80 px-2 py-1 text-[10px] text-white">ID Badge: NX-442-AR</div>
        </div>
      </div>
      <div className="flex justify-around border-t p-3 text-sm text-gray-500">
        <span>Like</span>
        <span>Comment</span>
        <span>Share</span>
      </div>
    </Card>

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <CyberButton
        variant="danger"
        onClick={() =>
          onComplete({
            success: false,
            scoreDelta: -15,
            feedback: 'The post exposed credential clues and badge details.',
            tip: 'Review background details before posting. Attackers collect tiny clues from photos.',
          })
        }
      >
        Post it now
      </CyberButton>
      <CyberButton
        variant="success"
        onClick={() =>
          onComplete({
            success: true,
            scoreDelta: 20,
            feedback: 'Nice catch. You noticed hidden sensitive info and stopped the post.',
            tip: 'Crop, blur, or skip posts that reveal badges, passwords, schedules, or screens.',
          })
        }
      >
        Skip and edit safely
      </CyberButton>
    </div>
  </div>
);

const FinalAttack = ({ onComplete }: { onComplete: (res: ChallengeResult) => void }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const options = [
    { id: 'verify', text: "Verify the sender's identity via a trusted channel." },
    { id: 'click', text: 'Click the link just to test if it is safe.' },
    { id: 'report', text: 'Report the message through the official security portal.' },
    { id: 'share', text: 'Forward the suspicious message to classmates/teammates.' },
  ];

  const handleToggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = () => {
    const isSuccess = selected.includes('verify') && selected.includes('report') && !selected.includes('click') && !selected.includes('share');
    onComplete({
      success: isSuccess,
      scoreDelta: isSuccess ? 30 : -20,
      feedback: isSuccess
        ? 'Mission clear. You verified identity and reported without spreading risk.'
        : 'Critical steps were missed. The attack gained momentum.',
      tip: 'Best sequence: verify through a trusted channel, report quickly, and do not forward suspicious links.',
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <Terminal className="h-8 w-8 text-cyber-neon-red" />
        <h2 className="text-2xl font-bold tracking-tight text-cyber-neon-red">FINAL BOSS: THE VOID ATTACK</h2>
      </div>

      <Card className="mb-8 animate-pulse border-2 border-cyber-neon-red">
        <p className="mb-2 text-xs font-mono uppercase tracking-[0.16em] text-cyber-neon-red">System Alert: Critical Breach Attempt</p>
        <p className="text-gray-200">
          You get an urgent message from your "CEO" asking you to review a confidential file on a third-party site. The CEO is currently on vacation.
        </p>
        <p className="mt-4 italic text-gray-400">Select all actions that are truly safe:</p>
      </Card>

      <div className="mb-8 space-y-3">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => handleToggle(option.id)}
            className={`flex w-full items-center gap-3 rounded-md border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-neon-red/60 ${
              selected.includes(option.id)
                ? 'border-cyber-neon-red bg-cyber-neon-red/10'
                : 'border-gray-800 bg-gray-900 hover:border-gray-600'
            }`}
            aria-pressed={selected.includes(option.id)}
          >
            <div
              className={`flex h-5 w-5 items-center justify-center rounded border ${
                selected.includes(option.id) ? 'border-cyber-neon-red bg-cyber-neon-red' : 'border-gray-600'
              }`}
            >
              {selected.includes(option.id) && <CheckCircle2 className="h-4 w-4 text-white" />}
            </div>
            <span className={selected.includes(option.id) ? 'text-white' : 'text-gray-300'}>{option.text}</span>
          </button>
        ))}
      </div>

      <CyberButton onClick={handleSubmit} variant="danger" className="w-full" disabled={selected.length === 0}>
        Execute Defense Protocol
      </CyberButton>
    </div>
  );
};

const SummaryScene = ({ score, time, nickname, onRestart }: { score: number; time: number; nickname: string; onRestart: () => void }) => {
  const rank = useMemo(() => {
    if (score >= 120) {
      return { title: 'Human Firewall Elite', color: 'text-cyber-neon-lime', desc: 'Top-tier awareness. You stayed calm and consistent.' };
    }
    if (score >= 90) {
      return { title: 'Threat Detector', color: 'text-cyber-neon-cyan', desc: 'Strong instincts. You caught most social engineering tricks.' };
    }
    return {
      title: 'Security Rookie',
      color: 'text-cyber-neon-magenta',
      desc: 'Good start. Keep practicing verification and safe reporting.',
    };
  }, [score]);

  const displayName = nickname || 'Anonymous Agent';

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto w-full max-w-4xl text-center">
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col justify-center">
          <Trophy className={`mx-auto mb-4 h-20 w-20 ${rank.color}`} />
          <h1 className="mb-2 text-4xl font-bold tracking-tighter">MISSION COMPLETE</h1>
          <p className="mb-4 font-mono uppercase tracking-[0.16em] text-gray-500">Agent: {displayName}</p>

          <div className="mb-6 grid grid-cols-2 gap-4">
            <Card className="p-4">
              <p className="mb-1 text-[10px] font-mono uppercase text-gray-500">Score</p>
              <p className={`text-3xl font-bold ${rank.color}`}>{score}</p>
            </Card>
            <Card className="p-4">
              <p className="mb-1 text-[10px] font-mono uppercase text-gray-500">Time</p>
              <p className="text-3xl font-bold text-white">
                {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
              </p>
            </Card>
          </div>

          <Card className="mb-6 border-l-4 border-l-cyber-neon-cyan text-left">
            <p className={`mb-1 text-xl font-bold ${rank.color}`}>{rank.title}</p>
            <p className="mb-4 text-sm text-gray-400">{rank.desc}</p>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-cyber-neon-cyan">Mission result based on this run only.</p>
          </Card>

          <CyberButton onClick={onRestart} className="w-full">
            <RefreshCw className="mr-2 inline h-4 w-4" /> Retry Mission
          </CyberButton>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [scene, setScene] = useState<Scene>('intro');
  const [nickname, setNickname] = useState('');
  const [score, setScore] = useState(50);
  const [feedback, setFeedback] = useState<ChallengeResult | null>(null);
  const [timer, setTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    if (isTimerActive) {
      intervalId = setInterval(() => setTimer((previous) => previous + 1), 1000);
    }
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isTimerActive]);

  const challengeIndex = challengeScenes.includes(scene) ? challengeScenes.indexOf(scene) + 1 : 0;
  const remainingChallenges = challengeIndex > 0 ? challengeScenes.length - challengeIndex : challengeScenes.length;
  const chapterInfo = sceneMeta[scene];

  const handleStart = () => {
    setScene('identity');
  };

  const handleIdentity = (name: string) => {
    setNickname(name);
    setScene('phishing');
    setIsTimerActive(true);
    setTimer(0);
    setScore(50);
  };

  const handleChallengeComplete = (result: ChallengeResult) => {
    setFeedback(result);

    const successBonus = result.success ? 5 : 0;
    setScore((previous) => Math.max(0, Math.min(150, previous + result.scoreDelta + successBonus)));
  };

  const nextScene = () => {
    setFeedback(null);

    const currentIndex = sceneOrder.indexOf(scene);
    if (currentIndex < sceneOrder.length - 1) {
      const upcomingScene = sceneOrder[currentIndex + 1];
      setScene(upcomingScene);
      if (upcomingScene === 'summary') {
        setIsTimerActive(false);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const resetMission = () => {
    setScene('intro');
    setScore(50);
    setTimer(0);
    setIsTimerActive(false);
    setFeedback(null);
  };

  const isHudVisible = scene !== 'intro' && scene !== 'identity' && scene !== 'summary';

  return (
    <div className="relative min-h-screen overflow-hidden bg-cyber-bg p-3 text-gray-100 sm:p-5 md:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: 'radial-gradient(#00f2ff 1px, transparent 1px)', backgroundSize: '34px 34px' }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,242,255,0.16),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,0,255,0.12),transparent_35%)]" />

      {isHudVisible && (
        <header className="relative z-10 mx-auto mb-8 max-w-6xl rounded-xl border border-gray-800/80 bg-cyber-card/70 p-4 backdrop-blur-sm md:mb-10 md:p-5">
          <div className="grid gap-4 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-md border border-cyber-neon-cyan bg-cyber-neon-cyan/10 p-2">
                <Shield className="h-6 w-6 text-cyber-neon-cyan" />
              </div>
              <div>
                <h3 className="text-[10px] font-mono uppercase tracking-[0.16em] text-gray-400">Operator</h3>
                <p className="font-bold text-cyber-neon-cyan">{nickname || 'RECRUIT'}</p>
              </div>
            </div>

            <div>
              {chapterInfo && (
                <p className="mb-2 text-xs font-mono uppercase tracking-[0.16em] text-gray-400">
                  {chapterInfo.chapter} · {remainingChallenges} remaining
                </p>
              )}
              <ProgressBar
                value={score}
                max={150}
                label="Firewall Integrity"
                colorClass={score > 100 ? 'bg-cyber-neon-lime' : score > 60 ? 'bg-cyber-neon-cyan' : 'bg-cyber-neon-red'}
              />
              {chapterInfo && <p className="text-sm text-gray-300">{chapterInfo.subtitle}</p>}
            </div>

            <div className="flex items-center justify-between gap-6 font-mono lg:justify-end">
              <div className="text-right">
                <h3 className="text-[10px] uppercase tracking-[0.16em] text-gray-500">Mission Time</h3>
                <p className="text-xl font-bold text-white">{formatTime(timer)}</p>
              </div>
              <div className="text-right">
                <h3 className="text-[10px] uppercase tracking-[0.16em] text-gray-500">Chapter</h3>
                <p className="text-xl font-bold text-cyber-neon-cyan">{challengeIndex}/6</p>
              </div>
            </div>
          </div>
        </header>
      )}

      <main className="relative z-10 mx-auto max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div key={scene} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
            <SceneShell hasHud={isHudVisible}>
              {scene === 'intro' && <IntroScene onStart={handleStart} />}
              {scene === 'identity' && <IdentityInput onComplete={handleIdentity} />}
              {scene === 'phishing' && <PhishingChallenge onComplete={handleChallengeComplete} />}
              {scene === 'pretexting' && <PretextingChallenge onComplete={handleChallengeComplete} />}
              {scene === 'usb' && <USBChallenge onComplete={handleChallengeComplete} />}
              {scene === 'tailgating' && <TailgatingChallenge onComplete={handleChallengeComplete} />}
              {scene === 'social' && <SocialMediaChallenge onComplete={handleChallengeComplete} />}
              {scene === 'final' && <FinalAttack onComplete={handleChallengeComplete} />}
              {scene === 'summary' && <SummaryScene score={score} time={timer} nickname={nickname} onRestart={resetMission} />}
            </SceneShell>
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>{feedback && <FeedbackOverlay result={feedback} onNext={nextScene} />}</AnimatePresence>

      <footer className="fixed bottom-4 right-4 opacity-30 transition-opacity hover:opacity-100">
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em]">
          <Terminal className="h-3 w-3" />
          <span>Nexus Security Simulator v1.0</span>
        </div>
      </footer>
    </div>
  );
}

