import { PublicPage } from "@/components/layout/PublicPage";

export default function PrivacyPage() {
  return (
    <PublicPage title="Privacy Policy">
      <p className="text-sm text-muted-foreground mb-8">Last updated: July 2026</p>

      <div className="space-y-6 text-[15px] text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">1. Information We Collect</h2>
          <p>We collect information you provide directly to us when you create an account, update your profile, use the interactive features of our services, or communicate with us. This may include your name, email address, company name, and any other information you choose to provide.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">2. How We Use Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our services, to develop new features, and to protect WorkPilot AI and our users. We may also use the information to send you technical notices, updates, and support messages.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">3. Data Security</h2>
          <p>We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. Our multi-tenant architecture ensures strict data isolation between organizations.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground mb-3">4. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us via our Help Center or Contact page.</p>
        </section>
      </div>
    </PublicPage>
  );
}
