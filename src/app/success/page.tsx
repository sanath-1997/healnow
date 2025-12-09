
'use client';

import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function SuccessPage() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const input = contentRef.current;
    if (input) {
      html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 0;
        pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
        pdf.save('heal-now-guide.pdf');
      });
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <Card ref={contentRef} className="w-full max-w-4xl animate-in fade-in duration-500">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">
            Congrats for taking the step forward 🥳
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-12 prose prose-lg max-w-none">
          <p>
            Here are five important things that can really help you reduce and
            overcome frustration. For each one, you’ll find a simple
            explanation of what it is, why it helps, and the small practices you
            need to follow. These steps are easy to understand and, if you use
            them every day, they can slowly make you calmer, stronger, and more
            in control of your mind and emotions.
          </p>

          <div className="space-y-8">
            <h2 className="font-bold text-2xl">1. 🌱 Mindset</h2>
            <p>
              Your mindset is the way you think, react, and interpret the world
              around you. It’s the internal voice that decides how you respond
              when something goes wrong. It’s not just about being “positive”
              or “negative.” Mindset is your mental filter — it shapes how you
              feel, how you act, and even how much frustration you carry inside.
              A strong mindset doesn’t mean life becomes easier. It simply
              means you become stronger than the problems. A weak mindset gets
              frustrated quickly. A strong mindset stays calm, thinks clearly,
              and handles situations with confidence and patience.
            </p>
            <h3 className="font-bold text-xl mt-4">🌟 Example: Two People, Same Problem</h3>
            <p>
              Imagine two people stuck in traffic, getting late for work.
            </p>
            <p>
              <strong>Person A (Weak Mindset):</strong> Gets angry in 2
              minutes, starts cursing the situation, blames life, people, and
              luck, keeps replaying negative thoughts, feels stressed even
              after reaching work. Result: Frustration grows stronger.
            </p>
            <p>
              <strong>Person B (Strong Mindset):</strong> Takes a deep breath,
              accepts that traffic cannot be controlled, uses the time to
              listen to music, a podcast, or simply relax, remains calm
              because they know anger won’t solve anything, arrives at work
              with a stable mind. Result: Frustration dissolves quickly.
            </p>
            <p>
              Both faced the same situation, but their mindset decided their
              emotional outcome. This is the power of mindset. It doesn’t change
              the problem — it changes you, and that changes everything.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🔥 Daily Practice to Destroy Frustration: “The 2-Minute Pause”
            </h3>
            <p>
              This is a simple but extremely powerful habit that trains your
              mind to stay calm and in control.
            </p>
            <p>How it works:</p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Step 1: Stop for 2 minutes.</strong> ⏳ Don’t react.
                Don’t speak. Don’t move with emotion. Just pause.
              </li>
              <li>
                <strong>Step 2: Breathe deeply.</strong> 🌬️ Inhale for 4
                seconds, Hold for 2 seconds, Exhale for 6 seconds. Repeat this
                cycle for the full 2 minutes.
              </li>
              <li>
                <strong>Step 3: Ask yourself one question:</strong> “Will
                getting frustrated fix this?” Most of the time, the answer is
                “no.” This helps your mind reset instantly.
              </li>
            </ul>
            <p>
              💥 <strong>Why this practice works:</strong> It breaks your
              emotional reaction cycle. It teaches your brain to respond, not
              react. The breath pattern activates your “calm system,” reducing
              stress immediately. Doing this daily builds a mindset that refuses
              to explode, overthink, or panic. With time, frustration loses its
              power over you. Even if you practice this for 1 week, you will
              notice a massive shift in how you handle difficult situations.
            </p>
          </div>
          <div className="space-y-8">
            <h2 className="font-bold text-2xl">2. 🎭 Escaping the matrix</h2>
            <p>
              “Escaping the matrix” doesn’t mean breaking out of a literal
              simulation. It means escaping the mental trap that society,
              people, and your own mind create around you. The matrix is
              everything that controls your emotions without you realizing it. It
              includes things like: overthinking, stress from others’ opinions,
              comparing yourself with people online, worrying about the future,
              trying to meet society’s expectations, absorbing negativity from
              social media, reacting instantly without thinking, believing
              you’re stuck or powerless. When you are inside this mental matrix,
              you get frustrated easily because you are not living for yourself
              — you’re reacting to what the world throws at you. Escaping the
              matrix means this: You stop letting outside forces control your
              mind. You regain power over your emotions, reactions, and
              thoughts. You become free inside your own head. This is one of the
              biggest steps in destroying frustration.
            </p>
            <h3 className="font-bold text-xl mt-4">🌟 Example: The Matrix of Comparison</h3>
            <p>
              Imagine you wake up, open Instagram, and see: someone buying a new
              car, someone traveling the world, someone getting a promotion,
              someone showing a perfect relationship. Your mind instantly
              starts: comparing, doubting yourself, feeling behind, feeling
              pressure, feeling frustrated. This is the matrix in action. It
              traps your mind even though nothing is actually wrong in your real
              life. Now imagine someone who has escaped this matrix: They don't
              compare. They don’t feel jealous. They don’t take social media
              seriously. They know online life is not real life. They focus on
              their own goals quietly. Same situation — completely different
              reaction. This person is in control. Frustration doesn’t have a
              place to grow. That’s the freedom that comes from escaping the
              matrix.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🔥 Daily Practice: “Digital & Mental Detachment” (10 Minutes)
            </h3>
            <p>
              This is a simple but life-changing practice that slowly frees your
              mind from the matrix.
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Step 1: 10 Minutes Without Input 📵</strong> Every day,
                choose 10 minutes where: no phone, no social media, no music,
                no videos, no talking, no distractions. Just you and your
                thoughts. This breaks the cycle of constant stimulation that
                traps your mind.
              </li>
              <li>
                <strong>Step 2: Observe Your Thoughts 👁️</strong> Don’t judge
                them. Don’t fight them. Just watch. If a thought appears like:
                “I’m not good enough.”, “Everyone else is ahead.”, “I’m
                failing.” Just observe it like a cloud passing by. When you
                observe your thoughts instead of reacting, you step outside the
                matrix.
              </li>
              <li>
                <strong>Step 3: End with One Question:</strong> “Is this thought
                even mine, or did the world put it in my head?” This single
                question destroys 60–70% of your frustration over time because
                you realize: most fears are learned, most pressures are fake,
                most comparisons are pointless, most expectations are imaginary.
                You begin trusting your own path, not society’s noise.
              </li>
            </ul>
            <p>
              💥 <strong>Why This Practice Works:</strong> It disconnects you
              from external triggers. It strengthens your inner voice. It
              reduces emotional dependency on social media. It gives clarity
              and self-control. It trains your mind to stay calm in chaos.
              Slowly, frustration loses its roots. You start living life on
              your terms. Do this for 10 minutes every day, and in 2–3 weeks
              you will notice: less anger, less comparison, less mental noise,
              more calmness, more control, more focus. That is what escaping
              the matrix feels like — clarity, peace, and emotional power.
            </p>
          </div>

          <div className="space-y-8">
            <h2 className="font-bold text-2xl">3. 🧘 Relaxed body and mind</h2>
            <p>
              A relaxed body and mind doesn’t mean you have no problems. It means
              you are not carrying your problems inside your muscles, breath, and
              thoughts. Frustration often begins in the body before it reaches
              the mind. For example: When your body is tense, your mind becomes
              restless. When your breathing is shallow, your emotions become
              unstable. When your muscles are tight, your thoughts get stuck.
              When your body is stressed, your reactions become explosive. Your
              body and mind are connected like two sides of the same coin. You
              can’t keep your mind calm if your body is full of tension. A
              relaxed body: has loose muscles, breathes slowly, feels grounded,
              doesn’t hold unnecessary pressure. A relaxed mind: thinks clearly,
              doesn’t jump to conclusions, doesn’t overreact, feels stable,
              recovers quickly. If one is stressed, the other collapses with it.
              But if you relax one, the other naturally follows. This is why
              frustration can be destroyed only when both your body and mind are
              calm and balanced.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🌟 Example: How Stress Builds Without You Noticing
            </h3>
            <p>
              Imagine you had a long day: people annoyed you, some plans didn’t
              work, someone said something hurtful, you didn’t get time to rest.
              You think you moved on, but your body didn’t. Your body is
              holding: tight shoulders, stiff neck, clenched jaw, shallow
              breathing, fast heartbeat. This physical stress silently feeds
              your frustration. So later, even a small thing — someone talking
              loudly, a slow internet connection, a delayed message — irritates
              you instantly. Your mind reacts because your body is already
              stressed. Now imagine the opposite: Someone who relaxes their body
              daily: breathes deeply, releases tension, resets their muscles,
              calms their nervous system. Now even big problems feel lighter,
              manageable, less emotionally heavy. Their body is not fighting
              them — it’s supporting them. That is the power of a relaxed body
              and mind.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🔥 Daily Practice: The “Full-Body Reset” (5 Minutes)
            </h3>
            <p>
              This practice is extremely simple but unbelievably effective. If
              you do this daily, frustration will lose its grip day by day.
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>🕊️ Step 1: Sit or Lie Down Comfortably</strong> Don’t
                force any posture. Just be natural.
              </li>
              <li>
                <strong>🧘 Step 2: Close Your Eyes and Take Slow Breaths</strong> Use
                this pattern: Inhale for 4 seconds, Hold for 2 seconds, Exhale
                for 6 seconds. This tells your brain: “We are safe. We can
                relax.”
              </li>
              <li>
                <strong>
                  💆 Step 3: Relax Each Part of Your Body (Head to Toe)
                </strong>
                Slowly say in your mind: “Relax my forehead…”, “Relax my jaw…”,
                “Relax my neck…”, “Relax my shoulders…”, “Relax my chest…”,
                “Relax my stomach…”, “Relax my legs…”, “Relax my feet…”. As you
                say each line, let the muscles loosen. This releases stored
                frustration.
              </li>
              <li>
                <strong>🧠 Step 4: Let Your Thoughts Float</strong> Don’t force
                silence. Let thoughts come and go gently — like clouds drifting
                in the sky. When the mind stops fighting thoughts, it becomes
                peaceful.
              </li>
              <li>
                <strong>🌿 Step 5: End with This Line:</strong> “My body is calm. My
                mind is clear. I am in control.” Say it softly. Your brain
                starts believing it.
              </li>
            </ul>
            <p>
              💥 <strong>Why This Works So Powerfully:</strong> It releases the
              physical tension that causes emotional frustration. It slows your
              nervous system, preventing overreactions. Your breathing pattern
              switches your brain from “stress mode” to “calm mode.” It clears
              mental fog and improves emotional stability. It creates a habit
              of inner peace that becomes stronger over time. After 1–2 weeks,
              things that used to irritate you no longer affect you as much. A
              relaxed body protects the mind. A relaxed mind protects the heart.
              Together, they protect you from frustration.
            </p>
          </div>

          <div className="space-y-8">
            <h2 className="font-bold text-2xl">4. 🤝 Humbleness and Compassion</h2>
            <p>
              Humbleness and compassion are not weaknesses. They are two of the
              strongest emotional skills a person can develop. Humbleness means:
              you don’t let ego control your reactions, you don’t overestimate
              problems, you don’t take everything personally, you accept that
              you, like everyone else, are still learning, you stay grounded,
              calm, and patient. A humble person doesn’t get frustrated easily
              because they don’t turn every situation into a fight or a
              challenge to their pride. Compassion, on the other hand, means:
              understanding your own emotions, understanding other people’s
              situations, being kind even when things are rough, seeing the pain
              behind someone’s behavior, treating yourself gently when you fail.
              Compassion softens your heart and humbleness strengthens your
              mind. Together, they reduce frustration because they stop
              unnecessary emotional battles — both with others and within
              yourself. When you practice humbleness and compassion, your
              emotional world becomes quieter. You stop overreacting. You stop
              taking offense. You stop holding grudges. You stop blaming
              yourself harshly. You begin to feel lighter. This is powerful
              emotional freedom.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🌟 Example: Why Humbleness and Compassion Reduce Frustration
            </h3>
            <p>
              Imagine someone speaks to you rudely.
              <br />
              <strong>Person A (No humbleness, no compassion):</strong> Gets
              angry immediately, Takes the words personally, Reacts sharply,
              Feels hurt for hours, Keeps thinking about it. Frustration
              increases. Their ego controls their emotions.
              <br />
              <strong>Person B (Humble and compassionate):</strong> Doesn’t take
              it personally, Understands the other person may be tired,
              stressed, or frustrated, Responds calmly or simply walks away,
              Doesn’t replay the moment for the rest of the day, Moves on
              peacefully. This person’s heart is calm because they are not
              fighting everything. They understand this simple truth: Most of
              the time, people behave based on their own pain — not because of
              you. When you approach life with humbleness and compassion,
              conflicts reduce, overreacting decreases, and frustration
              dissolves naturally.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🔥 Daily Practice: “The Soft Heart Ritual” (3 Minutes)
            </h3>
            <p>
              This is a simple but extremely powerful practice that trains you
              to stay calm, kind, and unshakably peaceful.
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Step 1: Place Your Hand on Your Heart 🤲</strong> This
                physically relaxes your emotional center.
              </li>
              <li>
                <strong>Step 2: Take 3 Deep Breaths 🌬️</strong> Slowly
                inhale… Hold… Exhale… Feel the tension melting.
              </li>
              <li>
                <strong>Step 3: Say These 3 Lines Silently:</strong>
                <ol className="list-decimal pl-6">
                  <li>“I am learning every day.” (This builds humbleness.)</li>
                  <li>
                    “Others are also fighting their own battles.” (This builds
                    compassion.)
                  </li>
                  <li>
                    “I don’t need to react. I choose peace.” (This builds
                    emotional control.)
                  </li>
                </ol>
                Repeat these lines gently — not forcefully.
              </li>
              <li>
                <strong>
                  Step 4: Think of One Person (or Yourself) and Send Kindness
                  🌿
                </strong>
                Just say in your mind: “May they be peaceful. May I be
                peaceful.” This softens your heart instantly and releases
                frustration stored inside.
              </li>
            </ul>
            <p>
              💥 <strong>Why This Practice Destroys Frustration:</strong> Ego
              becomes weaker, so you stop overreacting. Compassion melts
              emotional tension. You stop personalizing everything, reducing
              anger. It builds patience, calmness, and clarity. Your emotional
              heart becomes stronger and lighter. You develop a mindset that
              doesn’t get irritated by small problems. You become more
              understanding, which prevents conflicts. Frustration is usually
              born from ego, misunderstanding, and emotional tightness.
              Humbleness and compassion break all three. Do this daily for even
              1 week, and you’ll notice: fewer arguments, less anger, less
              irritation, more peace, more control, more emotional strength.
              This inner softness becomes your shield.
            </p>
          </div>

          <div className="space-y-8">
            <h2 className="font-bold text-2xl">5. 🎯 What Is Focus?</h2>
            <p>
              Focus is the ability to direct your mind toward one thing at a
              time — fully, calmly, and without getting pulled in a thousand
              directions. It is not just “concentration.” Focus is a mental
              discipline. It means: your mind is not scattered, your thoughts
              are not jumping around, you’re not overwhelmed by too many
              things, you know what truly matters at this moment, you can return
              to the present even when your mind wanders. A focused mind is a
              peaceful mind. A distracted mind is a frustrated mind. Most
              frustration comes from this: Your mind is in too many places at
              once. When your attention is scattered, even simple tasks feel
              heavy. Small problems feel bigger. You lose patience easily. But
              when your mind is focused and clear, you handle everything with
              calmness and confidence. Focus gives you inner stability — the
              kind that stops frustration before it even starts.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🌟 Example: Focused Mind vs. Scattered Mind
            </h3>
            <p>
              Imagine two people working on a simple task, like writing a report
              or studying.
              <br />
              <strong>Person A (Scattered Mind):</strong> Checks phone every 2
              minutes, Overthinks other problems, Keeps switching tasks, Gets
              irritated easily, Feels drained quickly, Doesn’t finish anything
              properly. By the end, they feel frustrated, tired, and
              unproductive.
              <br />
              <strong>Person B (Focused Mind):</strong> Puts away distractions,
              Works on one task at a time, Doesn’t think about 10 other things,
              Takes breaks at the right time, Finishes work calmly and
              efficiently, Feels satisfied and peaceful afterward. Same task —
              completely different emotional experience. A focused person has
              control over their day. A distracted person is controlled by their
              day. Focus is not talent. It is a skill — one that can be trained
              daily.
            </p>
            <h3 className="font-bold text-xl mt-4">
              🔥 Daily Practice: “The 5-Minute Single-Task Drill”
            </h3>
            <p>
              This simple exercise retrains your brain to stop jumping from
              thought to thought. It teaches your mind to stay centered,
              grounded, and fully present. Practice this once a day.
            </p>
            <ul className="list-disc pl-6">
              <li>
                <strong>Step 1: Choose One Simple Activity</strong> Examples:
                drinking water, brushing your teeth, folding your clothes,
                washing a cup, writing a short note, cleaning your table.
                Something that doesn’t require effort — just presence.
              </li>
              <li>
                <strong>Step 2: Do Only That One Thing</strong> For the next 5
                minutes, your only job is: Do the activity… nothing else. No
                phone. No multitasking. No thinking about yesterday. No
                planning tomorrow. Just one task.
              </li>
              <li>
                <strong>
                  Step 3: Bring Your Mind Back When It Wanders
                </strong>
                Your mind will drift — that’s normal. When it does, gently say
                in your mind: “Come back.” And return to the task. Every time
                you do this, your focus muscle becomes stronger.
              </li>
              <li>
                <strong>Step 4: Finish With One Line</strong> After 5 minutes,
                say: “I can control my mind.” This rewires your brain to trust
                itself.
              </li>
            </ul>
            <p>
              💥 <strong>Why This Practice Destroys Frustration:</strong> It
              teaches your brain to stop overthinking. It reduces mental chaos.
              It builds patience and emotional stability. It strengthens your
              attention and presence. It gives your mind a “reset button.” It
              reduces stress caused by multitasking. It helps you respond

              calmly instead of reacting emotionally. A focused mind doesn’t
              get frustrated quickly. It stays steady and clear, no matter what
              problems come. After 1–2 weeks of this daily drill, you will
              notice: fewer emotional outbursts, less irritation, more clarity,
              more productivity, more peace, more inner control. Focus is your
              mental shield. Once it strengthens, frustration cannot control
              you anymore.
            </p>
          </div>
        </CardContent>
      </Card>
      <Button 
        onClick={handleDownload}
        className="fixed bottom-8 right-8 rounded-full h-16 w-16 shadow-lg"
      >
        <Download className="h-6 w-6" />
      </Button>
    </main>
  );
}
