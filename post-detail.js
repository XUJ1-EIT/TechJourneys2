const posts = [
  {
    id: 1,
    title: "Understanding Entra ID Access Reviews",
    category: "Entra ID",
    featured: true,
    date: "2025-10-01",
    image: "./images/entra-id.png",
    content: `
      <p>Access Reviews in Entra ID are an essential practice for maintaining least-privilege across your environment. Regular reviews help ensure that users, guests, and privileged roles don't retain access they no longer need.</p>

      <h2>Why run Access Reviews?</h2>
      <ul>
        <li>Reduce risk from stale or excessive permissions.</li>
        <li>Maintain compliance with internal and external requirements.</li>
        <li>Automate attestation processes and record decisions.</li>
      </ul>

      <h2>Quick setup</h2>
      <ol>
        <li>Open the Azure portal → Entra ID → Identity Governance → Access Reviews.</li>
        <li>Create a new review and choose the scope (users, groups, or applications).</li>
        <li>Define reviewers (self, managers, or specific people) and recurrence.</li>
        <li>Configure auto-apply decisions for users who don't respond if required.</li>
      </ol>

      <img src="./images/entra-id.png" alt="Entra ID Dashboard" />

      <h2>Best practices</h2>
      <p>Run reviews for privileged roles and guest accounts at least quarterly. Keep documentation for decisions and integrate with your identity lifecycle processes so removals trigger follow-up actions.</p>
    `,
  },
  {
    id: 2,
    title: "Getting Started with Azure Resource Groups",
    category: "Azure",
    featured: true,
    date: "2025-10-05",
    image: "./images/azure-resource-group.png",
    content: `
      <p>Azure Resource Groups are logical containers you use to group related Azure resources so they can be managed together. They simplify role-based access control, cost tracking, and lifecycle management.</p>

      <h2>Core concepts</h2>
      <p>Resources in a resource group share lifecycle and can be deployed, updated, and deleted as a unit. Use resource groups to scope RBAC, apply tags, and set policies.</p>

      <h2>Basic workflow</h2>
      <ol>
        <li>Create a resource group in the portal, CLI, or ARM/Bicep template.</li>
        <li>Deploy resources (VMs, storage, networks) into the group.</li>
        <li>Apply tags and policies to enforce naming, SKUs, and cost controls.</li>
      </ol>

      <img src="./images/azure-resource-group.png" alt="Azure Resource Group" />

      <h2>Tips</h2>
      <p>Group resources by application or environment (prod/stage/dev). Avoid placing unrelated resources in the same group just to reuse tags — prefer consistent tagging strategy.</p>
    `,
  },
  {
    id: 3,
    title: "Defender for Endpoint – Tips for Configuration",
    category: "Defender",
    featured: false,
    date: "2025-09-25",
    image: "./images/defender.png",
    content: `
      <p>Microsoft Defender for Endpoint provides prevention, detection, and response capabilities for endpoints. Proper configuration ensures you catch threats early while reducing noise.</p>

      <h2>Quick configuration checklist</h2>
      <ul>
        <li>Enable attack surface reduction rules for browsers and Office.</li>
        <li>Configure tamper protection to prevent local changes to security settings.</li>
        <li>Set up automatic investigation and remediation (AIR) to minimize manual work.</li>
      </ul>

      <img src="./images/defender.png" alt="Defender Dashboard" />

      <h2>Integrations</h2>
      <p>Integrate with Microsoft Sentinel or another SIEM for centralized alerting. Tune your EDR alert thresholds and create playbooks for high-confidence detections.</p>
    `,
  },
  {
    id: 4,
    title: "PowerShell Script to Automate User Cleanup",
    category: "PowerShell",
    featured: false,
    date: "2025-10-07",
    image: "./images/powershell-script.png",
    content: `
      <p>Cleaning up inactive or stale user accounts reduces security risk. A PowerShell script can identify accounts with no sign-ins and either report or disable them automatically.</p>

      <h2>Example approach</h2>
      <pre><code>Get-MgUser -Filter "accountEnabled eq true" -All | Where-Object { 
  # sample filter: no sign-ins in 90 days (pseudo)
  $_.signInActivity.LastSignInDateTime -lt (Get-Date).AddDays(-90)
} | Select-Object DisplayName,UserPrincipalName
      </code></pre>

      <p>Use caution: test in a small pilot, keep an audit log, and implement a staged disable before deletion.</p>

      <img src="./images/powershell-script.png" alt="PowerShell Script Example" />
    `,
  },
  {
    id: 5,
    title: "Quick Wins with Entra ID Conditional Access",
    category: "Entra ID",
    featured: false,
    date: "2025-08-15",
    image: "./images/entra-conditional-quick.png",
    content: `
      <p>Conditional Access is a high-impact control. Start with a couple of targeted rules that protect the highest-risk scenarios without disrupting users.</p>

      <h2>Starter rules</h2>
      <ul>
        <li>MFA for admin roles and privileged operations.</li>
        <li>Block legacy authentication by default and allow exceptions only when needed and logged.</li>
        <li>Require compliant or hybrid-joined devices for access to sensitive apps.</li>
      </ul>

      <img src="./images/entra-conditional-quick.png" alt="Conditional Access Quick Wins" />

      <p>Monitor sign-in logs after enabling rules to catch unintended blocks and adjust conditions accordingly.</p>
    `,
  },
  {
    id: 6,
    title: "Azure Cost Alerts and Budgets",
    category: "Azure",
    featured: false,
    date: "2025-08-10",
    image: "./images/azure-costs.png",
    content: `
      <p>Costs can escalate quickly in the cloud. Use Azure Cost Management to create budgets, alerting, and chargeback reporting so teams stay accountable.</p>

      <h2>How to get started</h2>
      <ol>
        <li>Create a budget scoped to a subscription or resource group.</li>
        <li>Set alert thresholds (50%, 75%, 90%) and notify cost owners.</li>
        <li>Use tags to slice costs by application, team, or environment.</li>
      </ol>

      <img src="./images/azure-costs.png" alt="Azure Cost Alerts" />

      <p>Consider automated actions for persistent overspend, such as shutting down non-production VMs outside business hours.</p>
    `,
  },
  {
    id: 7,
    title: "Defender Response Playbooks: A Starter Guide",
    category: "Defender",
    featured: false,
    date: "2025-08-05",
    image: "./images/defender-playbook.png",
    content: `
      <p>Playbooks automate investigation and containment steps so teams can respond to incidents consistently and quickly. Start small and expand capabilities over time.</p>

      <h2>Starter playbook ideas</h2>
      <ul>
        <li>Isolate compromised endpoints and collect forensic artifacts.</li>
        <li>Block known malicious IPs and domains via network controls.</li>
        <li>Notify incident response on high-severity alerts and create a ticket.</li>
      </ul>

      <img src="./images/defender-playbook.png" alt="Defender Playbook" />

      <p>Test playbooks in a controlled environment and measure mean time to containment (MTTC) improvements.</p>
    `,
  },
  {
    id: 8,
    title: "Privileged Identity Management Best Practices",
    category: "Entra ID",
    featured: true,
    date: "2025-09-30",
    image: "./images/entra-pim.png",
    content: `
      <p>Privileged Identity Management (PIM) reduces standing access by enabling just-in-time privileges. When implemented well, it limits exposure and provides an audit trail for elevated access.</p>

      <h2>Key controls</h2>
      <ul>
        <li>Require approval for activation of high-level roles.</li>
        <li>Enforce multifactor authentication on activation.</li>
        <li>Set maximum activation durations and require justification.</li>
      </ul>

      <img src="./images/entra-pim.png" alt="Entra PIM" />

      <p>Regularly review PIM assignments and leverage access reviews to keep privileged roles minimal.</p>
    `,
  },
  {
    id: 9,
    title: "Azure Policy for Cost Control",
    category: "Azure",
    featured: false,
    date: "2025-09-28",
    image: "./images/azure-costs.png",
    content: `
      <p>Azure Policy allows you to enforce guardrails. For cost control, policies can prevent expensive SKUs, require tags, and even deny non-compliant deployments.</p>

      <h2>Examples</h2>
      <ul>
        <li>Deny creation of high-cost VM SKUs in non-production subscriptions.</li>
        <li>Require a cost center tag on all resource creation.</li>
        <li>Audit and then enforce resource types that are allowed.</li>
      </ul>

      <img src="./images/azure-costs.png" alt="Azure Policy" />

      <p>Start with audit mode to measure impact, then move to enforce when you're confident in the rules.</p>
    `,
  },
  {
    id: 10,
    title: "Configuring EDR Alerts in Defender",
    category: "Defender",
    featured: false,
    date: "2025-09-20",
    image: "./images/defender-edr.png",
    content: `
      <p>Endpoint Detection and Response (EDR) alerts are a cornerstone of an effective detection program. Well-tuned alerts reduce noise and surface high-fidelity incidents.</p>

      <h2>Tuning recommendations</h2>
      <ul>
        <li>Prioritize alerts by combining signals (process, network, file) to increase confidence.</li>
        <li>Use dynamic exclusion lists for known benign software in your environment.</li>
        <li>Integrate with ticketing and case management to track investigations.</li>
      </ul>

      <img src="./images/defender-edr.png" alt="Defender EDR" />

      <p>Document playbooks for common EDR scenarios so responders have a consistent runbook to follow.</p>
    `,
  },
  {
    id: 11,
    title: "PowerShell: Automating License Assignments",
    category: "PowerShell",
    featured: true,
    date: "2025-09-18",
    image: "./images/powershell-license.png",
    content: `
      <p>Assigning licenses manually is slow and error-prone. PowerShell automation ensures users receive correct licenses at provisioning and makes bulk updates simple.</p>

      <h2>Sample pattern</h2>
      <pre><code># Pseudo-example using Microsoft Graph PowerShell
Connect-MgGraph -Scopes "User.ReadWrite.All","Directory.ReadWrite.All"
$user = Get-MgUser -UserId "newuser@contoso.com"
Add-MgUserLicense -UserId $user.Id -SkuId "ENTERPRISEPACK"
      </code></pre>

      <img src="./images/powershell-license.png" alt="PowerShell License Script" />

      <p>Wrap automation in safe checks and logging. Use group-based licensing where possible to reduce script complexity.</p>
    `,
  },
  {
    id: 12,
    title: "Conditional Access: Building Secure Policies",
    category: "Entra ID",
    featured: false,
    date: "2025-09-15",
    image: "./images/entra-conditional-quick.png",
    content: `
      <p>Conditional Access forms a critical layer in identity protection. Combine signals like user risk, device compliance, and location to make access decisions.</p>

      <h2>Design approach</h2>
      <ol>
        <li>Inventory your high-value apps and sensitive data.</li>
        <li>Create targeted policies for admin and sensitive-app access first.</li>
        <li>Use report-only mode to validate before enforcing policies.</li>
      </ol>

      <img src="./images/entra-conditional-quick.png" alt="Conditional Access" />

      <p>Document exceptions and provide an escalation path for blocked users to reduce business disruption.</p>
    `,
  },
  {
    id: 13,
    title: "ARM vs Bicep: Modern IaC Choices",
    category: "Azure",
    featured: false,
    date: "2025-09-10",
    image: "./images/azure-bicep.png",
    content: `
      <p>Bicep is a domain-specific language that simplifies creating ARM templates. It provides better readability, modularization, and tooling compared to raw JSON ARM templates.</p>

      <h2>When to use Bicep</h2>
      <ul>
        <li>When you want concise and maintainable IaC files.</li>
        <li>If you plan to reuse modules across multiple deployments.</li>
      </ul>

      <img src="./images/azure-bicep.png" alt="Azure Bicep" />

      <p>Migrate incrementally: compile Bicep to ARM and test in CI/CD before switching deployment pipelines.</p>
    `,
  },
  {
    id: 14,
    title: "Threat Analytics: Interpreting Signals",
    category: "Defender",
    featured: false,
    date: "2025-09-05",
    image: "./images/defender-analytics.png",
    content: `
      <p>Threat analytics combines telemetry to provide prioritized insights. Understanding signal composition helps you triage and prioritize investigations effectively.</p>

      <h2>Key elements to review</h2>
      <ul>
        <li>Severity and confidence scores.</li>
        <li>Entities involved (users, devices, IPs).</li>
        <li>Recommended actions and remediation steps.</li>
      </ul>

      <img src="./images/defender-analytics.png" alt="Defender Analytics" />

      <p>Use analytics to drive automated responses for low-to-medium confidence alerts and reserve manual intervention for high-severity incidents.</p>
    `,
  },
  {
    id: 15,
    title: "Using Graph API with PowerShell",
    category: "PowerShell",
    featured: false,
    date: "2025-09-02",
    image: "./images/powershell-graph.png",
    content: `
      <p>The Microsoft Graph API is the unified endpoint for accessing Microsoft 365 and Entra data. PowerShell modules make it straightforward to authenticate and call Graph endpoints for automation.</p>

      <h2>Common use cases</h2>
      <ul>
        <li>User lifecycle automation (create, update, remove).</li>
        <li>Reporting on sign-ins and audit logs.</li>
        <li>Managing groups and membership at scale.</li>
      </ul>

      <img src="./images/powershell-graph.png" alt="PowerShell Graph" />

      <p>Prefer delegated or application permissions based on your scenario and follow the principle of least privilege when granting Graph scopes.</p>
    `,
  },
  {
    id: 16,
    title: "Storage Tiers and Cost Optimizations",
    category: "Azure",
    featured: false,
    date: "2025-08-28",
    image: "./images/azure-storage.png",
    content: `
      <p>Choosing the right storage tier reduces costs while meeting performance needs. Hot storage is for frequent access, cool for infrequent, and archive for long-term retention.</p>

      <h2>Practical steps</h2>
      <ol>
        <li>Analyze access patterns with metrics and logs.</li>
        <li>Apply lifecycle management rules to transition blobs to cooler tiers.</li>
        <li>Use access tiers per-container where supported to isolate workloads.</li>
      </ol>

      <img src="./images/azure-storage.png" alt="Azure Storage" />

      <p>Remember retrieval costs for archive tier — use it for true cold data only and test restore procedures regularly.</p>
    `,
  },
  {
    id: 17,
    title: "Group-Based Licensing Strategies",
    category: "Entra ID",
    featured: false,
    date: "2025-08-20",
    image: "./images/entra-groups.png",
    content: `
      <p>Group-based licensing makes license management scalable. Dynamic groups can automatically add users based on attributes and reduce the need for manual assignment.</p>

      <h2>Strategy tips</h2>
      <ul>
        <li>Define groups by job role, location, or business unit for predictable licensing.</li>
        <li>Use dynamic membership where possible and monitor group membership changes.</li>
        <li>Audit license usage and reconcile against entitlement to avoid waste.</li>
      </ul>

      <img src="./images/entra-groups.png" alt="Entra Groups" />

      <p>Combine group-based licensing with reporting to track adoption and costs over time.</p>
    `,
  },

];
