import { PublicPage } from "@/components/layout/PublicPage";

export default function TermsPage() {
  return (
    <PublicPage title="Terms of Service">
      <p className="text-sm text-muted-foreground mb-8">Last updated: July 2026</p>

      <div className="space-y-6 text-[15px] text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">1. Acceptance of Terms</h2>
          <p>By accessing or using the WorkPilot AI platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">2. Use License</h2>
          <p>Permission is granted to temporarily access the materials on WorkPilot AI&apos;s platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">3. Disclaimer</h2>
          <p>The materials on WorkPilot AI&apos;s platform are provided on an &apos;as is&apos; basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">4. Limitations</h2>
          <p>In no event shall WorkPilot AI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on WorkPilot AI&apos;s platform.</p>
        </section>
      </div>
    </PublicPage>
  );
}
