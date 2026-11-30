import { Icon } from "@/components/ui/Icon";
import { getRouteUrl, isExternalUrl } from "@/data/site";

export function CtaSection() {
  const registerHref = getRouteUrl("register");
  const supportHref = getRouteUrl("support");

  return (
    <section id="join" className="section section-deferred">
      <div className="wrap">
        <div data-reveal="zoom" className="cta-panel reveal">
          <span className="cta-glow" aria-hidden="true" />
          <div className="relative z-[1] mx-auto flex max-w-2xl flex-col items-center px-6 py-8 text-center sm:px-10 sm:py-10 md:py-12">
            <span className="tag">
              <Icon name="sparkles" /> Join in minutes
            </span>
            <h2 className="t-h2 mt-4 sm:mt-5">
              Ready to play?{" "}
              <span className="text-gold-grad text-glow">Join BETWIN today</span>
            </h2>
            <p className="t-lead mx-auto mt-3 max-w-xl sm:mt-4">
              Create your account, explore the games and enjoy convenient
              payment methods – with support whenever you need it.
            </p>
            <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href={registerHref}
                target={isExternalUrl(registerHref) ? "_blank" : undefined}
                rel={isExternalUrl(registerHref) ? "noopener" : undefined}
                className="btn btn-primary btn-lg btn-shine w-full sm:w-auto"
              >
                Register Now <Icon name="arrow-right" className="icon-arrow" />
              </a>
              <a
                href={supportHref}
                target={isExternalUrl(supportHref) ? "_blank" : undefined}
                rel={isExternalUrl(supportHref) ? "noopener" : undefined}
                className="btn btn-ghost btn-lg w-full sm:w-auto"
              >
                <Icon name="headset" /> Talk to Support
              </a>
            </div>
            <ul className="cta-trust mt-6 sm:mt-7" aria-label="Why join">
              <li>
                <Icon name="shield-check" /> Secure play
              </li>
              <li>
                <Icon name="wallet" /> Convenient payments
              </li>
              <li>
                <Icon name="headset" /> 24/7 support
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
