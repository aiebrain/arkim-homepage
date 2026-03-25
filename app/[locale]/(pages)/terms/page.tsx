import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SectionWrapper } from "@/components/section-wrapper";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { AnimationContainer } from "@/components/animation-container";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title:
      locale === "ko" ? "이용약관 | ARKIM" : "Terms of Service | ARKIM",
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const isKo = locale === "ko";

  return (
    <SectionWrapper className="py-16 md:py-24">
      <MaxWidthWrapper>
        <AnimationContainer>
          <div className="max-w-3xl mx-auto">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              {isKo ? "이용약관" : "Terms of Service"}
            </h1>

            <div className="prose prose-sm max-w-none text-foreground/80 space-y-8">
              {isKo ? (
                <>
                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제1조 (목적)
                    </h2>
                    <p className="leading-relaxed">
                      이 약관은 아키엠(이하 &ldquo;회사&rdquo;)이 제공하는
                      교육 서비스 및 웹사이트(이하 &ldquo;서비스&rdquo;)의
                      이용에 관한 조건 및 절차, 회사와 이용자의 권리, 의무,
                      책임사항 및 기타 필요한 사항을 규정함을 목적으로 합니다.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제2조 (정의)
                    </h2>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        &ldquo;서비스&rdquo;란 회사가 제공하는 AI 교육, 컨설팅,
                        관련 콘텐츠 및 기타 부가 서비스를 의미합니다.
                      </li>
                      <li>
                        &ldquo;이용자&rdquo;란 본 약관에 따라 회사가 제공하는
                        서비스를 이용하는 개인 또는 법인을 말합니다.
                      </li>
                      <li>
                        &ldquo;문의&rdquo;란 이용자가 교육 과정, 컨설팅 등에
                        대해 회사에 보내는 상담 요청을 의미합니다.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제3조 (약관의 효력 및 변경)
                    </h2>
                    <ul className="list-decimal pl-6 space-y-2">
                      <li>
                        이 약관은 서비스 화면에 게시하거나 기타의 방법으로
                        이용자에게 공지함으로써 효력이 발생합니다.
                      </li>
                      <li>
                        회사는 합리적인 사유가 있는 경우 관련 법령에 위배되지
                        않는 범위 내에서 본 약관을 변경할 수 있습니다.
                      </li>
                      <li>
                        변경된 약관은 공지 후 7일이 경과한 날부터 효력이
                        발생합니다.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제4조 (서비스의 내용)
                    </h2>
                    <p className="leading-relaxed">
                      회사가 제공하는 서비스는 다음과 같습니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>기업 맞춤형 AI 교육 프로그램</li>
                      <li>개인 AI 교육 과정</li>
                      <li>AI 도입 컨설팅 서비스</li>
                      <li>교육 관련 문의 및 상담 서비스</li>
                      <li>기타 회사가 정하는 서비스</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제5조 (이용자의 의무)
                    </h2>
                    <p className="leading-relaxed">
                      이용자는 다음 행위를 하여서는 안 됩니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>허위 정보를 이용한 문의 또는 신청</li>
                      <li>
                        회사의 서비스 운영을 방해하는 행위
                      </li>
                      <li>
                        회사의 교육 자료를 무단으로 복제, 배포하는 행위
                      </li>
                      <li>타인의 개인정보를 도용하는 행위</li>
                      <li>기타 관련 법령에 위반되는 행위</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제6조 (지적 재산권)
                    </h2>
                    <p className="leading-relaxed">
                      회사가 제공하는 교육 자료, 콘텐츠 등에 대한 저작권 및
                      지적재산권은 회사에 귀속됩니다. 이용자는 회사의 사전
                      동의 없이 이를 상업적으로 이용하거나 제3자에게 이용하게
                      할 수 없습니다.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제7조 (면책 조항)
                    </h2>
                    <ul className="list-decimal pl-6 space-y-2">
                      <li>
                        회사는 천재지변 또는 이에 준하는 불가항력으로 인하여
                        서비스를 제공할 수 없는 경우에는 서비스 제공에 관한
                        책임이 면제됩니다.
                      </li>
                      <li>
                        회사는 이용자의 귀책사유로 인한 서비스 이용의 장애에
                        대하여 책임을 지지 않습니다.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      제8조 (분쟁 해결)
                    </h2>
                    <p className="leading-relaxed">
                      이 약관에 관한 분쟁은 대한민국 법령에 따르며, 서울중앙
                      지방법원을 관할 법원으로 합니다.
                    </p>
                  </section>

                  <section>
                    <p className="leading-relaxed mt-8 text-muted-foreground">
                      본 약관은 2026년 3월 1일부터 시행됩니다.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 1 (Purpose)
                    </h2>
                    <p className="leading-relaxed">
                      These terms govern the conditions, procedures, rights,
                      obligations, and responsibilities for using the education
                      services and website (&ldquo;Services&rdquo;) provided by
                      ARKIM (&ldquo;Company&rdquo;).
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 2 (Definitions)
                    </h2>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>
                        &ldquo;Services&rdquo; refers to AI education,
                        consulting, related content, and other supplementary
                        services provided by the Company.
                      </li>
                      <li>
                        &ldquo;User&rdquo; refers to individuals or entities
                        that use the Services in accordance with these terms.
                      </li>
                      <li>
                        &ldquo;Inquiry&rdquo; refers to consultation requests
                        sent by users regarding training courses, consulting,
                        etc.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 3 (Effectiveness and Changes)
                    </h2>
                    <ul className="list-decimal pl-6 space-y-2">
                      <li>
                        These terms become effective when posted on the service
                        screen or otherwise notified to users.
                      </li>
                      <li>
                        The Company may modify these terms within the scope not
                        violating relevant laws for reasonable grounds.
                      </li>
                      <li>
                        Modified terms take effect 7 days after notification.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 4 (Services Provided)
                    </h2>
                    <p className="leading-relaxed">
                      The Company provides the following services:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>Customized corporate AI training programs</li>
                      <li>Individual AI training courses</li>
                      <li>AI adoption consulting services</li>
                      <li>Training inquiry and consultation services</li>
                      <li>Other services determined by the Company</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 5 (User Obligations)
                    </h2>
                    <p className="leading-relaxed">
                      Users shall not engage in the following activities:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>Submitting inquiries with false information</li>
                      <li>
                        Interfering with the Company&apos;s service operations
                      </li>
                      <li>
                        Unauthorized reproduction or distribution of training
                        materials
                      </li>
                      <li>Misusing others&apos; personal information</li>
                      <li>Other activities violating relevant laws</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 6 (Intellectual Property)
                    </h2>
                    <p className="leading-relaxed">
                      Copyright and intellectual property rights for training
                      materials and content provided by the Company belong to
                      the Company. Users may not commercially use or allow third
                      parties to use such materials without prior written
                      consent.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 7 (Disclaimer)
                    </h2>
                    <ul className="list-decimal pl-6 space-y-2">
                      <li>
                        The Company is exempt from responsibility when unable to
                        provide services due to force majeure or equivalent
                        circumstances.
                      </li>
                      <li>
                        The Company is not responsible for service disruptions
                        caused by the user&apos;s own negligence.
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      Article 8 (Dispute Resolution)
                    </h2>
                    <p className="leading-relaxed">
                      Disputes regarding these terms shall be governed by the
                      laws of the Republic of Korea, with the Seoul Central
                      District Court as the court of jurisdiction.
                    </p>
                  </section>

                  <section>
                    <p className="leading-relaxed mt-8 text-muted-foreground">
                      These terms are effective as of March 1, 2026.
                    </p>
                  </section>
                </>
              )}
            </div>
          </div>
        </AnimationContainer>
      </MaxWidthWrapper>
    </SectionWrapper>
  );
}
