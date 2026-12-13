import { PublicPage } from "@/components/layout/PublicPage";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <PublicPage title="Contact Us">
      <p className="text-[15px] text-muted-foreground mb-8 leading-relaxed">
        Have questions about WorkPilot AI? Our enterprise support team is here to help you get the most out of your workflow management.
      </p>

      <div className="space-y-8">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-1">Email Support</h3>
            <p className="text-sm text-muted-foreground mb-2">Our team typically responds within 2 hours during business days.</p>
            <a href="mailto:support@workpilotai.com" className="text-sm font-medium text-primary hover:underline">
              support@workpilotai.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-1">Sales Inquiries</h3>
            <p className="text-sm text-muted-foreground mb-2">Looking for a custom enterprise plan? Give our sales team a call.</p>
            <a href="tel:+18005550199" className="text-sm font-medium text-primary hover:underline">
              +1 (800) 555-0199
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-1">Headquarters</h3>
            <p className="text-sm text-muted-foreground">
              123 Innovation Drive, Suite 500<br />
              San Francisco, CA 94105<br />
              United States
            </p>
          </div>
        </div>
      </div>
    </PublicPage>
  );
}
