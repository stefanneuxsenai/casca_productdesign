import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { X } from "@/components/icons"
import IconInfo from "~icons/material-symbols/info-rounded"
import IconSucesso from "~icons/material-symbols/check-circle-rounded"
import IconErro from "~icons/material-symbols/error-rounded"

const alertVariants = cva(
  "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm in-[.ds-educaui]:rounded-[0.75rem] in-[.ds-educaui]:px-4 in-[.ds-educaui]:py-3 in-[.ds-educaui]:has-[>svg]:gap-x-4 in-[.ds-educaui]:*:[svg:not([class*='size-'])]:size-6 has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current in-[.ds-educaui]:border-transparent in-[.ds-educaui]:bg-error-container in-[.ds-educaui]:text-on-error-container in-[.ds-educaui]:*:data-[slot=alert-description]:text-on-error-container in-[.ds-educaui]:*:[svg]:text-destructive",
        // Tipos do Figma (Alert_Action): Info, Sucesso e Aviso. Cor do container e do texto vêm dos tokens de feedback.
        info: "border-transparent bg-info-container text-on-info-container *:data-[slot=alert-description]:text-on-info-container *:[svg]:text-info",
        success:
          "border-transparent bg-success-container text-on-success-container *:data-[slot=alert-description]:text-on-success-container *:[svg]:text-success",
        warning:
          "border-transparent bg-warning-container text-on-warning-container *:data-[slot=alert-description]:text-on-warning-container *:[svg]:text-warning",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn("absolute top-2 right-2", className)}
      {...props}
    />
  )
}

// Alert_Action do EducaUI (Figma: pÃ¡gina Alerts). Tipos info, success, warning e destructive (Info, Sucesso, Aviso e Erro);
// tamanho md (12/16, raio 12, texto 16/24) ou sm (8/12, raio 8, texto 12/16); hierarquia secundario (Ã­cone solto sobre o container),
// primario (Ã­cone branco em cÃ­rculo de 40px na cor do tipo) ou terciario (sem fundo nem padding, texto na cor do tipo).
type AlertaTipo = "info" | "success" | "warning" | "destructive"
const alertaTipos: Record<AlertaTipo, { container: string; icone: string; circulo: string; acao: string; Icone: typeof IconInfo }> = {
  info: { container: "bg-info-container", icone: "text-info", circulo: "bg-info", acao: "text-on-info-container", Icone: IconInfo },
  success: { container: "bg-success-container", icone: "text-success", circulo: "bg-success", acao: "text-on-success-container", Icone: IconSucesso },
  warning: { container: "bg-warning-container", icone: "text-warning", circulo: "bg-warning", acao: "text-on-warning-container", Icone: IconInfo },
  destructive: { container: "bg-error-container", icone: "text-destructive", circulo: "bg-destructive", acao: "text-on-error-container", Icone: IconErro },
}
function Alerta({
  tipo = "info",
  tamanho = "sm",
  hierarquia = "secundario",
  titulo,
  children,
  icone,
  semIcone,
  acao,
  onFechar,
  className,
}: {
  tipo?: AlertaTipo
  tamanho?: "sm" | "md"
  hierarquia?: "primario" | "secundario" | "terciario"
  titulo?: React.ReactNode
  children?: React.ReactNode
  /** Troca o Ã­cone padrÃ£o do tipo (Figma: Icone). */
  icone?: React.ReactNode
  semIcone?: boolean
  acao?: { rotulo: string; onClick?: () => void }
  onFechar?: () => void
  className?: string
}) {
  const t = alertaTipos[tipo]
  const md = tamanho === "md"
  const terciario = hierarquia === "terciario"
  const glifo = icone ?? <t.Icone aria-hidden />
  return (
    <div
      data-slot="alerta"
      role={tipo === "destructive" ? "alert" : "note"}
      className={cn(
        "flex items-start",
        md ? "gap-4" : "gap-3",
        !terciario && [t.container, md ? "rounded-xl px-4 py-3" : "rounded-lg px-3 py-2"],
        className
      )}
    >
      {!semIcone && (hierarquia === "primario"
        ? <span className={cn("grid size-10 shrink-0 place-items-center rounded-full text-white [&>svg]:size-6", t.circulo)}>{glifo}</span>
        : <span className={cn("grid shrink-0 [&>svg]:size-6", t.icone)}>{glifo}</span>)}
      <div className={cn("flex min-w-0 flex-1 flex-col gap-1", md ? "text-base leading-6" : "text-xs leading-4 tracking-[0.4px]", terciario ? t.icone : "text-foreground", semIcone && "self-center")}>
        {titulo && <p className="font-bold">{titulo}</p>}
        {children && <div className="flex flex-col gap-1">{children}</div>}
        {acao && (
          <Button variant="link" onClick={acao.onClick} className={cn("h-auto w-fit px-0 font-bold hover:no-underline", t.acao)}>
            {acao.rotulo}
          </Button>
        )}
      </div>
      {onFechar && (
        <Button variant="ghost" size="icon-sm" onClick={onFechar} aria-label="Fechar" className={cn("-my-1 -mr-2 shrink-0", terciario ? t.icone : t.acao)}>
          <X aria-hidden />
        </Button>
      )}
    </div>
  )
}
export { Alert, AlertTitle, AlertDescription, AlertAction, Alerta }
