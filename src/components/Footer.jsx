export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant mt-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-margin-mobile md:px-margin-desktop py-stack-lg w-full max-w-container-max mx-auto">
        <div className="space-y-stack-md">
          <span className="text-headline-md font-montserrat font-bold text-on-surface">PremiumWatch</span>
          <p className="text-on-surface-variant font-inter text-body-md">
            A revolução da performance no seu pulso. Tecnologia e design de ponta.
          </p>
        </div>
        
        <div className="flex flex-col gap-stack-sm">
          <h5 className="text-primary font-inter font-semibold text-[12px] uppercase tracking-wider mb-2">Suporte</h5>
          <a className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase hover:text-primary-fixed-dim underline transition-all" href="#">Rastrear Pedido</a>
          <a className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase hover:text-primary-fixed-dim underline transition-all" href="#">Suporte</a>
        </div>

        <div className="flex flex-col gap-stack-sm">
          <h5 className="text-primary font-inter font-semibold text-[12px] uppercase tracking-wider mb-2">Legal</h5>
          <a className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase hover:text-primary-fixed-dim underline transition-all" href="#">Termos de Uso</a>
          <a className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase hover:text-primary-fixed-dim underline transition-all" href="#">Política de Privacidade</a>
        </div>

        <div className="flex flex-col gap-stack-sm">
          <h5 className="text-primary font-inter font-semibold text-[12px] uppercase tracking-wider mb-2">Pagamento</h5>
          <div className="flex gap-2">
            <span className="material-symbols-outlined text-on-surface-variant">credit_card</span>
            <span className="material-symbols-outlined text-on-surface-variant">account_balance</span>
            <span className="material-symbols-outlined text-on-surface-variant">qr_code_2</span>
          </div>
        </div>
      </div>
      
      <div className="px-margin-mobile md:px-margin-desktop py-stack-md border-t border-outline-variant text-center md:text-left">
        <p className="text-on-surface-variant font-inter font-semibold text-[12px] uppercase tracking-wider">
          © 2024 PremiumWatch Brasil. Todos os direitos reservados. Produto Original.
        </p>
      </div>
    </footer>
  )
}
