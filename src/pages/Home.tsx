import { useTranslation } from 'react-i18next';
import { Apple, ChartLine, Dumbbell, ShieldCheck } from 'lucide-react';

const FEATURES = [
    { key: 'diary', Icon: Apple },
    { key: 'training', Icon: Dumbbell },
    { key: 'progress', Icon: ChartLine },
    { key: 'privacy', Icon: ShieldCheck },
] as const;

export default function Home() {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col items-center gap-8 pb-12">
            <section className="flex w-full justify-center bg-gradient-to-b from-secondary/40 to-background px-4 py-20">
                <div className="container max-w-4xl flex-col space-y-6 text-center">
                    <h1 className="text-5xl font-bold leading-tight tracking-tight text-primary">FitBalance44</h1>
                    <p className="text-xl text-muted-foreground">{t('product.subtitle')}</p>
                    <p className="text-sm text-muted-foreground">{t('product.coming-soon')}</p>
                </div>
            </section>

            <section className="container grid max-w-4xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
                {FEATURES.map(({ key, Icon }) => (
                    <div key={key} className="space-y-3 rounded-lg border p-6">
                        <Icon className="size-8 text-primary" />
                        <h2 className="text-2xl font-semibold">{t(`product.features.${key}.title`)}</h2>
                        <p className="text-muted-foreground">{t(`product.features.${key}.description`)}</p>
                    </div>
                ))}
            </section>

            <p className="container max-w-4xl px-4 text-center text-sm text-muted-foreground">{t('product.disclaimer')}</p>
        </div>
    );
}
