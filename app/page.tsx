import Link from "next/link";

interface MenuOption {
  title: string;
  description: string;
  href: string;
  accent: "primary" | "secondary";
  icon: React.ReactNode;
}

const MENU_OPTIONS: MenuOption[] = [
  {
    title: "Calendário",
    description: "Visualize seus compromissos, prazos e eventos importantes ao longo do mês.",
    href: "/calendario",
    accent: "secondary",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Rotina",
    description: "Gerencie seus hábitos diários, blocos de foco e tarefas recorrentes.",
    href: "/rotina",
    accent: "primary",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Planos",
    description: "Estruture metas de médio e longo prazo divididas em etapas acionáveis.",
    href: "/planos",
    accent: "secondary",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center px-6 py-12">
      <div className="max-w-4xl w-full space-y-10">
        {/* Cabeçalho */}
        <header className="space-y-3 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Organização Pessoal
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            O que vamos organizar hoje?
          </h1>
          <p className="text-foreground/70 max-w-xl text-base sm:text-lg">
            Escolha uma das áreas abaixo para acompanhar seu tempo, manter a constância e planejar seus próximos passos.
          </p>
        </header>

        {/* Grid de Opções */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MENU_OPTIONS.map((option) => {
            const isPrimary = option.accent === "primary";

            return (
              <Link
                key={option.href}
                href={option.href}
                className={`group relative flex flex-col justify-between p-6 rounded-2xl bg-white border transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-1 ${
                  isPrimary
                    ? "border-primary/20 hover:border-primary"
                    : "border-secondary/20 hover:border-secondary"
                }`}
              >
                <div className="space-y-4">
                  {/* Ícone com fundo translúcido baseado na variável */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isPrimary
                        ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                        : "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white"
                    }`}
                  >
                    {option.icon}
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-xl font-semibold tracking-tight">
                      {option.title}
                    </h2>
                    <p className="text-sm text-foreground/65 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>

                {/* Indicador de ação no rodapé do card */}
                <div
                  className={`mt-6 flex items-center text-sm font-medium ${
                    isPrimary ? "text-primary" : "text-secondary"
                  }`}
                >
                  <span>Acessar</span>
                  <svg
                    className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}