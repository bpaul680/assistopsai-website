const solutionDetails = {
  identity: {
    title: "Identity and access operations agent",
    body: "Start with an agent that understands access requests, checks user and group context, prepares safe actions, and routes approvals before execution."
  },
  azure: {
    title: "Azure operations and remediation agent",
    body: "Build agents that inspect cloud resources, summarize alerts, open change records, trigger runbooks, and keep humans in control of risky actions."
  },
  network: {
    title: "Network triage and runbook agent",
    body: "Create agents that collect device context, summarize incidents, suggest checks, prepare escalation notes, and coordinate network operations workflows."
  },
  service: {
    title: "Service desk and ServiceNow action agent",
    body: "Automate intake, routing, summarization, knowledge retrieval, response drafting, and controlled ServiceNow actions through agentic workflows."
  }
};

const packages = {
  sprint: {
    label: "2-3 week engagement",
    title: "AI Sprint",
    body: "Validate one high-value AI agent use case with a working prototype, tool design, integration plan, and rollout roadmap.",
    items: ["Use-case discovery and workflow map", "LLM, RAG, or tool-calling proof of concept", "Enterprise integration blueprint"]
  },
  pilot: {
    label: "4-6 week engagement",
    title: "Agent Pilot",
    body: "Launch a controlled AI agent for one operational lane such as identity, Azure, network operations, service desk, or ServiceNow.",
    items: ["Agent workflow and guardrail design", "Tool calls, approvals, and audit trail", "Pilot metrics and improvement plan"]
  },
  platform: {
    label: "Ongoing build partnership",
    title: "Workflow Buildout",
    body: "Build a broader agentic automation layer across IT operations tools, service workflows, cloud platforms, and enterprise systems.",
    items: ["Custom scripting and REST APIs", "Multi-system workflow automation", "Governance, hardening, and documentation"]
  }
};

const detailPanel = document.querySelector("[data-solution-detail]");

document.querySelectorAll("[data-solution]").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.solution;
    const detail = solutionDetails[key];

    document.querySelectorAll("[data-solution]").forEach((item) => item.classList.remove("is-active"));
    card.classList.add("is-active");

    detailPanel.innerHTML = `
      <div>
        <span class="detail-kicker">Active build path</span>
        <h3>${detail.title}</h3>
      </div>
      <p>${detail.body}</p>
    `;
  });
});

const packagePanel = document.querySelector("[data-package-panel]");

document.querySelectorAll("[data-package]").forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = packages[tab.dataset.package];
    document.querySelectorAll("[data-package]").forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");

    packagePanel.innerHTML = `
      <p class="panel-label">${selected.label}</p>
      <h3>${selected.title}</h3>
      <p>${selected.body}</p>
      <ul>${selected.items.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;
  });
});

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
});
