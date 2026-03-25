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
      locale === "ko"
        ? "개인정보처리방침 | ARKIM"
        : "Privacy Policy | ARKIM",
  };
}

export default async function PrivacyPage({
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
              {isKo ? "개인정보처리방침" : "Privacy Policy"}
            </h1>

            <div className="prose prose-sm max-w-none text-foreground/80 space-y-8">
              {isKo ? (
                <>
                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      1. 개인정보의 수집 및 이용 목적
                    </h2>
                    <p className="leading-relaxed">
                      아키엠(이하 &ldquo;회사&rdquo;)은 다음의 목적을 위하여
                      개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의
                      목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는
                      경우에는 별도의 동의를 받는 등 필요한 조치를 이행할
                      예정입니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>교육 문의 접수 및 상담 서비스 제공</li>
                      <li>교육 프로그램 안내 및 수강 관리</li>
                      <li>고객 문의 응대 및 서비스 개선</li>
                      <li>마케팅 및 프로모션 정보 제공 (동의 시)</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      2. 수집하는 개인정보 항목
                    </h2>
                    <p className="leading-relaxed">
                      회사는 서비스 제공을 위해 다음과 같은 개인정보를
                      수집합니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>
                        <strong>필수 항목:</strong> 이름, 이메일 주소, 문의 내용
                      </li>
                      <li>
                        <strong>선택 항목:</strong> 전화번호, 회사명, 직책,
                        직원 수, 희망 교육일
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      3. 개인정보의 보유 및 이용 기간
                    </h2>
                    <p className="leading-relaxed">
                      회사는 개인정보 수집 및 이용 목적이 달성된 후에는 해당
                      정보를 지체 없이 파기합니다. 단, 관련 법령에 의한 정보
                      보유 사유가 있는 경우 해당 기간 동안 보유합니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>문의 내역: 상담 완료 후 3년</li>
                      <li>계약 또는 청약 철회 등에 관한 기록: 5년</li>
                      <li>소비자 불만 또는 분쟁 처리에 관한 기록: 3년</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      4. 개인정보의 제3자 제공
                    </h2>
                    <p className="leading-relaxed">
                      회사는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지
                      않습니다. 다만, 이용자의 동의가 있거나 법률에 특별한
                      규정이 있는 경우에 한하여 개인정보를 제3자에게 제공할 수
                      있습니다.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      5. 개인정보의 파기 절차 및 방법
                    </h2>
                    <p className="leading-relaxed">
                      회사는 개인정보 보유 기간의 경과, 처리 목적 달성 등
                      개인정보가 불필요하게 되었을 때에는 지체 없이 해당
                      개인정보를 파기합니다. 전자적 파일 형태의 정보는 기록을
                      재생할 수 없는 기술적 방법을 사용합니다.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      6. 이용자의 권리와 의무
                    </h2>
                    <p className="leading-relaxed">
                      이용자는 회사에 대해 언제든지 다음 각 호의 개인정보 보호
                      관련 권리를 행사할 수 있습니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>개인정보 열람 요구</li>
                      <li>오류 등이 있을 경우 정정 요구</li>
                      <li>삭제 요구</li>
                      <li>처리 정지 요구</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      7. 개인정보 보호 책임자
                    </h2>
                    <p className="leading-relaxed">
                      회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고,
                      개인정보 처리와 관련한 이용자의 불만 처리 및 피해 구제
                      등을 위하여 아래와 같이 개인정보 보호 책임자를 지정하고
                      있습니다.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>담당자: 개인정보보호팀</li>
                      <li>이메일: privacy@arkim.co.kr</li>
                      <li>전화: 02-1234-5678</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      8. 개인정보처리방침 변경
                    </h2>
                    <p className="leading-relaxed">
                      이 개인정보처리방침은 2026년 3월 1일부터 적용됩니다.
                      이전의 개인정보처리방침은 본 방침으로 대체됩니다.
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      1. Purpose of Collecting and Using Personal Information
                    </h2>
                    <p className="leading-relaxed">
                      ARKIM (&ldquo;Company&rdquo;) processes personal
                      information for the following purposes. Personal
                      information being processed will not be used for purposes
                      other than those listed below.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>
                        Receiving and responding to training inquiries
                      </li>
                      <li>Providing training program information and enrollment management</li>
                      <li>Customer support and service improvement</li>
                      <li>
                        Marketing and promotional information (with consent)
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      2. Personal Information Collected
                    </h2>
                    <p className="leading-relaxed">
                      The Company collects the following personal information to
                      provide services.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>
                        <strong>Required:</strong> Name, email address, inquiry
                        details
                      </li>
                      <li>
                        <strong>Optional:</strong> Phone number, company name,
                        position, employee count, preferred training date
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      3. Retention Period
                    </h2>
                    <p className="leading-relaxed">
                      The Company will destroy personal information without
                      delay once the purpose of collection and use has been
                      achieved. However, if required by relevant laws, the
                      information will be retained for the prescribed period.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>Inquiry records: 3 years after consultation completion</li>
                      <li>Contract or withdrawal records: 5 years</li>
                      <li>Consumer complaint or dispute records: 3 years</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      4. Third-Party Disclosure
                    </h2>
                    <p className="leading-relaxed">
                      The Company does not, in principle, provide users&apos;
                      personal information to third parties. However, personal
                      information may be provided to third parties with user
                      consent or when required by law.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      5. Destruction of Personal Information
                    </h2>
                    <p className="leading-relaxed">
                      The Company will destroy personal information without
                      delay when it is no longer needed, including when the
                      retention period has expired. Electronic files are
                      destroyed using technical methods that prevent
                      reproduction.
                    </p>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      6. Your Rights
                    </h2>
                    <p className="leading-relaxed">
                      Users may exercise the following rights regarding personal
                      information protection at any time:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>Request to view personal information</li>
                      <li>Request correction of errors</li>
                      <li>Request deletion</li>
                      <li>Request suspension of processing</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      7. Privacy Officer
                    </h2>
                    <p className="leading-relaxed">
                      The Company has designated a privacy officer to handle
                      complaints and remedies related to personal information
                      processing:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-3">
                      <li>Department: Privacy Protection Team</li>
                      <li>Email: privacy@arkim.co.kr</li>
                      <li>Phone: +82-2-1234-5678</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
                      8. Changes to This Policy
                    </h2>
                    <p className="leading-relaxed">
                      This privacy policy is effective as of March 1, 2026. Any
                      previous privacy policy is superseded by this policy.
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
