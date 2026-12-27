import { useTranslation } from 'react-i18next';

interface LegalSection {
    title: string;
    paragraphs?: string[];
    items?: string[];
}

interface LegalDocumentProps {
    document: 'privacy' | 'terms';
}

/** Privacy policy or terms of use; the text comes from the `privacy` / `terms` key of the translations. */
export function LegalDocument({ document }: LegalDocumentProps) {
    const { t } = useTranslation();
    const summary = t(`${document}.summary`, { returnObjects: true }) as string[];
    const sections = t(`${document}.sections`, { returnObjects: true }) as LegalSection[];

    return (
        <div className="flex flex-col items-center gap-8 pb-12">
            <section className="flex w-full justify-center bg-gradient-to-b from-secondary/40 to-background px-4 py-16">
                <div className="container max-w-4xl flex-col space-y-4 text-center">
                    <h1 className="text-4xl font-bold leading-tight tracking-tight text-primary md:text-5xl">{t(`${document}.title`)}</h1>
                    <p className="text-xl text-muted-foreground">{t(`${document}.subtitle`)}</p>
                    <p className="text-sm text-muted-foreground">{t(`${document}.updated`)}</p>
                </div>
            </section>

            <article className="container max-w-3xl space-y-8 px-4 text-lg leading-relaxed">
                <section className="rounded-lg border bg-secondary/40 p-6">
                    <h2 className="mb-3 text-xl font-semibold">{t('summary-title')}</h2>
                    <ul className="list-disc space-y-2 pl-6">
                        {summary.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                {sections.map((section, index) => (
                    <section key={section.title} className="space-y-3">
                        <h2 className="text-2xl font-semibold">
                            {index + 1}. {section.title}
                        </h2>
                        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        {section.items && (
                            <ul className="list-disc space-y-2 pl-6">
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))}
            </article>
        </div>
    );
}
