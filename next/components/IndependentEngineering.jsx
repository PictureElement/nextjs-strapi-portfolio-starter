import Services from "@/components/Services";

const data = {
  headline: "INDEPENDENT INFRASTRUCTURE & ENGINEERING",
  supportiveText:
    "Running, securing and recovering self-hosted systems, alongside client web development",
  serviceList: [
    {
      id: 1,
      title: "Web development",
      description:
        "I build headless websites with `Next.js` and `Astro`, using `Strapi` and `Decap CMS`, focused on performance, accessibility (WCAG) and GDPR-compliant analytics. I've also built client-side `React` interfaces as `WordPress` plugins, with `ACF` data models and features like multi-parameter filtering and searchable archives.",
    },
    {
      id: 2,
      title: "Server administration",
      description:
        "I run a cloud VM (`Linux`, `Docker`, `Coolify`) for full control over my data. It hosts my public website and custom apps behind a `Traefik` reverse proxy, with automatic deployments from Git, plus private services: a Git server, password manager, AI chat and automation platforms, task manager and backups.",
    },
    {
      id: 3,
      title: "Network security & access control",
      description:
        "No web or SSH ports are open to the internet. Web traffic arrives through an outbound-only `Cloudflare Tunnel`, and private services are reachable only over a `WireGuard` VPN, enforced by firewall rules. Admin panels are VPN-only, sign-ups are disabled, and two-factor authentication is enabled wherever supported.",
    },
    {
      id: 4,
      title: "Identity & account recovery",
      description:
        "I designed a risk-segmented email and account structure on my own domain to limit the impact of any breach. Accounts that control the domain, DNS and hosting use an independent recovery address, so a domain failure can't lock me out. Passkeys and two-factor codes are centralized in my password manager.",
    },
    {
      id: 5,
      title: "Backups, monitoring & recovery",
      description:
        "Layered backups go to private `S3` storage, including AES-256 encrypted volume backups with `Duplicati`. A custom `Bash` script copies everything to an encrypted local drive. `Healthchecks.io` alerts me to both failed and missed jobs, and an offline recovery kit allows a full rebuild from backups.",
    },
    {
      id: 6,
      title: "Open-source & marketplace",
      description:
        "I publish open-source work on GitHub, including a `Next.js` and `Strapi` portfolio template with static site generation, JSON-LD and a spam-protected contact form, which powers this website. I also published JobLister, a `React`-based job board plugin for `WordPress` that passed the official plugin review.",
    },
  ],
};

export default function IndependentEngineering() {
  return <Services data={data} />;
}
