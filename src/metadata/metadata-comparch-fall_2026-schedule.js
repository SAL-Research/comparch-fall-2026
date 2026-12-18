// Weekly schedule for CS 423/520 Computer Architecture (Bilkent, Fall 2026).
//
// Structure: weeks -> days -> lectures. Lecture numbers (L1a, L2b, ...) are
// computed by the build: the day number counts lecture days across the course,
// and the part letter (a, b, c) is the lecture's position within its day
// (omitted for single-lecture days). Do not put lecture numbers in this file.
// Exceptions: an explicit `number` (e.g. 'LR1') or `exam: true` keeps a day
// out of the count; `alternatives: true` on a day marks mutually exclusive
// candidate lectures that share the plain day number.
//
// During the semester, populate lecture materials by replacing 'TBA' with a
// URL (pptx, pdf, video). Lectures reference reading materials by
// `required_readings: ['<key>', ...]` and `optional_readings: [...]`
// (optional) keys defined in the readings metadata file; a reading may be
// required in one lecture and optional in another.

module.exports = {
  schedule_note: 'Slides (PPTX and PDF) and lecture videos will be linked next to each lecture as the semester progresses. Video recordings will be collected in the course\'s <a href="https://www.youtube.com/playlist?list=PLW6NIJ89f9Z4">YouTube Playlist</a>',
  weeks: [
    {
      theme: 'Introduction and Foundation',
      days: [
        {
          date: 'Sep 17',
          video: 'https://youtube.com/live/ydWcSpEcL-8?feature=share',
          lectures: [
            { 
              title: 'Course Info and Logistics', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l1a-course_info_and_logistics-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l1a-course_info_and_logistics-after_lecture.pdf'
            },
            { 
              title: 'Computer Organization and Design Principles: Introduction and Basics', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l1b-computer_organization_and_design_principles_introduction_and_basics-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l1b-computer_organization_and_design_principles_introduction_and_basics-after_lecture.pdf', 
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 1' }
              ], 
              optional_readings: [
                'hamming1986you', 
                'jouppi2017indatacenter', 
                'lee2013tiered', 
                'patterson1980case', 
                'kim2014flipping'
              ]
            },
          ],
        },
      ],
    },
    {
      theme: 'Pipelined Microarchitecture Fundamentals',
      days: [
        {
          date: 'Sep 21',
          video: 'https://youtube.com/live/aFG72U8NA3E?feature=share',
          lectures: [
            { title: 'ISA Design Principles', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l2a-isa_design_principles-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l2a-isa_design_principles-after_lecture.pdf', 
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 1' }
              ],
              optional_readings: [
                {key: 'patt2003introduction', part: 'Chapter 4'},
                {key: 'harris2007digital', part: 'Chapters 6 and 7'},
                'patterson1980case',
                'burks1946preliminary'
              ]
            },
            { 
              title: 'Performance Evaluation', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l2b-performance_evaluation-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l2b-performance_evaluation-after_lecture.pdf', 
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 1' }
              ]
            },
            // { title: 'Trends, Tradeoffs and Design Fundamentals of Computer Architecture', pptx: 'TBA', pdf: 'TBA'},
          ],
        },
        {
          date: 'Sep 24',
          video: 'https://youtube.com/live/0kXJYZkH7IQ?feature=share',
          lectures: [
            { 
              title: 'Performance Evaluation', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l3a-performance_evaluation-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l3a-performance_evaluation-after_lecture.pdf', 
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 1' }
              ],
              optional_readings: [
                {key: 'harris2007digital', part: 'Chapter 7.3'},
                {key: 'harris2007digital', part: 'Chapter 7.4'},
                'amdahl1967validity',
                'madhav2026spec',
                'gonzalez1996energy'
              ]
            },
            { 
              title: 'In-Order Pipelined CPU Design', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l3b-inorder_pipeline-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l3b-inorder_pipeline-after_lecture.pdf', 
              required_readings: [
                {key: 'harris2007digital', part: 'Chapter 7.3'},
                {key: 'harris2007digital', part: 'Chapter 7.4'},
                {key: 'harris2007digital', part: 'Chapter 7.5'},
              ]
            },
          ],
        },
        {
          date: 'Sep 25', video: 'TBA',
          events: [{ type: 'assigned', hw: 'hw1' }],
        }
      ],
    },
    {
      theme: 'No Lectures',
      days: [
        { date: 'Sep 28', note: 'No lecture', video: 'TBA'},
        { date: 'Oct 1', note: 'No lecture', video: 'TBA'},
      ],
    },
    {
      theme: 'Pipeline Hazards, Out-of-Order Execution, and Tomasulo\'s Algorithm',
      days: [
        {
          date: 'Oct 5',
          video: 'https://youtube.com/live/IWXalgEIhJg?feature=share',
          lectures: [
            { 
              title: 'Pipeline Hazards', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l4a-pipeline_hazards-after_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l4a-pipeline_hazards-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Appendix C.2'}
              ]
            },
            { 
              title: 'Out-of-Order Pipeline Design', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l4b-out_of_order_pipeline_design-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l4b-out_of_order_pipeline_design-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 3.1'},
                { key: 'hennessy2012computer', part: 'Chapter 3.4'}, 
                { key: 'hennessy2012computer', part: 'Chapter 3.5'},
                { key: 'hennessy2012computer', part: 'Chapter 3.6'}
              ],
              optional_readings: [
                { key: 'hennessy2012computer', part: 'Appendix C.2'}, 
                { key: 'hennessy2012computer', part: 'Appendix C.3'}, 
                { key: 'hennessy2012computer', part: 'Appendix C.4'},
                { key: 'hennessy2012computer', part: 'Appendix C.5'},
                { key: 'harris2007digital', part: 'Chapter 7.8'},
                { key: 'harris2007digital', part: 'Chapter 7.9'},
                'tomasulo1967efficient',
                'smith1995microarchitecture',
                'smith1988implementing',
                'patt1985hps', 
                'hwu1987checkpoint'
              ]
            },
          ],
        },
        {
          date: 'Oct 8',
          video: 'https://youtube.com/live/zeK3quWwJPQ',
          lectures: [
            { 
              title: 'A Deeper Look into Out-of-Order Pipeline Design', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l5a-a_deeper_look_into_out_of_order_pipeline_design-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l5a-a_deeper_look_into_out_of_order_pipeline_design-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 3.4'},
                { key: 'hennessy2012computer', part: 'Chapter 3.6'}
              ],
              optional_readings: [
                'dennis1975preliminary',
                'gurd1985manchester',
                'patt1985hps',
                'smith1995microarchitecture'
              ]
            },
            {
              title: 'Tomasulo\'s Algorithm',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l5b-tomasulos_algorithm-before_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l5b-tomasulos_algorithm-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 3.4'},
                { key: 'hennessy2012computer', part: 'Chapter 3.5'},
                { key: 'hennessy2012computer', part: 'Appendix C.7'}
              ],
              optional_readings: [
                'tomasulo1967efficient',
                'patt1985hps',
                'smith1995microarchitecture',
                'chrysos1998memory',
                'amdahl1967validity'
              ]
            }
            // { title: 'Critical Paper Reviews in Computer Architecture', pptx: 'TBA', pdf: 'TBA'},
          ],
          // events: [{ type: 'assigned', hw: 'bonus1' }],
        },
      ],
    },
    {
      theme: 'Out-of-Order Execution in an Imperfect Universe',
      days: [
        {
          date: 'Oct 12',
          video: 'https://youtube.com/live/aPcqjonypmM',
          lectures: [
            { 
              title: 'Branch Prediction', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l6a-branch_prediction-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l6a-branch_prediction-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 3.3'}
              ],
              optional_readings: [
                'yeh1991two',
                'pan1992improving',
                'mcfarling1993combining',
                'lee1997bimode',
                'sprangle1997agree',
                'kessler1999alpha',
                'jimenez2001dynamic',
                'seznec2006case'
              ]
            },
            { 
              title: 'Precise Exceptions, Interrupts, HPS, and Checkpoint Repair', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l6b-precise_exceptions_interrupts_hps_and_checkpoint_repair-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l6b-precise_exceptions_interrupts_hps_and_checkpoint_repair-before_lecture.pdf',
              required_readings: [
                'smith1988implementing',
                'patt1985hps',
                'hwu1987checkpoint',
                { key: 'hennessy2012computer', part: 'Chapter 3.6'},
                { key: 'hennessy2012computer', part: 'Appendix C.4'}
              ],
              optional_readings: [
                'patt1985critical',
                'patt2001requirements',
                'patt2024randomthoughts',

              ] 
            }
          ],
        },
        {
          date: 'Oct 15',
          video: 'https://youtube.com/live/fkkD0guh50s',
          lectures: [
            { 
              title: 'Cache Organization', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l7a-cache_organization-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l7a-cache_organization-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Appendix B.1'},
                { key: 'hennessy2012computer', part: 'Appendix B.2'},
                { key: 'hennessy2012computer', part: 'Appendix B.3'},
                { key: 'hennessy2012computer', part: 'Chapter 2'}
              ],
              optional_readings: [
                { key: 'harris2007digital', part: 'Chapter 8.1'},
                { key: 'harris2007digital', part: 'Chapter 8.2'},
                { key: 'harris2007digital', part: 'Chapter 8.3'},
                'kim2014memory',
                'wilkes1965slave',
                'liptay1968structural',
                'belady1966study',
                'qureshi2006case'
              ]
            },
            {
              title: 'Prefetching and Runahead Execution',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l7b-prefetching_and_runahead_execution-before_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l7b-prefetching_and_runahead_execution-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 2.2'}
              ],
              optional_readings: [
                'jouppi1990improving',
                'baer1991effective',
                'srinath2007feedback',
                'dundas1997improving',
                'mutlu2003runahead'
              ]
            },
          ],
        },
        {
          date: 'Oct 18',
          video: 'TBA',
          note: 'Sunday, no lecture (deadline 23:59)',
          events: [
            { type: 'due', hw: 'hw1' },
          ],
        },
      ],
    },
    {
      theme: 'Speculative Execution and Memory',
      days: [
        {
          date: 'Oct 19',
          video: 'https://youtube.com/live/o8INICbyzWg',
          lectures: [
            { 
              title: 'Computer Architecture X Security: A Security Perspective on Non-Retired Instructions', 
              note: 'Guest Lecture by <a href="https://misc0110.net">Michael Schwarz</a>', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/michael_schwarz-comparch-2026-fall-l8-comparch_x_security-before_lecture.pdf'},
          ],
        },
        {
          date: 'Oct 22',
          video: 'https://youtube.com/live/ACMbRMEMdbk',
          lectures: [
            { 
              title: 'DRAM Architecture', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l9a-dram_architecture-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l9a-dram_architecture-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 2.3'},
                { key: 'hennessy2012computer', part: 'Appendix B.1'}
              ],
              optional_readings: [
                'kim2012case',
                'meza2015revisiting',
                'liu2012raidr',
                'qureshi2015avatar'
              ]
            },
            // Memory Controllers: not reached on Oct 22 (DRAM Architecture took the whole day) -> Oct 26
            // { title: 'Dataflow and VLIW', pptx: 'TBA', pdf: 'TBA', video: 'TBA',
            // //   optional_readings: ['ebcioglu1997daisy']
            // },
          ],
        },
        {
          date: 'Oct 23', video: 'TBA',
          events: [{ type: 'assigned', hw: 'hw2' }],
        },
      ],
    },
    {
      theme: 'Memory Controllers',
      days: [
        {
          date: 'Oct 26',
          video: 'https://www.youtube.com/live/m1mMMoQsJRg?si=d6tB786jhftBiq6S',
          lectures: [
            {
              title: 'Memory Controllers and Memory Request Scheduling',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l10-memory_controllers-after_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l10-memory_controllers-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 2.3'}
              ],
              optional_readings: [
                'liu2012raidr',
                'qureshi2015avatar',
                'ipek2008self',
                'hassan2024self'
              ]
            },
          ],
        },
        {
          date: 'Oct 29',
          video: 'TBA',
          note: 'No lecture (Republic Day)',
        },
      ],
    },
    {
      theme: 'Memory Scheduling and Critical Paper Reviews',
      days: [
        {
          date: 'Nov 2',
          video: 'https://youtu.be/_nxpZFPdfkI',
          note: 'No live lecture, watch the video.',
          lectures: [
            { 
              title: 'Critical Paper Reviews', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l11-paper_review-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l11-paper_review-after_lecture.pdf'
            },
          ]
        },
        {
          date: 'Nov 5',
          video: 'https://youtube.com/live/0xuOmbjl0es',
          lectures: [
            { 
              title: 'Memory Scheduling', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l12-memory_scheduling-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l12-memory_scheduling-after_lecture.pdf',
              optional_readings: [
                'moscibroda2007memory',
                'rixner2000memory',
                'mutlu2007stall',
                'mutlu2008parallelism',
                'kim2010atlas',
                'kim2010thread',
                'muralidhara2011reducing',
                'subramanian2014blacklisting',
                'eyerman2008system',
                'esmailidokht2024mess',
                'bostanci2026cleaning'
              ]
            },
            // Parallelism/Flynn and GPU moved after the midterm (Dec 7, Dec 10)
          ],
        },
        {
          date: 'Nov 8',
          video: 'TBA',
          note: 'Sunday, no lecture (deadline 23:59)',
          events: [
            { type: 'due', hw: 'hw2' },
          ],
        },
      ],
    },
    {
      theme: 'Midterm Week',
      days: [
        {
          date: 'Nov 9',
          video: 'https://youtube.com/live/TanAqIGhdv8',
          lectures: [
            { 
              number: 'LR1', 
              title: 'Review Session', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-lr1-review_session-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-lr1-review_session-after_lecture.pdf'
            },
          ],
        },
        {
          date: 'Nov 12',
          video: 'TBA',
          exam: 'Midterm Exam',
        }
      ],
    },
    {
      theme: 'Memory Robustness',
      days: [
        {
          date: 'Nov 16',
          video: 'https://youtube.com/live/ZcFpE7EA-tQ',
          lectures: [
            { 
              title: 'Virtual Memory and TLB', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l13a-virtual_memory_and_tlb-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l13a-virtual_memory_and_tlb-before_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Appendix B.4' },
                { key: 'hennessy2012computer', part: 'Appendix B.5' },
                { key: 'hennessy2012computer', part: 'Chapter 2.4' }
              ],
              optional_readings: [
                'zhao2023contiguitas',
                'kanellopoulos2023utopia',
                'margaritov2021ptemagnet',
                'fatima2023vpim',
                'sonmez2024fleximem',
                'kanellopoulos2025virtuoso',
                'gras2017aslr',
                'gras2018translation',
                'wang2025peek',
                'seaborn2015exploiting',
                'mutlu2023fundamentally'
              ]
            },
            {
              title: 'DRAM Read Disturbance I: RowHammer',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l13b-dram_read_disturbance_rowhammer-after_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l13b-dram_read_disturbance_rowhammer-after_lecture.pdf',
              required_readings: [
                'kim2014flipping',
                'mutlu2023fundamentally'
              ],
              optional_readings: [
                'meza2015revisiting',
                'seaborn2015exploiting',
                'gruss2016rowhammerjs',
                'vanderveen2016drammer',
                'frigo2018grand',
                'tatar2018throwhammer',
                'lipp2020nethammer',
                'kwong2020rambleed',
                'hong2019terminal',
                'yao2020deephammer',
                'kogler2022halfdouble',
                'loughlin2022moesi',
                'cojocar2019exploiting',
                'hassan2021uncovering',
                'mutlu2019rowhammer',
                'mutlu2023flipping',
                'qazi2024soothsayer',
                'jattke2024zenhammer',
                'kim2020revisiting',
                'orosa2021deeper',
                'yaglikci2022understanding',
                'olgun2023experimental',
                'olgun2024read',
                'yaglikci2024spatial',
                'yaglikci2024enabling',
                'olgun2023drambender'
              ]
            }
          ],
          events: [{ type: 'assigned', hw: 'bonus1' }],
          note: 'Livestream is broken in the first half of the lecture. Here is a <a href="https://www.youtube.com/live/oEo_kCDwKtE?si=K-HrWNN6tchn_HK2">replacement</a> from one of the virtual memory experts, Konstantinos Kanellopoulos.'
        },
        {
          date: 'Nov 19',
          video: 'https://www.youtube.com/live/tFkYN-LsRxM?si=xcIjqOH_gCbnwAws',
          lectures: [
            {
              title: 'DRAM Read Disturbance II',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l14-dram_read_disturbance_ii-before_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l14-dram_read_disturbance_ii-before_lecture.pdf',
              required_readings: [
                'luo2023rowpress'
              ],
              optional_readings: [
                'kim2020revisiting',
                'orosa2021deeper',
                'yaglikci2022understanding',
                'olgun2023experimental',
                'olgun2024read',
                'yaglikci2024spatial',
                'yaglikci2024enabling',
                'olgun2023drambender',
                'kim2014flipping',
                'frigo2020trrespass',
                'hassan2021uncovering',
                'yuksel2025columndisturb',
                'olgun2025variable',
                'yaglikci2021blockhammer',
                'canpolat2024breakhammer',
                'canpolat2025chronus',
                'yaglikci2021security',
                'seyedzadeh2017counter',
                'qureshi2026salt',
                'kakolyris2026columnkeeper',
                'hassan2024self'
              ]
            },
          ]
        },
      ],
    },
    {
      theme: 'Robust Memory and Parallel Execution',
      days: [
        {
          date: 'Nov 23',
          video: 'https://youtube.com/live/bjABtLDmBtg',
          lectures: [
            { 
              title: 'DRAM Read Disturbance Solutions and Self-Managing DRAM', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l15-read_disturbance_solutions_and_self_managing_dram-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l15-read_disturbance_solutions_and_self_managing_dram-after_lecture.pdf',
              required_readings: [
                'hassan2024self'
              ],
              optional_readings: [
                'kim2014flipping',
                'kim2020revisiting',
                'luo2023rowpress',
                'frigo2020trrespass',
                'hassan2021uncovering',
                'yuksel2025columndisturb',
                'olgun2025variable',
                'canpolat2025chronus',
                'hassan2019crow',
                'saileshwar2022randomized',
                'saxena2022aqua',
                'woo2023scalable',
                'wi2023shadow',
                'seshadri2013rowclone',
                'brasser2017cant',
                'vanderveen2018guardion',
                'konoth2018zebram',
                'loughlin2023siloz',
                'yaglikci2021blockhammer',
                'park2020graphene',
                'qureshi2022hydra',
                'marazzi2023rega',
                'seyedzadeh2017counter',
                'lee2019twice',
                'yaglikci2021security',
                'bostanci2025understanding',
                'canpolat2024breakhammer',
                'kim2015ramulator',
                'qureshi2026salt',
                'kakolyris2026columnkeeper',
                'patel2021harp',
                'kim2012case',
                'zhang2014cream',
                'chang2014improving',
                'yuksel2025pudhammer',
                'tokuda2026pudghost',
                'patel2019understanding',
                'luo2026dejavu',
                'seshadri2017ambit',
                'seshadri2015fast',
                'misra1982finding',
                'bostanci2024comet',
                'saxena2024impress'
              ]
            },
          ],
        },
        {
          date: 'Nov 26',
          video: 'https://youtube.com/live/qXldktdKAGw',
          lectures: [
            { 
              title: "Parallel Execution across CPU and Memory", 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l16-parallel_execution_across_CPU_and_memory-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l16-parallel_execution_across_CPU_and_memory-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 3.7' },
                { key: 'hennessy2012computer', part: 'Chapter 3.10' },
                { key: 'hennessy2012computer', part: 'Appendix H' },
                'amdahl1967validity'
              ],
              optional_readings: [
                'ebcioglu1997daisy',
                'flynn1966very',
                'smith1995microarchitecture',
                'dennis1975preliminary',
                'gurd1985manchester',
                'fisher1983very',
                'dehnert2003transmeta',
                'boggs2015denver',
                'glew1998mlp',
                'kroft1981lockup',
                'qureshi2006case',
                'mutlu2003runahead'
              ]
            }
          ],
        },
        {
          date: 'Nov 28',
          video: 'TBA',
          note: 'Saturday, no lecture',
          events: [
            { type: 'assigned', hw: 'hw3' },
          ],
        },
      ],
    },
    {
      theme: 'Parallelism across CPU and Memory',
      days: [
        {
          date: 'Nov 30',
          video: 'https://youtube.com/live/yGlF02I6yJ0',
          lectures: [
            {
              title: 'Memory Consistency and Cache Coherence',
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l17-memory_consistency_and_cache_coherence-after_lecture.pptx',
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l17-memory_consistency_and_cache_coherence-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 5.2' },
                { key: 'hennessy2012computer', part: 'Chapter 5.4' },
                'papamarcos1984low'
              ],
              optional_readings: [
                'censier1978new',
                'goodman1983using',
                'martin2003token',
                'loughlin2022moesi',
                'boroumand2016lazypim',
                'boroumand2019conda',
                { key: 'sorin2011primer', part: 'Section 8.2' }
              ]
            }          
          ],
        },
        {
          date: 'Dec 3',
          video: 'https://youtube.com/live/g6wFJGDwsLc',
          lectures: [
            { 
              title: 'Single-Instruction Multiple-Data (SIMD)', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l18-simd-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l18-simd-after_lecture.pdf',
              required_readings: [
                { key: 'hennessy2012computer', part: 'Chapter 4.1' },
                { key: 'hennessy2012computer', part: 'Chapter 4.2' },
                { key: 'hennessy2012computer', part: 'Chapter 4.3' },
                'russell1978cray'
              ],
              optional_readings: [
                'flynn1966very',
                'peleg1996mmx',
                'rau1991pseudo',
                'zhang2000permutation',
                'akin2015data',
                { key: 'hennessy2012computer', part: 'Chapter 4.4' },
                { key: 'hennessy2012computer', part: 'Chapter 4.5' },
                'lindholm2008nvidia',
                'owens2007survey',
                'lattner2004llvm'
              ]
            },
          ],
        },
      ],
    },
    {
      theme: 'Data-Centric Computation',
      days: [
        {
          date: 'Dec 7',
          video: 'https://youtube.com/live/g2WZz_r9Adc',
          lectures: [
            { 
              title: 'Memory Centric Computing I', 
              note: 'guest lecture by Geraldo F. de Oliveira Jr., Huawei Zurich', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/geraldo-comparch-fall2026-lecture19-memory-centric-computing-afterlecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/geraldo-comparch-fall2026-lecture19-memory-centric-computing-afterlecture.pdf'
            },
          ],
        },
        {
          date: 'Dec 10',
          video: 'https://youtube.com/live/iYG7lBawtLQ?feature=share',
          lectures: [
            {
              title: 'Announcements', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-fall2026-l20-announcements-before_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-fall2026-l20-announcements-before_lecture.pdf', 
            },
            {
              title: 'Memory Centric Computing II', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/geraldo-comparch-fall2026-lecture20-memory-centric-computing-beforelecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/geraldo-comparch-fall2026-lecture20-memory-centric-computing-beforelecture.pdf', 
              note: 'guest lecture by Geraldo F. de Oliveira Jr., Huawei Zurich'
            }
            // { title: 'GPU Architecture and Predicated Execution', pptx: 'TBA', pdf: 'TBA'},
            // { title: 'On-Chip Networks', pptx: 'TBA', pdf: 'TBA'},
            // { title: 'Interrupts and Polling', pptx: 'TBA', pdf: 'TBA'},  // interrupts covered in L6b
          ],
        },
        {
          date: 'Dec 13',
          video: 'TBA',
          note: 'Sunday, no lecture (deadline 23:59)',
          events: [
            { type: 'due', hw: 'hw3' },
          ],
        },
      ],
    },
    {
      theme: 'Application-Oriented Architectures',
      days: [
        {
          date: 'Dec 14',
          video: 'https://youtube.com/live/XEFYw8pSoXg?feature=share',
          lectures: [
            {
              title: 'Fast, Efficient, and Low-Cost Computing Systems for Health and Life Sciences', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/nika-comparch-2026-fall-l21-fast_efficient_and_low_cost_computing_systems_for_health_and_life_sciences-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/nika-comparch-2026-fall-l21-fast_efficient_and_low_cost_computing_systems_for_health_and_life_sciences-after_lecture.pdf', 
              note: 'guest lecture by Nika Mansouri Ghiasi, ETH Zurich',
              abstract: '<p>Recent biotechnological advances enable high-throughput, low-cost, and accurate generation of biological data. Analyzing this data provides critical insights for precision medicine, urgent clinical settings, early detection of communicable diseases, agriculture, and scientific discovery. However, conventional computing systems cannot keep up with the rate at which this data is generated, and face additional constraints in energy, cost, security, and privacy. As a result, these benefits cannot yet be made broadly accessible across many patients, population-scale healthcare settings, and large geographic regions. My research aims to design fast, efficient, low-cost, secure, and privacy-preserving computing systems that overcome these challenges.</p><p>First, I will provide a broad overview of my research across the computing stack, spanning high-performance algorithms, algorithm-architecture co-designs that exploit the unique characteristics of biological data, data-centric computing systems (in memory and storage) that process data where it resides, and architectures harnessing emerging technologies such as ultra-dense 3D integration.</p><p>Second, I will go deeper into storage-centric system designs for genomic and metagenomic analysis. Despite significant efforts to accelerate (meta)genomic analyses and store (meta)genomic data in compressed form, we identify two major outstanding problems that significantly hurt the performance and efficiency of (meta)genomic analysis: (i) the data movement bottleneck, caused by moving large amounts of low-reuse data out of storage, and (ii) the data preparation bottleneck, where compressed data must be decompressed and formatted before analysis. To address these problems, I will present GenStore, MegIS, and GRAINS, the first in-storage processing systems for genomics, metagenomics, and graph-based (meta)genomics, respectively, and SAGe, an algorithm-architecture co-design for highly compressed storage and high-performance access of (meta)genomic data. These systems significantly (e.g., by one to two orders of magnitude) improve performance, energy efficiency, and cost-effectiveness, enabling (meta)genomic analysis at far greater scale and in a much wider range of settings, from population-scale studies to portable and point-of-care applications.</p><p>I will conclude by discussing future opportunities to extend these techniques to other critical problems in health and life sciences, facilitate the real-world adoption of storage-centric computing (security and privacy, end-to-end system support, and programmability), and harness emerging technologies to enable capabilities that are out of reach today, in health, life sciences, AI/ML, and beyond.</p>'
            }
          ],
          events: [
            { type: 'assigned', hw: 'hw4' },
          ],
        },
        {
          date: 'Dec 17',
          video: 'https://youtube.com/live/ijUvTUhdUcs',
          lectures: [
            {
              title: 'Trends, GPUs, PNMs, and the Future', 
              pptx: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l22-trends_gpus_pnms_and_future-after_lecture.pptx', 
              pdf: 'https://github.com/SAL-Research/comparch-fall-2026/raw/refs/heads/main/assets/slides/giray-comparch-2026-fall-l22-trends_gpus_pnms_and_future-after_lecture.pdf'
            }
          ],
        },
      ],
    },
    {
      theme: 'Wrapping Up',
      days: [
        {
          date: 'Dec 21',
          video: 'https://youtube.com/live/BjVEGlCLt_c',
          lectures: [
            {
              title: 'Processing Near Memory and Outstanding Challenges', 
              pptx: 'TBA', 
              pdf: 'TBA'
            }
          ]
        },
        { 
          date: 'Dec 24', 
          note: 'Review Session' 
        },
        { 
          date: 'Dec 26', 
          exam: 'Final Exam' 
        },
        {
          date: 'Dec 31',
          video: 'TBA',
          note: 'Thursday, no lecture (deadline 23:59)',
          events: [
            { type: 'due', hw: 'hw4' },
          ],
        },
        {
          date: 'Jan 3',
          video: 'TBA',
          note: 'Sunday, no lecture (deadline 23:59)',
          events: [
            { type: 'due', hw: 'bonus1' },
            { type: 'note', icon: 'clock', text: 'Late Submission Cut-Off for All HWs' },
          ],
        },
      ],
    },
  ],
};
