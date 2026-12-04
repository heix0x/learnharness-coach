window.LEARNHARNESS_VIEWER_DATA = {
  schemaVersion: 1,
  topic: "Excel 数据透视表按月份汇总销售额（流程走查示例）",
  sessionId: "selftest-20261127-pivottable",
  updatedAt: "2026-11-27T23:10:00+08:00",

  nodes: [
    {
      id: "N1",
      label: "可加字段与求和",
      kind: "ground",
      status: "usable",
      chain: "金额是可加字段；把金额拖到值区域默认求和，并可举例说明。",
      source: "Measure / selftest-20261127-pivottable"
    },
    {
      id: "N2",
      label: "日期统一为月粒度",
      status: "guessing",
      chain: "知道要改成月/年，但说不出为什么必须统一粒度。",
      source: "Measure / selftest-20261127-pivottable",
      recurrence_count: 2,
      last_failure_mode: "把粒度当成格式问题，只改了显示格式没改汇总口径"
    },
    {
      id: "N3",
      label: "透视表不自动去重",
      status: "usable",
      chain: "记录不等于交易；重复行会被照算两次，需先核对业务键。",
      source: "Teach 二次 quiz / selftest-20261127-pivottable",
      recurrence_count: 1,
      last_failure_mode: "把记录重复直接当成业务重复"
    },
    {
      id: "N4",
      label: "按月份汇总并核对",
      status: "unknown",
      chain: "尚未独立走完从日期粒度到结果核对的完整动作。",
      source: "Plan / selftest-20261127-pivottable"
    },
    {
      id: "N5",
      label: "按业务键判断重复",
      status: "transferable",
      chain: "定金/尾款拆行场景不能按订单号去重；要按业务含义判断重复。",
      source: "Practice B/C / selftest-20261127-pivottable"
    },
    {
      id: "N6",
      label: "记录与交易之分",
      kind: "ground",
      status: "recognized",
      chain: "记录是录入的一行；交易是真实发生的一笔业务。两者不总是相等。",
      source: "Grounding / 学习者材料引用"
    }
  ],

  edges: [
    { source: "N1", target: "N2", type: "prerequisite" },
    { source: "N2", target: "N3", type: "prerequisite" },
    { source: "N3", target: "N4", type: "prerequisite" },
    { source: "N1", target: "N4", type: "prerequisite" },
    { source: "N5", target: "N3", type: "contrast" },
    { source: "N6", target: "N3", type: "term-support" }
  ],

  planMermaid: `flowchart LR
  N1["可加字段与求和"] --> N2["日期统一为月粒度"]
  N2 --> N3["透视表不自动去重"]
  N3 --> N4["按月份汇总并核对"]
  N1 --> N4
  N5["按业务键判断重复"] -.对照.-> N3
  classDef done fill:#dcfce7,stroke:#2f855a,color:#14532d;
  classDef repair fill:#fee2e2,stroke:#b83232,color:#7f1d1d;
  classDef unknown fill:#e2e8f0,stroke:#64748b,color:#1e293b;
  class N1 done;
  class N3,N5 done;
  class N2 repair;
  class N4 unknown;`,

  trace: [
    {
      kind: "quiz",
      title: "首次 quiz：重复订单的求和结果",
      prompt: "同一订单被录入两次，金额列有两条 100。把“金额”拖到值区域做求和，结果是多少？先写理由。",
      answer: "200。两条记录就是两笔钱。",
      confidence: 2,
      note: "知道求和，但没把“记录是否代表真实交易”列入检查。"
    },
    {
      kind: "explain",
      title: "针对性 explain：记录不等于交易",
      prompt: "从已经说的“金额是可加字段”出发：前提 P 是每行一条独立交易；重复行破坏前提；结论是求和结果偏大；边界是分期金额不应删除。",
      note: "只修复当前断点，不输出无关百科式长文。"
    },
    {
      kind: "quiz",
      title: "二次 quiz：退款变式",
      prompt: "同一订单号出现两次，一次 100、一次 -100（退款）。直接按订单号去重求和，为什么也不对？",
      answer: "会把退款也删掉，只剩 100。退款是独立事件，不能只按订单号去重。",
      confidence: 3,
      note: "说出前提、错误做法和适用边界；本节点二次 quiz 通过。"
    },
    {
      kind: "counterexample",
      title: "反例提问：定金与尾款",
      prompt: "把同一笔订单拆成“定金 30 + 尾款 70”两行，按订单号去重后求和会得到什么？这个做法在哪种业务情境下反而正确？",
      answer: "去重会只剩 30，丢掉 70。按订单号去重只适合“每行必须是一笔完整交易”的数据。",
      confidence: 3,
      note: "节点 N5 在变式与反例中调用，标为 transferable。"
    }
  ],

  annotations: [
    {
      type: "svg",
      caption: "批注：去重前先核对记录与交易的对应关系",
      alt: "两条记录指向同一笔交易时，直接求和会重复计算",
      svg: `<svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg">
  <rect width="420" height="120" rx="14" fill="#f8fbff" stroke="#d8e0ec"/>
  <text x="18" y="30" font-family="sans-serif" font-size="15" fill="#172033">记录层</text>
  <rect x="18" y="42" width="110" height="42" rx="8" fill="#fee2e2" stroke="#b83232"/>
  <text x="38" y="69" font-family="sans-serif" font-size="14" fill="#7f1d1d">订单 A · 100</text>
  <rect x="150" y="42" width="110" height="42" rx="8" fill="#fee2e2" stroke="#b83232"/>
  <text x="170" y="69" font-family="sans-serif" font-size="14" fill="#7f1d1d">订单 A · 100</text>
  <path d="M265 63 L320 63" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>
  <rect x="326" y="42" width="76" height="42" rx="8" fill="#dcfce7" stroke="#2f855a"/>
  <text x="342" y="69" font-family="sans-serif" font-size="14" fill="#14532d">交易层</text>
  <text x="18" y="108" font-family="sans-serif" font-size="13" fill="#52627a">先问“每行是不是独立事件”，再决定是否去重。</text>
  <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#64748b"/></marker></defs>
</svg>`
    },
    {
      type: "image",
      caption: "批注图片：内嵌数据 URI，无外部请求",
      alt: "记录不等于交易，先核对业务键再决定是否去重",
      width: 320,
      height: 90,
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMjAiIGhlaWdodD0iOTAiIHZpZXdCb3g9IjAgMCAzMjAgOTAiPjxyZWN0IHdpZHRoPSIzMjAiIGhlaWdodD0iOTAiIHJ4PSIxMiIgZmlsbD0iI2VlZjNmYiIvPjx0ZXh0IHg9IjE2IiB5PSIzNCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiMxNzIwMzMiPuiusOW9leS4jeetieS6juS6pOaYkzwvdGV4dD48dGV4dCB4PSIxNiIgeT0iNjIiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNTI2MjdhIj7lhYjmoLjlr7nkuJrliqHplK7vvIzlho3lhrPlrprmmK/lkKbljrvph408L3RleHQ+PC9zdmc+"
    }
  ]
};
