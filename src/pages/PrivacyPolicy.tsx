import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicy() {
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
              Privacy <span className="text-gradient">Policy</span>
            </h1>
            <p className="text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">1. Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We collect information you provide directly to us, such as when you create an account, 
                  make a purchase, or contact us for support. This may include your name, email address, 
                  phone number, and any other information you choose to provide.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">2. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use the information we collect to provide, maintain, and improve our services, 
                  process transactions, send you technical notices and support messages, and respond 
                  to your comments and questions.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">3. Information Sharing</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We do not share your personal information with third parties except as described in 
                  this policy. We may share information with vendors, consultants, and other service 
                  providers who need access to such information to carry out work on our behalf.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">4. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We take reasonable measures to help protect your personal information from loss, 
                  theft, misuse, unauthorized access, disclosure, alteration, and destruction.
                </p>
              </section>

              <section className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-display font-semibold mb-4 text-foreground">5. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at 
                  privacy@kattt.dev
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
