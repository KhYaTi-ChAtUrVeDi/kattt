import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="section-padding pt-32 md:pt-40">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Legal</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-8">
              Terms of <span className="text-gradient">Service</span>
            </h1>
            <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using Kattt's services, you accept and agree to be bound by the
                  terms and provisions of this agreement. If you do not agree to abide by these terms,
                  please do not use our services.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">2. Services</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Kattt provides web development, AI solutions, hosting consultancy, and related
                  digital services. We reserve the right to modify, suspend, or discontinue any
                  aspect of our services at any time.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">3. User Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account information
                  and for all activities that occur under your account. You agree to notify us
                  immediately of any unauthorized use of your account.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">4. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content, features, and functionality of our services are owned by Abhirup and
                  are protected by international copyright, trademark, and other intellectual
                  property laws.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">5. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Abhirup shall not be liable for any indirect, incidental, special, consequential,
                  or punitive damages resulting from your use of or inability to use our services.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">6. Contact</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at legal@kattt.dev
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
