window.TUTOR = window.TUTOR || {};
window.TUTOR.math = window.TUTOR.math || {lessons:{}};
Object.assign(window.TUTOR.math.lessons, {
0: {t:'قوى القوى', book:true, hero:'يلا نفهم القوى من الأول خالص 💪', sections:[
 {h:'🟡 يعني إيه قوة أصلاً؟', say:'أهم درس في الوحدة، ركّز معايا', steps:[
  {x:'القوة طريقة مختصرة نكتب بيها ضرب الرقم في نفسه كذا مرة: <span class="math big">a<sup>n</sup></span> <b>a</b> اسمها <b>الأساس</b>، و<b>n</b> اسمها <b>الأس</b> — يعني a مضروبة في نفسها n مرة.',
   why:'خد مثال بأرقام: <span class="math">2<sup>3</sup></span> يعني 2 مضروبة في نفسها 3 مرات: <span class="math">2 × 2 × 2 = 8</span>. يبقى الأس بيعدّ الرقم اتضرب في نفسه قد إيه، مش بيضربه في نفسه! يعني <span class="math">2<sup>3</sup> ≠ 2 × 3</span> ❌'}]},
 {h:'🟡 القوانين الستة (زي ما هي في كتابك بالظبط)', say:'القوانين دي عمود الدرس كله', ord:true, steps:[
  {x:'<b>ضرب قوتين لهم نفس الأساس:</b> بنجمّع الأسس <span class="math big">a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></span> مثال الكتاب: <span class="math">2<sup>3</sup> × 2<sup>5</sup> = 2<sup>8</sup></span> و <span class="math">a<sup>2</sup> × a<sup>7</sup> = a<sup>9</sup></span>',
   why:'ليه بنجمّع؟ <span class="math">2<sup>3</sup></span> يعني 2×2×2 (3 مرات)، و<span class="math">2<sup>5</sup></span> يعني 2 خمس مرات. لما نضربهم في بعض يبقى عندنا 2 مضروبة 3+5 = 8 مرات. بس كده! الأساس لازم يكون واحد.'},
  {x:'<b>قسمة قوتين لهم نفس الأساس:</b> بنطرح الأسس <span class="math big">a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></span> مثال الكتاب: <span class="math">2<sup>10</sup> ÷ 2<sup>8</sup> = 2<sup>2</sup> = 4</span> و <span class="math">a<sup>7</sup> ÷ a<sup>3</sup> = a<sup>4</sup></span>',
   why:'القسمة عكس الضرب: فوق عندك 10 نسخ من الـ 2 وتحت 8 نسخ، كل واحدة فوق بتطير مع واحدة تحت، يفضل 2×2 بس. عشان كده 10 − 8 = 2.'},
  {x:'<b>قوة حاصل ضرب:</b> القوة بتتوزع على الاتنين <span class="math big">(a × b)<sup>m</sup> = a<sup>m</sup> × b<sup>m</sup></span> مثال الكتاب: <span class="math">(2a)<sup>3</sup> = 8a<sup>3</sup></span> و <span class="math">(ab)<sup>2</sup> = a<sup>2</sup>b<sup>2</sup></span>',
   why:'<span class="math">(2a)<sup>3</sup></span> يعني (2a)×(2a)×(2a). رتّبهم: الـ 2 تلات مرات والـ a تلات مرات = <span class="math">2<sup>3</sup>a<sup>3</sup> = 8a<sup>3</sup></span>. كل واحد جوا القوس بياخد القوة.'},
  {x:'<b>قوة حاصل قسمة:</b> برضه القوة بتتوزع على البسط والمقام <span class="math big">(a ÷ b)<sup>m</sup> = a<sup>m</sup> ÷ b<sup>m</sup></span> مثال الكتاب: <span class="math">(a ÷ 3)<sup>2</sup> = a<sup>2</sup> ÷ 9</span>',
   why:'نفس فكرة قانون الضرب بالظبط، بس مع كسر: القوة تتكتب فوق على البسط وتحت على المقام.'},
  {x:'<b>الأس السالب:</b> بيقلب العدد (بيوديه المقام) <span class="math big">a<sup>−n</sup> = 1 ÷ a<sup>n</sup></span> مثال الكتاب: <span class="math">2<sup>−3</sup> = 1 ÷ 8</span> و <span class="math">a<sup>−5</sup> = 1 ÷ a<sup>5</sup></span>',
   why:'السالب مش معناه إن الناتج سالب! معناه «اقلب الكسر». لو الأس سالب في البسط انزله المقام وشيل السالب، والعكس. دي أشهر غلطة في الامتحان ⚠️'},
  {x:'<b>أي عدد أس صفر = ١</b> <span class="math big">a<sup>0</sup> = 1</span> ولاحظ الفرق المهم اللي الكتاب بيقولك عليه: <span class="math big">3<sup>0</sup> = 1 ، (5a)<sup>0</sup> = 1 ، لكن 3a<sup>0</sup> = 3</span>',
   why:'القوس هو اللي بيحدد القوة بتاعت مين. في <span class="math">3a<sup>0</sup></span> الصفر على الـ a بس، فالـ a⁰ = 1 والـ 3 واقعة بره: 3 × 1 = 3. لكن <span class="math">(3a)<sup>0</sup></span> القوس كله مرفوع لصفر فيبقى كله = 1.'}]},
 {h:'🟡 قانون زيادة بييجي في التدريب: قوة القوة', say:'وده قانون بيكمّل الصورة', steps:[
  {x:'لما قوة تترفع لقوة تانية، الأسس <b>بتتضرب</b> في بعض: <span class="math big">(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></span> مثال: <span class="math">(2<sup>2</sup>)<sup>5</sup> = 2<sup>10</sup></span>',
   why:'<span class="math">(2<sup>2</sup>)<sup>5</sup></span> يعني 2² مضروبة في نفسها 5 مرات، وكل 2² فيها نسختين، يبقى 5 × 2 = 10 نسخ. افتكر: ضرب القوى → جمع الأسس، قوة لقوة → ضرب الأسس.'}]},
 {h:'🟡 أمثلة من كتابك محلولة خطوة خطوة', say:'دي أمثلة الكتاب نفسها، تعالى نحلها مع بعض', steps:[
  {x:'<b>مثال ٢ (١):</b> اختصر <span class="math big">(2<sup>11</sup>)<sup>2</sup> × 2<sup>3</sup> ÷ [(2<sup>6</sup>)<sup>3</sup> × 2<sup>4</sup>]</span> أول خطوة: شيل الأقواس بقانون قوة القوة (اضرب الأسس).'},
  {x:'نضرب الأسس جوا الأقواس: (2¹¹)² → 11×2 = 22، و(2⁶)³ → 6×3 = 18 <span class="math big">= 2<sup>22</sup> × 2<sup>3</sup> ÷ (2<sup>18</sup> × 2<sup>4</sup>)</span>'},
  {x:'نجمّع الأسس في البسط وفي المقام: فوق 22+3 = 25، تحت 18+4 = 22 <span class="math big">= 2<sup>25</sup> ÷ 2<sup>22</sup></span>'},
  {x:'نطرح الأسس: 25 − 22 = 3 <span class="math big">= 2<sup>3</sup> = 8 ✅</span>'}]},
 {h:'🟡 مثال ٢ (٢): نفس الفكرة بس بالرموز', say:'متخافش من الأسس السالبة، نفس القوانين', steps:[
  {x:'<span class="math big">(x<sup>2</sup>)<sup>−3</sup> × (x<sup>−1</sup>)<sup>2</sup> ÷ (x<sup>−3</sup> × x<sup>−4</sup>)</span> امشِ بنفس الترتيب: اضرب أسس الأقواس الأول.',
   why:'بلاش تخاف من الأسس السالبة، هي نفس القوانين بالظبط. الإشارة السالبة بتتضرب عادي زي الأرقام.'},
  {x:'نضرب أسس الأقواس: 2 × (−3) = −6، و (−1) × 2 = −2 <span class="math big">= x<sup>−6</sup> × x<sup>−2</sup> ÷ (x<sup>−3</sup> × x<sup>−4</sup>)</span>'},
  {x:'نجمّع: فوق (−6)+(−2) = −8، وتحت (−3)+(−4) = −7 <span class="math big">= x<sup>−8</sup> ÷ x<sup>−7</sup></span>'},
  {x:'نطرح: −8 − (−7) = −1، وبعدين قانون الأس السالب <span class="math big">= x<sup>−1</sup> = 1 ÷ x ✅</span>',
   why:'سالب ناقص سالب يعني سالب زائد: −8 + 7 = −1. والأس السالب بيودي x المقام.'}]},
 {h:'🟡 مثال ٣ (١): لما الأساسات مختلفة', say:'الفكرة هنا: نوحّد الأساسات الأول', steps:[
  {x:'<span class="math big">4<sup>x+2</sup> × 9<sup>3+x</sup> ÷ 6<sup>2x+3</sup></span> القوانين بتمشي بس لما الأساس واحد، فالفكرة: نوحّد الأساسات. 4 = 2²، 9 = 3²، 6 = 2×3.',
   why:'حوّل كل رقم لعوامله الأولية: 4 يعني 2×2، و9 يعني 3×3، و6 يعني 2×3. كده كل حاجة بقت 2 و 3 بس.'},
  {x:'نوحّد الأساسات بقانون قوة القوة وقانون قوة حاصل الضرب: <span class="math big">= 2<sup>2x+4</sup> × 3<sup>6+2x</sup> ÷ (2<sup>2x+3</sup> × 3<sup>2x+3</sup>)</span>'},
  {x:'نطرح أسس كل أساس لوحده: الـ 2 على الـ 2 والـ 3 على الـ 3 <span class="math big">= 2<sup>(2x+4)−(2x+3)</sup> × 3<sup>(6+2x)−(2x+3)</sup></span>',
   why:'شيل الأقواس بحذر: فوق 2x+4−2x−3 = 1، وللتلاتة 6+2x−2x−3 = 3. لاحظ إن الـ x طارت خالص!'},
  {x:'<span class="math big">= 2<sup>1</sup> × 3<sup>3</sup> = 2 × 27 = 54 ✅</span>'}]},
 {h:'🟡 مثال ٣ (٢): مع الجذور والإشارات', say:'الجذر هنا هو الأساس، تعامل معاه عادي', steps:[
  {x:'<span class="math big">[(√5)<sup>3</sup>]<sup>2</sup> × √5 ÷ (−√5)<sup>5</sup></span> الـ √5 هي الأساس، كأنها a عادية. وخد بالك من السالب جوا قوس المقام.'},
  {x:'نضرب أسس القوس: 3×2 = 6. والـ (−√5)⁵ الأس فيه فردي، فالإشارة السالبة بتفضل: <span class="math big">= (√5)<sup>6</sup> × √5 ÷ [−(√5)<sup>5</sup>]</span>',
   why:'لما عدد سالب يترفع لأس فردي الناتج يفضل سالب، ولأس زوجي يبقى موجب. عشان كده الكتاب كتبها −(√5)⁵.'},
  {x:'نجمّع في البسط: 6+1 = 7، ونقسم: 7−5 = 2، والسالب نازل زي ما هو <span class="math big">= −(√5)<sup>7</sup> ÷ (√5)<sup>5</sup> = −(√5)<sup>2</sup></span>'},
  {x:'والجذر التربيعي بيلغي التربيع: √5 × √5 = 5 <span class="math big">= −5 ✅</span>'}]}
 ],
 practiceTitle:'جرب بنفسك (تدريب ١ وحاول بنفسك ٢ من الكتاب)', practice:[
  {q:'<span class="math">(2<sup>2</sup>)<sup>5</sup> = 2<sup>?</sup></span>', a:'قوة لقوة: اضرب الأسس. 2×5 = 10 ← <span class="math">2<sup>10</sup></span>', long:true},
  {q:'<span class="math">(3<sup>2</sup>)<sup>2x+4</sup> = 3<sup>?</sup></span>', a:'اضرب 2 × (2x+4) = 4x+8 ← <span class="math">3<sup>4x+8</sup></span>', long:true},
  {q:'<span class="math">27<sup>x</sup> = 3<sup>?</sup></span>', a:'27 = 3³، يبقى (3³)^x ← <span class="math">3<sup>3x</sup></span>', long:true},
  {q:'<span class="math">8<sup>x+5</sup> = 2<sup>?</sup></span>', a:'8 = 2³، يبقى (2³)^(x+5)، ونضرب: 3 × (x+5) = 3x+15 ← <span class="math">2<sup>3x+15</sup></span>', long:true},
  {q:'اختصر: <span class="math">(5<sup>3</sup>)<sup>4</sup> × 5<sup>4</sup> ÷ 5<sup>8</sup></span>', a:'(5³)⁴ = 5¹². البسط: 5¹² × 5⁴ = 5¹⁶. قسمة: 16 − 8 = 8 ← <span class="math">5<sup>8</sup></span>', long:true},
  {q:'اختصر: <span class="math">a<sup>6</sup> × (a<sup>−1</sup>)<sup>4</sup> ÷ [(a<sup>2</sup>)<sup>3</sup> × (a<sup>−5</sup>)<sup>2</sup>]</span>', a:'البسط: a⁶ × a⁻⁴ = a². المقام: a⁶ × a⁻¹⁰ = a⁻⁴. القسمة: 2 − (−4) = 6 ← <span class="math">a<sup>6</sup></span>', long:true}
]},
1: {t:'واجب على قوى القوى', hero:'تدريبات على قوانين القوى — جرب وشوف الحل', sections:[
 {h:'🟡 افتكر القوانين بسرعة قبل ما تحل', say:'مراجعة سريعة الأول وبعدين نحل', ord:true, steps:[
  {x:'ضرب نفس الأساس → نجمّع الأسس: <span class="math">a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></span>'},
  {x:'قسمة نفس الأساس → نطرح الأسس: <span class="math">a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></span>'},
  {x:'قوة لقوة → نضرب الأسس: <span class="math">(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></span>'},
  {x:'أس سالب → نقلب: <span class="math">a<sup>−n</sup> = 1 ÷ a<sup>n</sup></span> — وأي عدد أس صفر = 1'}]}],
 practiceTitle:'حل وشوف إجابتك', practice:[
  {q:'اختصر: <span class="math">3<sup>5</sup> × 3<sup>2</sup> ÷ 3<sup>4</sup></span>', a:'نجمع في البسط: 5+2 = 7، نطرح: 7−4 = 3 ← <span class="math">3<sup>3</sup> = 27</span>', long:true},
  {q:'اختصر: <span class="math">(x<sup>3</sup>)<sup>2</sup> × x<sup>−4</sup></span>', a:'قوة القوة: x⁶، وبعدين 6 + (−4) = 2 ← <span class="math">x<sup>2</sup></span>', long:true},
  {q:'اختصر: <span class="math">(2a<sup>2</sup>)<sup>3</sup></span>', a:'القوة تتوزع: 2³ × (a²)³ ← <span class="math">8a<sup>6</sup></span>', long:true},
  {q:'اكتب بأس موجب: <span class="math">5<sup>−2</sup> × a<sup>−3</sup></span>', a:'كل أس سالب بينزل المقام ← <span class="math">1 ÷ (25a<sup>3</sup>)</span>', long:true},
  {q:'قيمة <span class="math">7<sup>0</sup> + (3x)<sup>0</sup> + 5y<sup>0</sup></span>', a:'1 + 1 + 5×1 = <span class="math">7</span> — خد بالك: 5y⁰ = 5×1 مش 1', long:true}]},
2: {t:'المعادلات الأسية', hero:'المجهول ساكن في الأس؟ تعالى نطلّعه 😄', sections:[
 {h:'🟡 الفكرة كلها في سطر', say:'الدرس ده سهل لو فهمت القاعدة دي', steps:[
  {x:'المعادلة الأسية معادلة المجهول فيها موجود في الأس. والقاعدة الذهبية: لو الأساسين متساويين، يبقى الأسس متساوية: <span class="math big">لو a<sup>x</sup> = a<sup>y</sup> يبقى x = y</span> (بشرط a عدد موجب ومش بيساوي 1)',
   why:'منطقي جدًا: لو 2 مضروبة في نفسها عدد معين من المرات طلعت نفس الناتج في الطرفين، يبقى عدد المرات واحد أكيد. بس لازم الأساس يكون موجب ومش 1، عشان 1 أس أي حاجة = 1.'}]},
 {h:'🟡 خطوات الحل دايمًا', say:'3 خطوات ثابتة، احفظهم', ord:true, steps:[
  {x:'<b>وحّد الأساسين:</b> خلّي الطرفين نفس الأساس. مثال: <span class="math">3<sup>x</sup> = 27</span> — الـ 27 دي 3³، يبقى <span class="math">3<sup>x</sup> = 3<sup>3</sup></span>',
   why:'إزاي أعرف 27 = 3³؟ جرب تضرب: 3×3 = 9، ×3 = 27. احفظ القوى المشهورة: قوى 2 (2،4،8،16،32،64،128) وقوى 3 (3،9،27،81) وقوى 5 (5،25،125).'},
  {x:'<b>ساوِ الأسس:</b> <span class="math">x = 3</span> ✅'},
  {x:'مثال أصعب شوية: <span class="math">2<sup>x+1</sup> = 32</span> ← الـ 32 = 2⁵، يبقى <span class="math">x + 1 = 5</span> ← <span class="math">x = 4</span> ✅',
   why:'الأس كله طرف في المعادلة: x+1 = 5، نودّي الـ 1 الناحية التانية بإشارة مخالفة: x = 5 − 1 = 4.'},
  {x:'ولو الأساسين مختلفين؟ حوّلهم لأساس واحد: <span class="math">4<sup>x</sup> = 8</span> ← (2²)^x = 2³ ← <span class="math">2x = 3</span> ← <span class="math">x = 3÷2</span> ✅',
   why:'الـ 4 والـ 8 الاتنين من عيلة الـ 2: 4 = 2² و8 = 2³. (2²)^x = 2^(2x) بقانون قوة القوة.'}]}],
 practiceTitle:'حل المعادلات دي', practice:[
  {q:'<span class="math">5<sup>x</sup> = 125</span>', a:'125 = 5³ ← <span class="math">x = 3</span>', long:true},
  {q:'<span class="math">2<sup>x+3</sup> = 128</span>', a:'128 = 2⁷ ← x+3 = 7 ← <span class="math">x = 4</span>', long:true},
  {q:'<span class="math">(1÷2)<sup>x</sup> = 8</span>', a:'(1÷2)^x = 2^−x، و8 = 2³ ← −x = 3 ← <span class="math">x = −3</span>', long:true},
  {q:'<span class="math">9<sup>x−1</sup> = 27</span>', a:'(3²)^(x−1) = 3³ ← 2(x−1) = 3 ← 2x − 2 = 3 ← <span class="math">x = 5÷2</span>', long:true}]},
3: {t:'واجب على المعادلات الأسية', hero:'تدريب زيادة على المعادلات الأسية 💪', sections:[
 {h:'🟡 افكرني بالقاعدة', say:'قاعدة واحدة بس', steps:[
  {x:'وحّد الأساس ← ساوِ الأسس ← حل المعادلة العادية اللي طلعت. لو لقيت أساسين مختلفين، حوّلهم لعوامل أولية (2، 3، 5، 7).'}]}],
 practice:[
  {q:'<span class="math">3<sup>2x</sup> = 81</span>', a:'81 = 3⁴ ← 2x = 4 ← <span class="math">x = 2</span>', long:true},
  {q:'<span class="math">4<sup>x</sup> = 64</span>', a:'64 = 4³ ← <span class="math">x = 3</span> (أو بالتحويل لأساس 2: 2x... 4³=64 ✓)', long:true},
  {q:'<span class="math">2<sup>3x−1</sup> = 16</span>', a:'16 = 2⁴ ← 3x−1 = 4 ← 3x = 5 ← <span class="math">x = 5÷3</span>', long:true},
  {q:'<span class="math">25<sup>x</sup> = 125</span>', a:'(5²)^x = 5³ ← 2x = 3 ← <span class="math">x = 3÷2</span>', long:true},
  {q:'<span class="math">7<sup>x+2</sup> = 1</span>', a:'أي عدد أس صفر = 1 ← x+2 = 0 ← <span class="math">x = −2</span>', long:true}]},
4: {t:'الدالة التربيعية', hero:'أول منحنى في حياتك: القوس الجميل ⛰️', sections:[
 {h:'🟡 شكلها إيه؟', say:'الدالة دي شكلها على الرسم حلو أوي', steps:[
  {x:'الدالة التربيعية أبسط صورها: <span class="math big">f(x) = ax<sup>2</sup></span> حيث a عدد حقيقي مش بصفر. رسمتها منحنى اسمه <b>القطع المكافئ (البارابولا)</b>: قوس متماثل رأسه عند نقطة الأصل (0، 0)، ومحور تماثله هو محور الصادات.',
   why:'متماثل يعني النص اليمين مراية النص الشمال: قيمة الدالة عند x = 2 هي نفسها عند x = −2، لأن التربيع بيأكل الإشارة السالبة.'}]},
 {h:'🟡 إشارة a بتحدد كل حاجة', say:'بص على a الأول قبل أي حاجة', ord:true, steps:[
  {x:'لو <b>a موجبة</b>: القوس مفتوح <b>لفوق</b> ⤴، وللدالة <b>أصغر قيمة</b> = 0 عند x = 0. كل ما |a| تكبر، القوس بيضيق.'},
  {x:'لو <b>a سالبة</b>: القوس مفتوح <b>لتحت</b> ⤵، وللدالة <b>أكبر قيمة</b> = 0 عند x = 0.',
   why:'لأن x² دايمًا موجبة أو صفر، فالإشارة كلها جاية من a: a موجبة × x² موجبة = ناتج موجب دايمًا (مش بينزل تحت الصفر)، والعكس.'}]},
 {h:'🟡 إزاي ترسمها بإيدك', say:'جدول صغير وبعدين وصّل النقط', ord:true, steps:[
  {x:'اعمل جدول قيم: اختار قيم x متناظرة (−2، −1، 0، 1، 2) واحسب f(x) لكل واحدة.'},
  {x:'مثال: <span class="math">f(x) = x<sup>2</sup></span> <table class="t"><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td></tr><tr><th>f(x)</th><td>4</td><td>1</td><td>0</td><td>1</td><td>4</td></tr></table>',
   why:'عوّض: (−2)² = 4، (−1)² = 1، (0)² = 0، (1)² = 1، (2)² = 4. لاحظ التماثل حوالين الصفر!'},
  {x:'علّم النقط على الشبكة التربيعية ووصّلهم بمنحنى ناعم (مش خطوط مستقيمة)، يطلعلك القوس المفتوح لفوق ✅'}]}],
 practice:[
  {q:'قيمة <span class="math">f(x) = 2x<sup>2</sup></span> عند x = 3', a:'2 × 3² = 2 × 9 = <span class="math">18</span>', long:true},
  {q:'للدالة <span class="math">f(x) = −3x<sup>2</sup></span>: أكبر قيمة أم أصغر قيمة؟ وقد إيه؟', a:'a سالبة ← القوس لتحت ← <span class="math">أكبر قيمة = 0 عند x = 0</span>', long:true},
  {q:'النقطة (4، 16) بتنتمي لمنحنى <span class="math">f(x) = x<sup>2</sup></span>؟', a:'f(4) = 16 ✓ يساوي الإحداثي الصادي ← <span class="math">أيوه بتنتمي</span>', long:true},
  {q:'أي الدوال أضيق قوسًا: <span class="math">y = 2x<sup>2</sup></span> أم <span class="math">y = 5x<sup>2</sup></span>؟', a:'كل ما |a| تكبر القوس بيضيق ← <span class="math">y = 5x<sup>2</sup></span>', long:true}]},
5: {t:'واجب على الدالة التربيعية', hero:'تدريبات على الدالة التربيعية 📈', sections:[
 {h:'🟡 اللي لازم تفتكره', say:'تلخيص في 3 سطور', ord:true, steps:[
  {x:'f(x) = ax² ← قوس رأسه نقطة الأصل ومحور تماثله محور الصادات.'},
  {x:'a موجبة ← فوق ← أصغر قيمة 0. a سالبة ← تحت ← أكبر قيمة 0.'},
  {x:'النقطة (س، ص) على المنحنى لو ص = f(س).'}]}],
 practice:[
  {q:'أكمل جدول <span class="math">f(x) = −x<sup>2</sup></span> عند x = −2، 0، 2', a:'f(−2) = −4، f(0) = 0، f(2) = −4 ← القوس لتحت', long:true},
  {q:'النقطة (3، −18) على منحنى <span class="math">f(x) = −2x<sup>2</sup></span>؟', a:'f(3) = −2×9 = −18 ✓ ← <span class="math">أيوه</span>', long:true},
  {q:'لو منحنى f(x) = ax² بيمر بالنقطة (2، 12)، جيب a', a:'12 = a×4 ← <span class="math">a = 3</span>', long:true}]},
6: {t:'مجموعة الأصفار الحقيقية لدوال كثيرات الحدود', hero:'إيه اللي يخلي الدالة بصفر؟ 🎯', sections:[
 {h:'🟡 يعني إيه صفر الدالة؟', say:'الفكرة بسيطة جدًا', steps:[
  {x:'<b>الصفر الحقيقي</b> للدالة هو قيمة x اللي بتخلي <span class="math">f(x) = 0</span>. و«مجموعة الأصفار» يعني كل القيم اللي بتعمل كده. على الرسم، دي النقط اللي المنحنى بيقطع فيها محور السينات.',
   why:'سماها صفر لأن الناتج بيطلع صفر لما نعوّض بيها. زي مثلًا لو f(x) = x − 2، فالصفر بتاعها هو 2 لأن f(2) = 0.'}]},
 {h:'🟡 الطريقة: حلّل وساوِ كل عامل بصفر', say:'التحليل هو مفتاح الدرس ده', ord:true, steps:[
  {x:'<b>عامل مشترك:</b> <span class="math">f(x) = x<sup>2</sup> + 3x = x(x + 3)</span> ← x = 0 أو x + 3 = 0 ← الأصفار <span class="math">{0, −3}</span>',
   why:'لما حاصل ضرب حاجتين = صفر، لازم واحدة فيهم تكون صفر. دي قاعدة الحل كله.'},
  {x:'<b>فرق بين مربعين:</b> <span class="math">f(x) = x<sup>2</sup> − 9 = (x−3)(x+3)</span> ← الأصفار <span class="math">{3, −3}</span>',
   why:'فرق بين مربعين دايمًا بيتحلل: مربع الأول − مربع التاني = (الأول − التاني)(الأول + التاني).'},
  {x:'<b>ثلاثي الحدود:</b> <span class="math">f(x) = x<sup>2</sup> − 5x + 6 = (x−2)(x−3)</span> ← الأصفار <span class="math">{2, 3}</span>',
   why:'دوّر على عددين حاصل ضربهم = الحد الثابت (+6) ومجموعهم = معامل x (−5). العددين: −2 و −3. بالموجب: 2 و 3 بإشارة سالبة في القوسين.'}]}],
 practice:[
  {q:'أصفار <span class="math">f(x) = x<sup>2</sup> − 16</span>', a:'(x−4)(x+4) = 0 ← <span class="math">{4, −4}</span>', long:true},
  {q:'أصفار <span class="math">f(x) = x<sup>2</sup> + 7x + 12</span>', a:'عددين ضربهم 12 ومجموعهم 7: 3 و4 ← (x+3)(x+4) ← <span class="math">{−3, −4}</span>', long:true},
  {q:'أصفار <span class="math">f(x) = 2x<sup>2</sup> − 8x</span>', a:'عامل مشترك 2x: 2x(x−4) = 0 ← <span class="math">{0, 4}</span>', long:true}]},
7: {t:'واجب على مجموعة الأصفار الحقيقية', hero:'تدريب على إيجاد الأصفار 🎯', sections:[
 {h:'🟡 خطوات ثابتة', say:'3 خطوات وخلاص', ord:true, steps:[
  {x:'حط الدالة = صفر.'},
  {x:'حلّل (عامل مشترك / فرق مربعين / ثلاثي حدود).'},
  {x:'ساوِ كل قوس بصفر وحل، واكتب الأصفار في مجموعة { }.'}]}],
 practice:[
  {q:'أصفار <span class="math">f(x) = x<sup>2</sup> − x − 6</span>', a:'ضربهم −6 ومجموعهم −1: −3 و+2 ← (x−3)(x+2) ← <span class="math">{3, −2}</span>', long:true},
  {q:'أصفار <span class="math">f(x) = x<sup>3</sup> − 4x</span>', a:'عامل مشترك x: x(x²−4) = x(x−2)(x+2) ← <span class="math">{0, 2, −2}</span>', long:true},
  {q:'أصفار <span class="math">f(x) = x<sup>2</sup> + 6x + 9</span>', a:'مربع كامل: (x+3)² = 0 ← <span class="math">{−3}</span> صفر واحد مكرر', long:true}]},
8: {t:'دوال الكسور الجبرية النسبية', hero:'كسور فيها x؟ أسهل مما تتخيل', sections:[
 {h:'🟡 يعني إيه كسر جبري نسبي؟', say:'كسر عادي بس فيه رموز', steps:[
  {x:'دالة الكسر الجبري النسبي شكلها: كثيرة حدود ÷ كثيرة حدود، زي: <span class="math big">f(x) = (x + 1) ÷ (x − 2)</span> وبما إن القسمة على صفر ممنوعة، فالدرس كله بيدور حوالين المقام.',
   why:'القسمة على صفر ملهاش معنى في الرياضة، فأي قيمة لـ x بتخلي المقام صفر بنستبعدها من المجال.'}]},
 {h:'🟡 المجال: مين ممنوع؟', say:'المقام هو البطل هنا', ord:true, steps:[
  {x:'<b>مجال</b> دالة الكسر الجبري = كل الأعداد الحقيقية <b>ما عدا أصفار المقام</b>. مثال: <span class="math">f(x) = (x+1) ÷ (x−2)</span> المقام = صفر لما x = 2 ← المجال <span class="math">ح − {2}</span>',
   why:'جيب أصفار المقام بحل المعادلة: x − 2 = 0 ← x = 2. القيمة دي بس هي الممنوعة، الباقي كله مسموح.'},
  {x:'مثال تاني: <span class="math">f(x) = 3 ÷ (x<sup>2</sup> − 4)</span> المقام (x−2)(x+2) ← المجال <span class="math">ح − {2, −2}</span>'}]},
 {h:'🟡 تبسيط الكسر الجبري', say:'حلّل واختصر زي الكسور العادية', ord:true, steps:[
  {x:'حلّل البسط والمقام لعوامل.'},
  {x:'اختصر العامل المشترك. مثال: <span class="math big">(x<sup>2</sup> − 4) ÷ (x + 2) = (x−2)(x+2) ÷ (x+2) = x − 2</span> بشرط <span class="math">x ≠ −2</span>',
   why:'زي 12÷18 = (2×6)÷(3×6) = 2÷3 بالظبط. بس انتبه: الشرط x ≠ −2 يفضل موجود، لأن الكسر الأصلي كان ممنوع عندها حتى بعد الاختصار.'}]}],
 practice:[
  {q:'مجال <span class="math">f(x) = 5 ÷ (x + 7)</span>', a:'المقام = 0 عند x = −7 ← <span class="math">ح − {−7}</span>', long:true},
  {q:'اختصر: <span class="math">(x<sup>2</sup> + 3x) ÷ x</span>', a:'حلل البسط: x(x+3) ÷ x ← <span class="math">x + 3</span> بشرط x ≠ 0', long:true},
  {q:'مجال <span class="math">f(x) = x ÷ (x<sup>2</sup> − 9)</span>', a:'(x−3)(x+3) ← <span class="math">ح − {3, −3}</span>', long:true}]},
9: {t:'واجب على دوال الكسور الجبرية النسبية', hero:'تدريب على المجال والتبسيط', sections:[
 {h:'🟡 قاعدتين بس', say:'المقام هو المفتاح', ord:true, steps:[
  {x:'المجال: ح مع دا أصفار المقام.'},
  {x:'التبسيط: حلّل ← اختصر ← سيب الشرط. '}]}],
 practice:[
  {q:'مجال <span class="math">f(x) = (2x+1) ÷ (x−5)</span>', a:'x−5 = 0 ← x = 5 ← <span class="math">ح − {5}</span>', long:true},
  {q:'اختصر: <span class="math">(x<sup>2</sup> − 1) ÷ (x − 1)</span>', a:'(x−1)(x+1) ÷ (x−1) ← <span class="math">x + 1</span> بشرط x ≠ 1', long:true},
  {q:'اختصر: <span class="math">(2x<sup>2</sup> + 4x) ÷ (2x)</span>', a:'2x(x+2) ÷ 2x ← <span class="math">x + 2</span> بشرط x ≠ 0', long:true}]}
});
