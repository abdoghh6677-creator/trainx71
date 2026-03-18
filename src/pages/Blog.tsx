import Layout from "@/components/Layout";
import { useState } from "react";
import { Clock, Tag, X } from "lucide-react";

const posts = [
  {
    title: "5 Nutrition Hacks for Faster Fat Loss",
    category: "Nutrition", readTime: "5 min", date: "Mar 5, 2025",
    excerpt: "Discover the top nutrition strategies that will accelerate your fat loss journey without starving yourself or sacrificing muscle mass.",
    icon: "🥗",
    content: `Fat loss doesn't have to mean suffering. After working with hundreds of clients, here are the 5 nutrition hacks that consistently deliver results:

**1. Eat Protein First at Every Meal**
Protein keeps you full longer and has the highest thermic effect — your body burns 20-30% of protein calories just digesting it. Aim for 30-40g per meal. Start your plate with chicken, eggs, fish, or Greek yogurt before adding anything else.

**2. The 80/20 Hunger Rule**
Stop eating when you're 80% full. It takes 15-20 minutes for your brain to register fullness. Eating slowly and stopping before you're stuffed can cut 200-300 calories per day without any tracking.

**3. Strategic Carb Timing**
Don't cut carbs — time them. Eat the majority of your carbs around your workout (before for energy, after for recovery). Reducing carbs at dinner while keeping protein high accelerates fat burning overnight.

**4. Drink Water Before Meals**
Drinking 500ml of water 30 minutes before meals reduces hunger and naturally decreases calorie intake by 13% on average. Add lemon or cucumber if plain water feels boring.

**5. Sleep 7-9 Hours**
This is nutrition advice: poor sleep elevates ghrelin (hunger hormone) by 24% and reduces leptin (fullness hormone). One bad night of sleep can add 300+ extra calories to your day through increased cravings.

**The Bottom Line**
Fat loss is about creating a sustainable calorie deficit. These hacks make that deficit easier to maintain without white-knuckling through hunger every day. Apply one hack per week and watch your results compound.`
  },
  {
    title: "The Ultimate Push-Pull-Legs Split",
    category: "Training", readTime: "8 min", date: "Feb 28, 2025",
    excerpt: "Learn why PPL is the most effective training split for building muscle and how to structure your week for maximum gains.",
    icon: "💪",
    content: `The Push-Pull-Legs (PPL) split is used by elite bodybuilders and beginners alike — and for good reason. Here's everything you need to know:

**What is PPL?**
- **Push days**: Chest, shoulders, triceps (all pushing muscles)
- **Pull days**: Back, biceps, rear delts (all pulling muscles)  
- **Leg days**: Quads, hamstrings, glutes, calves

**Why PPL Works**
Each muscle group gets trained directly once or twice per week with 48-72 hours of recovery in between. This matches the optimal muscle protein synthesis window (24-48 hours) and prevents overtraining.

**The 6-Day PPL Schedule**
- Monday: Push (Chest focus)
- Tuesday: Pull (Back focus)
- Wednesday: Legs (Quad focus)
- Thursday: Push (Shoulder focus)
- Friday: Pull (Bicep focus)
- Saturday: Legs (Hamstring/Glute focus)
- Sunday: Rest

**Sample Push Day (Chest Focus)**
1. Barbell Bench Press — 4×6-8
2. Incline Dumbbell Press — 3×8-10
3. Cable Fly — 3×12-15
4. Overhead Press — 3×8-10
5. Lateral Raise — 4×15
6. Tricep Pushdown — 3×12

**Progressive Overload is the Key**
PPL only works if you're consistently adding weight or reps. Track every session and aim to beat your previous performance by even 1 rep or 2.5kg per week.

**Who Should Use PPL?**
Intermediate to advanced lifters training 4-6 days per week. Beginners should start with full-body 3x/week before transitioning to PPL.`
  },
  {
    title: "Mindset: The Missing Piece in Your Journey",
    category: "Mindset", readTime: "4 min", date: "Feb 20, 2025",
    excerpt: "Why your mental game matters more than your workout plan — and how to build unshakeable discipline that lasts.",
    icon: "🧠",
    content: `Everyone has access to workout plans. The internet is full of perfect diet templates. So why do 90% of people fail to reach their fitness goals? The answer is mindset.

**Identity Over Motivation**
Motivation is temporary — it peaks on Monday and disappears by Thursday. The people who transform their bodies don't rely on motivation. They build an identity: "I am someone who trains." That identity makes showing up non-negotiable, like brushing your teeth.

**The 2-Day Rule**
Never skip more than 2 consecutive days. One missed workout is a rest day. Two is a pattern. Three is a habit. The 2-day rule keeps your consistency above 85% which is all you need to see dramatic results over time.

**Reframe Failure**
Every missed workout, every cheat meal is data — not failure. Ask "what caused this?" and adjust. The people who succeed aren't the ones who never slip. They're the ones who recover fastest.

**Process Goals vs Outcome Goals**
"Lose 20kg" is an outcome goal — it creates anxiety and feels distant. "Train 4x per week and hit protein every day" is a process goal — it's controllable and builds confidence with every check. Focus on the process and the outcome follows.

**Your Environment is Your Willpower**
Don't rely on discipline — build systems. Lay out your gym clothes the night before. Remove junk food from your house. Find a training partner. Your environment shapes 80% of your behavior before you even think about it.

**The Long Game**
Rome wasn't built in a day. A 1% improvement every week compounds into a 52% improvement in a year. Show up consistently, trust the process, and give your body time to respond.`
  },
  {
    title: "How to Track Macros Without Going Crazy",
    category: "Nutrition", readTime: "6 min", date: "Feb 15, 2025",
    excerpt: "A practical guide to macro tracking that's flexible, realistic, and actually sustainable for real people with real lives.",
    icon: "📊",
    content: `Macro tracking is the most powerful nutrition tool available — but most people do it wrong, burn out in 2 weeks, and swear it off forever. Here's how to do it sustainably:

**What Are Macros?**
- **Protein**: 4 calories per gram — builds and preserves muscle
- **Carbohydrates**: 4 calories per gram — primary energy source
- **Fat**: 9 calories per gram — hormones, brain function, satiety

**Your Starting Numbers**
Use this simple formula:
- Protein: bodyweight (kg) × 2.2g
- Fat: bodyweight (kg) × 0.8g
- Carbs: fill remaining calories

Example (80kg person, 2400 cal goal):
- Protein: 176g (704 cal)
- Fat: 64g (576 cal)
- Carbs: 280g (1120 cal)

**The 80% Rule**
Hit your protein 100% of the time. Hit your calories 90% of the time. Don't stress about carbs vs fat split — that 10% flexibility is what makes this sustainable long-term.

**Best Tracking Apps**
MyFitnessPal has the largest food database. Use the barcode scanner for packaged foods. For home-cooked meals, weigh ingredients raw before cooking — cooked weights vary significantly.

**Practical Tips**
1. Meal prep 3-4 days ahead so you already know your macros
2. Build a rotation of 10-15 meals you eat regularly — stop reinventing the wheel daily
3. Restaurant meals: look up similar items, don't stress about being exact
4. Pre-log your day the night before — this predicts and prevents going over

**When to Stop Tracking**
After 3-6 months of consistent tracking, most people develop accurate food intuition. You can transition to "flexible dieting" — tracking only protein and total calories, eyeballing the rest.`
  },
  {
    title: "Progressive Overload: The Key to Muscle Growth",
    category: "Training", readTime: "7 min", date: "Feb 8, 2025",
    excerpt: "If you're not getting stronger, you're not growing. Here's exactly how to apply progressive overload to every session.",
    icon: "📈",
    content: `Progressive overload is the single most important principle in strength training. Without it, your body has zero reason to change. Here's the complete guide:

**What is Progressive Overload?**
Progressive overload means consistently increasing the demands on your muscles over time. Your body adapts to stress — to keep growing, the stress must keep increasing.

**7 Ways to Apply Progressive Overload**
1. **Add weight**: The classic method. Add 2.5kg when you hit the top of your rep range
2. **Add reps**: 3×8 → 3×9 → 3×10, then increase weight and reset to 3×8
3. **Add sets**: 3 sets → 4 sets → 5 sets over weeks
4. **Reduce rest**: Same weight, less rest = harder workout
5. **Better range of motion**: Deeper squat, fuller stretch on rows
6. **Increase frequency**: Train a muscle 2x instead of 1x per week
7. **Improve technique**: Cleaner reps = better muscle recruitment = more growth

**The Double Progression Method**
This is the most practical approach:
- Set a rep range (e.g., 3×8-12)
- When you hit 3×12 with good form, add weight next session
- Drop back to 3×8 with the new weight and climb again

**Track Everything**
You cannot overload what you don't track. Use a training log (notebook or app). Record: exercise, weight, sets, reps. This is non-negotiable.

**Common Mistakes**
- Chasing heavy weight with bad form (injury risk, less muscle activation)
- Changing exercises too often (can't track progress)
- Not sleeping enough (recovery = where growth happens)
- Expecting linear progress forever (deload every 4-8 weeks)

**Realistic Progress Rates**
- Beginner: 2.5-5kg per week on big lifts
- Intermediate: 2.5kg every 1-2 weeks
- Advanced: 2.5kg every 4-8 weeks
Slow progress is still progress. Trust the compound effect.`
  },
  {
    title: "Sleep & Recovery: The Underrated Muscle Builder",
    category: "Mindset", readTime: "5 min", date: "Jan 30, 2025",
    excerpt: "You don't grow in the gym — you grow when you sleep. Here's why recovery is your secret weapon.",
    icon: "😴",
    content: `Most people treat sleep as optional. The best athletes treat it as their highest-priority performance tool. Here's the science and the strategy:

**Why Sleep Builds Muscle**
During deep sleep (slow-wave sleep), your body releases 70-80% of its daily growth hormone. This is when protein synthesis peaks, muscle fibers repair, and adaptations from training occur. Skip sleep, skip gains — simple.

**The Numbers**
- 7-9 hours is the optimal range for athletic performance
- Below 6 hours: testosterone drops 10-15%, cortisol rises 37%
- A single night of 4-5 hours reduces muscle protein synthesis by 18%

**Sleep Quality vs Quantity**
8 hours of fragmented sleep is worse than 7 hours of deep sleep. Quality matters:
- Keep room temperature 18-20°C (65-68°F)
- Total darkness (even small light sources disrupt melatonin)
- No screens 60 minutes before bed (blue light delays sleep onset by 90 min)
- Consistent sleep/wake time — even on weekends

**Recovery Stack**
Beyond sleep:
1. **Active recovery**: 20-minute walk on rest days maintains blood flow and reduces soreness
2. **Nutrition**: Post-workout carb + protein within 2 hours
3. **Hydration**: 35ml per kg bodyweight daily
4. **Deload weeks**: Every 4-8 weeks, reduce volume by 40-50% to let your nervous system recover

**Signs You're Under-Recovered**
- Performance declining despite consistent training
- Persistent muscle soreness lasting 3+ days
- Mood changes, irritability, poor concentration
- Elevated resting heart rate (+5-7 BPM above normal)

**The Bottom Line**
Your results are built in the gym but earned in your sleep. Prioritize recovery as seriously as your training and nutrition — it's the multiplier that makes everything else work.`
  },
];

const categories = ["All", "Nutrition", "Training", "Mindset"];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);
  const filtered = activeCategory === "All" ? posts : posts.filter(p => p.category === activeCategory);

  if (selectedPost) {
    return (
      <Layout>
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-3xl">
            <button onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 text-sm transition-colors">
              <X size={16} /> Back to Blog
            </button>
            <div className="text-6xl mb-6 text-center">{selectedPost.icon}</div>
            <div className="flex items-center gap-3 mb-4 justify-center">
              <span className="flex items-center gap-1 text-xs font-bold text-neon uppercase">
                <Tag size={10} />{selectedPost.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock size={10} />{selectedPost.readTime} read
              </span>
              <span className="text-xs text-muted-foreground">{selectedPost.date}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-foreground mb-8 text-center leading-tight">
              {selectedPost.title}
            </h1>
            <div className="surface-1 border border-border rounded-xl p-8">
              {selectedPost.content.split('\n\n').map((block, i) => {
                if (block.startsWith('**') && block.endsWith('**') && !block.slice(2).includes('**')) {
                  return <h2 key={i} className="text-xl font-bold text-foreground mt-6 mb-3">{block.replace(/\*\*/g, '')}</h2>;
                }
                if (block.startsWith('**')) {
                  return (
                    <p key={i} className="text-foreground mb-4 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: block.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') }} />
                  );
                }
                if (block.includes('\n- ') || block.startsWith('- ')) {
                  const lines = block.split('\n');
                  return (
                    <ul key={i} className="list-disc list-inside space-y-1 mb-4 text-muted-foreground">
                      {lines.map((line, j) => line.startsWith('- ') ? (
                        <li key={j} dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                      ) : <p key={j} className="text-foreground font-semibold mb-2">{line}</p>)}
                    </ul>
                  );
                }
                if (/^\d+\./.test(block) || block.includes('\n1.') || block.includes('\n- ')) {
                  const lines = block.split('\n');
                  return (
                    <ol key={i} className="list-decimal list-inside space-y-1 mb-4 text-muted-foreground">
                      {lines.map((line, j) => (
                        <li key={j} dangerouslySetInnerHTML={{ __html: line.replace(/^\d+\.\s/, '').replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                      ))}
                    </ol>
                  );
                }
                return (
                  <p key={i} className="text-muted-foreground mb-4 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: block.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                );
              })}
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-black text-center mb-4">
            TrainX7 <span className="text-neon">Blog</span>
          </h1>
          <p className="text-muted-foreground text-center mb-10">Tips, guides, and insights to fuel your journey.</p>
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map(c => (
              <button key={c} onClick={() => setActiveCategory(c)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === c ? "bg-neon text-white glow" : "bg-secondary text-secondary-foreground hover:bg-neon/20 hover:text-neon"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(post => (
              <article key={post.title} className="surface-1 border border-border rounded-xl overflow-hidden group hover:border-neon/50 transition-all hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedPost(post)}>
                <div className="h-44 bg-sky-50 flex items-center justify-center">
                  <span className="text-6xl">{post.icon}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center gap-1 text-xs font-bold text-neon uppercase">
                      <Tag size={10} />{post.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock size={10} />{post.readTime} read
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">{post.date}</span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-neon transition-colors leading-snug">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                  <button className="text-sm text-neon font-semibold hover:underline flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Blog;
